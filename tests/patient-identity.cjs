const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { appPath } = require('./lib/app.cjs');
const { openAssessment } = require('./lib/assessments.cjs');

(async () => {
  const output = path.resolve(__dirname, '../.tmp/verification/patient-identity');
  await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {}) });
  try {
    for (const locale of ['zh-TW', 'en']) {
      const page = await browser.newPage();
      try {
        await page.goto(pathToFileURL(appPath).href);
        await page.waitForSelector('html[data-ready="true"]', { state: 'attached' });
        await page.locator('#languageSelect').selectOption(locale);
        await page.evaluate(async () => { store = localStore(); await finishBoot(); });
        assert.deepEqual(await page.evaluate(() => ['', 'invalid', '2023-02-29', '2999-01-01'].map(birthIdentity)), ['', '', '', '']);
        const name = 'Synthetic Patient';
        const diagnosis = 'Synthetic diagnosis '.repeat(15).trim();
        for (const [ref, dob] of [['ID-A', '1984-01-01'], ['ID-B', '1994-01-01']]) {
          await page.evaluate(() => clientForm());
          await page.locator('#cf-name').fill(name);
          await page.locator('#cf-ref').fill(ref);
          await page.locator('#cf-dx').fill(diagnosis);
          await page.locator('#cf-sex').evaluate(input => { input.value = 'female'; });
          await page.locator('#cf-dob').evaluate((input, value) => { input.value = value; }, dob);
          await page.locator('#cForm [type="submit"]').click();
          await page.waitForSelector('#cForm', { state: 'detached' });
        }
        const search = page.locator('#clientSearch');
        await search.fill(name);
        assert.equal(await page.getByRole('option').filter({ hasText: name }).count(), 2);
        for (const query of ['1984-01-01', '1984/01/01', '19840101', '1984/1/1']) {
          await search.fill(query);
          assert.match(await page.locator('#clientList [role=option]').innerText(), /ID-A/);
        }
        const dob = await page.evaluate(() => fmtDate('1984-01-01'));
        const age = await page.evaluate(() => new Date().getFullYear() - 1984);
        const expected = locale === 'en' ? `${dob} (${age} y)` : `${dob}（${age} 歲）`;
        assert.ok((await page.locator('#clientList').innerText()).includes(expected));
        await search.press('Enter');
        await page.waitForFunction(() => cur().ref === 'ID-A');
        assert.ok((await page.locator('.client-summary').innerText()).includes(expected));
        await page.evaluate(() => { clientForm(); document.querySelector('#toastHost').replaceChildren(); });
        await page.locator('#cf-ref').fill('ID-A');
        assert.ok(await page.locator('#cf-ref-status').innerText());
        assert.equal(await page.locator('.toast').count(), 0);
        await page.keyboard.press('Escape');
        const action = a => page.locator(`[data-action="${a}"]:visible`).first();
        await action('new-session').click();
        const banner = page.locator('#main > .patient-banner:first-child');
        assert.equal(await banner.locator('h2').textContent(), name);
        assert.ok((await banner.innerText()).includes(expected));
        for (const width of [1280, 320, 360, 390]) {
          await page.setViewportSize({ width, height: 800 });
          await page.evaluate(theme => { document.documentElement.dataset.theme = theme; renderTheme(); }, width === 390 ? 'dark' : 'light');
          await page.evaluate(() => scrollTo(0, 0));
          await page.screenshot({ path: path.join(output, `${locale}-${width}.png`) });
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
          assert.equal(await page.locator('#editorWorkflow, .editor-head').count(), 0);
          assert.equal(await banner.locator('h2').getAttribute('translate'), 'no');
          if (width === 1280) {
            const layout = await banner.evaluate(node => {
              const rects = [...node.querySelectorAll('h2, .client-ref, dt, dd, .client-diagnosis')].map(field => field.getBoundingClientRect());
              return { height: node.offsetHeight, font: parseFloat(getComputedStyle(node.querySelector('h2')).fontSize),
                oneRow: Math.max(...rects.map(r => r.top)) < Math.min(...rects.map(r => r.bottom)) };
            });
            assert.ok(layout.oneRow && layout.height <= 56 && layout.font >= 24, JSON.stringify(layout));
            const dx = banner.locator('.client-diagnosis');
            assert.equal(await dx.getAttribute('title'), diagnosis);
            assert.ok(await dx.evaluate(node => node.scrollWidth > node.clientWidth && getComputedStyle(node).textOverflow === 'ellipsis'));
          }
        }
        await page.setViewportSize({ width: 1280, height: 900 });
        for (const form of ['assessment', 'training']) {
          if (form === 'assessment') await openAssessment(page, 'npc');
          else await page.locator('#tx-ocular-on').check();
          const dialog = page.getByRole('dialog');
          assert.equal(await dialog.locator('.patient-strip:has(+ h3) strong').textContent(), name);
          assert.ok((await dialog.locator('.patient-strip').innerText()).includes(expected));
          assert.equal(await dialog.getAttribute('aria-labelledby'), await dialog.locator('h3').getAttribute('id'));
          await page.keyboard.press('Escape');
        }
        const visitDate = await page.evaluate(() => fmtDate(document.querySelector('#s-date').value));
        await action('save-session').click();
        await page.waitForFunction(name => document.querySelector('.toast')?.textContent.includes(name), name);
        assert.ok((await page.locator('.toast').innerText()).includes(visitDate));
        console.log('PASS patient identity', locale);
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
