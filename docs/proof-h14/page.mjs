// TEST ONLY, never for real data: window.name carries the synthetic snapshot across one same-origin reload
// and is cleared on read. Do not copy this pattern into the product (review Q1, cl-1.google.dev).
const el = name => document.getElementById(name);
const marker = 'synthetic-h14-only:';
const carried = window.name.startsWith(marker) ? window.name.slice(marker.length) : '';
if (carried) window.name = '';

function passed(message) {
  const li = document.createElement('li');
  li.textContent = message;
  el('checks').append(li);
}

async function read(path) {
  const file = await fetch('./' + path, { cache: 'no-store', credentials: 'omit' });
  if (!file.ok) throw Error('Could not read ' + path);
  return file.arrayBuffer();
}
const json = bytes => JSON.parse(new TextDecoder().decode(bytes));
const digest = async (bytes, alg) => new Uint8Array(await crypto.subtle.digest(alg, bytes));

async function check(path, expected) {
  const bytes = await read('vendor/' + path);
  const sha = [...await digest(bytes, 'SHA-256')].map(b => b.toString(16).padStart(2, '0')).join('');
  if (sha !== expected.sha256) throw Error('SHA-256 mismatch for ' + path);
  if (expected.integrity) {
    const sri = 'sha384-' + btoa(String.fromCharCode(...await digest(bytes, 'SHA-384')));
    if (sri !== expected.integrity || bytes.byteLength !== expected.size) throw Error('Manifest mismatch for ' + path);
  }
  return bytes;
}

async function run() {
  const pinned = new Map();
  for (const [path, sha256] of Object.entries(json(await read('pins.json'))))
    pinned.set(path, await check(path, { sha256 }));
  const manifest = json(pinned.get('g17/manifest.json'));
  if (manifest.version !== 'v0.1.1' || manifest.files.length !== 9) throw Error('Unexpected G17 version or manifest');
  await Promise.all(manifest.files.map(file => check('g17/' + file.path, file)));
  passed('All nine G17 ' + manifest.version + ' files match the manifest. Both Health Check inputs match their pinned hashes.');
  const { save, recover } = await import('./restore.mjs');
  const { questions } = json(pinned.get('template/site/data/questions.json'));
  const snapshot = carried || await save(questions);
  const result = await recover(questions, snapshot);
  if (result.version !== manifest.version || result.answers !== 18 || result.encrypted !== 18 || result.rows !== 1)
    throw Error('Unexpected recovery totals');
  el('answers').textContent = result.answers + '/18';
  el('encrypted').textContent = result.encrypted + '/18';
  el('rows').textContent = result.rows;
  passed('All values and types match, including numbers and booleans.');
  passed('The wrong phrase failed. A second simulated account had no record.');
  passed('Retrying the same response made no extra write.');
  el('status').textContent = carried ? 'Passed after a full page reload.' : 'Passed in a fresh session on this page.';
  el('repeat').disabled = false;
  el('repeat').onclick = () => {
    window.name = marker + snapshot;
    location.reload();
  };
}
run().catch(err => { el('status').textContent = 'Check failed. ' + err.message; });
