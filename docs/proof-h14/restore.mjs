// Shared by the local verification page and fresh Node process test.
import * as g from './vendor/g17/index.mjs';
import { fixture } from './fixture.mjs';

const assert = {
  equal(a, b) { if (a !== b) throw Error('Unexpected value in the integration fixture'); },
  deepEqual(a, b) { this.equal(JSON.stringify(a), JSON.stringify(b)); },
  fail(reason) { throw Error(reason); },
};
// Public deterministic *test* input, never a credential. It is not in the storage snapshot.
const wrapper = { kind: 'phrase', phrase: 'OFFLINE-HEALTH-CHECK-SYNTHETIC-TEST-ONLY' };

export async function save(questions) {
  const { fakeGoogle, open, response } = fixture(questions, assert);
  const mock = fakeGoogle();
  const session = mock.browser('A');
  const store = await open(session, wrapper, true, true);
  assert.equal(await store.save(response), 1);
  await session.signOut();
  const { sheet, record, rows } = mock.accounts.get('A');
  assert.equal(rows.length, 2);
  assert.equal(rows[1].length, 22);
  assert.equal(rows[1].slice(1).every(g.isEncryptedCell), true);
  // Only synthetic Sheets rows, sheet ID and the wrapped key record cross the boundary.
  return JSON.stringify({ sheet, record, rows });
}

export async function recover(questions, state) {
  const { fakeGoogle, open, response, recovery } = fixture(questions, assert);
  const mock = fakeGoogle();
  const stored = JSON.parse(state);
  const wrap = stored.record.blob.wrapped[0];
  assert.equal(wrap.kdf, 'PBKDF2-SHA256');
  assert.equal(wrap.iterations, g.PBKDF2_ITERATIONS);
  mock.accounts.set('A', stored);
  const other = await open(mock.browser('B'), wrapper, true);
  assert.equal(other, null);
  let refused = false;
  try { await open(mock.browser('A'), recovery(), true); }
  catch (err) { refused = /could not unlock/.test(err.message); }
  assert.equal(refused, true);
  const session = mock.browser('A');
  const reopened = await open(session, wrapper, true);
  const results = await reopened.read();
  assert.deepEqual(results, [response]);
  assert.equal(await reopened.save(response), 0);
  await session.signOut();
  assert.equal(mock.calls.every(([, method]) => method === 'GET'), true);
  assert.equal(stored.rows.length, 2);
  return {
    answers: Object.keys(results[0].answers).length,
    rows: stored.rows.length - 1,
    encrypted: stored.rows[1].slice(4).filter(g.isEncryptedCell).length,
    version: g.VERSION,
  };
}
