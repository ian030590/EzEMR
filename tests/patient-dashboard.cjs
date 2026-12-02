const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const { appPath } = require('./lib/app.cjs');
const root = path.resolve(__dirname, '..');
const output = path.join(root, '.tmp', 'verification', 'patient-dashboard');
const evidence = [];
const check = message => { evidence.push(message); console.log('PASS: ' + message); };

(async () => {
  await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {}) });
  try {
    for (const locale of ['zh-TW', 'en']) {
      const en = locale === 'en';
      const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
      await context.route(/^https?:/, route => route.abort());
      const page = await context.newPage(); page.setDefaultTimeout(10000);
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const action = name => page.locator(`[data-action="${name}"]:visible`).first();
      const choose = value => page.locator('#languageSelect').selectOption(value);
      const links = () => page.locator('#clinicalLinks [data-clinical-link]');
      const field = name => links().first().locator(`[data-clinical="${name}"]`);
      const selectLink = (name, value) => links().first().locator(`[data-clinical="${name}"][value="${value}"]`);
      const capture = async name => {
        await page.evaluate(() => { document.querySelectorAll('.toast').forEach(node => node.remove()); scrollTo(0, 0); });
        await page.screenshot({ path: path.join(output, name), fullPage: true });
      };
      const english = async selector => {
        const untranslated = await page.locator(selector).evaluate(element => {
          const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT), found = [];
          while (walker.nextNode()) {
            const node = walker.currentNode;
            if (!node.parentElement.closest('script, style, textarea, input, [data-language-names], [translate="no"]') && /\p{Script=Han}/u.test(node.nodeValue)) found.push(node.nodeValue.trim());
          }
          for (const node of element.querySelectorAll('[title], [aria-label], [placeholder]')) {
            for (const name of ['title', 'aria-label', 'placeholder']) {
              const value = node.getAttribute(name);
              if (value && /\p{Script=Han}/u.test(value)) found.push(`${name}: ${value}`);
            }
          }
          return [...new Set(found)];
        });
        assert.deepEqual(untranslated, [], `Untranslated dashboard UI: ${selector}`);
      };
      try {
        await page.goto(pathToFileURL(appPath).href);
        await page.waitForSelector('html[data-ready="true"]', { state: 'attached' });
        await choose(locale);
        await page.evaluate(async () => { store = localStore(); await finishBoot(); });
        await action('new-client').click();
        await page.locator('#cf-name').fill('Synthetic dashboard patient');
        await page.locator('#cf-ref').fill('TEST-DASHBOARD');
        await page.locator('#cForm [type="submit"]').click();
        await page.waitForSelector('#cForm', { state: 'detached' });
        await page.waitForSelector('#patientDashboard');
        assert.equal(await page.locator('#tab-dashboard').getAttribute('aria-selected'), 'true');
        assert.equal(await page.locator('#tab-dashboard').innerText(), en ? 'Patient dashboard' : '病人總覽');
        assert.equal(await page.locator('#clinicalMap [data-clinical-row]').count(), 0);
        if (en) await english('#patientDashboard');
        await page.locator('#patientDashboard').screenshot({ path: path.join(output, `${locale}-empty.png`) });
        check(`${locale}: direct offline opening and new patient land on the translated empty dashboard`);

        const fixture = await page.evaluate(async () => {
          const c = cur();
          const va = clone(DEFAULT_PLAN.find(item => item.id === 'va'));
          va.name = 'Historical assessment definition';
          const valueKey = va.fields[0].id;
          const legacy = {
            id: 'dashboard-legacy', date: '2026-11-01', num: 1, visit: 'treatment', sym: [],
            subjective: 'Legacy symptom fixture', assessment: 'Legacy reasoning fixture',
            assess: {}, training: {}, otherTx: 'Legacy intervention fixture'
          };
          const linked = {
            id: 'dashboard-linked', date: '2026-11-07', num: 2, visit: 'treatment', mode: 'inperson',
            sym: [{ id: 'dashboard-pre', kind: 'pre', scores: { ef: 4, bv: 0, dz: 2, ha: 3, na: null } },
              { id: 'dashboard-end', kind: 'end', scores: { ef: 1, bv: 2, dz: 2, ha: null, na: 1 } }],
            subjective: 'Current symptom fixture', assessment: 'Current reasoning fixture', training: {},
            assessmentPlan: [va], assess: { va: { done: true, values: { [valueKey]: '0.42 synthetic result' }, notes: 'Evidence observation fixture' } },
            clinicalLinks: [
              { id: 'link-reading', category: 'visual', symptom: 'Reading symptom fixture', reasoning: 'Reading reasoning fixture', peo: ['person', 'occupation'], evidence: ['va', 'vf'], evidenceNotes: 'Reading evidence fixture', interventions: ['ocular_sol', 'scanning'], interventionNotes: 'Reading intervention fixture' },
              { id: 'link-work', category: 'functional', symptom: 'Work symptom fixture', reasoning: 'Work reasoning fixture', peo: ['environment'], evidence: [], evidenceNotes: 'Work observation fixture', interventions: ['workstation_setup'], interventionNotes: 'Work intervention fixture' }
            ]
          };
          const absent = { id: 'dashboard-absent', date: '2026-11-09', num: 3, visit: 'absent', sym: [], assess: {}, training: {}, absence: { reason: ABSENCE_REASONS[0] } };
          for (const s of [legacy, linked, absent]) { validateRecord(c, s); await store.saveSession(c.id, s); }
          await loadSessions(); renderMain();
          return { clientId: c.id, linked, legacy, valueKey };
        });
        assert.equal(await page.locator('#patientDashboard .soap-cell').count(), 4);
        assert.equal(await page.locator('.command-area [data-action="new-session"]').count(), 0);
        assert.equal(await page.locator('.client-head [data-action="new-session"]').isVisible(), true);
        const patientBeforeSearch = await page.evaluate(() => JSON.stringify({ client: cur(), sessions }));
        const search = page.locator('#clientSearch');
        const popup = page.locator('#clientSearchPopup');
        assert.equal(await page.locator('aside, #railToggle, #patientRoster').count(), 0, 'Patient data has no reserved sidebar');
        assert.equal(await page.locator('.app-chrome #clientSearch').isVisible(), true);
        assert.equal(await search.getAttribute('role'), 'combobox');
        const fullMain = await page.locator('#main').boundingBox();
        assert.ok(fullMain.x <= 1 && fullMain.width >= 1278, 'The main area uses the width released by removing the sidebar');
        assert.equal(await page.locator('.client-btn').count(), 0, 'An empty search never lists the roster');
        assert.equal(await search.getAttribute('aria-expanded'), 'false');
        await search.fill('no matching patient');
        assert.equal(await popup.isVisible(), true);
        assert.equal(await page.locator('.client-btn').count(), 0);
        if (en) await english('#clientSearchPopup');
        await search.fill('TEST-DASHBOARD');
        assert.equal(await page.locator('.client-btn').count(), 1);
        await page.keyboard.press('Escape');
        assert.equal(await popup.isHidden(), true, 'Escape closes search results');
        assert.equal(await search.evaluate(node => node === document.activeElement), true);
        await search.fill('Synthetic');
        await page.locator('h1').click();
        assert.equal(await popup.isHidden(), true, 'Outside clicks close search results');
        await page.evaluate(() => {
          window.clientsBeforeSearchFixture = clients;
          clients = [...clients, ...Array.from({ length: 12 }, (_, i) => ({ id: 'search-bound-' + i, name: 'Bounded search fixture ' + i, ref: 'SEARCH-' + i }))];
          renderClients();
        });
        await search.fill('Bounded search fixture');
        assert.equal(await page.locator('.client-btn').count(), 8, 'Search renders a bounded result set');
        assert.match(await popup.innerText(), /8[\s\S]*12/);
        if (en) await english('#clientSearchPopup');
        await search.press('ArrowDown');
        assert.equal(await search.getAttribute('aria-activedescendant'), await page.locator('.client-btn').first().getAttribute('id'));
        await search.press('ArrowUp');
        assert.equal(await search.getAttribute('aria-activedescendant'), await page.locator('.client-btn').last().getAttribute('id'));
        await page.keyboard.press('Escape');
        await page.evaluate(() => { clients = clientsBeforeSearchFixture; delete window.clientsBeforeSearchFixture; renderClients(); });
        await search.fill('TEST-DASHBOARD');
        await search.press('ArrowDown');
        assert.equal(await search.evaluate(node => node === document.activeElement), true);
        assert.equal(await search.getAttribute('aria-activedescendant'), await page.locator('.client-btn').first().getAttribute('id'));
        await page.keyboard.press('Enter');
        assert.equal(await page.evaluate(() => curId), fixture.clientId);
        assert.equal(await popup.isHidden(), true);
        await search.fill('');
        await page.reload(); await page.waitForSelector('html[data-ready="true"]', { state: 'attached' });
        await page.evaluate(async () => { store = localStore(); await finishBoot(); });
        assert.equal(await search.getAttribute('aria-expanded'), 'false');
        assert.equal(await page.locator('.client-btn').count(), 0, 'Reload never opens a full roster');
        assert.equal(await page.evaluate(() => JSON.stringify({ client: cur(), sessions })), patientBeforeSearch, 'Searching and reload preserve all patient data');
        check(`${locale}: patient-header record action, full-width main area and bounded sticky-header search support keyboard, Escape, outside close and unchanged patient data`);
        const validation = await page.evaluate(() => {
          const c = cur(), base = clone(sessions.find(s => s.id === 'dashboard-linked')), row = base.clinicalLinks[0];
          const malformed = [null, {}, 'bad', [null], [{ ...row, id: '__proto__' }], [row, row],
            [{ ...row, category: 'unknown' }], [{ ...row, symptom: '' }], [{ ...row, reasoning: 4 }],
            [{ ...row, peo: ['unknown'] }], [{ ...row, evidence: ['bad id'] }], [{ ...row, evidence: ['constructor'] }],
            [{ ...row, interventions: [null] }], [{ ...row, evidenceNotes: [] }], [{ ...row, interventionNotes: {} }]];
          const messages = malformed.map(clinicalLinks => { try { validateRecord(c, { ...base, clinicalLinks }); return null; } catch (error) { return error.message; } });
          const future = { ...base, clinicalLinks: [{ ...row, evidence: ['future_assessment'], interventions: ['future_strategy-v2'] }] };
          validateRecord(c, future);
          const old = clone(sessions.find(s => s.id === 'dashboard-legacy'));
          const csv = readRecordCSV(sessionCSV(c, old)).session;
          return { messages, expected: ui('臨床連結欄位格式錯誤'), future: readRecordCSV(sessionCSV(c, future)).session.clinicalLinks, old, csv };
        });
        assert.ok(validation.messages.every(message => message === validation.expected), JSON.stringify(validation.messages));
        assert.equal(validation.future[0].interventions[0], 'future_strategy-v2');
        assert.equal(Object.hasOwn(validation.old, 'clinicalLinks'), false); assert.equal(Object.hasOwn(validation.csv, 'clinicalLinks'), false);
        check(`${locale}: CSV and note exports preserve links; translated validation rejects malformed data and unsafe IDs while legacy fields stay absent`);

        assert.deepEqual(errors, []);
      } finally { await context.close(); }
    }
    await fs.writeFile(path.join(output, 'results.json'), JSON.stringify(evidence, null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
