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
- The separate historical duplicate decision ledger contains 7 rows, but its 7 phrases do **not** match these 5 current cross-layer overlaps. Do not conflate ledger row count, source duplicate excess rows, and current cross-layer overlaps. Reconcile the ledger's scope/history in a separate audit; do not alter it based on assumptions.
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
