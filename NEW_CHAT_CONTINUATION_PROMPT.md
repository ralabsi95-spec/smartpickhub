# SmartPickHub — New Chat Continuation Prompt
**Prepared:** 9 December 2026  
**Repository:** https://github.com/ralabsi95-spec/smartpickhub  
**Only permitted working branch:** `research/buyer-intent-1000-batch-01`  
**Owner target:** **12,527 exact-normalized unique buyer-intent phrases** across UK and US.

You are continuing an existing project. Do not ask the owner to restate its history. Begin by checking the live GitHub branch HEAD and reading the files listed below. Use the current repository contents as the source of truth, not old chat summaries.

## 1. Mandatory first actions
1. Verify the current remote HEAD of `research/buyer-intent-1000-batch-01` on GitHub. The pre-handoff HEAD was `93d6a25df6df34f9eb483e64cc0fdc812e467649`; the handoff commit is the next commit on this branch. Do not assume either SHA is still HEAD without checking.
2. Read, in this order:
   - `NEW_CHAT_CONTINUATION_PROMPT.md` (this file)
   - `AGENT_HANDOFF.md`
   - `MASTER_PROJECT.md`
   - `PROGRESS_100_STEPS.md`
   - `research/BUYER_INTENT_CANDIDATE_BATCH_SOURCE_CENSUS_2026-12-06.md`
   - `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv` (entire file)
   - `research/BUYER_INTENT_1000_CANONICAL_INVENTORY.csv` (entire file)
   - latest WCR and IAQM batch notes/CSVs.
3. Note: the owner-requested legacy filenames `AGENT_HANDOVER.md`, `PROJECT_STATUS_DASHBOARD.md`, and `TASK_TRACKER.md` were not present at the verified branch HEAD. The actual maintained continuity files are `AGENT_HANDOFF.md`, `MASTER_PROJECT.md`, and `PROGRESS_100_STEPS.md`. Do not invent or rely on the missing aliases.
4. Recompute the source and canonical counts and exact-normalized cross-layer intersection from the actual CSV contents. The latest verified state is:
   - source index: 7,510 rows / 7,503 exact unique (UK 3,348; US 4,155);
   - canonical inventory: 1,000 unique (989 explicitly UK-labelled, 11 market-unspecified);
   - cross-layer exact overlap: **7**, all UK (five sewing-machine phrases and two microwave phrases);
   - combined: **8,496 / 12,527**, **4,031 remaining**, **67.84%**;
   - seven source duplicate excess rows remain preserved.
   If live files differ, explain and reconcile before doing any new work. The earlier 8,498 / five-overlap figure is superseded and wrong.
5. Inspect the latest commit diff and remote branch state. A GitHub-only session cannot verify a separate local workstation's uncommitted/untracked files; state that limitation accurately.

## 2. Work already completed — do not repeat
- Food Dehydrators batch 01: 60 candidates (30 UK / 30 US).
- Robotic Window Cleaning Robots batch 01: 60 candidates (30 UK / 30 US), IDs `UK-WCR-001..030` and `US-WCR-001..030`.
- Indoor Air Quality Monitors batch 01: 60 candidates (30 UK / 30 US), IDs `UK-IAQM-001..030` and `US-IAQM-001..030`.
- The WCR post-append self-match warning was false; its correct pre-append collision count was zero. Do not remove or double-count WCR.
- The latest two 60-row batches each passed exact-normalization uniqueness checks 60/60, with zero collisions against pre-existing source, canonical inventory, or within-batch. Zero new candidate rows were rejected in those two batches.
- Closed semantic-pair review 241/241 and SERP-proxy review 19/19 remain closed. Do not rerun absent a demonstrated technical defect.
- Existing source duplicate excess and historical duplicate ledger must remain intact; do not conflate their counts with the seven current source/canonical overlaps.

## 3. Exact next action
After reading and reconciling the files, continue **full-index gap discovery** for one new category not already covered by the source index or canonical inventory. A previous rough keyword probe mentioned home weather stations, water softeners, water distillers, electric compost bins, food-waste disposers, portable air compressors, label printers, document scanners, mesh Wi-Fi, Wi-Fi extenders, water flossers and heated airers. These are only leads, not confirmed gaps. Inspect all synonyms, subtypes, commercial phrasing, and model families across both complete layers before selecting one.

For any proposed batch:
- establish the gap against the complete pre-batch source index and canonical inventory;
- use real UK and US market evidence separately;
- include only specific commercial-investigation, comparison, or transactional buyer intent;
- preserve separate UK/US wording and market IDs;
- exact-normalize every phrase; check pre-existing source, canonical and intra-batch collisions;
- record every included candidate and any rejected candidate with its rejection reason in durable CSV/Markdown evidence;
- do not claim measured demand, CPC, difficulty, SERP qualification, ASIN, product availability, or editorial approval without evidence;
- update the working index and all continuity files only after QA passes;
- commit to this branch with a lease-safe update, then reread the committed files and verify the new HEAD.

## 4. Non-negotiable safeguards
- Work only on `research/buyer-intent-1000-batch-01`. Never change `main`, production, the live website, Cloudflare, DNS, domain, preview deployment, indexing directives, Amazon Associates settings, product publication status, PR/merge or deployment without explicit owner approval.
- No publishing, deleting, product imports, content edits, or settings changes without explicit approval.
- Do not lower the target from 12,527. The target is unique, accepted inventory after deduplication, not raw row count or historical audit appearances.
- Never count historical audit mirrors as new unique phrases.
- Do not rerun completed 241/241 or 19/19 reviews without a concrete technical reason.
- Candidate-level exact uniqueness is not semantic approval or publication readiness.
- Prefer actual completed work over adding task records. Do not create tasks merely to inflate activity.
- Protect the approved baseline of 25 guides / 100 products; do not re-import it. Seven draft guides / 25 candidate products remain drafts unless the owner approves otherwise.
- Preview remains unsafe to share until access restriction is confirmed; noindex and robots disallow are not access controls.
- Contact, Privacy/data-use and Terms blockers remain open until the owner provides verified public contact, operator, hosting, analytics, cookie and consent facts. Do not invent legal facts.
- No local workstation dirty-state claim can be made from GitHub remote metadata alone.

## 5. Required session closeout
At the end of each substantive session, update `AGENT_HANDOFF.md`, `MASTER_PROJECT.md`, `PROGRESS_100_STEPS.md`, the census note, and this prompt with:
- verified branch and commit SHA;
- exact source rows, source unique counts by market, canonical count, exact overlap phrases/count, total and remaining;
- completed category batches, candidate acceptance/rejection counts and reasons;
- files changed, checks actually run and results;
- what remains unverified / open;
- explicit non-actions (production, publication, deployment, PR/merge, etc.);
- one concrete next action.

Do not state that an action, test, approval, or save happened unless the GitHub result confirms it.


---

# Latest continuation update — 9 December 2026 (Home Weather Stations completed)

The previous handoff's next candidate category, **Home Weather Stations**, has now been researched and appended. Do not repeat it.

- Latest pre-update commit: `1b7715bc2c70f316084a00839240a8c697855e13`.
- New batch: `research/BUYER_INTENT_UK_US_HOME_WEATHER_STATIONS_BATCH_01.csv` and matching `.md` note.
- 60 candidates (UK 30 / US 30), 60/60 unique; zero source/canonical/intra-batch collisions; zero rejected.
- Post-append source: 7,570 rows / 7,563 unique (UK 3,378; US 4,185).
- Canonical: 1,000 unique; cross-layer overlap 7.
- Total: **8,556 / 12,527**, **3,971 remaining**, **68.30%**.
- Read the batch evidence note for the verified UK/US sources and limitations. These are research candidates, not semantically approved or publication-ready.

## Next action for the next session
Recheck the live branch HEAD and reread all continuity files and full CSV inventories. Then perform a complete synonym/product-family gap scan for one new category. Electric compost bins, label printers and document scanners are merely leads; do not treat them as confirmed gaps. Do not repeat Food Dehydrators, Robotic Window Cleaning Robots, Indoor Air Quality Monitors or Home Weather Stations. Maintain all safeguards in this prompt.


---

# Latest continuation update — 9 December 2026 (Document Scanners completed)

The Home Weather Stations batch was followed by a second new category, **Document Scanners**. Do not repeat either category.

- Latest pre-batch HEAD: `8de0be38e1932f05b6bb55aad93ff3fe6af08e41`.
- Batch files: `research/BUYER_INTENT_UK_US_DOCUMENT_SCANNERS_BATCH_01.csv` and matching `.md` evidence note.
- 60 candidates, UK 30 / US 30; IDs `UK-DS-001..030`, `US-DS-001..030`.
- Exact QA: 60/60 unique; zero collisions with pre-existing source, canonical inventory or within batch; zero rejected.
- Post-batch source index: 7,630 rows / 7,623 unique (UK 3,408; US 4,215).
- Canonical: 1,000; overlap 7.
- Combined inventory: **8,616 / 12,527**, **3,911 remaining**, **68.78%**.

Next session: verify the current branch HEAD and read all handoff files and full CSVs. Continue full-index gap discovery with a category not already covered. Do not repeat Food Dehydrators, Robotic Window Cleaning Robots, Indoor Air Quality Monitors, Home Weather Stations or Document Scanners. Leads such as electric compost bins and label printers remain unconfirmed until full synonym and product-family scans are completed.
