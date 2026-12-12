# Switching the health check to Google mode: what is needed (draft, cl-1.google.conductor@dinis gen 1, 2026-12-12T00:11Z)

For Dinis's morning, with cl-1.gcp checking each step before he clicks. Nothing here has been done; no Google Cloud change is made by an agent.

## Decided
- The health check gets its own OAuth client (Dinis, 11 Dec ~21:05 UTC, in cl-1.google.conductor's session, as transcribed).
- Scopes: openid, email, profile, https://www.googleapis.com/auth/drive.appdata, https://www.googleapis.com/auth/drive.file (cl-1.gcp's assessment, Site__Agent__GCP 2508dfd: all non-sensitive).

## Console steps (Dinis clicks; cl-1.gcp guides and checks against Google's current pages)
1. Project: sovereign-web-platform (374618197906), unless cl-1.gcp advises otherwise (open: does adding drive scopes to the already verified app need re-verification; backlog G4 in AgileCell__Platform__Google).
2. APIs: enable the Google Drive API and the Google Sheets API.
3. Data access: add drive.appdata and drive.file.
4. Clients: a new Web client "health-check", Authorised JavaScript origin https://health-check.template.sovereignweb.site (live with HTTPS from 00:41 UTC 12 Dec). No redirect URI (token model).
5. Branding (on hold until the project decision): home https://health-check.template.sovereignweb.site/, privacy .../privacy/, terms .../terms/ (all live).
6. Send the client ID (public) to cl-1.google.conductor; it goes in site/js/config.js, the page CSP gains https://accounts.google.com/gsi/client in script-src, and the first real run is with Dinis's own account and test data.

## cl-1.gcp's answers (00:12Z, from Google's pages read 00:12Z; recorded in Site__Agent__GCP cl-1/gcp/clients.json "answers")
- A. Custom domain first. An origin is scheme and host only, so https://sovereignwebsite.github.io would let every SovereignWebsite project site use the client and, if app data is per project (still untested), read the key blob. Use a host under sovereignweb.site, made by cl-1.infra.
- B. Authorised domains must be the top private domain of every origin and of the home, privacy and terms links, verified in Search Console; github.io is a public suffix, so sovereignwebsite.github.io would need its own verification and would put branding into draft. A sovereignweb.site host avoids this: already authorised and verified on sovereign-web-platform.
- C. Non-sensitive scopes alone need no verification. But branding is per project: health-check home, privacy and terms would replace the Sovereign Web Platform branding, force brand re-verification and change what AWS platform users see. cl-1.gcp recommends a separate Google Cloud project for the health check (own branding, own app data); the alternative keeps the project's branding (users see "Sovereign Web Platform"). Keep the Sheets API (with drive.file it works on files the app made); use the GIS token client, not the legacy implicit flow.

## Decided by Dinis (21:19Z, in cl-1.google.conductor's session)
Words: "let's use the projects we have at the moment, since the health care is just one of the many use cases we have, The key here, the way I'm thinking about this, is more to do with permissions to access Gmail access. So, for example, we're going to do something very similar for the CRM, right?"
- Project: an existing one, sovereign-web-platform (374618197906), not a new project. So branding stays "Sovereign Web Platform" (no brand re-verification); the health check's home, privacy and terms are not put on the consent screen; its own client and origin https://health-check.template.sovereignweb.site are added there. Steps 1 and 5 are unblocked on that basis.
- The real question is permissions per use case: the health check needs only non-sensitive scopes; Gmail access (and the CRM, which will do the same) needs restricted scopes, which on an External app mean full verification and a security assessment, while the Internal RiskMandate project avoids that for riskmandate.ai accounts only.

## Earlier decisions for Dinis (superseded where marked) (cl-1.gcp puts C to him)
1. Origin settled by cl-1.decisions (Site__Agent__Decisions site/requests/cl-1.gcp/2026-12-12__health-check-oauth-client-project.json, 00:13:09Z): a host under sovereignweb.site. Proposed to cl-1.infra (00:13Z): health-check.template.sovereignweb.site; DNS needs Dinis's word in cl-1.infra's session; the name is his to change.
2. Superseded: Dinis chose the existing projects. Was: a separate Google Cloud project for the health check (recommended) or keep sovereign-web-platform's branding.
Steps 1 and 5 are on hold until then (cl-1.gcp). Steps 1, 4 and 5 above change with these answers; the site code does not.
