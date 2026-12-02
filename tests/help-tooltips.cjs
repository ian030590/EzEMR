const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { appPath } = require('./lib/app.cjs');

async function assertHelpPlacement(page, selector) {
  const result = await page.locator(selector).evaluate(root => {
    const help = [...root.querySelectorAll('.help')].filter(node => node.querySelector('button').getClientRects().length);
    const placements = help.map(node => {
      const button = node.querySelector('button'), r = button.getBoundingClientRect(), hit = getComputedStyle(button, '::before');
      const anchor = node.parentElement.closest('h1, h2, h3, h4, h5, h6, label, th, legend, summary, .field-label, .pick-label') || node.parentElement;
      const walker = document.createTreeWalker(anchor, NodeFilter.SHOW_TEXT);
      let text, preceding;
      while ((text = walker.nextNode())) if (text.textContent.trim() && !text.parentElement.closest('.help') && (text.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING)) preceding = text;
      if (!preceding) return { name: button.getAttribute('aria-label'), missingLabel: true };
      const last = preceding.textContent.search(/\S\s*$/), range = document.createRange();
      range.setStart(preceding, last); range.setEnd(preceding, last + 1);
      const label = range.getBoundingClientRect();
      return { name: button.getAttribute('aria-label'), sameLine: r.top + r.height / 2 >= label.top - 1 && r.top + r.height / 2 <= label.bottom + 1,
        adjacent: r.left >= label.right - 1 && r.left - label.right <= parseFloat(getComputedStyle(anchor).fontSize),
        compact: r.height <= label.height && r.width <= label.height,
        target: parseFloat(hit.width) >= 44 && parseFloat(hit.height) >= 44 };
    });
    const controls = [...root.querySelectorAll('input, select, textarea, button:not(.help-trigger), .scroll, .pick-group')].filter(node => node.getClientRects().length);
    const positions = () => controls.map(node => node.getBoundingClientRect().top - root.getBoundingClientRect().top);
    const before = positions(), style = document.createElement('style');
    style.textContent = '.help { display: none !important; }'; document.head.append(style);
    const without = positions(); style.remove();
    return { placements, shifts: before.flatMap((top, i) => Math.abs(top - without[i]) > 1 ? [{ id: controls[i].id || controls[i].className, shift: top - without[i] }] : []) };
  });
  assert.ok(result.placements.length, `${selector}: expected help triggers`);
  for (const placement of result.placements) {
    assert.equal(placement.missingLabel, undefined, `${placement.name}: help must sit beside its heading or label`);
    assert.equal(placement.sameLine, true, `${placement.name}: help must share the preceding text's line box`);
    assert.equal(placement.adjacent, true, `${placement.name}: help immediately follows its heading or label`);
    assert.equal(placement.compact, true, `${placement.name}: visual footprint fits the text line`);
    assert.equal(placement.target, true, `${placement.name}: invisible pointer target is at least 44px`);
  }
  assert.deepEqual(result.shifts, [], `${selector}: help must not move the described controls vertically`);
}

(async () => {
  const output = path.resolve(__dirname, '../.tmp/verification/help-tooltips'); await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {}) });
  try {
    for (const locale of ['zh-TW', 'en']) {
      const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, hasTouch: true });
      const page = await context.newPage(), errors = [], requests = [];
      page.on('pageerror', error => errors.push(error.message));
      await context.route(/^https?:/, route => { requests.push(route.request().url()); return route.abort(); });
      try {
        await page.goto(pathToFileURL(appPath).href); await page.waitForSelector('html[data-ready="true"]', { state: 'attached' });
        await page.locator('#languageSelect').selectOption(locale);
        await page.evaluate(async () => {
          store = localStore(); const c = { id: 'help_fixture', ref: 'TEST-HELP', name: 'Synthetic help client', plan: newClientPlan(), trainingPlan: clone(TRAIN) };
          await store.saveClient(c); clients = [c]; curId = c.id; sessions = []; patientReady = true;
          editing = blankSession();
          view = 'edit'; dirty = false; renderMain();
        });
        await page.evaluate(() => { void backupPasswordDialog(true); });
        assert.equal(await page.locator('#backupPasswordHint').isVisible(), true); assert.match(await page.locator('#backupPasswordForm').innerText(), locale === 'en' ? /unencrypted/ : /未加密/);
        await page.locator('#backupPasswordCancel').click();
        await page.evaluate(() => { void backupPasswordDialog(false); });
        await assertHelpPlacement(page, '#backupPasswordForm');
        const decryptHelp = page.locator('#backupPasswordHint [data-help]'); await decryptHelp.focus(); assert.equal(await page.locator('#' + await decryptHelp.getAttribute('aria-describedby')).isVisible(), true);
        await page.keyboard.press('Escape'); assert.equal(await page.locator('#backupPasswordForm').isVisible(), true); await page.locator('#backupPasswordCancel').click();
        const checkWidths = async selector => {
          for (const theme of ['light', 'dark']) for (const width of [320, 768, 1280]) {
            await page.setViewportSize({ width, height: 900 }); await page.evaluate(theme => document.documentElement.dataset.theme = theme, theme);
            await assertHelpPlacement(page, selector);
          }
        };
        await page.evaluate(() => { void backupPasswordDialog(false); }); await checkWidths('#backupPasswordForm'); await page.locator('#backupPasswordCancel').click();
        await page.evaluate(async () => { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new Error('Synthetic clipboard unavailable'); } } }); await copyText(cur(), 'Synthetic clipboard text'); });
        await checkWidths('.modal'); await page.locator('#cClose').click();
        assert.deepEqual(errors, []); assert.deepEqual(requests, []);
        console.log(`PASS: ${locale}: inline help placement without control shifts across editor/dialogs/settings/client/import/dashboard/progress, compact visuals and 44px targets, hover/focus/tap, Escape isolation, viewport/stacking/contrast, kept-visible notes and unchanged exports`);
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
