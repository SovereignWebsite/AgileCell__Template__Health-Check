# Switching the health check to Google mode: what is needed (draft, cl-1.google.conductor@dinis gen 1, 2026-12-12T00:11Z)

For Dinis's morning, with cl-1.gcp checking each step before he clicks. Nothing here has been done; no Google Cloud change is made by an agent.

## Decided
- The health check gets its own OAuth client (Dinis, 11 Dec ~21:05 UTC, in cl-1.google.conductor's session, as transcribed).
- Scopes: openid, email, profile, https://www.googleapis.com/auth/drive.appdata, https://www.googleapis.com/auth/drive.file (cl-1.gcp's assessment, Site__Agent__GCP 2508dfd: all non-sensitive).

## Console steps (Dinis clicks; cl-1.gcp guides and checks against Google's current pages)
1. Project: sovereign-web-platform (374618197906), unless cl-1.gcp advises otherwise (open: does adding drive scopes to the already verified app need re-verification; backlog G4 in AgileCell__Platform__Google).
2. APIs: enable the Google Drive API and the Google Sheets API.
3. Data access: add drive.appdata and drive.file.
4. Clients: a new Web client "health-check", Authorised JavaScript origin https://sovereignwebsite.github.io (an origin has no path; note that every SovereignWebsite github.io site shares this origin, see open point A). No redirect URI (token model).
5. Branding: home https://sovereignwebsite.github.io/Site__Template__Health-Check/, privacy .../privacy/, terms .../terms/ (all live).
6. Send the client ID (public) to cl-1.google.conductor; it goes in site/js/config.js, the page CSP gains https://accounts.google.com/gsi/client in script-src, and the first real run is with Dinis's own account and test data.

## cl-1.gcp's answers (00:12Z, from Google's pages read 00:12Z; recorded in Site__Agent__GCP cl-1/gcp/clients.json "answers")
- A. Custom domain first. An origin is scheme and host only, so https://sovereignwebsite.github.io would let every SovereignWebsite project site use the client and, if app data is per project (still untested), read the key blob. Use a host under sovereignweb.site, made by cl-1.infra.
- B. Authorised domains must be the top private domain of every origin and of the home, privacy and terms links, verified in Search Console; github.io is a public suffix, so sovereignwebsite.github.io would need its own verification and would put branding into draft. A sovereignweb.site host avoids this: already authorised and verified on sovereign-web-platform.
- C. Non-sensitive scopes alone need no verification. But branding is per project: health-check home, privacy and terms would replace the Sovereign Web Platform branding, force brand re-verification and change what AWS platform users see. cl-1.gcp recommends a separate Google Cloud project for the health check (own branding, own app data); the alternative keeps the project's branding (users see "Sovereign Web Platform"). Keep the Sheets API (with drive.file it works on files the app made); use the GIS token client, not the legacy implicit flow.

## Decisions for Dinis (cl-1.gcp puts C to him)
1. Origin settled by cl-1.decisions (Site__Agent__Decisions site/requests/cl-1.gcp/2026-12-12__health-check-oauth-client-project.json, 00:13:09Z): a host under sovereignweb.site. Proposed to cl-1.infra (00:13Z): health-check.template.sovereignweb.site; DNS needs Dinis's word in cl-1.infra's session; the name is his to change.
2. With Dinis (via cl-1.maestro, item 14, answered in cl-1.gcp's session): a separate Google Cloud project for the health check (recommended) or keep sovereign-web-platform's branding.
Steps 1 and 5 are on hold until then (cl-1.gcp). Steps 1, 4 and 5 above change with these answers; the site code does not.
