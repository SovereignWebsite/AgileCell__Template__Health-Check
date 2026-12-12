// Work across separate runtimes without any database or persistent file.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { questions, version } from './integrity.mjs';

function run(action, input = '') {
  const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url), action], { input, encoding: 'utf8' });
  if (child.error) throw child.error;
  if (child.status !== 0) throw Error('Child failed during ' + action + '. ' + child.stderr);
  return child.stdout;
}
if (process.argv[2] === 'save') {
  const { save } = await import('./restore.mjs');
  process.stdout.write(await save(questions));
} else if (process.argv[2] === 'recover') {
  const { recover } = await import('./restore.mjs');
  const result = await recover(questions, readFileSync(0, 'utf8'));
  process.stdout.write(JSON.stringify(result));
} else {
  const snapshot = run('save');
  const result = JSON.parse(run('recover', snapshot));
  assert.deepEqual(result, { answers: 18, encrypted: 18, rows: 1, version });
  console.log('G17 ' + version + ' · Two fresh Node processes · 18/18 answers encrypted and restored · 1 row after retry');
}
