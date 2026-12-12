// Offline integration experiment, separate from the live template and its store.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

globalThis.fetch = () => { throw Error('Unexpected network call'); };
const read = path => readFileSync(new URL('./vendor/' + path, import.meta.url));
const hash = (bytes, algo = 'sha256', format = 'hex') => createHash(algo).update(bytes).digest(format);
const json = path => JSON.parse(read(path));

// Pin the manifest separately, then verify all release files before importing any module.
const pins = JSON.parse(readFileSync(new URL('./pins.json', import.meta.url)));
for (const [path, digest] of Object.entries(pins)) assert.equal(hash(read(path)), digest, path);
const manifest = json('g17/manifest.json');
assert.equal(manifest.version, 'v0.1.1');
assert.equal(manifest.files.length, 9);
for (const file of manifest.files) {
  const bytes = read('g17/' + file.path);
  assert.equal(bytes.length, file.size, file.path);
  assert.equal(hash(bytes), file.sha256, file.path);
  assert.equal('sha384-' + hash(bytes, 'sha384', 'base64'), file.integrity, file.path);
}

export const { questions } = json('template/site/data/questions.json');
export const version = manifest.version;
