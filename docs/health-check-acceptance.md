# Health Check · Save once, recover in a second browser

**12 December 2026 · Proposed acceptance test · Live run pending**

The live test passes if a second browser recovers all 18 answers with their original types, the original sheet still holds one response and account B sees none of account A’s data.

## What is ready

Dinis chose the existing `sovereign-web-platform` project and its branding for H18. Health Check needs its own OAuth client for the dedicated [site origin](https://health-check.template.sovereignweb.site/). [G17 v0.1.1](https://github.com/SovereignWebsite/Site__Tool__Google__Appdata/blob/0367c5c23f321c7822f7ec3a2b43a21a90df94ce/site/api/v0/v0.1/v0.1.1/manifest.json) is committed. The [template configuration](https://github.com/SovereignWebsite/Site__Template__Health-Check/blob/b759b1a0a023b9991edc16facd09ad39b6c8e14a/site/js/config.js) still selects demo mode and has an empty client ID. Reload clears demo history.

## Offline evidence

The [H14 test fixture](proof-h14/README.md) uses simulated Google services. Its seven Node tests passed. A second process restored all 18 encrypted synthetic answers, and retrying the same save left one row. The live test below still needs a configured client and two browsers.

## Before the run

- **Dinis and GCP · H9**

  Confirm the dedicated client, authorised origin, Drive and Sheets APIs and test accounts against the [21:19 UTC decision](https://github.com/SovereignWebsite/AgileCell__Product__Health-Check/blob/74fb6ead13bb52f56c8612d820ce302c1386f409/docs/google-client-setup.md). Leave the existing project branding in place.
- **Developer · H5 and H14**

  Pin G17 to the release manifest. Allow explicit sign-in and a read-only history view. The [current page](https://github.com/SovereignWebsite/Site__Template__Health-Check/blob/b759b1a0a023b9991edc16facd09ad39b6c8e14a/site/js/check-page.mjs) calls sign-in on load and opens the key only during Save. Keep demo mode independent of Google.
- **Tester**

  Use two clean browser profiles with sync off and two authorised, disposable accounts, A and B. Use only the built-in [synthetic Test Person 01](https://github.com/SovereignWebsite/Site__Template__Health-Check/blob/b759b1a0a023b9991edc16facd09ad39b6c8e14a/site/js/synthetic.mjs) with seed 2026. Stop if either account already has app data.

## Run and record

| Step | Action | Pass condition |
| --- | --- | --- |
| 1 · Consent | In browser 1, sign in as A. Fill the form, choose Save and cancel the Drive prompt. | Sign-in asks only for `openid email profile`. Save adds only `drive.appdata` and `drive.file`. Cancellation keeps the form and creates no files. |
| 2 · Save | Retry as A and grant access. Keep the generated recovery phrase privately for this run. | The app confirms one response. One sheet contains one data row below its header. A wrapped key and the sheet reference are available in app data. Record the response ID locally for comparison. |
| 3 · Recover | Close browser 1. In browser 2, sign in as A and open history. Grant Drive access when prompted. Try an incorrect phrase, then the correct one. Do not press Save. | The wrong phrase leaves the key and row untouched. The correct phrase restores the same sheet, response ID, timestamp and 18 typed answers. Row count stays at one. |
| 4 · Separate accounts | Sign out. Sign in as B in browser 2 and open history. In a fresh attempt, start as A and select B at the Drive prompt if offered. | No A data remains on screen or in exports. A change of account during consent stops the operation before any file access. Signing back in as A recovers the original response. |
| 5 · Retry offline | In the developer test double, simulate an expired grant and a lost reply after a successful append. Retry the same logical save. | The app asks for authorisation again when needed. After checking the response ID it reports one saved response, with no duplicate row. |

## What to compare

[H15](https://github.com/SovereignWebsite/AgileCell__Product__Health-Check/blob/74fb6ead13bb52f56c8612d820ce302c1386f409/backlog.json) is open. The [question set](https://github.com/SovereignWebsite/Site__Template__Health-Check/blob/b759b1a0a023b9991edc16facd09ad39b6c8e14a/site/data/questions.json) flags alcohol, smoking, stress and mood for encryption. Check the raw sheet against the policy selected for the build. Record how many answer cells contain ciphertext and verify that the privacy notice matches. Continue to use synthetic data only.

[G17 Sheets](https://github.com/SovereignWebsite/Site__Tool__Google__Appdata/blob/0367c5c23f321c7822f7ec3a2b43a21a90df94ce/api-src/sheets.mjs) returns strings and generates a fresh internal `_row` on append. Keep a stable application response ID across retries. Compare parsed numbers, scales, booleans and choices with the original fixture, including false and zero when present.

**Evidence**

Record UTC time, build revision, browser versions, step outcomes, answer match count, row counts before and after recovery, and cleanup status. Keep identifiers, credentials, recovery phrases, screenshots of accounts and raw exports out of the report. Remove only this run’s files, discard the test phrase and sign out. Report the live browser result separately from offline tests.

[G2, G3 and G22](https://github.com/SovereignWebsite/AgileCell__Platform__Google/blob/3232a3b92e12751d3bdaa7fb6f1cf63926da271a/backlog.json) remain separate. G2 and G3 test data visibility between OAuth clients. G22 is still open in this snapshot. The [scan record](https://github.com/SovereignWebsite/Site__Platform__Semgrep/blob/afc61fba462df7f6dd5f7e7268bebf5a69d914af/case-studies/google-cell/README.md) reports the fix in v0.1.1.
