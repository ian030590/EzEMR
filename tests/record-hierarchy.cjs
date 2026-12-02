const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { appPath } = require('./lib/app.cjs');

(async () => {
  const output = path.resolve(__dirname, '../.tmp/verification/record-hierarchy');
  await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {}) });
  try {
    for (const locale of ['zh-TW', 'en']) {
      const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
      await context.route(/^https?:/, route => route.abort());
      const page = await context.newPage();
      const errors = []; page.on('pageerror', error => errors.push(error.message));
      await page.goto(pathToFileURL(appPath).href);
      await page.waitForSelector('html[data-ready="true"]', { state: 'attached' });
      await page.locator('#languageSelect').selectOption(locale);
      await page.evaluate(async () => { store = localStore(); await finishBoot(); });
      await page.locator('[data-action="new-client"]:visible').first().click();
      await page.locator('#cf-name').fill('Synthetic hierarchy patient');
      await page.locator('#cf-ref').fill('TEST-HIERARCHY');
      await page.locator('#cForm [type="submit"]').click();
      await page.waitForSelector('#cForm', { state: 'detached' });
      await page.evaluate(async () => {
        for (let num = 1; num <= 2; num++) await store.saveSession(curId, {
          id: 'hierarchy-' + num, date: '2026-11-0' + num, num, visit: 'treatment', mode: 'inperson',
          sym: [{ id: 'pre-' + num, kind: 'pre', scores: { ef: 2 } }, { id: 'end-' + num, kind: 'end', scores: { ef: 6 } }],
          assess: { npc: { done: true, values: { 'NPC break (cm)': 8 } } }, training: { ocular: { on: true, acts: ['Fixation'] } }, clinicalLinks: [{ id: 'link-' + num, category: 'visual', symptom: 'Synthetic key symptom',
            reasoning: 'Synthetic clinical reasoning', peo: ['person'], evidence: [], evidenceNotes: 'Synthetic observation', interventions: [], interventionNotes: 'Synthetic plan' }]
        });
        await loadSessions(); renderMain();
      });
      const original = await page.evaluate(() => JSON.stringify({ client: cur(), sessions }));
      for (const theme of ['light', 'dark']) {
        await page.evaluate(theme => { document.documentElement.dataset.theme = theme; renderTheme(); }, theme);
        await page.locator('#fileMenuButton').click();
        assert.equal(await page.locator('#fileMenu [data-action="import-records"]').innerText(), locale === 'en' ? 'Import data' : '匯入資料');
        assert.equal(await page.locator('#fileMenu [data-action="save-session"] [data-label]').innerText(), locale === 'en' ? 'Save record' : '儲存紀錄');
        assert.equal(await page.locator('[data-action="storage-settings"]').count(), 1, 'The storage command has one menu entry');
        const contrast = await page.locator('#fileMenu [data-action="save-session"]').evaluate(node => {
          const rgb = text => text.match(/[\d.]+/g).slice(0, 3).map(Number);
          const luminance = color => rgb(color).map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
          const style = getComputedStyle(node), a = luminance(style.color), b = luminance(style.backgroundColor);
          return { ratio: (Math.max(a, b) + .05) / (Math.min(a, b) + .05), opacity: Number(style.opacity) };
        });
        assert.equal(contrast.opacity, 1, 'Disabled text stays legible');
        assert.ok(contrast.ratio >= 4.5, `${locale} ${theme}: disabled menu contrast ${contrast.ratio}`);
        await page.keyboard.press('Escape');
        await page.locator('#tab-sessions').click();
        for (const width of [360, 1280]) {
          await page.setViewportSize({ width, height: 900 });
          const cards = await page.locator('.sess').all();
          assert.equal(cards.length, 2);
          await cards[0].locator('summary').click();
          assert.equal(await cards[0].locator('.soap-cell:visible').count(), 4);
          await cards[0].locator('summary').click();
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
          await page.locator('.sess-list').screenshot({ path: path.join(output, `${locale}-${theme}-${width}.png`) });
        }
        await page.locator('#tab-dashboard').click();
        assert.equal(await page.locator('#patientDashboard .soap-cell').count(), 4);
        assert.equal(await page.evaluate(() => JSON.stringify({ client: cur(), sessions })), original, 'Visual review preserves clinical data');
      }
      assert.deepEqual(errors, []);
      await context.close();
      console.log(`PASS: ${locale}: readable menus, distinct record cards, date-first hierarchy and explicit clinical evidence in both themes`);
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
