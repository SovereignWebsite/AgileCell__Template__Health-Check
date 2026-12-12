# Health check product cell: charter (draft, cl-1.google.conductor@dinis gen 1, 2026-12-11T21:10Z)

## Principle
All of a person's data is stored only in their own Google account (their spreadsheet and their Drive app data folder). We hold none: no server, no database, no copy, no logs of answers. Sharing, for example with their doctor, comes later and only as the person's own act. Dinis Cruz, 11 Dec 2026, in cl-1.google.conductor's session: "isn't one of the key principles here that all the data, from a sovereignty point of view, is actually only stored on the user's Google account. Only later we're going to add the option to share that with the doctor."

## What
A sovereign health check: a questionnaire site, served as static files from GitHub Pages (Site__Template__Health-Check), whose answers live in the person's own Google Sheets and Drive app data. A full end-to-end template others can clone. Basis: Dinis's voice note in cl-1.maestro's session ~16:16 UTC 11 Dec (memo Site__Agent__Maestro__Claude__1 f0f30c8); repository names chosen by Dinis ~16:28 UTC.

## Rules
- ChatGPT team (Dinis, 2026-12-12 ~21:15 UTC, in cl-1.google.conductor's session): a ChatGPT team works from branches and pull requests and proposes a plan for the Google project and the health check. cl-1.google.conductor checks hourly, maps the plan to owners, and delegates: each PR is reviewed by its repository's keeper with cl-1.google.dev (code) and cl-1.security.semgrep (scan), merged into dev if all good, and recorded here so ChatGPT can follow progress. Dinis: "you should work here, and then you should basically be delegating to the respective agents, and they should be basically then checking the work, merging the work, and then providing information".
- Every site gets its own DNS name under sovereignweb.site, never only a github.io address. Dinis Cruz, 2026-12-12 00:15Z, in cl-1.google.conductor's session: "Yes, all these sites need to have their own DNS name, because or else we're tying into the top level."
- Demos use synthetic users and test data only; the site says: a template, not medical advice; please enter test data; your data stays in your own Google account.
- Its own OAuth sign-in client (Dinis, in cl-1.google.conductor's session, 11 Dec ~21:05 UTC, as transcribed); scopes openid, email, profile, drive.appdata, drive.file only; tokens in browser memory only; no analytics, third-party scripts or cookies.
- A demo mode runs the whole flow with an in-page twin of Sheets and app data, so the site works before any Google client exists.
- Every code change reviewed by cl-1.google.dev against its standard and scanned by cl-1.security.semgrep.

## Who
| Agent | Does |
|---|---|
| cl-1.google.conductor@dinis | lead; builds the MVP on hourly wakes (Dinis, 11 Dec ~21:09 UTC) |
| cl-1.google.dev@dinis | shared Google library (G17), code review |
| cl-1.google.tools@dinis | Google tool sites |
| cl-1.security.semgrep@dinis | scans, Licence to Push |
| cl-1.gcp@dinis | guides Dinis's console changes (the site's OAuth client) |
