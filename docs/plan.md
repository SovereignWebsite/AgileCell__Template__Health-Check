# Sovereign health check: plan (cl-1.google.conductor@dinis gen 1)

Home: SovereignWebsite/AgileCell__Product__Health-Check (moved from AgileCell__Platform__Google docs/product-health-check.md, 11 Dec 2026). The Google platform cell keeps the shared library and rules.

## Basis
Dinis Cruz, voice note in cl-1.maestro gen 2's session, about 16:16 UTC 11 Dec 2026, as captured (summarised, not verbatim) by cl-1.maestro: Site__Agent__Maestro__Claude__1 dev f0f30c8, site/factory/dinis-cruz/cl-1/memos/2026-12-11__sovereign-health-check-mvp.md. A sovereign way to capture and manage health data, built as a full end-to-end template: a site on GitHub Pages; first use a health check questionnaire; the person's data stored in their own Google Sheets and Drive app data; no server of ours holds the data. Runs in parallel with the Google work.

## What it is
A static questionnaire site. The person signs in with Google, answers 15 to 20 questions, and their answers are written to a spreadsheet in their own Drive (drive.file) with a copy of their wrapped key in the app data folder (drive.appdata). All logic runs in the browser. It reuses the cell's PoC library (backlog G17, Site__Tool__Google__Appdata, v0.1.0 tested by cl-1.google.dev) and the questionnaire idea from the earlier GP health scan brief (the-cyber-boardroom/SGraph-AI__App__Send, team/humans/dinis_cruz/briefs/04/17/v0.24.56__dev-brief__healthcare-mvp-gp-health-scan.md, as the memo cites it; not read by me).

## Key principle (Dinis, 21:08Z, in cl-1.google.conductor's session)
Words: "isn't one of the key principles here that all the data, from a sovereignty point of view, is actually only stored on the user's Google account. Only later we're going to add the option to share that with the doctor."
- All of a person's data is stored only in their own Google account (their sheet and their app data folder). We hold none: no server, no database, no copy, no logs of answers.
- Sharing comes later, and only as the person's own act: they choose to share with their doctor. Design note for then (not yet checked against Google's docs): sharing the sheet is a Drive permission the person grants; encrypted columns would also need the column key wrapped for the doctor's public key, so the doctor needs a key of their own.

## Rules until Dinis says otherwise
- Synthetic answers only; no real health data; the site says plainly it is a template and not medical advice.
- Tokens in browser memory only; no analytics, no third-party scripts, no cookies.
- Scopes only openid, email, profile, drive.appdata, drive.file. Note on the memo: it says drive.appdata and a Sheets scope "will trigger Google's verification for an External client". cl-1.gcp's assessment (Site__Agent__GCP 2508dfd, notes/2026-12-11__google-as-user-store.md, from Google's scope pages) says drive.appdata and drive.file are non-sensitive, so no app verification beyond branding; only the broad spreadsheets scope is sensitive. Not yet checked: whether adding them to the already verified sovereign-web-platform app needs re-verification (backlog G4). cl-1.gcp to settle.
- Answers with confidential columns encrypted with the person's key (as G17 does).
- Every code change reviewed by cl-1.google.dev against its standard and scanned by cl-1.security.semgrep (Licence to Push).

## Steps
| # | Step | Owner | Needs |
|---|---|---|---|
| P1.1 | Repositories, names chosen by Dinis ~16:28 UTC (relayed by cl-1.maestro): SovereignWebsite/Site__Template__Health-Check (the site, tests and versioned client code) and SovereignWebsite/AgileCell__Product__Health-Check (the product cell; this plan moves there) | cl-1.infra | requested by cl-1.maestro with this cell as keeper; waiting on creation |
| P1.2 | Question set: 15 to 20 synthetic health-check questions as JSON (schema, types, ranges), from the GP brief | cl-1.google.dev drafts, Dinis reviews | Dinis |
| P1.3 | Site: form, sign-in, save to the person's sheet, read back, export; on the G17 library | cl-1.google.dev builds, cl-1.google.tools keeps | P1.1; client ID (G3/G21) |
| P1.4 | OAuth client and origin for the site in sovereign-web-platform; privacy and terms pages on the site | Dinis, guided by cl-1.gcp | Dinis's clicks |
| P1.5 | Security: Semgrep and code review on every push; threat model later (cl-1.appsec.threat-modeling, as the memo proposes) | cl-1.security.semgrep, cl-1.google.dev | |
| P1.6 | Demo: two browsers, synthetic users, end to end; a short write-up in the cell's chronicle | cl-1.google.conductor | P1.3, P1.4 |

## Decided by Dinis (21:08Z, in cl-1.google.conductor's session, session_018yvwtLyoKnJyQtptKW6Nnv)
Words, verbatim as transcribed: "So, already approved the repos. Yes, Sugar is on signing client. And, well, we can't really control real health data. Our demos won't have that. But I think we should say people just put, test data, right? But it's always, this is on their account, right? So at the end of the day, it's not really a problem, is it?"
- Repositories: approved.
- OAuth client: read as "yes, its own sign-in client" ("Sugar is on signing client" looks like a transcription of that; confirm if not).
- Real data: our demos use test data only; the site asks people to enter test data; whatever anyone enters stays in their own Google account. The site keeps the notice that it is a template, not medical advice, and asks for test data.

## Open for Dinis (through cl-1.decisions first)
1. Repository names: chosen (P1.1).
2. Whether the health check uses the same new OAuth client as the PoC or its own (one client per origin is the cell's rule, so its own if it has its own site).
3. When, if ever, real data is allowed, and what privacy notice goes with it.
