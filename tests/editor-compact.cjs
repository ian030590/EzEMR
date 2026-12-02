const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { appPath } = require('./lib/app.cjs');

const output = path.resolve(__dirname, '..', '.tmp', 'verification', 'editor-compact');
const evidence = [];

async function settleLayout(page) {
  await page.evaluate(async () => {
    let last = '', stable = 0;
    for (let frame = 0; frame < 120; frame++) {
      await new Promise(requestAnimationFrame);
      const sample = JSON.stringify([scrollY, ...[...document.querySelectorAll('.app-chrome, #soapForm, #backupReminder')].map(node => {
        const r = node.getBoundingClientRect(); return [r.x, r.y, r.width, r.height];
      })]);
      stable = sample === last ? stable + 1 : 0; last = sample;
      if (stable >= 2) return;
    }
    throw new Error('Editor layout did not settle');
  });
}

async function scrollTo(page, top) {
  await page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), top);
  await settleLayout(page);
}


(async () => {
  await fs.mkdir(output, { recursive: true });
  const source = await fs.readFile(appPath, 'utf8');
  const server = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(source); });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {}) });
    for (const locale of ['zh-TW', 'en']) {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
      const page = await context.newPage(), errors = [], outbound = [];
      page.setDefaultTimeout(10000);
      page.on('pageerror', error => errors.push(error.message));
      const url = `http://127.0.0.1:${server.address().port}/`;
      await context.route('**/*', route => {
        if (route.request().url().startsWith(url) || route.request().url().startsWith('data:')) return route.continue();
        outbound.push(route.request().url()); return route.abort();
      });
      try {
        await page.goto(url); await page.waitForSelector('html[data-ready="true"]', { state: 'attached' });
        await page.locator('#languageSelect').selectOption(locale);
        await page.evaluate(async () => {
          const root = await (await navigator.storage.getDirectory()).getDirectoryHandle('compact-editor-records', { create: true });
          store = folderStore(root); await finishBoot();
        });
        await page.locator('[data-action="example"]:visible').click();
        await page.waitForFunction(() => sessions.length === 4);
        await page.waitForSelector('#backupReminder');
        await page.evaluate(() => document.querySelectorAll('.toast').forEach(node => node.remove()));
        for (const theme of ['light', 'dark']) {
          await page.evaluate(theme => document.documentElement.dataset.theme = theme, theme);
          await scrollTo(page, 0);
          const dashboard = await page.evaluate(() => {
            const panel = document.querySelector('#tabBody .panel'), reminder = document.getElementById('backupReminder');
            const r = reminder.getBoundingClientRect(), p = reminder.querySelector('p').getBoundingClientRect(), buttons = reminder.querySelector('.row').getBoundingClientRect();
            return { contentTop: panel.getBoundingClientRect().top, reminderHeight: r.height, singleRow: Math.abs(p.top + p.height / 2 - buttons.top - buttons.height / 2) < 2,
              disclosures: [...document.querySelectorAll('.patient-details > details')].map(node => { const b = node.getBoundingClientRect(); return { top: b.top, width: b.width, summaryHeight: node.querySelector('summary').getBoundingClientRect().height }; }) };
          });
          assert.ok(dashboard.contentTop <= 470, `${locale}: dashboard begins at ${dashboard.contentTop}px`);
          assert.ok(dashboard.reminderHeight <= 60 && dashboard.singleRow, 'Backup reminder is one slim row');
          assert.equal(dashboard.disclosures.length, 2);
          assert.ok(Math.abs(dashboard.disclosures[0].top - dashboard.disclosures[1].top) < 1);
          assert.ok(Math.abs(dashboard.disclosures[0].width - dashboard.disclosures[1].width) < 1);
          assert.ok(dashboard.disclosures.every(d => d.summaryHeight >= 44));
          evidence.push({ locale, theme, dashboard });
          await page.screenshot({ path: path.join(output, `${locale}-${theme}-dashboard.png`) });
        }
        await page.evaluate(() => {
          editing = clone(sessions.find(session => session.visit === 'baseline'));
          dirty = false; view = 'edit'; renderMain(); window.scrollTo(0, 0);
        });
        const recordId = await page.evaluate(() => editing.id);
        await page.evaluate(() => { patientReady = false; renderCommands(); });
        assert.equal(await page.locator('#toolbarSave').isDisabled(), true);
        await page.evaluate(() => { patientReady = true; renderCommands(); });
        for (const theme of ['light', 'dark']) {
          await page.evaluate(theme => document.documentElement.dataset.theme = theme, theme);
          await page.setViewportSize({ width: 1440, height: 900 }); await scrollTo(page, 0);
          const banner = page.locator('.patient-banner');
          assert.ok((await banner.boundingBox()).height <= 64);
          assert.equal(await banner.locator('h2').getAttribute('translate'), 'no');
          assert.equal(await page.locator('#toolbarSave').isEnabled(), true);
          for (const width of [900, 390, 768, 1440]) {
            await page.setViewportSize({ width, height: 844 }); await settleLayout(page);
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${locale} ${theme} ${width}: no page overflow`);
          }
        }
        await page.setViewportSize({ width: 390, height: 844 });
        await page.evaluate(() => {
          const field = document.getElementById('s-subj'); field.value = 'Toolbar save proof'; field.dispatchEvent(new Event('input', { bubbles: true }));
          const save = store.saveSession.bind(store);
          window.compactSaveGate = new Promise(resolve => { window.finishCompactSave = resolve; });
          store.saveSession = async (...args) => { await compactSaveGate; return save(...args); };
        });
        await scrollTo(page, 1200);
        await page.locator('#toolbarSave').click();
        await page.waitForFunction(() => savingSession);
        assert.equal(await page.locator('#toolbarSave').isDisabled(), true, 'Toolbar Save is disabled during the same write');
        await page.evaluate(() => finishCompactSave());
        await page.waitForFunction(() => !savingSession && view !== 'edit');
        assert.equal(await page.evaluate(async id => (await store.listSessions(curId)).find(session => session.id === id).subjective, recordId), 'Toolbar save proof', 'Toolbar Save persists the edited record to the OPFS folder');
        assert.deepEqual(errors, []); assert.deepEqual(outbound, []);
        console.log(`PASS: ${locale}: compact banner, toolbar save, dashboard and responsive layout`);
      } finally { await context.close(); }
    }
    await fs.writeFile(path.join(output, 'evidence.json'), JSON.stringify(evidence, null, 2));
    console.log(JSON.stringify(evidence));
  } finally { if (browser) await browser.close(); await new Promise(resolve => server.close(resolve)); }
})().catch(error => { console.error(error); process.exitCode = 1; });
