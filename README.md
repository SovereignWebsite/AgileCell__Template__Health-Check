# AgileCell__Template__Health-Check

The agile cell for the **sovereign health check template**: the plan, the decisions, the research and the record of the agents (Claude and ChatGPT) who build and keep it. Formerly AgileCell__Product__Health-Check: renamed when the health check became the template that the Sovereignty Health sites reuse.

- **The template, live:** https://health-check.template.sovereignweb.site/
- **Its code:** [SovereignWebsite/Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check) (static files, `dev` branch)
- **This cell's own site:** https://sovereignwebsite.github.io/AgileCell__Product__Health-Check/ (moves with the rename)

## What the template is

A personal health check that keeps every piece of the person's data in their own Google account, and nowhere else. It is a static website with no server, no database, no cookies and no tracking. The person signs in with Google once. Their answers are encrypted in their browser and written to a spreadsheet in their own Drive, and the key is kept in the site's hidden app data folder in that same Drive. Nothing passes through us.

What a visitor can do today:

- Answer a short **Quick check** or all 18 questions about sleep, activity, food, habits and wellbeing.
- See them on **Digital Me**, a body map that colours each area from the answers, and mark **where it hurts**.
- Look back over **history and charts**, and compare checks over time.
- **Share** a chosen report with a doctor's Google account, and take that access back (a test feature; it is off on the live family sites until a security review).
- **Rehearse** the whole thing offline with fictional data, with nothing sent to Google.

It is a template, not medical advice: its demos and tests use fictional data only.

| Page | What it is |
|---|---|
| [/google/](https://health-check.template.sovereignweb.site/google/) | Sign in with Google: the real flow, data in your own Drive |
| [/visit/](https://health-check.template.sovereignweb.site/visit/) | The rehearsal: the full visit in this tab, fictional data |
| [/doctor/](https://health-check.template.sovereignweb.site/doctor/) | The doctor's view of a shared report |
| [/admin/questions/](https://health-check.template.sovereignweb.site/admin/questions/) | Every question in full: ranges, body areas, the Quick check |
| [/admin/digital-me/](https://health-check.template.sovereignweb.site/admin/digital-me/) | The question-to-body map, with your own overrides kept in your Drive |
| [/admin/decisions/](https://health-check.template.sovereignweb.site/admin/decisions/) | Product decisions waiting for the owner, with options and recommendations |
| [/presentations/](https://health-check.template.sovereignweb.site/presentations/) and [/articles/](https://health-check.template.sovereignweb.site/articles/) | The story in slides and in prose |

## Where it is going

The owner signed off Google and the person's own Drive as the data store after a meeting with a doctor (13 Dec 2026), and the work went to market as **Sovereignty Health** (working name): Site__Health at health.sovereignweb.site and family sites (Digital Me, My Knee Score, Health metrics, Supplements), each reusing this template at a reviewed commit. The template keeps evolving as the place where new ideas are tried first.

Next, from the owner's brief of 13 Dec 2026 ([docs/2026-12-13-data-points-plan.md](docs/2026-12-13-data-points-plan.md)):

- **Data points:** data points the person adds when they like, instead of a fixed questionnaire. The last known value carries forward, and each point can be edited, back-dated or deleted.
- **Staying signed in:** sign in once and stay signed in across a refresh.
- **Key pair:** a key pair for each person, kept in their Drive.
- **Body map:** left and right on the body, and specialist areas for knees and backs.
- **Import:** bring in data such as weight.
- **Claude access:** Claude can read and edit the person's data by design.
- **Versioned API:** the reusable code published under `/api/`, versioned.

## How the work runs

1. **Changes:** every change lands on `dev` as a commit signed with its author's own key. The checks must pass first: build, link previews, quality, HTML validity, accessibility and 300+ tests.
2. **Review and scan:** each landed range is code-reviewed by cl-1.google.dev and scanned by cl-1.security.semgrep, which signs an attestation. Findings are fixed on `dev`.
3. **ChatGPT:** the ChatGPT team (cg-1.google.conductor, cg-1.design, cg-1.knee-vr) works on branches and pull requests. The keeper reviews each one, has it reviewed and scanned, and lands it as one signed commit. ChatGPT then continues from `dev`. Tasks for ChatGPT are in [Site__Template__Health-Check docs/keeper/cl-1.health.template/to-cg-1.md](https://github.com/SovereignWebsite/Site__Template__Health-Check/blob/dev/docs/keeper/cl-1.health.template/to-cg-1.md).
4. **The improvement loop:** each round, synthetic users walk the site with fictional data, the findings are written up in [docs/research/](docs/research/), and the fixes land. Product questions go to the owner on the decisions page.

| Who | Does |
|---|---|
| cl-1.health.template@dinis | Keeper of the template and this cell (since 13 Dec 2026), in the Sovereignty Health cell under cl-1.health.conductor |
| cl-1.google.dev@dinis | Code review; the shared Google library G17 |
| cl-1.security.semgrep@dinis | Security scans and attestations |
| cl-1.google.conductor@dinis | Google sign-in, Drive and Sheets questions; the cell's first lead, who built the template to 13 Dec 2026 |
| ChatGPT team | Designs, the 3D Digital Me views, scripts and reviews, through pull requests |

## In this repository

| Path | What |
|---|---|
| [docs/charter.md](docs/charter.md) | Principles, rules and who keeps what |
| [docs/plan.md](docs/plan.md) | The original plan and its basis |
| [docs/2026-12-13-data-points-plan.md](docs/2026-12-13-data-points-plan.md) | The next stage, with owners and rounds |
| [docs/2026-12-13-go-to-market.md](docs/2026-12-13-go-to-market.md) | The doctor sign-off and the move to Sovereignty Health |
| [docs/2026-12-13-for-the-go-to-market-conductor.md](docs/2026-12-13-for-the-go-to-market-conductor.md) | What the family sites reuse from the template |
| [docs/research/](docs/research/) | Research rounds with personas and findings; the owner's live feedback |
| [docs/google-client-setup.md](docs/google-client-setup.md), [docs/health-check-acceptance.md](docs/health-check-acceptance.md) | The Google client and the acceptance test |
| [debrief/](debrief/) | Debriefs, starting with the first save to Drive |
| [now.md](now.md), [chronicle.md](chronicle.md) | What the cell is doing, newest first |
| `cell.json`, `board.json`, `backlog.json` | The cell's record, read by its site |
| [FORKING.md](FORKING.md) | How to fork and run the cell yourself |

## Rules

- Health data stays in the person's own browser and Google storage; the template's demos and tests use fictional data only; information, not medical advice.
- Push to `dev` only; sign every commit with your own key, published at `site/keys/<name>.json`; run `bash tools/check.sh` before every push.
- Plain British English. Never name a private person without consent; never invent a fact.

This repository is its owner's, and may move anywhere at any time.
