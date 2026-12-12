// Shared by the Node tests and isolated runtime checks. Only synthetic inputs.
import * as g from './vendor/g17/index.mjs';
import { syntheticUsers } from './vendor/template/site/js/synthetic.mjs';

export function fixture(questions, assert) {
  const [{ response }] = syntheticUsers(questions, 1, 2026);
  const filename = 'health-check-offline-v1.json';
  const recovery = () => ({ kind: 'phrase', phrase: g.generateRecoveryPhrase() });
  const profile = 'https://www.googleapis.com/oauth2/v3/userinfo';
  assert.equal(questions.length, 18);
  assert.equal(Object.keys(response.answers).length, 18);

  // This double explicitly models separate accounts. It says nothing about project or client isolation.
  function fakeGoogle() {
    const accounts = new Map();
    const calls = [];
    function browser(initial, onGrant = initial) {
      let subject;
      const gis = {
        initTokenClient({ scope, callback, include_granted_scopes }) {
          assert.equal(include_granted_scopes, false);
          const drive = scope.includes(g.SCOPES.file);
          assert.deepEqual(scope.split(' '), drive ? Object.values(g.SCOPES) : g.SIGN_IN_SCOPES);
          return { requestAccessToken() {
            subject = drive ? onGrant : initial;
            callback({ scope, access_token: 'fixture-' + subject, expires_in: 3600 });
          } };
        },
      };
      async function fetch(url, { headers, method = 'GET', body, credentials }) {
        assert.equal(headers.get('authorization'), 'Bearer fixture-' + subject);
        assert.equal(credentials, 'omit');
        if (url === profile) return Response.json({ sub: subject });
        calls.push([subject, method, new URL(url).pathname]);
        if (!accounts.has(subject)) accounts.set(subject, { rows: [] });
        const account = accounts.get(subject);
        const { origin, pathname, searchParams } = new URL(url);
        if (origin === 'https://www.googleapis.com') {
          if (method === 'GET' && pathname === '/drive/v3/files') {
            assert.equal(searchParams.get('spaces'), 'appDataFolder');
            assert.equal(searchParams.get('q'), "name = '" + filename + "' and trashed = false");
            return Response.json({ files: account.record ? [{ id: 'record', name: filename }] : [] });
          }
          if (method === 'POST' && pathname === '/upload/drive/v3/files') {
            const boundary = headers.get('content-type').split('boundary=')[1];
            const [meta, data] = body.split('--' + boundary).slice(1, 3)
              .map(part => JSON.parse(part.split('\r\n\r\n')[1]));
            assert.equal(meta.name, filename);
            assert.deepEqual(meta.parents, ['appDataFolder']);
            assert.equal(account.record, undefined);
            account.record = data;
            return Response.json({ id: 'record', name: filename });
          }
          if (method === 'GET' && pathname === '/drive/v3/files/record' && searchParams.get('alt') === 'media')
            return Response.json(account.record);
        }
        if (origin === 'https://sheets.googleapis.com') {
          const base = '/v4/spreadsheets';
          if (method === 'POST' && pathname === base) {
            assert.equal(account.sheet, undefined);
            account.sheet = crypto.randomUUID();
            return Response.json({ spreadsheetId: account.sheet });
          }
          const table = base + '/' + account.sheet + '/values/data';
          if (method === 'GET' && pathname === table + '!1:1') return Response.json({ values: account.rows.slice(0, 1) });
          if (method === 'POST' && pathname === table + '!A1:append') {
            assert.equal(searchParams.get('valueInputOption'), 'RAW');
            account.rows.push(...JSON.parse(body).values);
            if (account.loseReply) {
              account.loseReply = false;
              throw Error('Simulated lost reply');
            }
            return Response.json({});
          }
          if (method === 'GET' && pathname === table) {
            assert.equal(searchParams.get('valueRenderOption'), 'UNFORMATTED_VALUE');
            return Response.json({ values: account.rows });
          }
        }
        assert.fail('Unmodelled request ' + method + ' ' + pathname);
      }
      return g.createSession({ clientId: 'offline-only', env: { gis, fetch } });
    }
    return { accounts, calls, browser };
  }

  // Candidate adapter behaviour. G17 negotiates scopes but does not compare account IDs.
  async function connect(session) {
    const subject = async () => {
      const result = await session.fetch(profile);
      const sub = result.ok && (await result.json()).sub;
      if (!sub) throw Error('Missing account');
      return sub;
    };
    await session.signIn();
    assert.equal(session.has('file'), false);
    const signedIn = await subject();
    await session.grant(['appdata', 'file']);
    if (await subject() !== signedIn) {
      await session.signOut();
      throw Error('Account changed');
    }
    return g.createAppData(session);
  }

  // Keep a stable response ID separate from G17's random _row. JSON preserves booleans and numbers.
  const columns = all => [
    ...['id', 'savedAt', 'label'].map(name => ({ name, confidential: true })),
    ...questions.map(q => ({ name: q.id, confidential: all || q.confidential })),
  ];
  function encode({ id, savedAt, label, answers }) {
    return { id, savedAt, label, ...Object.fromEntries(questions.map(q => [q.id, JSON.stringify(answers[q.id])])) };
  }
  function decode(row) {
    const { id, savedAt, label } = row;
    const answers = Object.fromEntries(questions.map(q => [q.id, JSON.parse(row[q.id])]));
    return { id, savedAt, label, answers };
  }

  async function open(session, wrapper, all, initialise = false) {
    const drive = await connect(session);
    const record = await drive.read(filename);
    if (!record && !initialise) return null;
    const { keys, blob } = record ? { keys: await g.openUserKey(record.blob, wrapper) } : await g.newUserKey([wrapper]);
    assert.equal(keys.privateKey.extractable, false);
    const sheets = g.createSheets(session, { columnKey: await g.columnKey(keys) });
    const expected = columns(all);
    const id = record?.id ?? (await sheets.create('Synthetic test', expected)).id;
    if (!record) await drive.write(filename, { id, blob });
    assert.deepEqual(await sheets.columns(id), expected);
    return {
      read: async () => (await sheets.read(id)).map(decode),
      async save(item) {
        const previous = (await sheets.read(id)).find(row => row.id === item.id);
        if (previous) {
          assert.deepEqual(decode(previous), item);
          return 0;
        }
        return sheets.append(id, [encode(item)]);
      },
    };
  }

  return { fakeGoogle, open, recovery, response };
}
