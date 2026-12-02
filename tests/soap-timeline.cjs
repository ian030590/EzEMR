const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { csvReaders } = require('../scripts/build-demo.cjs');
const { extractExcelScript } = require('./run-ci.cjs');
const { appPath } = require('./lib/app.cjs');
const vm = require('node:vm');

const app = csvReaders();
Object.defineProperty(app, 'language', { value: 'en', configurable: true });
const own = '2026-11-05', previous = '2026-11-01';
const parse = text => Array.from(app.parseSoapSection(text, own), entry => [entry.date, entry.text]);
assert.deepEqual(parse('before\r\n【20261101】 \r\none\r\ntwo\r\n【20261101】\r\nthree'),
  [[own, 'before'], [previous, 'one\ntwo'], [previous, 'three']]);
assert.deepEqual(parse('unchanged 【20261101】'), [[own, 'unchanged 【20261101】']]);
assert.deepEqual(parse('【20261105】\n\n\n【20261101】\nold'), [[own, ''], [previous, 'old']]);
assert.deepEqual(parse(''), [[own, '']]);

const c = { id: 'fixture', ref: 'TEST', name: 'Synthetic', plan: [] };
const older = { id: 'old', date: previous, num: 1, visit: 'treatment', subjective: 'original', feedback: 'response', sym: [], assess: {}, training: {} };
for (const language of ['zh-TW', 'en']) {
  Object.defineProperty(app, 'language', { value: language, configurable: true });
  const legacy = { ...older, sym: [{ kind: 'pre', scores: {} }, { kind: 'rec', scores: {}, recMin: 0 }] };
  const minutes = app.legacySections(c, legacy, []).objective;
  assert.equal(minutes, app.ui('恢復時間') + app.ui('：') + '0' + app.ui(' 分鐘'));
  legacy.sym.push({ kind: 'end', scores: { ef: 0 } });
  const text = app.legacySections(c, legacy, []).objective;
  assert.ok(text.includes(language === 'en' ? 'Eye fatigue / Blurred vision / Dizziness / Headache / Nausea' : '眼睛疲勞 / 視線模糊 / 頭暈 / 頭痛 / 噁心'));
  assert.ok(text.includes(app.ui('已評 {0}/5', 1)));
  assert.ok(!text.includes(app.ui('已評 {0}/5', 0)));
}
const newer = { id: 'new', date: own, num: 2, visit: 'absent', subjective: '【20261105】\ntoday\n\n【20261101】\nstale\n\n【20261029】\ncopy', objective: '', assessment: '', plan: '' };
const rows = app.soapTimeline(c, [older, newer]);
assert.deepEqual(Array.from(rows, row => [row.date, row.subjective]), [[own, 'today'], [previous, 'original\n' + app.ui('個案回饋：') + 'response'], ['2026-10-29', 'copy']]);
assert.deepEqual(app.readRecordCSV(app.sessionCSV(c, newer)).session.subjective, newer.subjective);
const history = [older];
for (const [key, value] of Object.entries({ sessions: history, clients: [c], curId: c.id, today: () => own }))
  Object.defineProperty(app, key, { value, configurable: true });
const draft = app.blankSession();
assert.equal(draft.subjective, '【20261105】\n\n\n【20261101】\n' + rows[1].subjective);
history.push({ ...draft, id: 'second', subjective: draft.subjective.replace('】\n', '】\nsecond') });
Object.defineProperty(app, 'today', { value: () => '2026-11-08' });
assert.equal(app.blankSession().subjective, '【20261108】\n\n\n' + history[1].subjective);
const settings = { version: 1, requiredFields: ['name'], phrases: { subjective: ['Custom 中文'] } };
assert.equal(app.validateAppSettings(settings).phrases.subjective[0], 'Custom 中文');
assert.throws(() => app.validateAppSettings({ ...settings, phrases: { invalid: ['value'] } }));
const excel = {};
vm.runInNewContext(extractExcelScript(fs.readFileSync(appPath, 'utf8')), excel);
app.XLSX = excel.XLSX;
const workbook = app.buildWorkbook([{ c, ss: [older, newer] }]);
assert.deepEqual(Array.from(workbook.SheetNames), ['Clients', 'SOAP timeline']);
const cells = excel.XLSX.utils.sheet_to_json(workbook.Sheets['SOAP timeline'], { header: 1 });
assert.equal(app.validateBackup({ clients: [{ ...c, sessions: [older, newer] }], settings }).settings.phrases.subjective[0], 'Custom 中文');
assert.deepEqual(Array.from(cells[0]), ['Client', 'Record number', 'Date', 'S', 'O', 'A', 'P']);
assert.equal(cells[2][3], rows[1].subjective);
for (const { client, folder } of app.readClientsCSV(fs.readFileSync(path.join(__dirname, '../Data/clients.csv'), 'utf8'))) {
  const dir = path.join(__dirname, '../Data', folder);
  const records = fs.readdirSync(dir).filter(name => name.endsWith('.csv')).map(name => app.readRecordCSV(fs.readFileSync(path.join(dir, name), 'utf8')).session);
  assert.equal(app.soapTimeline(client, records).length, 3);
}
console.log('PASS: dated SOAP parser, duplicate dates, legacy/source precedence, CSV, Excel and demo timelines');

async function checkTimelinePage(page) {
  await page.locator('#tab-outcomes').click();
  assert.equal(await page.locator('.soap-timeline tbody tr').count(), 3);
  await page.locator('#filter-text').fill('Edited 中文');
  assert.equal(await page.locator('.soap-timeline tbody tr').count(), 1);
  assert.equal(await page.locator('.soap-timeline tbody th').textContent(), '2026-10-02');
  await page.locator('#filter-from').fill('2026-10-03');
  assert.equal(await page.locator('.soap-timeline tbody tr').count(), 0);
  await page.locator('[data-action="clear-filters"]').click();
  await page.locator('#filter-to').fill('2026-10-01');
  assert.equal(await page.locator('.soap-timeline tbody th').textContent(), '2026-10-01');
  await page.locator('[data-action="clear-filters"]').click();
}
module.exports = { checkTimelinePage };
