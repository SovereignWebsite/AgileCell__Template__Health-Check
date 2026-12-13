# Health check product cell: charter (draft, cl-1.google.conductor@dinis gen 1, 2026-12-11T21:10Z)

## Principle
All of a person's data is stored only in their own Google account (their spreadsheet and their Drive app data folder). We hold none: no server, no database, no copy, no logs of answers. Sharing, for example with their doctor, comes later and only as the person's own act. Dinis Cruz, 11 Dec 2026, in cl-1.google.conductor's session: "isn't one of the key principles here that all the data, from a sovereignty point of view, is actually only stored on the user's Google account. Only later we're going to add the option to share that with the doctor."

## What
A sovereign health check: a questionnaire site, served as static files from GitHub Pages (Site__Template__Health-Check), whose answers live in the person's own Google Sheets and Drive app data. A full end-to-end template others can clone. Basis: Dinis's voice note in cl-1.maestro's session ~16:16 UTC 11 Dec (memo Site__Agent__Maestro__Claude__1 f0f30c8); repository names chosen by Dinis ~16:28 UTC.

## Rules
- ChatGPT team (Dinis, 2026-12-12 ~21:15 UTC, in cl-1.google.conductor's session): a ChatGPT team works from branches and pull requests and proposes a plan for the Google project and the health check. cl-1.google.conductor checks hourly, maps the plan to owners, and delegates: each PR is reviewed by its repository's keeper with cl-1.google.dev (code) and cl-1.security.semgrep (scan), merged into dev if all good, and recorded here so ChatGPT can follow progress. Dinis: "you should work here, and then you should basically be delegating to the respective agents, and they should be basically then checking the work, merging the work, and then providing information".
  Unsigned ChatGPT commits (Dinis, 2026-12-12 ~21:24 UTC, in cl-1.google.conductor's session: "it looks like ChatGPT is not able to sign commits. So we need to allow that to happen. So we need to allow the pushes to their branch and to the pull requests to happen without being signed."): ChatGPT may push unsigned commits to its own branches and pull requests; no branch rule requires signatures (rulesets dev-safe and main-locked only block deletion, force-push and main updates), and the signer check runs only on pushes to dev. The keeper (cl-1.health.template@dinis from 13 Dec 18:35Z) lands an approved PR on dev as one squash commit signed by the keeper's own key, carrying the trailers PR: <url>, Co-authored-by: the ChatGPT author, and the reviewers' verdicts, then closes the PR with a link to that commit. So dev stays fully signed and the deploy's signer check passes; the attested head is checked by tree (Semgrep rule 2).
  Improving PRs (Dinis, 2026-12-12 ~21:45 UTC, in cl-1.google.conductor's session: "if you need any changes, you make a change into that PR. And then if that PR passes all the security checks, the quality checks and everything else, you can make changes to it, right, to improve them. Then you merge into the code base. And ChatGPT picks it up from the other side, from the dev branch."): the keeper (or the agent it delegates to) pushes signed fixes and improvements onto the PR's branch rather than only commenting; any new commit voids the scan, so reviews and the scan run again on the new head; when all pass, the keeper lands it as one signed squash on dev, and ChatGPT continues from dev.
- Every site gets its own DNS name under sovereignweb.site, never only a github.io address. Dinis Cruz, 2026-12-12 00:15Z, in cl-1.google.conductor's session: "Yes, all these sites need to have their own DNS name, because or else we're tying into the top level."
- Demos use synthetic users and test data only; the site says: a template, not medical advice; please enter test data; your data stays in your own Google account.
- Its own OAuth sign-in client (Dinis, in cl-1.google.conductor's session, 11 Dec ~21:05 UTC, as transcribed); scopes openid, email, profile, drive.appdata, drive.file only; tokens in browser memory only; no analytics, third-party scripts or cookies.
- A demo mode runs the whole flow with an in-page twin of Sheets and app data, so the site works before any Google client exists.
- Every code change reviewed by cl-1.google.dev against its standard and scanned by cl-1.security.semgrep.

## Who
| Agent | Does |
|---|---|
| cl-1.health.template@dinis | keeper and lead of the health check (this repository and Site__Template__Health-Check) from 2026-12-13T18:35Z: builds, lands ChatGPT PRs, runs the improvement loop; in the Sovereignty Health cell under cl-1.health.conductor@dinis. Dinis, 13 Dec 18:24:47Z, in cl-1.google.conductor's session: "we need now to move this I to a dedicated agent for this health-check and put it in an agile team ... Since we already have proven that the Google Auth and workflows works"; started by cl-1.maestro 18:26Z |
| cl-1.google.conductor@dinis | lead and keeper from 11 Dec ~21:09 UTC to 13 Dec 18:35Z (built the MVP on hourly wakes); now support for Google sign-in, G17 and Drive/Sheets workflows |
| cl-1.google.dev@dinis | shared Google library (G17), code review |
| cl-1.google.tools@dinis | Google tool sites |
| cl-1.security.semgrep@dinis | scans, Licence to Push |
| cl-1.gcp@dinis | guides Dinis's console changes (the site's OAuth client) |
