const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { buildDemo } = require('../scripts/build-demo.cjs');
const { buildHTML } = require('../scripts/build.cjs');
const root = path.resolve(__dirname, '..');

(async () => {
  const output = fs.mkdtempSync(path.join(root, '.tmp/pages-test-'));
  buildDemo(output);
  const html = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
  assert.ok(fs.existsSync(path.join(output, '.nojekyll')));
  const block = html.match(/(?<=\n<\/head>\n<body>)\n<script type="application\/json" id="integratedRecords" data-demo>(.*?)<\/script>/s);
  assert.ok(block, 'Expected demo records immediately inside the document body');
  assert.ok(html.replace(block[0], '') === buildHTML(), 'Removing demo records must reproduce the normal bundle exactly');
  const embedded = JSON.parse(block[1]);
  assert.equal(embedded.clients.length, 8);
  assert.ok(embedded.clients.every(c => c.ref.startsWith('DEMO-') && c.sessions.length === 3));
  const browser = await chromium.launch(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {});
  try {
    const page = await browser.newPage();
    const requests = [], errors = [];
    page.on('request', req => { if (/^https?:/i.test(req.url())) requests.push(req.url()); });
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => { window.showDirectoryPicker = () => { throw new Error('Unexpected folder picker'); }; });
    await page.goto(pathToFileURL(path.join(output, 'index.html')).href);
    assert.deepEqual(errors, [], 'Demo raised a page error during startup');
    await page.waitForSelector('html[data-ready="true"]', { state: 'attached' });
    assert.equal(await page.evaluate(() => store.kind), 'local');
    assert.equal(await page.locator('#existingFolderHint').count(), 0);
    const data = path.join(root, 'Data');
    const roster = fs.readFileSync(path.join(data, 'clients.csv'), 'utf8');
    for (const { ref } of embedded.clients) {
      const files = fs.readdirSync(path.join(data, ref)).filter(n => n.endsWith('.csv') && /^2026-10-(05_S01|12_S02|26_S03)_/.test(n));
      const csv = files.map(n => fs.readFileSync(path.join(data, ref, n), 'utf8'));
      const { expected, actual } = await page.evaluate(async ({ roster, ref, csv }) => {
        const { client } = readClientsCSV(roster).find(row => row.folder === ref);
        return {
          expected: { ...client, sessions: csv.map(text => readRecordCSV(text).session) },
          actual: { ...(await store.listClients()).find(c => c.id === client.id), sessions: await store.listSessions(client.id) }
        };
      }, { roster, ref, csv });
      assert.deepEqual(actual, expected);
    }
    const notice = page.locator('#demoNotice');
    for (const [locale, message, link] of [
      ['zh-TW', '示範網站使用虛構個案。資料保留在這個瀏覽器中，請勿輸入真實病人資料。', '下載 EzEMR.html 的說明'],
      ['en', 'This demo uses fictional clients. Data stays in this browser. Do not enter real patient data.', 'How to download EzEMR.html']
    ]) {
      await page.locator('#languageSelect').selectOption(locale);
      assert.equal(await notice.isVisible(), true);
      assert.equal(await notice.locator('span').innerText(), message);
      assert.equal(await notice.getByRole('link', { name: link }).getAttribute('href'), 'https://github.com/ian030590/EzEMR#readme');
    }
    assert.deepEqual(requests, []);
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
