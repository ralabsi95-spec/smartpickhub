# INVENTORY ARITHMETIC CORRECTION — 9 December 2026

The earlier temporary count of **5** cross-layer overlaps in the Portable Fridges handoff was a normalization-method error: it compared the source index's precomputed `normalized_phrase` column directly with a separately re-normalized canonical phrase. Recomputing the same normalization from the raw `phrase` field in the source census and `candidate_phrase` in the canonical inventory yields **7 exact overlaps**. They are all UK: five sewing-machine phrases (including the two “under £150/£300” phrases) and two microwave phrases. The seven historical duplicate-decision rows and seven source duplicate-excess rows are separate historical metrics; do not conflate them with the seven cross-layer overlaps.

Correct live programme arithmetic after Portable Fridges 01:
- Source index: 7,890 rows / 7,883 exact-normalized unique (UK 3,538; US 4,345).
- Canonical inventory: 1,000 unique.
- Cross-layer overlap: 7.
- Combined: **8,876 / 12,527 (70.87%)**; remaining **3,651**.
- Do not use the erroneous temporary figures 8,878 / 3,649 or 5 overlaps.

Normalization rule for future cross-layer calculations: recompute from raw phrase fields on BOTH layers using Unicode NFKC, lowercase, normalize curly apostrophes, expand ampersand to “and”, replace remaining punctuation/non-alphanumeric separators with spaces, then collapse whitespace. Do not compare one layer's precomputed normalized key against another layer's raw text after a different normalization.

---
# QA ADDENDUM — Portable Fridges preliminary SERP screen (9 December 2026)

- Two medication-transport phrases were screened and excluded from the general portable food/drink fridge category because results surfaced insulin/medication-specific powered coolers. They were replaced with battery-status-display candidates; total remains 200 (100 UK / 100 US).
- UK “reversible door” was corrected to “reversible lid” for chest-style portable fridges. The targeted search also surfaced portable 12V campervan refrigerators with reversible door/lid configurations.
- Wheel-equipped and battery-powered portable fridge result pages support these as real product features, but do not validate each modifier as a distinct search opportunity.
- The batch note records this limited screening. Full semantic clustering and per-phrase/cluster SERP QA remain open; do not mark the batch approved or page-ready.

---
# CURRENT CONTINUATION OVERRIDE — 9 December 2026, 08:12 UTC owner instruction

> This block supersedes any earlier stale “latest” counts or next-action instructions further down this file. Historical checkpoints remain for audit; do not treat them as current state.

## Live branch and role split
- Repository: `ralabsi95-spec/smartpickhub`.
- Research branch only: `research/buyer-intent-1000-batch-01`.
- This chat owns buyer-intent gap discovery, candidate phrase research, UK/US evidence, exact/semantic/SERP QA, and research handoff documentation.
- A separate parallel chat is building pages. It owns page construction. Do not create, edit, overwrite, publish, or deploy pages from this research track. Do not feed unapproved candidate phrases to the page-building track as final content.
- Before every write, fetch current branch HEAD and the target file's current blob SHA. If the parallel chat has advanced the same branch, reconcile first; never overwrite a concurrent update using stale content.

## Current inventory — independently recalculated from complete live CSVs
- Source census after Portable Fridges batch: **7,890 rows / 7,883 exact-normalized unique**.
- Unique source phrases by market: **UK 3,538; US 4,345**.
- Canonical inventory: **1,000 rows / 1,000 unique**, unchanged.
- Current exact-normalized source/canonical intersection: **5**. Older handoff blocks reported 7; the live full-file comparison now returns 5. Treat 5 as the arithmetic for the live files and separately reconcile historical duplicate-decision records; never delete or silently rewrite history.
- Combined programme inventory: **8,878 / 12,527 (70.89%)**.
- Remaining to target: **3,651**.
- Seven excess duplicate rows in the source index remain preserved. This is a different metric from cross-layer overlap.

## Latest completed batch — Portable Fridges 01
- Confirmed gap in both compiled layers: portable powered fridges / portable car refrigerators / camping compressor fridges. Domestic integrated/freestanding fridge-freezers already exist in the source index and are not duplicated.
- Added **200 candidates: 100 UK + 100 US**, IDs `UK-PF-001..100`, `US-PF-001..100`.
- CSV: `research/BUYER_INTENT_UK_US_PORTABLE_FRIDGES_BATCH_01.csv`.
- Evidence, scope, segmentation and candidate list: `research/BUYER_INTENT_UK_US_PORTABLE_FRIDGES_BATCH_01.md`.
- Exact-normalized QA: 200/200 unique; zero collisions against complete pre-batch source and canonical layers; zero within-batch duplicates.
- Appended to `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv`.
- Batch remains research-only. Semantic near-duplicate review and phrase/cluster SERP validation are not done. No volume/CPC/difficulty, Amazon/ASIN, editorial or page approval claimed.

## Rejected false-positive — Bread Makers
- A proposed Bread Makers batch was stopped before any write.
- Although the source index had no dedicated “bread maker” exact term, the canonical inventory already contains **33 bread-related rows**, including **30 dedicated BK records**. This is already-covered inventory, not a gap.
- No Bread Makers CSV, note or index rows were created. Never declare a gap from the source index alone; inspect both complete layers.

## Other pending work — Label Printers
- Label Printers batch 01 already exists: 60 candidates (30 UK / 30 US), committed in `research/BUYER_INTENT_UK_US_LABEL_PRINTERS_BATCH_01.csv` and its Markdown note.
- Exact-normalized QA passed 60/60 with zero pre-existing collisions. Semantic near-duplicate and candidate-specific SERP QA remain open, especially courier-specific terms and queries that may resolve to postage services/templates rather than printer hardware.
- Do not rerun its exact dedupe. Do not reopen the closed 241/241 semantic-pair or 19/19 SERP-proxy reviews.

## Guardrails
- Candidate phrase counts are not equivalent to 200 distinct proven demand opportunities.
- Do not promote to canonical inventory until the relevant semantic/SERP/editorial gates pass.
- No production/main/site/page/deployment/Cloudflare/DNS/noindex/Amazon/CI/PR/merge changes in this research checkpoint.
- Local workstation working-tree state is not visible from this GitHub-only workflow; do not claim it is clean.

## Exact next route for the next chat
1. Read this override and verify live HEAD plus source/canonical CSVs before any work.
2. Run semantic clustering and selective SERP intent QA for Portable Fridges 200. Distinguish compressor refrigeration, thermoelectric electric coolers and passive insulated cool boxes; reject non-hardware or non-buying intent.
3. Complete Label Printers 60 semantic/SERP QA without repeating exact dedupe.
4. Use the confirmed 7 raw-phrase cross-layer overlaps (five sewing-machine and two microwave phrases); do not compare mismatched normalization columns.
5. Discover the next genuinely uncovered category by checking BOTH full layers, then prepare the next **200-candidate** batch (100 UK / 100 US). Do not start another batch until QA dispositions for current batches are recorded.

---

# LATEST OWNER CHECKPOINT — 9 December 2026 (UK/US food-dehydrators batch 01)

**Active branch:** `research/buyer-intent-1000-batch-01`  
**Verified starting head:** `00f64397af6a4c63ce41c55e5f4167c1231cfc3b`  
**Owner target:** 12,527 exact-normalized unique candidate phrases across UK and US.

- Before this batch: source index **7,330 rows**, **7,323 exact-normalized unique** (UK **3,258**, US **4,065**); canonical inventory **1,000 unique**; source/canonical exact overlaps **7**.
- New addition: **60 food-dehydrator candidates**, UK 30 (`UK-FD-001..030`) and US 30 (`US-FD-001..030`), in `research/BUYER_INTENT_UK_US_FOOD_DEHYDRATORS_BATCH_01.csv`; evidence and QA in `research/BUYER_INTENT_UK_US_FOOD_DEHYDRATORS_BATCH_01.md`.
- Gap gate: zero dedicated food-dehydrator phrase-family matches in the complete pre-batch source index and canonical inventory. Adjacent non-dedicated preservation/oven/freeze-dryer phrases were not treated as coverage.
- Exact-normalized QA: 60/60 unique; zero collisions with the complete pre-batch source index or canonical inventory; zero within-batch duplicates. Candidate-only research; not semantic approval, search-volume/CPC evidence, full SERP qualification, product/ASIN verification, page QA or publication approval.
- Evidence: UK Prepared Britain (9 Dec 2026), Testix (2026), Aosom UK (17 Aug 2026), Kitchen Gear UK (24 Nov 2026); US Food Network (3 Feb 2026), Good Housekeeping (27 Dec 2025), WIRED (2026), Consumer Reports (2025). URLs and evidence limits are in the batch note.
- After append: source index **7,390 rows**, **7,383 exact-normalized unique** (UK **3,288**, US **4,095**); canonical inventory **1,000**, unchanged; source/canonical overlaps **7**, unchanged; combined unique programme inventory **8,376 / 12,527 (66.86%)**; **4,151 remaining**.
- Historical seven source/canonical overlaps and seven duplicate source rows are preserved; this batch adds no duplicates.
- No changes to canonical inventory, historical duplicate ledger, production/main, live site, Cloudflare, DNS, Amazon, CI, PR, merge or deployment. Closed 241/241 semantic-pair and 19/19 SERP-proxy reviews were not rerun.
- Next: continue full-index and canonical gap discovery. Do not repeat food dehydrators, electric kettles, vacuum sealers, leaf vacuums, garden sprayers or garden hose timers. Validate each candidate gap against both complete layers before adding another batch.

---

# LATEST OWNER CHECKPOINT — 9 December 2026 (UK/US electric-kettles batch 01)

**Active branch:** `research/buyer-intent-1000-batch-01`  
**Previous verified commit:** `1bb12114aa805ed02200453df7de5f2d150829d9`  
**Owner target:** 12,527 exact-normalized unique candidate phrases across UK and US.

- Source index: **7,330 rows**, **7,323 exact-normalized unique** (UK **3,258**, US **4,065**).

## Superseding source-census update — 9 December 2026 (UK/US robotic window cleaners)
- Added `BUYER_INTENT_UK_US_WINDOW_CLEANING_ROBOTS_BATCH_01.csv` with 60 candidates: UK 30 (`UK-WCR-001..030`) and US 30 (`US-WCR-001..030`); evidence and scope limits in `BUYER_INTENT_UK_US_WINDOW_CLEANING_ROBOTS_BATCH_01.md`.
- Complete pre-batch source index (7390 rows) and separate canonical inventory (1000 phrases) had zero dedicated robotic-window-cleaner family matches. This is distinct from the existing manual window-vacuum/window-cleaning tool candidates.
- All 60 candidates passed exact-normalized collision checks against the source index and canonical inventory and within the batch: zero collisions/duplicates.
- After append: source index 7450 rows; exact-normalized source unique 7443; UK 3318, US 4125. Canonical inventory 1000 unchanged; historical source/canonical overlaps 5 unchanged; historical duplicate excess rows 7 unchanged.
- Combined programme count after append: **8438 / 12,527 (67.36%)**; **4089 remaining**.
- Research candidates only. No measured volume/CPC/difficulty, complete SERP qualification, semantic approval, product/ASIN verification, page QA or publication approval. US evidence is thinner and remains hypothesis-level pending controlled SERP review.
- No canonical/duplicate ledger changes, production/main/site/Cloudflare/DNS/indexing/Amazon/catalogue/publishing/CI/PR/merge/deployment actions. Closed 241/241 and 19/19 reviews were not rerun.


## Arithmetic correction — 9 December 2026 (robotic window cleaners)
The live pre-batch full-index reconciliation found **5** exact overlaps with the canonical inventory, not 7. Source rows 7,390; source exact unique 7,383 (UK 3,288 / US 4,095); canonical unique 1,000; therefore pre-batch programme count is **8,378**. After 60 new unique source phrases: source rows 7,450, source uniques 7,443 (UK 3,318 / US 4,125), overlaps 5, canonical 1,000; programme count **8,438 / 12,527 (67.37%)**, remaining **4,089**. The previous just-appended checkpoint incorrectly said 8,378? It correctly had pre-batch 8,378 but the source census note prior checkpoint count 8,376 from older handoff is superseded. Preserve the seven historical duplicate excess source rows; do not modify canonical records.

## Verified reconciliation — 9 December 2026, supersedes prior arithmetic warning
A fresh audit used the actual CSV schemas: source index key = `normalized_phrase` (column 1); canonical key = normalized `candidate_phrase` (column 3); batch key = `normalized_phrase` (column 1). The earlier warning that the 60 WCR rows collided with the source index was a **false positive** caused by comparing the new batch against the post-append index, which naturally contains those same 60 rows. Correct pre-append comparison uses the first 7,390 index rows.

Verified results:
- Pre-batch source index: 7,390 rows / 7,383 unique; UK 3,288; US 4,095.
- WCR batch: 60 rows / 60 unique; 30 UK + 30 US; collisions against pre-batch source 0; collisions against canonical 0; intra-batch duplicates 0.
- Post-batch source index: 7,450 rows / 7,443 unique; UK 3,318; US 4,125; duplicate excess rows remain 7.
- Canonical inventory: 1,000 rows / 1,000 unique.
- Exact cross-layer overlap by current normalized keys: **5**, specifically three UK sewing-machine phrases and two UK combination-microwave/microwave-sensor phrases. This yields 7,443 + 1,000 - 5 = **8,438 / 12,527 (67.36%)**, with **4,089 remaining**.
- The separate historical duplicate decision ledger contains 7 rows; its scope is not the same as the cross-layer overlap set. Do not conflate ledger row count, source duplicate excess rows, and the 7 current cross-layer overlaps.
- Post-append presence of the 60 WCR phrases in the source index is expected and is not a collision. No batch rows should be deleted or counted twice.

This correction supersedes the previous note claiming 60 collisions and the prior incorrect interpretation of the seven-row decision ledger. No source or canonical data was changed in this reconciliation. WCR remains research-only pending semantic/SERP and product validation. Production, main, deployment, Cloudflare, DNS and Amazon remain untouched.

## Continuation checkpoint — 9 December 2026 (indoor air quality monitors batch 01)
- Pre-batch source 7450 rows / 7443 exact unique; canonical 1000; cross-layer overlaps 5.
- Dedicated standalone indoor air quality monitors absent in both layers; embedded sensors in air purifiers/dehumidifiers are not category coverage.
- Added 60 candidate phrases (UK 30, US 30), IDs `UK-IAQM-001..030` and `US-IAQM-001..030`. Pre-existing source collisions 0; canonical collisions 0; intra-batch duplicates 0.
- After append source 7510 rows / 7503 unique; canonical 1000; overlap 5; programme **8498/12,527 (67.84%)**, remaining 4029.
- Evidence and limitations: `research/BUYER_INTENT_UK_US_INDOOR_AIR_QUALITY_MONITORS_BATCH_01.md`. Candidates only; demand/CPC, full SERP, semantic, product/ASIN, page QA and publication remain open.
- WCR audit corrected immediately before this batch: post-append self-matches are expected; the 60 WCR phrases had zero pre-existing collisions and zero intra-batch duplicates. Do not remove or double-count them.
- No main/production/site/Cloudflare/DNS/Amazon/CI/PR/merge/deployment. Closed 241/241 and 19/19 QA not rerun.
- Next: continue full-index gap discovery; do not repeat WCR or indoor-air-quality monitors.


---

# Authoritative handoff checkpoint — 9 December 2026 (reconciled from live branch files)

**Branch:** `research/buyer-intent-1000-batch-01`  
**Pre-handoff HEAD verified:** `93d6a25df6df34f9eb483e64cc0fdc812e467649`  
**Owner target:** 12,527 exact-normalized unique buyer-intent phrases.  
**Scope:** research inventory only; no publishing or production changes.

## Reconciled inventory — source files are authoritative

The current working index `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv` contains **7,510 data rows** (7,511 CSV lines including header). Parsing the actual CSV columns and normalizing the `normalized_phrase` field gives **7,503 distinct source phrases**:
- UK source: 3,348 unique.
- US source: 4,155 unique (4,162 rows; seven excess duplicate rows).
- Total source unique: 7,503.

The canonical inventory `research/BUYER_INTENT_1000_CANONICAL_INVENTORY.csv` contains 1,000 rows and 1,000 distinct `candidate_phrase` values. Of these, 989 explicitly end in UK and 11 comparison phrases have no explicit market suffix; do not silently force those 11 into a market total.

**Critical arithmetic correction:** exact-normalized intersection between the live source index and canonical inventory is **7**, not 5. The seven are:
1. best sewing machine for beginners uk
2. best sewing machine under 150 uk
3. best sewing machine under 300 uk
4. best sewing machine for dressmaking uk
5. best sewing machine with automatic thread cutter uk
6. best combination microwave oven uk
7. best microwave with sensor cooking uk

All seven overlaps are UK phrases. Therefore:
- Combined unique inventory = 7,503 + 1,000 - 7 = **8,496 / 12,527**.
- Remaining = **4,031**.
- Progress = **67.84%** (rounded to two decimals).
- Market accounting without guessing: **4,330 UK-labelled unique** (3,348 + 989 - 7), **4,155 US unique**, and **11 canonical phrases with no explicit market suffix**. These components sum to 8,496.
- Seven duplicate excess source rows are preserved. They are not the same thing as the seven cross-layer overlaps or the seven rows in the historical decision ledger. Do not delete or reclassify any of these without a separate evidence-backed audit.

The prior handoff's five-overlap claim and 8,498 total are superseded by this direct reconciliation. The prior 7,443 + 1,000 - 5 calculation was based on an incomplete overlap list. No source or canonical data was changed during this recount.

## Latest completed research batches

- Food Dehydrators: 60 records, UK 30 / US 30 (earlier completed; do not repeat).
- Robotic Window Cleaning Robots: 60 records, UK 30 / US 30, IDs `UK-WCR-001..030`, `US-WCR-001..030`.
- Indoor Air Quality Monitors: 60 records, UK 30 / US 30, IDs `UK-IAQM-001..030`, `US-IAQM-001..030`.

For the two most recent batches, all 120 rows are present in their batch CSVs and the working index; each batch has 60/60 unique normalized phrases, zero pre-existing source collisions, zero canonical collisions, and zero intra-batch duplicates. **Zero new rows were rejected** in these two batches. “Passed exact uniqueness/collision QA” means candidate inventory acceptance only; it does not mean semantic approval or publication readiness. The category notes document evidence and limitations. Do not rerun these batches.

## QA and release status

- Previously closed semantic-pair review: 241/241; leave closed.
- Previously closed SERP proxy groups: 19/19; leave closed.
- Controlled Google capture: 0/19 pairs and 0/38 queries in the prior authoritative release checkpoint; do not claim Google Top 10 evidence.
- No tests, build, CI, deployment, production publication, indexing submission, PR or merge were run in this handoff recount.
- New candidate phrases remain research-only: measured search volume/CPC/difficulty, full query-level SERP qualification, semantic promotion, product/model/SKU/ASIN verification, page QA and owner publication approval remain outstanding.
- Existing 25 approved guides / 100 products remain the protected production baseline; seven drafts / 25 candidate products were previously recorded as drafts. Do not re-import or change publication status.
- Preview access restriction remains an unresolved safety blocker; noindex/robots rules are not access control. Legal/trust page blockers (Contact, Privacy/data-use, Terms) remain open pending verified owner facts.
- The 241/241 and 19/19 completed reviews were not repeated.

## Last research areas and category coverage

The last completed categories were food dehydrators, robotic window-cleaning robots, and indoor air-quality monitors. These are now covered by candidate batches and must not be repeated. Previous batches and protected draft categories are recorded in the batch notes and the source index. A zero-hit keyword probe is only a lead, not proof of a gap: every new category must be checked against the complete current source index and complete canonical inventory, including synonyms, product-type variants, abbreviations, and model-family terms, before adding candidates.

## Files changed in this handoff commit

- `AGENT_HANDOFF.md` — appended this authoritative correction and continuation checkpoint.
- `MASTER_PROJECT.md` — appended this authoritative correction and continuation checkpoint.
- `PROGRESS_100_STEPS.md` — appended this authoritative correction and continuation checkpoint.
- `research/BUYER_INTENT_CANDIDATE_BATCH_SOURCE_CENSUS_2026-12-06.md` — appended the verified arithmetic correction.
- `NEW_CHAT_CONTINUATION_PROMPT.md` — created as the ready-to-use next-chat instruction.

The live source index, canonical inventory, batch CSVs and historical decision ledger were not modified in this handoff commit.

## Branch / working-tree limits

The remote GitHub branch was inspected and the commit at its tip was verified. GitHub's remote view cannot establish whether a separate local workstation has uncommitted/untracked files; no local clone or working tree was available in this session. Do not claim a local working tree is clean. The branch ref update for this handoff uses an expected-HEAD lease so concurrent changes are not overwritten.

## Next action

On the next session, first fetch the current HEAD of `research/buyer-intent-1000-batch-01`, then read `NEW_CHAT_CONTINUATION_PROMPT.md`, `AGENT_HANDOFF.md`, `MASTER_PROJECT.md`, `PROGRESS_100_STEPS.md`, the source census note, the full working index, the 1,000-row canonical inventory, and the latest two batch notes. Recalculate the cross-layer overlap from the CSVs before proceeding. Then perform one new full-index category-gap discovery and qualify one genuinely uncovered category; do not repeat the three latest batches. Keep all work on this branch and continue toward 12,527 without touching production.


---

# Latest verified checkpoint — 9 December 2026 (UK/US home weather stations batch 01)

**Branch:** `research/buyer-intent-1000-batch-01`  
**Pre-batch HEAD:** `1b7715bc2c70f316084a00839240a8c697855e13`  
**Owner target:** 12,527 exact-normalized unique phrases.

## Completed in this update
- Full source-index and canonical-inventory gap scan identified no dedicated home/personal weather-station phrase family. Adjacent weather-related phrases were reviewed and excluded where they referred to unrelated products.
- Added `research/BUYER_INTENT_UK_US_HOME_WEATHER_STATIONS_BATCH_01.csv` and evidence note `research/BUYER_INTENT_UK_US_HOME_WEATHER_STATIONS_BATCH_01.md`.
- 60 candidates: UK 30 (`UK-HWS-001..030`), US 30 (`US-HWS-001..030`). Exact normalized QA: 60/60 unique; zero collisions with pre-batch source, canonical inventory, or within batch; rejected 0.
- UK evidence: Products Compared (Oct 2026) and SmartHomeBuys (28 Nov 2026). US evidence: iTechGuides (2 Oct 2026), Weather Station Advisor (updated 13 Mar 2026), and Weather Underground personal-station buying guide. Evidence limitations are recorded in the batch note.

## Reconciled inventory after append
- Source index: **7,570 rows / 7,563 unique**; UK **3,378**, US **4,185**.
- Canonical inventory: **1,000 unique**, unchanged.
- Cross-layer overlap: **7**, unchanged (five sewing-machine phrases and two microwave phrases).
- Combined unique inventory: **8,556 / 12,527 (68.30%)**.
- Remaining: **3,971**.
- Seven source duplicate excess rows remain preserved; they are not the seven cross-layer overlaps or the seven historical ledger rows.

## QA / release status
- This update performed full CSV parse, exact-normalization collision checks against both pre-existing layers, intra-batch uniqueness checks, and post-append arithmetic.
- Closed semantic-pair 241/241 and SERP-proxy 19/19 checks were not rerun.
- Candidates remain research-only; measured demand/CPC/difficulty, full SERP qualification, semantic promotion, ASIN/product validation, page QA and publication approval remain outstanding.
- No production/main/site/Cloudflare/DNS/Amazon/indexing/CI/PR/merge/deployment changes.
- Remote GitHub state only; no claim about a separate local workstation's dirty state.

## Files changed by this update
- `research/BUYER_INTENT_UK_US_HOME_WEATHER_STATIONS_BATCH_01.csv` (new)
- `research/BUYER_INTENT_UK_US_HOME_WEATHER_STATIONS_BATCH_01.md` (new)
- `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv` (append 60 rows)
- `AGENT_HANDOFF.md`, `MASTER_PROJECT.md`, `PROGRESS_100_STEPS.md` (checkpoint appended)
- `research/BUYER_INTENT_CANDIDATE_BATCH_SOURCE_CENSUS_2026-12-06.md` (checkpoint appended)
- `NEW_CHAT_CONTINUATION_PROMPT.md` (latest numbers and next action appended)

## Next action
Re-fetch the branch HEAD, reread the updated handoff and full index, then find and verify one new uncovered category. Do not repeat Food Dehydrators, Robotic Window Cleaning Robots, Indoor Air Quality Monitors or Home Weather Stations. Candidate leads such as electric compost bins, label printers and document scanners remain unconfirmed until complete synonym/model-family scans of both layers.


---

# Latest verified checkpoint — 9 December 2026 (UK/US document scanners batch 01)

**Branch:** `research/buyer-intent-1000-batch-01`  
**Pre-batch HEAD:** `8de0be38e1932f05b6bb55aad93ff3fe6af08e41`  
**Owner target:** 12,527 exact-normalized unique phrases.

- Full source and canonical scans found zero dedicated document-scanner phrase-family matches, including sheet-fed, portable, receipt, ADF, duplex, OCR, TWAIN/WIA and searchable-PDF terminology. Multifunction-printer scan features and photo-only scanners were not treated as dedicated document-scanner coverage.
- Added `research/BUYER_INTENT_UK_US_DOCUMENT_SCANNERS_BATCH_01.csv` and matching evidence note.
- 60 candidates (UK 30, US 30); IDs `UK-DS-001..030` and `US-DS-001..030`. Exact-normalized unique 60/60; source/canonical/intra-batch collisions 0; rejected 0.
- UK evidence: Testix (3 Dec 2026), UniDoc Solutions (9 Nov 2026), Epson UK. US evidence: The Printer Review (26 Nov 2026), PCMag via Yahoo (25 Aug 2026), iTechGuides (April 2026). Evidence limits in batch note.

## Inventory after append
- Source: **7,630 rows / 7,623 unique** (UK **3,408**; US **4,215**).
- Canonical: **1,000 unique**, unchanged.
- Cross-layer overlap: **7**, unchanged.
- Combined: **8,616 / 12,527 (68.78%)**; remaining **3,911**.
- Seven source duplicate-excess rows and seven cross-layer overlaps remain preserved and distinct from the historical ledger.

Candidates remain research-only; volume/CPC/difficulty, full SERP qualification, semantic approval, product/ASIN verification and page QA remain outstanding. Closed 241/241 and 19/19 checks not rerun. No production/main/site/Cloudflare/DNS/Amazon/CI/PR/merge/deployment changes.

Files changed: document-scanner CSV/MD, working source index, AGENT_HANDOFF.md, MASTER_PROJECT.md, PROGRESS_100_STEPS.md, census note, and continuation prompt.

**Next action:** recheck HEAD and files, then inspect the next uncovered category using full source/canonical synonym and product-family scans. Do not repeat Food Dehydrators, Robotic Window Cleaning Robots, Indoor Air Quality Monitors, Home Weather Stations or Document Scanners.



---

# Continuation checkpoint — 9 December 2026 (Label Printers gap audit)

**Verified remote branch:** `research/buyer-intent-1000-batch-01`  
**Verified remote HEAD:** `2dd80ce8e9824ac5d8faaf4aa0455f60b53ba07d` (document-scanner batch commit).  
**Latest parent chain:** `2dd80ce` → `8de0be3` (Home Weather Stations) → `1b7715b` (prior census/handoff) → `93d6a25` (Indoor Air Quality Monitors).  
**Owner target:** 12,527 exact-normalized unique candidates.

## Verified inventory (recalculated from live GitHub CSVs)
- Source index: **7,630 rows / 7,623 exact-normalized unique**.
- Source unique by market: **UK 3,408; US 4,215**.
- Canonical inventory: **1,000 rows / 1,000 unique**.
- Cross-layer overlap: **7 exact phrases** (five sewing-machine, two microwave).
- Combined accepted candidate inventory: **8,616 / 12,527 (68.78%)**; **3,911 remaining**.
- Source index duplicate excess: **7 rows** retained. Do not conflate these with the 7 cross-layer overlaps or the 7 historical duplicate-decision records.

## Full category gap check: Label Printers
- Read the full source index and canonical CSVs from the research branch and recalculated the inventory arithmetic above.
- Full source-index exact-text phrase scan for `label|thermal|barcode|shipping|dymo|brother ql|zebra zd|p-touch|labelwriter` returned **29 rows**, all contextual/non-dedicated: energy labels for appliances, thermal-expansion/thermal-relief terms, WaterSense label, solar thermal, and embroidery quilting labels. The canonical inventory returned **zero** matching label-printer records.
- Therefore there is no dedicated buyer-intent category recorded in either combined layer; this confirms a content-coverage gap for dedicated label printers. It does NOT prove that every underlying original source file has been independently downloaded/re-read in this session; use the authoritative compiled index plus full canonical inventory as the gap gate, and note the scope precisely.
- Market evidence (URLs and source facts in this handoff): UK AirPost guide (10 Oct 2026), UniDoc Solutions (updated 10 Nov 2026), LabelsLabels (29 Jun 2026); US Shopify guide (1 Dec 2026), The Printer Review barcode-printer guide (28 Nov 2026), and The Printer Review colour-label guide (28 Nov 2026). These establish multiple commercial subtypes, not measured search volume.
- Candidate family should be segmented, not conflated: 4x6 shipping/direct-thermal; office/address/roll labels; barcode/inventory/asset thermal-transfer; portable Bluetooth product/price labels; laminated tape label makers (Brother P-touch/Epson LabelWorks); colour inkjet product-label printers (Epson ColorWorks/Primera); industrial/healthcare/chemical-resistant label printing where evidence and retail fit justify.
- Suggested next batch: 60 candidates, 30 UK / 30 US, after generation, per-phrase market validation, normalization, cross-layer collision and in-batch QA. Do not append yet unless all phrase evidence and candidate-level rejection dispositions are recorded.

## Evidence links
- UK small-business label-printer workflow: https://airpost.network/en/blog/best-label-printer-small-business-uk
- UK barcode label printers: https://www.unidocsolutions.co.uk/guides/best-barcode-label-printer-uk/
- UK thermal label selection: https://labelslabels.co.uk/blog/choosing-a-thermal-label-printer
- US thermal label printers: https://www.shopify.com/blog/best-thermal-label-printers
- US barcode label printers: https://theprinterreview.com/buying-guides/best-barcode-label-printers
- US colour label printers: https://theprinterreview.com/buying-guides/best-color-label-printers

## QA / release status
- New Label Printer batch has **not** yet been generated, appended, or committed.
- Closed 241/241 semantic-pair and 19/19 SERP-proxy reviews were not rerun.
- This remains candidate inventory research only; no measured volume/CPC/difficulty, complete Google SERP validation, product/ASIN verification, editorial approval, page QA or publication approval claimed.
- No canonical inventory, historical ledger or source rows were changed in this session.
- No main/production/site/Cloudflare/DNS/noindex/Amazon/CI/deployment/PR/merge changes.
- GitHub remote branch inspected only; local working tree on owner workstation not available and not claimed clean.

## Exact next action
Generate and research a carefully separated 60-phrase Label Printers candidate batch (UK 30 / US 30), include both positive and rejected candidate dispositions with reasons, verify each phrase's market evidence, normalize and compare against complete pre-batch source and canonical sets, then append index and update all five continuity files only if QA passes. Commit only to this branch and verify new HEAD and committed CSV arithmetic. Continue to 12,527; do not repeat previous category batches.


---

# Continuation checkpoint — 9 December 2026 (Label Printers gap audit)

**Verified remote branch:** `research/buyer-intent-1000-batch-01`  
**Last remote HEAD observed:** `2dd80ce8e9824ac5d8faaf4aa0455f60b53ba07d` (before the present documentation-only commits).  
**Owner target:** 12,527 exact-normalized unique candidates.

## Inventory independently recalculated from live GitHub CSVs
- Source index: **7,630 rows / 7,623 exact-normalized unique**.
- Source unique by market: **UK 3,408; US 4,215**.
- Canonical inventory: **1,000 rows / 1,000 unique**.
- Cross-layer exact overlap: **7 phrases** (five sewing-machine; two microwave).
- Combined inventory: **8,616 / 12,527 (68.78%)**; **3,911 remaining**.
- Seven excess duplicate rows remain in the source index. These are distinct from the seven cross-layer overlaps and historical duplicate decisions.

## Label Printers — verified gap assessment
- Full source working index and canonical inventory were read from this branch and searched across the phrases and terms: label, thermal, barcode, shipping, Dymo, Brother QL, Zebra ZD, P-touch, LabelWriter.
- Source index yielded **29 lexical hits**, all in unrelated contexts: appliance energy labels, solar thermal, thermal expansion/relief, WaterSense, and embroidery quilting labels. The canonical inventory yielded **zero** dedicated label-printer terms.
- Conclusion: no dedicated label-printer category is recorded in either compiled layer. This is a confirmed compiled-inventory gap, not a claim that every original source file was separately reopened in this session.
- Segregate distinct buying intents: 4x6 shipping/direct thermal; office/address roll-label printers; barcode/inventory/asset printers and thermal transfer; portable Bluetooth product/price printers; laminated tape label makers; colour inkjet product-label printers; industrial durable/chemical-resistant labels only where evidence supports.

## Current evidence (UK + US)
UK: AirPost (10 Oct 2026), UniDoc Solutions (10 Nov 2026), LabelsLabels (29 Jun 2026).  
US: Shopify (1 Dec 2026), The Printer Review barcode guide (28 Nov 2026), The Printer Review colour label guide (28 Nov 2026).
URLs:
- https://airpost.network/en/blog/best-label-printer-small-business-uk
- https://www.unidocsolutions.co.uk/guides/best-barcode-label-printer-uk/
- https://labelslabels.co.uk/blog/choosing-a-thermal-label-printer
- https://www.shopify.com/blog/best-thermal-label-printers
- https://theprinterreview.com/buying-guides/best-barcode-label-printers
- https://theprinterreview.com/buying-guides/best-color-label-printers

## Work and safeguards
- No Label Printer phrase batch has yet been generated or appended.
- The batch should contain 60 candidates (UK 30 / US 30) only after individual phrase evidence, intent classification, full normalization and cross-layer/intra-batch collision checks. Record accepted and rejected candidates with reasons.
- Closed 241/241 semantic-pair and 19/19 SERP-proxy reviews remain closed.
- Candidates remain research-only: no measured demand/CPC/difficulty, full Google SERP qualification, ASIN/product validation, semantic promotion, editorial approval or publication approval claimed.
- No source/canonical rows or duplicate ledgers changed for this gap review. No main/production/site/Cloudflare/DNS/Amazon/CI/deployment/PR/merge actions.
- GitHub remote only; local workstation working-tree state is not observable.

## Next action
Generate/research 60 Label Printers candidates (UK 30 / US 30), with separated printer types and use cases; validate every candidate against market-specific evidence and the complete pre-batch source/canonical inventory. Append only after exact-normalized and semantic-intent QA passes. Update this handoff, dashboard-equivalent continuity files and census record after commit. Continue to 12,527; do not repeat completed categories.


---

# Continuation checkpoint — 9 December 2026 (Label Printers batch 01)

**Branch:** `research/buyer-intent-1000-batch-01`  
**Batch commit:** `67a8adc7aac6429a7aff45f3f739be7b3d7294e8`  
**Batch files:** `research/BUYER_INTENT_UK_US_LABEL_PRINTERS_BATCH_01.csv` and `research/BUYER_INTENT_UK_US_LABEL_PRINTERS_BATCH_01.md`.

## Completed work
- Added 60 candidate phrases: 30 UK and 30 US, covering 4x6 shipping, courier/ecommerce workflows, barcode/inventory/asset tags, office/address rolls, portable Bluetooth product/price labels, colour inkjet product labels, and industrial/high-volume printers.
- Appended the 60 phrases to `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv`.
- Candidate CSV and research note are committed on the research branch only.
- Exact-normalized comparison against the full pre-batch source index and canonical inventory: **60/60 pass**, zero existing-layer collisions; **60/60 unique** within the batch.
- Re-read committed files and recalculated totals.

## Verified inventory after batch
- Source index: **7,690 rows / 7,683 unique**; 7 historical duplicate rows retained.
- UK source unique: **3,438**; US source unique: **4,245**.
- Canonical inventory: **1,000 unique**.
- Cross-layer exact overlap remains **7**.
- Combined unique inventory: **8,676 / 12,527 = 69.26%**.
- Remaining to target: **3,851**.

## Important QA status
- This batch passed exact-normalized deduplication only. It has **not** passed phrase-by-phrase SERP intent review or semantic near-duplicate adjudication. Courier-specific variants may be near-duplicates and should be checked against actual carrier SERPs; do not treat 60 phrases as 60 distinct proven search-demand opportunities.
- Category-level evidence and references are listed in the batch markdown. No search volume, CPC, keyword difficulty, ASIN/product fit, current Amazon availability, or conversion potential has been asserted.
- The batch remains research candidates only, not editorially approved or publishable.
- Do not reopen the closed 241/241 semantic-pair or 19/19 SERP-proxy reviews; these new candidates require their own targeted QA.

## Safeguards / not done
- No canonical inventory changes, no production/main changes, no website publication, no Cloudflare/DNS/noindex changes, no Amazon/affiliate links, no CI/deployment/PR/merge actions.
- Existing weather-station and document-scanner batches were not recreated or modified.
- Remote GitHub was used; local workstation working-tree state remains unknown.

## Next exact action
Run candidate-specific SERP and semantic-intent QA for the 60 Label Printer candidates. Consolidate or reject carrier variants where SERPs show no distinct printer-purchase intent; reject phrases whose SERPs resolve to postage labels/services/templates rather than printer hardware. Only after this QA should accepted candidates be considered for canonical inventory promotion. Then find the next uncaptured category gap; do not repeat completed categories.


---

# RESEARCH TRACK UPDATE — 9 December 2026 (QA triage and verified inventory)

This update supersedes earlier continuation instructions where they conflict with the verified figures or QA status below.

- Verified branch: `research/buyer-intent-1000-batch-01`. Starting handoff commit `f1a0f1698d2cd3b5ff5f9c6d00e6fc8e01004cd8` was confirmed as the branch head before this QA pass; the branch now contains the additional QA-note commit `323dbc43b4699477a063363bffae93c48a916cce`.
- Live source census: 7,890 rows / 7,883 exact-normalized unique (UK 3,538; US 4,345). Canonical inventory: 1,000 rows / 1,000 unique. Recomputed raw-phrase cross-layer intersection: 7 exact phrases (five sewing-machine; two microwave). Combined unique total: 8,876 / 12,527 (70.87%); remaining 3,651. Do not use the contradictory 5-overlap / 8,878 figures in older blocks.
- Portable Fridges 01: 200 rows (100 UK / 100 US), exact unique 200/200. Label Printers 01: 60 rows (30 UK / 30 US), exact unique 60/60. Exact-dedup QA is already complete; do not repeat it without a demonstrated defect.
- New provisional semantic/SERP triage note: `research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_QA_2026-12-09.md`. It records product-class boundaries, likely merge clusters, selective SERP evidence, unresolved cases and limits. It is NOT final phrase-level QA and does NOT approve either batch for canonical promotion or page publication.
- Portable Fridges: preserve the distinction between compressor fridges, thermoelectric electric coolers and passive cool boxes. Treat capacity increments, trip/vehicle modifiers, price bands and feature modifiers as potential overlaps until exact SERPs prove separate result sets. Medication/insulin coolers remain excluded.
- Label Printers: carrier-specific 4x6 shipping terms are provisionally one printer-hardware cluster unless SERPs show distinct intent. Keep durable thermal-transfer barcode/asset printing and dedicated colour roll-label printers as potentially distinct classes. Address/office/portable printer terms remain unresolved.
- Next: exact phrase or tightly grouped SERP adjudication for Portable Fridges, then Label Printers; record each ID's observed intent, cluster, keep/merge/reject, rationale and evidence URL/date. Only then discover the next gap against BOTH complete layers and prepare 200 candidates (100 UK / 100 US).
- This research chat does not build/edit pages or alter canonical inventory, production, `main`, Amazon, Cloudflare, DNS, indexing, CI, PRs, merges or deployment. The parallel page-building chat remains separate. GitHub-only checks cannot establish local workstation working-tree state.


---

# QA EVIDENCE ADDENDUM — 9 December 2026 (latest research checkpoint)

- Extended the research-only QA note at `research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_QA_2026-12-09.md`; its evidence update is commit `c72c36b655bb266c7309e939a5fb1c95c932eba7`.
- Portable Fridges targeted checks: reversible lids are confirmed product features; battery-status display is not yet established as a distinct feature/query (manuals support battery monitoring/protection); warranty-period and price-threshold phrases are filters/modifiers pending exact SERP evidence; market-stall/mobile-catering terms did not surface a clear consumer portable-fridge SERP and remain on hold. Capacity increments and vehicle/trip variants should be clustered, not counted as separate opportunities automatically.
- Label Printers targeted checks reinforce that Royal Mail/Evri/DPD and USPS/UPS/FedEx names commonly refer to the same 4x6 direct-thermal printer hardware. Merge carrier modifiers provisionally. Dedicated colour roll-label printers remain a distinct product class; barcode/asset labels remain a separate potential class because of durable thermal-transfer media. Address/office and portable Bluetooth phrases remain unresolved.
- These remain provisional semantic/cluster dispositions. Per-ID exact SERP adjudication is still required; neither batch is fully QA-approved, canonical-ready or page-ready.
- Exact deduplication is complete for both batches (Portable Fridges 200/200; Label Printers 60/60). Do not repeat it without a demonstrated defect.
- Next work is to complete the per-ID SERP disposition table for both existing batches. Only after that may the next full-layer category gap be selected and a new 200-candidate batch prepared (100 UK / 100 US).
- Live inventory remains 7,890 source rows / 7,883 unique + 1,000 canonical unique - 7 exact overlaps = 8,876 / 12,527 (70.87%); 3,651 remain. The canonical inventory is unchanged.
- No page/site/production/main/Amazon/Cloudflare/DNS/CI/PR/merge/deployment changes were made. Local workstation state remains unverified.


---

# QA CHECKPOINT UPDATE — 9 December 2026 (phrase-ID adjudication)

- Continued phrase-ID semantic triage and updated `research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_QA_2026-12-09.md` at commit `13de21f74daec0e5293e2bb934c767d962a7d900`.
- Portable Fridges: candidate IDs UK-PF-001–030 and US-PF-001–030 now have provisional cluster dispositions. Core vehicle/travel synonyms are merged; dual-zone is retained as a meaningful configuration; truck-cab and marine/fishing use cases remain on hold; frozen/fresh food and performance modifiers are merged into comparison criteria. IDs 031–100 in each market remain to be adjudicated.
- Label Printers: all 60 IDs (UK-LP-001–030 and US-LP-001–030) now have provisional cluster dispositions. Carrier names merge into one 4x6 shipping-printer intent; connectivity and ecommerce platform modifiers remain grouped pending exact SERP splits; barcode/inventory and durable thermal-transfer asset/warehouse clusters remain distinct candidates; dedicated colour roll-label printing remains distinct; office/address and handheld Bluetooth remain unresolved.
- These are provisional semantic groupings informed by representative SERP and technical evidence, not full exact-SERP checks for every phrase and not final approval. Do not mark either batch canonical-ready or page-ready.
- Exact deduplication remains closed (Portable Fridges 200/200; Label Printers 60/60); do not rerun it without a defect.
- Next task: adjudicate Portable Fridges UK-PF/US-PF-031–100, prioritising capacity, batteries, connectivity, power, use cases, brand, price and warranty terms. Then perform exact phrase/cluster SERP verification for any ambiguous groups before closing both batches.
- Inventory arithmetic unchanged: source 7,890 rows / 7,883 unique; canonical 1,000 unique; overlap 7; combined 8,876 / 12,527 (70.87%); remaining 3,651.
- No canonical inventory, page, production, `main`, Amazon, Cloudflare, DNS, indexing, CI, PR, merge or deployment changes. Local workstation state remains unverified.


---

# QA CHECKPOINT UPDATE — 9 December 2026 (all candidate IDs provisionally mapped)

- Extended `research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_QA_2026-12-09.md` at commit `baa1dda7cfb76d6e676e25a0a809874f51adf4c8`.
- All 200 Portable Fridges IDs (UK-PF-001–100 and US-PF-001–100) now have a provisional semantic cluster disposition. Capacity increments, price tiers, connectivity, batteries, power compatibility, energy/low-voltage features, noise, accessories and trip/vehicle variants are grouped as comparison modifiers rather than independent opportunities by default. Marine/truck, commercial catering, brand-family and battery-status-display terms remain HOLD pending exact SERP evidence.
- All 60 Label Printers IDs (UK-LP-001–030 and US-LP-001–030) have provisional semantic dispositions. Carrier variants merge provisionally into 4x6 shipping; durable thermal-transfer/barcode and dedicated colour roll-label hardware remain distinct product classes; office/address and handheld Bluetooth branches remain unresolved.
- This completes the initial semantic map of all 260 candidate rows, not final SERP QA. Exact phrase/cluster SERP checks, final Keep/Merge/Reject decisions and any canonical promotion remain outstanding. Do not count 260 as 260 independent opportunities.
- Next: exact SERP adjudication for the HOLD branches and high-value clusters, beginning with Portable Fridges truck/marine/commercial/brand/battery-status queries and Label Printers office/address/continuous-roll/portable Bluetooth/product labels. Record market, query, date, dominant product class, SERP overlap, decision and evidence URL.
- Exact deduplication remains closed; do not repeat without a demonstrated defect.
- Inventory unchanged: 7,890 source rows / 7,883 unique; 1,000 canonical unique; 7 overlaps; combined 8,876 / 12,527 (70.87%); remaining 3,651.
- Research branch only. No canonical, page, production, `main`, Amazon, Cloudflare, DNS, indexing, CI, PR, merge or deployment changes. Local workstation state is not verified.


---

# QA CHECKPOINT UPDATE — 9 December 2026 (targeted HOLD-branch SERP review)

- Added targeted HOLD-branch evidence to `research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_QA_2026-12-09.md` at commit `98b1a9eb990e3957f55e3c4e1d0a4546ffaef9fc`.
- Portable Fridges: US truck-cab/semi-truck queries surface dedicated 12V compressor-fridge buying guides; retain as a distinct audience candidate and verify UK separately. UK marine evidence includes portable compressor chest fridges but also built-in/drawer models; retain only portable marine units. Fishing-trip intent remains unresolved. Outdoor event/tailgating modifiers provisionally merge into general portable use; market-stall/mobile catering remains hold/likely out-of-scope pending exact SERP. Brand modifiers are merged into broad comparison by default; brand-specific pages require distinct current regional SERPs. Battery-status-display remains hold because low-voltage protection is not equivalent to visible state-of-charge display.
- Label Printers: UK evidence distinguishes desktop address/office roll printers (Brother QL/DYMO) from handheld tape label makers (P-touch/LabelManager). Split these as separate product classes. Bluetooth portable candidate IDs must be assigned by media width/type: 4x6 shipping unit, handheld tape device, or dedicated product-roll printer. Colour product-label printer remains distinct; bottle/food packaging are application modifiers unless SERPs split. Durable thermal-transfer asset/warehouse hardware remains distinct from direct-thermal shipping.
- All 260 candidate IDs have provisional semantic cluster mappings, but final exact-SERP Keep/Merge/Reject adjudication is not complete. Do not call the batches QA-approved, canonical-ready or page-ready.
- Next: finish exact SERP comparisons for Portable Fridges fishing, commercial catering, battery-status display, regional truck/marine and any brand-specific candidates; finish Label Printers Bluetooth portable, office/address, retail price-tag, waterproof and colour product-label splits. Record query, market, date, dominant result class, sibling overlap and decision.
- Exact deduplication remains closed. Inventory unchanged: 7,890 source rows / 7,883 unique; canonical 1,000 unique; overlap 7; combined 8,876 / 12,527 (70.87%); 3,651 remaining.
- Research branch only. No canonical inventory, page, production, `main`, Amazon, Cloudflare, DNS, indexing, CI, PR, merge or deployment changes. Local workstation state remains unverified.


---

# RESEARCH HANDOFF UPDATE — 9 December 2026 (260-row provisional decision register)

- New file: `research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_PROVISIONAL_DECISION_REGISTER_2026-12-09.csv`. It contains one row per candidate source ID: 260 rows total, 130 UK / 130 US, preserving original phrase and source ID plus provisional decision, cluster, rationale and final-SERP status.
- Provisional ledger counts: 17 KEEP (proposed cluster representatives only), 218 MERGE (phrases grouped into broader intent clusters; not deleted), 25 HOLD (unresolved intent/product class). Breakdown: Portable Fridges 5 KEEP / 178 MERGE / 17 HOLD; Label Printers 12 KEEP / 40 MERGE / 8 HOLD. These are not 17 validated keywords or pages.
- Corrected US-LP-005 “best wireless shipping label printer US” to the shipping-connectivity/workflow cluster, not the carrier-name cluster.
- QA report extended at commit `a9c7b628f5c24800244d5c6b2e698c164d1fca66` with targeted evidence and remaining closure requirements.
- Targeted evidence reinforces: compressor/thermoelectric/passive cooling are separate classes; Dometic brand models/capacity variants belong to comparison families unless brand SERPs split; truck-cab has a distinct US audience signal but UK remains unverified; mobile catering is commercial refrigeration, not automatically consumer portable fridge; fishing and battery-state-display remain unresolved. Label printer evidence supports separate direct-thermal shipping, durable thermal-transfer asset/warehouse and colour inkjet roll classes; Bluetooth portable query remains ambiguous by media width/workflow.
- **Important status:** exact deduplication is closed, semantic map and provisional row-level register are complete, but exhaustive exact-SERP adjudication for all 260 phrases is NOT complete. All final SERP fields remain pending. Do not promote candidates to canonical or pages.
- Next: exact SERP verification for all 25 HOLD rows, then representative cluster comparisons to resolve MERGE groups. Record market, exact query, check date, result titles/domains, dominant product class, sibling overlap, final decision and evidence URL. Only after this gate should any canonical-ready subset be proposed.
- Inventory arithmetic remains 8,876 / 12,527 (70.87%), 3,651 remaining, based on source census 7,890 rows / 7,883 unique, canonical 1,000 unique, and 7 exact overlaps. Recalculate only if source or canonical files change.
- Research branch only. No canonical inventory, pages, production, `main`, Amazon, Cloudflare, DNS, indexing, CI, PR, merge or deployment changes. Local workstation state is unverified.


---

# OWNER REASSURANCE / VALIDATION UPDATE — 9 December 2026

- Re-read the continuation prompt, handoff, QA report, both source candidate CSVs, provisional register, source census index and canonical inventory on the active research branch before continuing.
- Branch verification: at the start of this pass, research/buyer-intent-1000-batch-01 exactly matched the previously documented HEAD 145075c2c9d14cc61d88f4961a067f70ce01803b (no ahead/behind). Repository-wide recent commits included unrelated production/docs history; do not confuse those with research-branch progress.
- Verified all 260 provisional register rows match their source records exactly by source_id, phrase and market (260/260; zero missing/mismatched records).
- Found and disclosed a quality limitation in the previous register: source alignment was correct, but cluster mapping and generic evidence labels were provisional range-based assignments, not exact SERP validation for every phrase. Do not call all 260 decisions final.
- Targeted adjudications made with evidence: US-PF-020 -> KEEP provisional fishing-trip intent; UK-PF-020 remains HOLD; UK-PF-095 and US-PF-095 -> MERGE into PF-BATTERY-POWER because battery status display is a feature of battery-powered models, not yet a separate buying SERP; US-LP-022 -> KEEP provisional mobile retail price-tag printer intent; UK-LP-022 remains HOLD.
- Current provisional ledger: 260 rows; 19 KEEP / 220 MERGE / 21 HOLD. Category split: Portable Fridges 6 / 180 / 14; Label Printers 13 / 40 / 7. KEEP are proposed cluster representatives only, not approved keywords/pages.
- QA report appended with exact evidence notes and the remaining 21 HOLDs. Register extended with targeted_serp_note and targeted_evidence_urls; untouched rows explicitly state no new targeted adjudication in this pass.
- Remaining work: resolve the 21 HOLDs market by market, then compare exact SERP overlap for each KEEP representative against MERGE siblings. Capture query, market, check date, top result titles/domains, dominant product class, overlap and final disposition. Do not rerun dedup or recreate the 260-row mapping.
- Inventory baseline remains as previously verified: source census 7,890 rows / 7,883 unique; canonical inventory 1,000 unique; 7 overlaps; combined unique 8,876 / 12,527 (70.87%); 3,651 remaining. Do not rerun dedup absent a source-file change or demonstrated defect.
- No canonical inventory or page-builder changes. No production, main, Amazon, Cloudflare, DNS, indexing, CI, PR, merge or deployment changes. Research branch only; local workstation state remains unverified.


---

# CONTINUATION CHECKPOINT — 9 December 2026 (targeted HOLD review)

- Verified starting branch HEAD was exactly `073fe4fecb7c85645998dedff0d41cebba13113f`; no concurrent branch movement at start. Continued only on `research/buyer-intent-1000-batch-01`.
- Re-read the active provisional register and QA report. Did not rerun dedup, rebuild the 260-row register, change canonical inventory, or touch page-build/production work.
- New evidence-backed provisional decision: `UK-PF-017` (“best portable fridge for truck cab UK”) -> KEEP in `PF-TRUCK`. A UK-localised BougeRV truck-driver fridge guide explicitly targets cab/sleeper use and portable compressor units. Evidence: https://uk.bougerv.com/blogs/news/best-mini-fridge-for-truck-drivers. This is a manufacturer guide, so representative-vs-generic SERP overlap remains a required next gate; not page approval.
- Other researched HOLDs were deliberately not forced into decisions: UK-PF-007 electric camping (thermoelectric/compressor mix); UK-PF-020 fishing (no dedicated UK fridge comparison found); US marine queries (portable electric and fitted marine equipment mixed); US-PF-086 Anker EverFrost (brand/model-led); UK-LP-021/022/023/024 (media width, price-gun, print-service and printer-class ambiguity).
- New provisional ledger: 260 rows; 20 KEEP / 220 MERGE / 20 HOLD. Portable Fridges 7 / 180 / 13; Label Printers 13 / 40 / 7. Final exact phrase-level SERP QA remains pending for all rows.
- Updated the provisional register and QA report with the UK-PF-017 evidence and this pass's non-dispositive observations. QA report section 15 contains the evidence inventory and next checks.
- Do not repeat the closed exact deduplication or source alignment checks absent a demonstrated defect. Do not create a new category batch yet. Next work: resolve remaining 20 HOLDs market by market, then compare each KEEP representative against MERGE siblings using exact local SERPs and record result titles/domains, product class and overlap.
- No canonical promotion, page edits, publication, Amazon/ASIN changes, Cloudflare, DNS, indexing, CI, PR, merge, deployment, or production changes. No approval requested or implied.


---

# RESEARCH WORKSTREAM CHECKPOINT — 9 December 2026 (Label Printers QA + Portable Fridge triage)

## Scope separation
- The parallel chat is building pages. This workstream remains keyword/source research only on `research/buyer-intent-1000-batch-01`.
- Do not edit page-builder files, canonical inventory, production, `main`, Amazon links/ASINs, Cloudflare, DNS, indexing, CI, PRs or deployments. No publishing or page creation is approved here.
- Branch was verified unchanged against the prior research HEAD before starting this checkpoint. All updates below were committed to this research branch.

## Reconciled candidate batches
- Label Printers Batch 01: 60 rows, 30 UK / 30 US, IDs UK-LP-001..030 and US-LP-001..030. Confirmed present, matched 60/60 to the provisional decision register by exact ID and phrase. No new phrases and no repeated deduplication.
- Portable Fridges Batch 01: 200 rows, 100 UK / 100 US, IDs UK-PF-001..100 and US-PF-001..100. Confirmed present.
- Combined candidate ledger for both batches: 260 source-aligned rows.

## New research outputs
- Updated `research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_PROVISIONAL_DECISION_REGISTER_2026-12-09.csv` with ID-level first-pass semantic triage for all 60 Label Printer rows, plus market-localized portable-fridge decisions for four HOLD phrases.
- Created `research/BUYER_INTENT_LABEL_PRINTERS_BATCH_01_SEMANTIC_QA_2026-12-09.md`, with all 60 IDs, decisions, product-class boundaries, representative SERP evidence and exact successor actions.
- Extended `research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_QA_2026-12-09.md` with section 16.

## Current provisional status
- Combined 260 rows: **22 KEEP / 220 MERGE / 18 HOLD**.
- Portable Fridges: **9 KEEP / 182 MERGE / 9 HOLD**.
- Label Printers: **13 KEEP / 38 MERGE / 9 HOLD**.
- Label Printer HOLD IDs: UK-LP-020, UK-LP-021, UK-LP-022, UK-LP-023, UK-LP-024, US-LP-019, US-LP-021, US-LP-023, US-LP-024.
- Portable Fridge targeted changes: UK-PF-007 -> KEEP provisional `PF-ELECTRIC-COOLBOX`; US-PF-007 -> MERGE `PF-CORE`; US-PF-018 -> KEEP provisional `PF-BOAT-PORTABLE`; US-PF-019 -> MERGE `PF-BOAT-PORTABLE`. UK/US marine cabin, UK fishing, commercial catering and other remaining ambiguity are still open.
- Keep/Merge decisions are provisional only. `final_serp_qa` remains pending. No query volume/CPC, Amazon product/ASIN fit or canonical promotion has been completed.

## Semantic boundaries that must be preserved
- Shipping printer: usually 4×6 direct thermal. Courier names/platform names and connection types are generally modifiers, not unique printer categories.
- Barcode and durable thermal-transfer asset printing are related but not identical.
- Office address-roll printers differ from parcel printers and narrow tape label makers.
- Bluetooth mobile printing must be separated by media width/workflow: narrow tape, 2-inch product labels and 4-inch courier labels are different hardware intents.
- Retail shelf-price printer vs manual price gun vs narrow label maker must not be mixed.
- Dedicated colour inkjet roll-label printers are a different hardware class from monochrome shipping printers; bottle/food use cases are modifiers unless their SERPs split.
- Industrial continuous-duty thermal-transfer models are distinct from desktop small-business equipment.
- Portable boat fridges must be separated from fixed marine galley/drawer appliances; UK SERPs must not inherit US decisions automatically.
- Electric camping coolboxes span compressor and thermoelectric technology. Do not call every electric coolbox a compressor fridge.
  
## Next exact sequence
1. Finish the remaining 18 HOLD rows with exact UK and US localized queries. For each, record date, exact query, top results/titles/domains, dominant device class, competing intent (hardware/media/service/manual price gun/fixed fridge), overlap and disposition.
2. Compare each KEEP representative with its associated MERGE siblings. Record top-result overlap rather than assuming same cluster from wording alone.
3. Confirm market-specific availability and whether the resulting device class is a plausible consumer affiliate purchase. Only after these checks may a canonical-ready subset be proposed for owner review.
4. Do not open a new category/phrase batch until these two batches' semantic/SERP gates are sufficiently closed. The research cadence target remains **200 candidates per cycle (100 UK + 100 US)** once the current gate is complete; volume never overrides quality.

## Baseline and safeguards
- Do not rerun exact dedup or recompute source inventory arithmetic unless a source file changed or a concrete inconsistency is demonstrated.
- Previous inventory baseline for this workstream: source census 7,890 rows / 7,883 unique; canonical inventory 1,000 unique; 7 cross-layer overlaps; combined 8,876 / 12,527 (70.87%), remaining 3,651. These numbers describe the previous verified baseline, not semantic approvals.
- Local workstation state is unverified.
- A new batch being recorded in GitHub does not mean it is semantically approved or page-ready.


---

# LATEST RESEARCH STATE — 9 December 2026 (supersedes earlier same-day checkpoints)

- Continued after the 60-row Label Printers semantic triage; did not open a new batch.
- Reconciled both existing batches: Label Printers 60 (30 UK + 30 US) and Portable Fridges 200 (100 UK + 100 US). All 60 LP IDs still align to the ledger; no phrase rows added or removed.
- Updated six more provisional dispositions:
  - UK-PF-018, UK-PF-019, UK-PF-020 -> MERGE into `PF-CORE`: UK marine and fishing modifiers did not show a separate multi-product portable-only comparison; the UK fishing evidence is one product field review.
  - US-PF-086 -> MERGE into `PF-BATTERY-POWER`: Anker EverFrost is one brand/model within a multi-brand battery-powered fridge category.
  - UK-LP-020 and US-LP-019 -> MERGE into `LP-OFFICE-ADDRESS`: two-colour print is a feature of Brother QL desktop roll printers.
  - UK-PF-077 -> MERGE into `PF-CORE`; US-PF-077 -> MERGE into `PF-BOAT-PORTABLE`: explicit portable boat-cabin phrases are use-case modifiers; fixed galley/drawer appliances remain excluded.
- Current provisional ledger, verified from the live CSV: 260 rows, **22 KEEP / 228 MERGE / 10 HOLD**.
- Category split: Portable Fridges **9 KEEP / 188 MERGE / 3 HOLD**; Label Printers **13 KEEP / 40 MERGE / 7 HOLD**.
- Remaining HOLD IDs: UK-PF-079, UK-PF-080, US-PF-080; UK-LP-021, UK-LP-022, UK-LP-023, UK-LP-024; US-LP-021, US-LP-023, US-LP-024.
- The 3 refrigeration HOLDs are market-stall/mobile-catering commercial contexts. Do not treat them as consumer portable-fridge pages unless localized SERPs and actual retail product class support consumer Amazon purchases.
- The 7 label-printer HOLDs still need device/media disambiguation: 2-inch mini printer vs 4-inch mobile printer, electronic retail printer vs manual price gun, product-label device class, and waterproof print media vs services.
- Updated QA report section 18 with these latest decisions and counts. The Label Printer companion QA's two-colour entries were amended to MERGE and its totals to 13/40/7.
- All final exact phrase/representative SERP fields remain pending. Search-volume/CPC, Amazon UK/US product/ASIN suitability, and canonical promotion are not complete.
- **Next work:** finish these exact 10 HOLDs; then run representative-vs-sibling exact SERP overlap checks across all KEEP/MERGE clusters. Do not rerun dedup or recreate either batch. Only after QA is closed should the next research gap be selected and developed at the target cadence of 200 candidates (100 UK + 100 US).
- Page-building work in the parallel chat stays separate. Do not touch page-builder files, canonical inventory, production, main, Amazon, Cloudflare, DNS, indexing, CI, PRs, merges or deployments.


---

# AUTHORITATIVE RESEARCH CHECKPOINT — 9 December 2026 (supersedes earlier 22/228/10 and 22/230/5 checkpoints)

## Active workstream separation
- Research work only. A parallel chat is building product pages; do not overlap with it.
- Continue only on `research/buyer-intent-1000-batch-01`. No work on page-builder files, canonical inventory, `main`, production, Amazon, Cloudflare, DNS, indexing, CI, PR, merge or deployment.
- No candidate is page-approved by this checkpoint.

## Actual candidate batches on the branch
- Portable Fridges Batch 01: 200 stored candidate rows, 100 UK + 100 US, IDs UK-PF-001..100 and US-PF-001..100.
- Label Printers Batch 01: 60 stored candidate rows, 30 UK + 30 US, IDs UK-LP-001..030 and US-LP-001..030.
- The 60 Label Printer source IDs have been checked against the unified ledger by exact ID and phrase: 60/60 aligned. No duplicate scan was repeated; no rows were imported again.

## Current live unified provisional register
File: `research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_PROVISIONAL_DECISION_REGISTER_2026-12-09.csv`

Verified from live GitHub:
- **260 source rows = 22 KEEP / 235 MERGE / 0 HOLD / 3 REJECT**.
- Portable Fridges: **200 = 9 KEEP / 188 MERGE / 0 HOLD / 3 REJECT**.
- Label Printers: **60 = 13 KEEP / 47 MERGE / 0 HOLD / 0 REJECT**.
- Three REJECT rows are UK-PF-079, UK-PF-080 and US-PF-080 (market-stall/mobile-catering commercial refrigeration). They remain in the file with reasons and evidence for auditability; they are excluded from consumer portable-fridge intent, not deleted.
- There are no remaining provisional HOLD rows, but **all 260 `final_serp_qa` values are still PENDING**. This means semantic triage is closed for now, not exact query-level SERP approval.

## Key newly completed work
- Source-level semantic triage added for all 60 Label Printers rows, and new detailed report:
  `research/BUYER_INTENT_LABEL_PRINTERS_BATCH_01_SEMANTIC_QA_2026-12-09.md`
- Representative-vs-sibling overlap review for principal Label Printer groups documented in section 20 of both batch QA reports:
  - Shipping: 4×6 direct thermal; carrier/marketplace/connection variants are mostly modifiers.
  - General barcode/stockroom: broad small-business class, with distinct widths and tasks.
  - Durable thermal-transfer asset/inventory: separate from short-lived direct thermal due ribbon/material and label lifespan.
  - Office address rolls: separate desktop roll workflow; distinguish from 4×6 shipping and handheld tape.
  - Colour roll product label: dedicated inkjet roll hardware; brand/bottle/food application modifiers.
  - Industrial high-volume: wide-media continuous-duty class distinct from desktop devices.
  - Mobile Bluetooth: separate by media width; 2-inch product/barcode unit is not a 4-inch shipping printer or cassette tape label maker.
  - Retail price tags: UK result mixes printed shelf tags, ESL display infrastructure and mechanical price guns; UK-LP-022 was routed provisionally into retail print labels, but Amazon-compatible consumer hardware fit remains unproven.
  - Waterproof output: media/ink/ribbon property, not one printer technology; printer and substrate must be validated together.

## Final decisions made in this pass (all provisional semantic routing)
- UK-PF-018, UK-PF-019, UK-PF-020 -> MERGE into portable-fridge core: UK marine/fishing modifiers lack an independent multi-model portable-only comparison at this stage.
- US-PF-086 -> MERGE into battery-powered portable-fridge comparison; Anker EverFrost is brand/model modifier.
- UK-PF-077 -> MERGE portable phrase into core; US-PF-077 -> MERGE into boat-portable; cabin wording is a modifier, fixed galley/drawer equipment excluded.
- UK-PF-079, UK-PF-080, US-PF-080 -> REJECT from consumer portable-fridge scope; B2B market-stall/mobile catering refrigeration.
- UK-PF-007 -> KEEP electric camping coolbox candidate; US-PF-007 -> MERGE into general portable fridge core.
- US-PF-018 -> KEEP portable boat fridge candidate; US-PF-019 -> MERGE into boat-portable.
- UK-LP-020 and US-LP-019 -> MERGE into office/address rolls (two-colour is a device feature).
- UK-LP-021 and US-LP-021 -> MERGE into compact 2-inch barcode/product printer class, not 4-inch shipping.
- UK-LP-022 -> MERGE into retail print / shelf-tag label class, with B2B/affiliate fit still unknown. Keep distinct from ESL and manual price gun.
- UK-LP-023, US-LP-023 -> MERGE into colour/product-roll label printer class, broad query, not a new device family.
- UK-LP-024, US-LP-024 -> MERGE into relevant product-label roll class as waterproof/media modifier; no claim that every model prints waterproof.

## File updates and documentation
- Unified register updated with row-level decisions, targeted evidence notes and URLs.
- Main batch QA report updated with sections 15–20, including all targeted adjudications, count updates, and representative overlap review.
- Label Printer detailed semantic QA report updated with all 60 IDs, class boundaries, market-level evidence and representative comparisons.
- This checkpoint should supersede older append-only notes in these files when counts conflict. Do not quote the older totals 19/220/21, 20/220/20, 22/228/10, or 22/230/5.

## Important remaining gates
1. **Exact query-level SERP matrix is NOT complete.** Need top 5–10 organic titles/domains for every query or a fully specified defensible query-vs-representative table, market-localised. Category guides above are supporting evidence, not a substitute for all 260 exact phrases.
2. The register's `final_serp_qa` is PENDING for all 260 rows. Do not change until the exact query-level matrix supports it.
3. Search volume/CPC not completed.
4. Current Amazon UK and US product catalog availability, model suitability and exact ASINs not completed. Do not invent.
5. Canonical promotion and content/page approval not completed.
6. No exact inventory arithmetic recalculation is needed; previous baseline remains 8,876 / 12,527 (70.87%), 3,651 remaining, unless source/canonical files change.
7. Once exact SERP and product-fit gates close, prepare a proposed canonical-ready subset for owner review. Do not auto-import it.

## Immediate next steps for successor
1. Use the live CSV; do not recreate the candidate set or dedup.
2. Build exact query matrix by market. Prioritise:
   - Label Printer: 4×6 shipping siblings; barcode vs asset-transfer; address/office; 2-inch Bluetooth; colour product labels; industrial/warehouse; retail price tag.
   - Portable Fridges: core vs electric coolbox; boat-portable vs generic; dual-zone/battery/power variants; remaining merge siblings.
3. Record exact query, date, market, organic top titles/domains, product family, overlap with representative, exclusions and final disposition.
4. After SERP closure, validate current Amazon UK/US hardware classes and likely ASIN matches. Do not perform this via speculative ASIN generation.
5. Only after approval and no conflict with the parallel page-builder, propose a canonical subset. Do not write canonical yet.

## Research cadence
- Next *new category* batch only after these two stored batches pass the remaining exact SERP and Amazon-fit gates.
- Future cycle target: 200 candidates (100 UK + 100 US); count is a candidate target, not approval quota.


## QA evidence checkpoint — 15 December 2026 (Label Printers pass 17)

Pass 17 added supporting comparisons for 4-inch parcel vs office/address media, small-business barcode vs shipping workflow, and desktop vs industrial thermal-transfer workload. This is supporting web-search/manufacturer evidence only, not certified Google organic top-10 or Search Console data. No candidate or source-census rows were added, removed, or deduplicated; no phrase-inventory recount was performed. The last documented programme baseline remains 8,876 / 12,527 (70.87%), 3,651 remaining. All 260 candidate `final_serp_qa` statuses remain PENDING; no Amazon fit/ASIN, canonical promotion or new 200-candidate batch. See `research/BUYER_INTENT_LABEL_PRINTERS_SHIPPING_BARCODE_INDUSTRIAL_COMPARISON_PASS_2026-12-15_17.md`.

## Verified unique phrase inventory recalculation — 15 December 2026

- Added `research/BUYER_INTENT_UNIQUE_PHRASE_INVENTORY_RECALCULATION_PASS_2026-12-15.md`; report commit `f415525eec014521744c92b66a579fe1c22ee161`.
- Recalculated from raw `phrase` and `candidate_phrase` fields in the live source census index and canonical inventory using identical Unicode NFKC / lowercase / apostrophe / ampersand / punctuation / whitespace normalization.
- Source index: 7,890 rows / 7,883 unique (UK 3,538; US 4,345). All 7,890 stored normalized keys match recomputation; zero mismatches.
- Canonical inventory: 1,000 rows / 1,000 unique.
- Exact cross-layer overlap: 7 (all UK). Combined unique stock: **8,876 / 12,527 = 70.85%**, remaining **3,651**.
- Corrected the prior displayed percentage 70.87% to 70.85%. The 8,876 count is independently confirmed. Earlier 5-overlap / 8,878 arithmetic is not supported by the current raw-field calculation.
- Source index references 136 distinct source CSV paths; all 136 exist in the branch tree. Other CSVs are canonical or derived audit/review/routing/SERP/decision artifacts and are not extra source phrases.
- No source/canonical row changed, no phrase added or deleted, no dedupe rerun or candidate QA status changed. This count is inventory stock only, not SERP/Amazon/page approval.
- Next: continue only with genuinely new unique accepted phrases under the existing 200-candidate workflow; update the source index and recalculate only when a new batch is integrated. Do not repeat this calculation unless source or canonical data changes.
