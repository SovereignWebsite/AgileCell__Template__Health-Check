// Offline integration experiment, separate from the live template and its store.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { questions, version } from './integrity.mjs';

const g = await import('./vendor/g17/index.mjs');
const { fixture } = await import('./fixture.mjs');
const { response, open, fakeGoogle, recovery } = fixture(questions, assert);
assert.equal(g.VERSION, version);

for (const count of [4, 18]) {
  test('Fresh session restores all 18 typed answers with ' + count + ' encrypted answer cells', async () => {
    const mock = fakeGoogle(), wrapper = recovery(), all = count === 18;
    const first = mock.browser('A');
    const store = await open(first, wrapper, all, true);
    assert.equal(await store.save(response), 1);
    await first.signOut();
    assert.equal(first.isSignedIn(), false);
    const { rows, record } = mock.accounts.get('A');
    assert.equal(rows.length, 2);
    assert.equal(rows[1].slice(4).filter(g.isEncryptedCell).length, count);
    assert.equal(rows[1].slice(1, 4).every(g.isEncryptedCell), true);
    assert.equal(JSON.stringify(record).includes(wrapper.phrase), false);
    const fresh = await open(mock.browser('A'), wrapper, all);
    assert.deepEqual(await fresh.read(), [response]);
  });
}

test('Wrong generated phrase is rejected without storage writes', async () => {
  const mock = fakeGoogle();
  await (await open(mock.browser('A'), recovery(), true, true)).save(response);
  mock.calls.length = 0;
  await assert.rejects(open(mock.browser('A'), recovery(), true), /could not unlock/);
  assert.ok(mock.calls.every(([, method]) => method === 'GET'));
});

test('Another mock account has no saved record and recovery creates no empty sheet', async () => {
  const mock = fakeGoogle(), wrapper = recovery();
  await (await open(mock.browser('A'), wrapper, true, true)).save(response);
  assert.equal(await open(mock.browser('B'), wrapper, true), null);
  assert.equal(mock.accounts.get('B').sheet, undefined);
});

test('Adapter stops a change of account at Drive consent before any storage call', async () => {
  const mock = fakeGoogle(), session = mock.browser('A', 'B');
  await assert.rejects(open(session, recovery(), true, true), /Account changed/);
  assert.equal(session.isSignedIn(), false);
  assert.deepEqual(mock.calls, []);
});

test('A sequential retry after a lost append reply recovers the existing response', async () => {
  const mock = fakeGoogle(), wrapper = recovery();
  const store = await open(mock.browser('A'), wrapper, true, true);
  mock.accounts.get('A').loseReply = true;
  await assert.rejects(store.save(response), /Simulated lost reply/);
  const fresh = await open(mock.browser('A'), wrapper, true);
  assert.equal(await fresh.save(response), 0);
  assert.deepEqual(await fresh.read(), [response]);
  assert.equal(mock.accounts.get('A').rows.length, 2);
});

test('AD-1 regression check rejects invalid stored phrase settings before recovery', async () => {
  const wrapper = recovery();
  const { blob } = await g.newUserKey([wrapper]);
  const entry = blob.wrapped[0];
  for (const count of [g.PBKDF2_MIN - 1, g.PBKDF2_MIN + 0.5, g.PBKDF2_MAX + 1]) {
    const copy = { ...blob, wrapped: [{ ...entry, iterations: count }] };
    await assert.rejects(g.openUserKey(copy, wrapper), /iteration count out of bounds/);
  }
  const other = { ...blob, wrapped: [{ ...entry, kdf: 'unrecognised' }] };
  await assert.rejects(g.openUserKey(other, wrapper), /key derivation not supported/);
});
