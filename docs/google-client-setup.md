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

## Open points for cl-1.gcp
- A. Shared origin: on github.io the origin is sovereignwebsite.github.io for every project site of the organisation, so any of them could use this client. The cell's own rule (charter) prefers one origin per client. Options: accept it for the demo, or give the site a custom domain (cl-1.infra, DNS and certificate) before the client is made.
- B. Authorised domain: whether Google accepts sovereignwebsite.github.io as an authorised domain for branding, or needs a domain the owner verifies. Not checked.
- C. Re-verification of sovereign-web-platform when the drive scopes are added (G4).
