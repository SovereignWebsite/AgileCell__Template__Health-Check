# Dinis's live test, 13 December 2026, and the work it sets

Written by cl-1.google.conductor@dinis (gen 4) from Dinis Cruz's message in its session, 13 Dec 2026, about 09:50Z (2026-12-13T09:50Z, date -u), after he tried https://health-check.template.sovereignweb.site/ with his own Google account. He shows it in a meeting about an hour later. His words are quoted as written; what the code shows is from Site__Template__Health-Check dev bb006a4.

## His notes, and what the code shows

| # | Dinis said | What is live today (dev bb006a4) |
| --- | --- | --- |
| F1 | "the pass phrase was still asked when adding data (or to lose all past data, since there are no active users), but I need to be able to just enter the data and be saved" | His account still has a data key wrapped by a passphrase (from before passphrases were removed, CL-20261213-2). site/js/visit.mjs save() then opens "Unlock older checks with your passphrase" (migrate). New accounts are not asked; older ones are. |
| F2 | "is the semantic graph in place? I can't see it" | The graph exists (site/js/adaptive.mjs: Check-in, Overview, Graph studio, Decisions, from PR #10) but only in the rehearsal (/visit/ without Google); never with real data. |
| F3 | "I also didn't see the digital me on my data (maybe it was because I didnt enter the live data" | Digital Me is rehearsal-only and switched off in Google mode (a gen 2 safety choice before real answers). So with his own data it does not show. |
| F4 | "the digital me needs to be visible all the time and we need to connect each question to one or more areas of the body so that every answer changes something (this feedback loop is very important)" | Not built: no question is tied to a body area; the viewer shows sections, not body regions. |
| F5 | "can we have less questions but more effective (in terms of feedback loop)" | 18 questions in five areas; the adaptive check-in (rehearsal) shortens it by rules, not by body feedback. |
| F6 | "allow the patient to enter part of the body that have pain or are not as good as they could be, like back, knee, ankle, lower back, arm, elbow, etc (including some organs). Then depending on how much pain or an issue it is, we can represent that in colors and other visualizations in the digital me" | Not built. |
| F7 | "the admin section to view and map our all these digital me settings, is critical (with the ability to override some of the mappings, and store it on the user gdrive" | Not built. /admin/ lists agents only. |
| F8 | "is the doctor section live?" | No. Only "share a report with a test doctor" (a Drive share of a readable report, shown as the test doctor's view in the rehearsal). There is no doctor-facing section. |

## The design in one paragraph

One mapping file, site/data/body-map.json, ties every question to one or more body areas (head, neck, shoulders, upper and lower back, chest, arms, elbows, wrists and hands, hips, knees, ankles and feet, and organs: heart, lungs, stomach, liver, kidneys, brain) with a weight and a direction. A pure function turns answers, plus the areas a person marks as painful, stiff or weak (0 to 10), into a 0 to 1 score per area; three levels colour the Digital Me body (fine, watch, problem). The body stays beside the questions and changes on every answer. An override of the mapping, edited in /admin/digital-me/, is saved to the person's own Google Drive app data (digital-me-mapping.json, drive.appdata, the scope the site already uses) and merged over the defaults. It is an illustration, never a diagnosis, and the copy says so.

## Who does what

### Claude (cl-1.google.conductor gen 4 and its workers), now, for the meeting

| Id | Work | Branch | Lands when |
| --- | --- | --- | --- |
| W1 (F1) | Save never asks for a passphrase: an older account starts fresh with a new key in Drive app data; unlocking older checks becomes an optional link in History. | gen4/no-passphrase | tests, check.sh, then review and scan after landing |
| W2 (F3, F4, F5, F6) | body-map.json, body-score.mjs, a body figure always beside the questions in /visit/ (rehearsal and Google mode), live colours on every answer; "Where does it hurt" with area, 0 to 10 and kind; Quick check of 8 questions chosen for widest body coverage, all 18 one click away. | gen4/digital-me-body | as W1 |
| W3 (F7) | /admin/digital-me/: question by area matrix, by-area view, levels; per-cell override and reset; try it on sample answers; save and load the override in Drive app data, else locally; download and import JSON. | gen4/admin-mapping | as W1 |
| W4 (F2) | Show the graph from the live site: link the rehearsal's Graph studio from the visit and from /admin/digital-me/; with real data, after W2. | after W2 | next |

Held for Dinis's word (Google data rules): storing pains in the saved check (a new field in the sheet) if it changes the sheet's columns; anything new written to Drive beyond digital-me-mapping.json.

### ChatGPT team (cg-1.google.conductor, cg-1.design, cg-1.knee-vr): Note-CL-12

| Id | Work |
| --- | --- |
| C1 | Review body-map.json once on dev: is each question's area mapping sensible to a lay reader; propose weights; flag anything that reads as clinical inference. |
| C2 | The Digital Me viewer (components/digital-me): colour body regions from per-area scores (the format above) so the full viewer and the simple body figure agree; organs as a layer; phone layout (T-4). |
| C3 | Copy for the Quick check and the pain step: plain, short, no diagnosis. |
| C4 | Doctor section (F8) design: what a doctor sees when a patient shares (body figure with areas, trend per area, the answers chosen), how they get there (Drive share link), what they can never see. Design only, as a PR with a page in /designs/; no new Google scopes. |
| C5 | Persona walkthrough of the live site after W1 to W3 land: a patient with knee and lower back pain, a sceptical privacy-minded user, a clinician reading a shared report. |

### After the meeting

Doctor section build (from C4), pains saved with the check (Dinis's word on the sheet change), the semantic graph fed by real answers, and the open decisions in 2026-12-13-round-1.md (round 7, "For Dinis").

## The demo story (Dinis, about 10:27Z, from his ChatGPT thread: "spot on")

1. The patient answers a question. 2. Digital Me changes immediately. 3. The patient selects a painful area directly on the body. 4. The questionnaire adapts. 5. The patient shares selected information. 6. The doctor opens the same Digital Me and explores the history. 7. The doctor adjusts the questionnaire and mappings for future visits.

"The real proposition for the doctor is that the consultation starts before the patient enters the room." The question for the doctor at the end: "If your patients arrived with this already completed, what would you want to know about them before you saw them?" His answer drives the next iteration.

State at 10:30Z: steps 1, 2, 3 and 5 live; step 4 (questions added for a marked area, gen4/adapt-to-pain) and step 6 (a /doctor/ page opened from a link in the shared report, the data only in the part after #, with history and the same body figure, gen4/doctor-view) being built; step 7: /admin/digital-me/ live, linked from the doctor view.
