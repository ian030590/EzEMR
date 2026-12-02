const { checkTimelinePage } = require('./soap-timeline.cjs');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { appPath } = require('./lib/app.cjs');

(async () => {
  const browser = await chromium.launch(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {});
  const html = await fs.readFile(appPath);
  const server = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(html); });
  try {
    await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
    for (const storage of ['folder', 'local']) for (const locale of ['zh-TW', 'en']) {
      const page = await browser.newPage({ acceptDownloads: true }), errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const connect = () => page.evaluate(async kind => {
        store = kind === 'folder' ? folderStore(await (await navigator.storage.getDirectory()).getDirectoryHandle('soap-test', { create: true })) : localStore();
        await finishBoot();
      }, storage);
      const action = name => page.locator(`[data-action="${name}"]:visible`).first();
      const save = async () => {
        await page.locator('#toolbarSave').click();
        await page.waitForSelector('#soapForm', { state: 'detached' });
      };
      await page.goto(`http://127.0.0.1:${server.address().port}/`);
      await page.waitForSelector('html[data-ready="true"]', { state: 'attached' });
      await connect();
      await page.locator('#languageSelect').selectOption(locale);
      await page.evaluate(async () => {
        const c = { id: 'soap-test', ref: 'SOAP-TEST', name: 'Synthetic client', plan: [], dx: 'Long diagnosis '.repeat(45), dob: '1980-01-01', sex: 'male' };
        await store.saveClient(c);
        await store.saveSession(c.id, { id: 'legacy', date: '2026-10-01', visit: 'baseline', num: 1, subjective: 'legacy S', feedback: 'legacy feedback',
          objective: 'legacy O', assessment: 'legacy A', plan: 'legacy P', sym: [], assess: {}, training: {}, peo: { person: 'legacy reasoning' } });
        await finishBoot();
      });
      await action('new-session').click();
      const subject = page.locator('#s-subj');
      for (const theme of ['light', 'dark']) {
        await page.evaluate(t => document.documentElement.dataset.theme = t, theme);
        for (const [width, height] of [[1280, 800], [1440, 900], [320, 800], [390, 800]]) {
          await page.setViewportSize({ width, height });
          const layout = await page.evaluate(() => ({
            width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight,
            banner: document.querySelector('.patient-banner').offsetHeight,
            fields: [...document.querySelectorAll('#soapForm textarea')].map(n => [n.id, n.closest('section').offsetLeft, n.closest('section').offsetTop])
          }));
          assert.ok(layout.width <= width, JSON.stringify(layout));
          assert.deepEqual(layout.fields.map(f => f[0]), ['s-subj', 's-obj', 's-ass', 's-plan']);
          const [s, o, a, p] = layout.fields;
          if (width >= 900) {
            assert.ok(layout.height <= height && layout.banner <= 64, JSON.stringify(layout));
            assert.ok(s[2] === o[2] && a[2] === p[2] && s[1] === a[1] && o[1] === p[1] && a[2] > s[2]);
          } else assert.ok(layout.fields.every(f => f[1] === s[1]));
        }
      }
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.locator('#s-date').fill('2026-10-02');
      const history = await subject.inputValue();
      assert.match(history, /^【20261002】\n\n\n【20261001】\nlegacy S\n.*legacy feedback$/);
      const caret = history.indexOf('\n') + 1;
      await subject.evaluate((n, pos) => n.setSelectionRange(pos, pos), caret);
      const menu = page.locator('[data-phrase="subjective"]');
      const items = page.locator('#s-subj-phrases').getByRole('menuitem');
      await menu.focus(); await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowUp');
      assert.equal(await items.first().evaluate(n => n === document.activeElement), true);
      const builtin = await items.first().textContent();
      await page.keyboard.press('Escape');
      assert.equal(await subject.evaluate(n => n === document.activeElement && n.selectionStart === n.selectionEnd), true);
      await menu.click(); await page.keyboard.press('Enter');
      assert.equal(await subject.inputValue(), history.slice(0, caret) + builtin + history.slice(caret));
      assert.equal(await subject.evaluate(n => n === document.activeElement), true);
      const manage = async () => {
        await page.locator('#viewMenuButton').click(); await action('phrase-manager').click();
      };
      const group = page.locator('#phraseManager [data-key="subjective"]');
      const savePhrases = async () => {
        await page.locator('#phraseManager .app-primary').click();
        await page.waitForSelector('#phraseManager', { state: 'detached' });
      };
      await menu.click(); await items.last().click();
      await group.locator('[data-add]').click(); await group.locator('textarea').fill('Custom 中文'); await savePhrases();
      await manage(); await group.locator('textarea').fill('Edited 中文'); await savePhrases();
      await subject.evaluate((n, [start, length]) => n.setSelectionRange(start, start + length), [caret, builtin.length]);
      await menu.click(); await page.getByRole('menuitem', { name: 'Edited 中文', exact: true }).click();
      const chain = history.slice(0, caret) + 'Edited 中文' + history.slice(caret);
      assert.equal(await subject.inputValue(), chain);
      await save();
      const second = await page.evaluate(async () => {
        const s = sessions.find(s => s.date === '2026-10-02'), c = cur();
        const csv = store.kind === 'folder' ? await (await (await (await store.root.getDirectoryHandle(store.folderOf(c.id))).getFileHandle(store.sessionBase(c.id, s.id) + '.csv')).getFile()).text() : sessionCSV(c, s);
        return readRecordCSV(csv).session;
      });
      assert.equal(second.subjective, chain);
      for (const key of ['sym', 'assess', 'training', 'absence', 'mode']) assert.equal(key in second, false);
      await page.reload(); await page.waitForSelector('html[data-ready="true"]', { state: 'attached' }); await connect();
      const backup = await page.evaluate(() => backupData());
      assert.deepEqual(backup.settings.phrases.subjective, ['Edited 中文']);
      await action('new-session').click(); await page.locator('#s-date').fill('2026-10-03');
      assert.equal(await subject.inputValue(), '【20261003】\n\n\n' + chain);
      await save();
      await checkTimelinePage(page);
      await page.locator('#tab-sessions').click();
      const original = await page.evaluate(() => sessions.find(s => s.id === 'legacy'));
      await page.locator('[data-action="open-session"][data-id="legacy"]').click();
      assert.match(await subject.inputValue(), /^【20261001】/); await save();
      const updated = await page.evaluate(async () => (await store.listSessions(curId)).find(s => s.id === 'legacy'));
      for (const key of ['sym', 'assess', 'training', 'feedback', 'peo']) assert.deepEqual(updated[key], original[key]);
      await manage(); await group.locator('.danger').click(); await savePhrases();
      await page.reload(); await page.waitForSelector('html[data-ready="true"]', { state: 'attached' }); await connect();
      assert.deepEqual(await page.evaluate(() => appSettings.phrases.subjective), []);
      assert.deepEqual(errors, []); await page.close();
    }
  } finally { await browser.close(); server.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
