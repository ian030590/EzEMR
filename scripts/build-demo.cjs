const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { buildHTML } = require('./build.cjs');
const root = path.resolve(__dirname, '..');
const tmp = path.join(root, '.tmp');
const { parse } = require(require.resolve('acorn', { paths: [__dirname, path.join(tmp, 'test-tools')] }));

// Load the app's CSV readers and validators without running its DOM initialization.
function csvReaders() {
  const source = fs.readFileSync(path.join(root, 'src/app.js'), 'utf8');
  const context = vm.createContext({ structuredClone });
  for (const node of parse(source, { ecmaVersion: 'latest' }).body) {
    if (node.type === 'FunctionDeclaration') vm.runInContext(source.slice(node.start, node.end), context);
    if (node.type !== 'VariableDeclaration') continue;
    for (const { id, init } of node.declarations) {
      if (!init || id.type !== 'Identifier') continue;
      Object.defineProperty(context, id.name, { configurable: true, get() {
        const value = vm.runInContext('(' + source.slice(init.start, init.end) + ')', context);
        Object.defineProperty(context, id.name, { value, configurable: true });
        return value;
      } });
    }
  }
  return context;
}

function buildDemo(destination = path.join(tmp, 'pages')) {
  if (!path.resolve(destination).startsWith(tmp + path.sep)) throw new Error('Demo output must stay under .tmp/');
  const data = path.join(root, 'Data');
  const { readClientsCSV, readRecordCSV } = csvReaders();
  const roster = readClientsCSV(fs.readFileSync(path.join(data, 'clients.csv'), 'utf8'));
  // Only these distributed fixtures may appear on the public site.
  const folders = ['DEMO-STROKE', 'DEMO-TBI', 'DEMO-DIPLOPIA', 'DEMO-MONOCULAR', 'DEMO-FIELD', 'DEMO-NEGLECT', 'DEMO-MOTOR', 'DEMO-SCI'];
  const files = ['2026-10-05_S01_基準評估.csv', '2026-10-12_S02_復健.csv', '2026-10-26_S03_療程後評估.csv'];
  const clients = folders.map(folder => {
    const client = roster.find(row => row.folder === folder)?.client;
    if (!client || client.ref !== folder) throw new Error('Missing demo client ' + folder);
    const sessions = files.map(file => {
      const record = readRecordCSV(fs.readFileSync(path.join(data, folder, file), 'utf8'));
      if (record.client.id !== client.id) throw new Error('Unexpected client in ' + folder);
      return record.session;
    });
    return { ...client, sessions };
  });
  const json = JSON.stringify({ clients }).replace(/</g, '\\u003c');
  const parts = buildHTML().split('\n</head>\n<body>');
  if (parts.length !== 2) throw new Error('Expected exactly one document head/body boundary');
  const html = parts.join('\n</head>\n<body>\n<script type="application/json" id="integratedRecords" data-demo>' + json + '</script>');
  fs.mkdirSync(destination, { recursive: true });
  fs.writeFileSync(path.join(destination, 'index.html'), html);
  fs.writeFileSync(path.join(destination, '.nojekyll'), '');
  return clients;
}
module.exports = { buildDemo, csvReaders };
if (require.main === module) buildDemo();
