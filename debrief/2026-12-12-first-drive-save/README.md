# The first Google-backed save and what the screen left out

**12 December 2026 · Health Check · Development milestone**

The original check accepted 18 fictional answers, reported a successful save and showed one response in history. The most useful question came immediately afterwards. If the answers now live in my Google account, where can I see what was written?

That question changes the starting point for a returning user. They should be able to inspect the existing record before filling in another questionnaire.

## What the test showed

The homepage explained the storage model, but opened with an article. The interactive design was easier to find in the separate rehearsal.

![The original Health Check homepage with its test data warning and links to Check, Demo and How it works.](homepage.webp)

The tester chose Google mode, signed in and approved access to the app data folder and the specific Drive files the app uses. The original form reported a save. Its summary counted 18 completed answers across five sections and four encrypted answers. The history averages cover only the 14 readable answers: the four confidential ones are stored encrypted and are not decrypted to build the history view.

![The original form reports a save, 18 answers and four confidential answers encrypted.](summary.webp)

History showed a single fictional response, a timestamp and export controls. The two flags in the table compare answers with this form's own ranges. They carry no clinical interpretation.

![One synthetic response in history, with local JSON and CSV export buttons.](history.webp)

This is evidence of the flow in one browser session. It does not establish recovery from a fresh browser or prove which cells Google returned. The account and consent screenshots were left out to protect the account and its authorisation details.

## Where to look in Drive

| Place | What belongs there | What the tester should see |
| --- | --- | --- |
| Google Sheets | A header and one row per saved check | The original form encrypts four answers. The newer visit encrypts all 18. Identifiers, labels and times remain readable. |
| Drive app data | A reference to the spreadsheet and the person's encryption key, wrapped with their passphrase or recovery phrase | The names and presence of the files. The key and passphrase stay out of the inspector. |
| Browser | Unlocked answers and local exports | A JSON or CSV preview generated from unlocked history. Neither format is a separate upload. |
| Shared report | A separate readable file, only after confirmation | Selected answers only. Removing access cannot recall copies already taken. |

## What changes next

Open the visit directly from the homepage. Keep the rehearsal separate from Google mode. After sign-in, offer access to existing data immediately, with a separate Drive permission step. Opening history must never create a row. Advanced mode should show the stored grid alongside a clear record of what the app read or wrote.

The [first visit implementation](https://github.com/SovereignWebsite/Site__Template__Health-Check/pull/1) shares storage with the original check. The [redesign and inspector PR](https://github.com/SovereignWebsite/Site__Template__Health-Check/pull/3) builds on that. These are implementation references, separate from the screenshots above.

## Follow-up on the deployed rehearsal

On 12 December we checked [the public rehearsal](https://health-check.template.sovereignweb.site/visit/) in Chrome on [v0.1.9, revision 02e9c29](https://github.com/SovereignWebsite/Site__Template__Health-Check/commit/02e9c299a3a6edea199863d12cba8567b8295d02). It recovered all 18 fictional answers after an encrypted save. We selected one answer, checked that the reader saw only that answer and removed access. The reader lost access and the original history still contained exactly one check.

This was a browser test of simulated storage and reader permissions. The Google-backed test above is a separate observation. The new inspector also passed offline tests on both row formats, including reading before unlock and opening a local export after unlock, without writing another row.

## Next proof for either team

1. Start a fresh browser profile. Use the same test account, grant Drive access and inspect the sheet before saving. Confirm the row count is unchanged.
2. Try an incorrect phrase. Then use the correct phrase and compare the recovered values with the original fictional answers. Check that opening history did not append a second row.
3. Save a new visit. Compare the four protected fields in the earlier row with all 18 protected fields in the new row. Compare local JSON and CSV previews with the unlocked values.
4. Grant a second controlled account access to a selected report and check that it cannot read the private sheet. Remove the grant and verify that the report no longer opens.

Record the tested revision, browser, counts and outcome here. Use the [acceptance plan](../../docs/health-check-acceptance.md) for the detailed checks. Keep live identifiers and secrets out of the evidence.

[All debriefs](../)
