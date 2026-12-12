# H14 · Health Check recovery with G17

G17 v0.1.1 passed seven tests under Node 24.24.0. A second run in two separate Node processes restored **18 of 18** synthetic answers and kept **one row** after a retry. The original six tests also passed against [v0.1.0](https://github.com/SovereignWebsite/Site__Tool__Google__Appdata/tree/2edb488de8fdc653f281b4ebe93e4f3f38eda1f2/site/api/v0/v0.1/v0.1.0). This bundle includes only v0.1.1, which adds the AD-1 fix.

The [two-browser acceptance plan](../health-check-acceptance.md) covers the separate live run. This experiment stays outside the published site.

## Run locally

Run the following from `docs/proof-h14/` using Node 24 and the included files. No package installation, Google client or live account is needed.

```sh
node --test h14.test.mjs
node process-check.mjs
```

For a browser check, run `python3 -m http.server 8050 --bind 127.0.0.1` from this folder, then open [the local test page](http://127.0.0.1:8050/). Wait for the first result and choose **Reload and recover**. Look for “Passed after a full page reload.” A tab reload clears the JavaScript session. This check exercises the same browser and origin twice.

The browser and process checks use a fixed public test phrase. The only data carried between runs is the synthetic sheet with encrypted values and the wrapped key record. The process test uses a pipe. The browser uses `window.name` for one same-origin reload and clears it immediately. This is a disposable test fixture. Never use it with real information.

## What the tests establish

| Experiment | Result |
| --- | --- |
| Match the four answer flags in the template | A fresh session recovered the original response, including all 18 values and their types. |
| Encrypt all 18 answers | The same round trip succeeded. The three application metadata cells were also encrypted in both experiments. |
| Try a different generated recovery phrase | G17 refused to open the key. The recovery attempt made no writes. |
| Try a second mock account | Its separate simulated store had no saved record. The adapter returned without creating a sheet. |
| Switch accounts between sign-in and Drive consent | The adapter compared the two simulated subjects, signed out and made zero storage calls. |
| Lose the reply after appending a row | A fresh session checked the stable response ID, recovered the row and skipped the duplicate append. |
| AD-1 regression | Invalid iteration counts and an unexpected key derivation label were rejected. |

G17 performs real WebCrypto operations and builds the requests. The identity service, profile, Drive and Sheets responses are in-memory doubles. Each session has its own token and receives JSON copies of stored records. The Node test replaces global fetch with a function that throws. All Google calls use the injected double. No real account boundary, Google Cloud project, second browser or passkey was tested.

## Before adapting the site

- Decide the answer policy separately. The all-encrypted test is a feasibility check. Sheet titles, column names, the generated row ID and storage metadata remain visible.
- Keep the existing demo independent. Its AES key and `enc2:` cells differ from G17's ECDH key pair and `enc:v1:` cells. G17 expects a generated recovery phrase or passkey PRF. A demo passphrase cannot be assumed to work.
- G17 grants scopes without comparing subjects. The example adds that check before storage access. A real implementation also needs explicit user actions, expiry and cancellation handling, and cleanup after errors.
- G17 converts cell values to strings and generates a new `_row` for every append. The example JSON-encodes answers, checks the column layout and stores a stable response ID. Its read-before-retry check covers a single writer after a simulated write whose acknowledgement was lost. Concurrent writes and a failure between creating a sheet and saving its pointer remain untested.
- The example stores a wrapped key and sheet ID in `health-check-offline-v1.json`. Confirm the actual file namespace, recovery contract, and client visibility in the project before live use. Validate real browser recovery with synthetic data only.

## Reproduce the inputs

The test pins the manifest and both template inputs by SHA-256. Before importing modules, it checks the byte count, SHA-256 and SHA-384 integrity value of all nine files in the pinned manifest.

- [Appdata 0367c5c](https://github.com/SovereignWebsite/Site__Tool__Google__Appdata/tree/0367c5c23f321c7822f7ec3a2b43a21a90df94ce/site/api/v0/v0.1/v0.1.1) supplies `manifest.json` and each listed path under `vendor/g17/`.
- [Health Check b759b1a](https://github.com/SovereignWebsite/Site__Template__Health-Check/tree/b759b1a0a023b9991edc16facd09ad39b6c8e14a/site) supplies `site/data/questions.json` and `site/js/synthetic.mjs` under `vendor/template/`.

The shared adapter experiment is in `fixture.mjs`. The pinned inputs live under `vendor/`. No production files were changed.
