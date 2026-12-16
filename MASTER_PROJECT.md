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
- Separate canonical inventory: **1,000 unique**; unchanged.
- Source/canonical exact overlaps: **7**, all pre-existing UK overlaps; unchanged.
- Combined programme inventory: **8,316 / 12,527 (66.38%)**; **4,211 remaining**.
- Latest addition: **60 electric-kettle candidates**, UK 30 (`UK-EK-001..030`) and US 30 (`US-EK-001..030`), in `research/BUYER_INTENT_UK_US_ELECTRIC_KETTLES_BATCH_01.csv`; evidence and QA in `research/BUYER_INTENT_UK_US_ELECTRIC_KETTLES_BATCH_01.md`.
- Gap gate: zero relevant electric-kettle phrase-family matches in the complete pre-batch source index and canonical inventory. The isolated hot-water-dispenser phrase is a different product class.
- Exact-normalized QA: 60/60 unique; zero collision with prior source index, canonical inventory or within batch. Exact-text/category-gap screening only; not semantic approval, search-volume/CPC evidence, full SERP qualification, product/ASIN verification, page QA or publication approval.
- Evidence includes Good Housekeeping UK, Which?, Hoppin Hopper, Bon Appétit, Tom's Guide and Food Network; URLs and limits are in the evidence note.
- Do not rerun closed 241/241 semantic-pair or 19/19 SERP-proxy reviews. No canonical inventory, duplicate decisions, old source records, production/main, website, Cloudflare, DNS, Amazon, CI, PR, merge or deployment changes.
- Next: continue category-gap discovery from the complete source index and canonical inventory; do not repeat completed category batches.

---

# LATEST OWNER CHECKPOINT — 9 December 2026 (UK/US vacuum-sealers batch 01)

**Active branch:** `research/buyer-intent-1000-batch-01`  
**Verified base commit before this batch:** `67e910a7a10152846e84d00c7619d3eb2ad340c6`  
**Owner target:** 12,527 exact-normalized unique candidate phrases across UK and US.

- Source index: **7,270 rows**, **7,263 exact-normalized unique** (UK **3,228**, US **4,035**).
- Separate canonical inventory: **1,000 / 1,000 unique**; unchanged.
- Source/canonical exact overlaps: **7**, all pre-existing UK overlaps; unchanged.
- Combined programme inventory: **7,263 + 1,000 - 7 = 8,256 / 12,527 (65.91%)**; **4,271 remaining**.
- Latest addition: **60 vacuum-sealer candidates**, UK 30 (`UK-VS-001..030`) and US 30 (`US-VS-001..030`), in `research/BUYER_INTENT_UK_US_VACUUM_SEALERS_BATCH_01.csv`; evidence and QA in `research/BUYER_INTENT_UK_US_VACUUM_SEALERS_BATCH_01.md`.
- Gap gate: zero relevant vacuum-sealer / food-vacuum-packing concept records in both the complete pre-batch source index and canonical inventory. The unrelated canonical travel-compression-bag phrase was not treated as coverage.
- Exact-normalized QA: 60/60 unique; zero collision with prior source index, canonical inventory, or within batch. Source index append is 60 rows. This is exact-text/category-gap screening only, not semantic approval, search-volume/CPC evidence, full SERP qualification, product/ASIN verification, page QA or publication approval.
- Evidence includes UK Product Inspector, PriceSpy UK, Plan and Organise and Testix; US NBC Select, Good Housekeeping, Vacuum Sealer Report and SupplyUSA. URLs and scope limits are recorded in the evidence note.
- Do not rerun closed 241/241 semantic-pair or 19/19 SERP-proxy reviews. No canonical inventory, duplicate decisions, old source records, production/main, website, Cloudflare, DNS, Amazon, CI, PR, merge or deployment changes.
- Next: continue source+canonical category gap discovery. Reconcile counts from the full index and canonical inventory; only add evidenced, independently useful buyer tasks after exact-normalized and concept-family checks.

---



# LATEST OWNER CHECKPOINT — 9 December 2026 (US leaf-vacuum batch 01)

**Active branch:** `research/buyer-intent-1000-batch-01`  
**Owner target:** 12,527 exact-normalized unique candidate phrases across UK and US.

- Source index: **7,210 rows**, **7,203 exact-normalized unique** (UK **3,198**, US **4,005**).
- Separate canonical inventory: **1,000 / 1,000 unique**; unchanged.
- Source/canonical exact overlaps: **7**, all existing UK overlaps; unchanged.
- Combined programme inventory: **7,203 + 1,000 - 7 = 8,196 / 12,527 (65.43%)**; **4,331 remaining**.
- Latest addition: **30 US leaf-vacuum candidates**, IDs `US-LV-001..030`, file `research/BUYER_INTENT_US_LEAF_VACUUMS_BATCH_01.csv`; evidence and QA in `research/BUYER_INTENT_US_LEAF_VACUUMS_BATCH_01.md`.
- Gap gate: zero leaf/garden-vacuum matches in the pre-batch source index; two UK-only canonical umbrella phrases; no US coverage. Added US only, without extending UK near-duplicates.
- Exact-normalized QA: 30/30 unique; zero collision with the pre-existing source index, canonical inventory, or within batch. Source index append is 30 rows. This is exact-text QA, not semantic approval, volume/CPC evidence, full SERP qualification, product/ASIN verification, page QA or publication approval.
- Evidence: Good Housekeeping (25 Sep 2026), Bob Vila (24 Nov 2026), Popular Mechanics (18 Nov 2026); source URLs are recorded in the batch evidence note.
- Do not rerun closed 241/241 semantic-pair or 19/19 SERP-proxy reviews. No canonical inventory, duplicate decisions, existing source records, production/main, website, Cloudflare, DNS, Amazon, CI, PR, merge or deployment changes.
- Next: continue full source+canonical category gap discovery. Prioritize truly absent market-specific buyer tasks; append only after evidence and exact-normalized checks. Reconcile counts from source index and canonical inventory rather than adding raw rows.
# LATEST OWNER TARGET CHECKPOINT — 9 December 2026 (after garden-sprayers and garden-hose-timers batches 01)

Active target: **12,527** exact-normalized unique buyer-intent candidates across UK and US.

- Active branch: `research/buyer-intent-1000-batch-01`.
- Source index: **7,180 rows**, **126 distinct source CSV paths**.
- Exact-normalized source unique: **7,173** (UK **3,198**, US **3,975**); seven known excess US duplicate rows remain governed by the historical duplicate-decision ledger.
- Separate canonical inventory: **1,000 rows / 1,000 exact-normalized unique phrases**.
- Source/canonical exact overlap: **7** pre-existing overlaps, all UK (five sewing-machine phrases and two microwave phrases). Preserve all original source records; do not count overlaps twice.
- Combined programme candidate inventory: **7,173 + 1,000 - 7 = 8,166 / 12,527 (65.22%)**; **4,361 remaining**.
- Newest additions in this session: **120 candidates**: garden sprayers (UK 30 / US 30; `UK-GSP-001..030`, `US-GSP-001..030`) and garden hose timers (UK 30 / US 30; `UK-GHT-001..030`, `US-GHT-001..030`).
- Both families were absent from the complete pre-batch source index and canonical inventory; each batch passed exact-normalized screening against both layers and internally with zero collisions.
- Evidence: `research/BUYER_INTENT_UK_US_GARDEN_SPRAYERS_BATCH_01.md` and `research/BUYER_INTENT_UK_US_GARDEN_HOSE_TIMERS_BATCH_01.md`; source CSVs are listed in those notes.
- Candidate-only: no measured search volume, CPC, difficulty, full SERP qualification, semantic approval, product/model/SKU/ASIN verification, page QA or publication approval claimed.
- Existing 241/241 semantic-pair review and 19/19 SERP-proxy review remain closed; do not rerun.
- No canonical inventory row changed. No duplicate/rejected provenance deleted. No production/main, website pages/products, Cloudflare, DNS, indexing directives, Amazon links, CI, PR/merge or deployment changes.
- Next: continue category-gap discovery against both complete inventories; only add independently supported buyer tasks after exact-normalized dedupe and cross-market evidence review.


# CONTINUATION UPDATE — 9 December 2026 (garden vacuum gap review)

- Verified repository: `ralabsi95-spec/smartpickhub`; active research branch: `research/buyer-intent-1000-batch-01`; branch head before this review: `fd65e2ae3b2fc12f77d02683a6dd6500e4ff9326`.
- Re-read the live opening checkpoint in `AGENT_HANDOFF.md`, `MASTER_PROJECT.md`, `PROGRESS_100_STEPS.md`, and the source census note. Latest baseline remains **8,166 / 12,527 (65.22%)**, with **4,361 remaining**; source index 7,180 rows / 7,173 exact-normalized unique; canonical inventory 1,000 unique; seven source/canonical overlaps; seven historical duplicate decisions.
- Located the canonical and duplicate-decision files: `research/BUYER_INTENT_1000_CANONICAL_INVENTORY.csv`, `research/BUYER_INTENT_HISTORICAL_DUPLICATE_CANONICAL_DECISIONS_2026-12-06.csv`, and corroborating exact-duplicate audit `research/BUYER_INTENT_EXACT_DUPLICATES_2026-12-03.csv`.
- Audited `Garden Vacuum / Leaf Vacuum`: no relevant source-index hits, but two canonical UK phrases exist (leaf blower vacuum shredder; 3-in-1 garden blower vacuum). Therefore this is **not** a fully empty category and no batch was added. More UK phrase additions risk near-duplicate intent; US-only expansion remains a future candidate after semantic distinction review.
- Reviewed 2026 cross-market buying evidence: UK Products Compared, DIY Garden and The Standard; US Good Housekeeping, Popular Mechanics and Bob Vila. Evidence supports category relevance and decision facets, not volume/CPC.
- Created `research/BUYER_INTENT_GARDEN_VACUUM_GAP_REVIEW_2026-12-09.md` in this commit. It records inventories, evidence, scope boundaries, and the no-add decision.
- No candidate CSVs, source index, canonical inventory, historical decision ledger, guides/products, production/main, site, Cloudflare, DNS, Amazon, CI, PRs, merges or deployments were changed.
- Do not repeat this garden-vacuum review without new inventory data. Next action: inspect the 2026-12-09 gap review, then continue source+canonical cross-layer category discovery. Add phrases only for independently evidenced buyer tasks with exact and semantic screening; maintain target 12,527 and do not rerun closed 241/241 or 19/19 reviews.

---

# Continuation audit — 8 December 2026 (post water-flosser review)

- Verified active research branch: `research/buyer-intent-1000-batch-01`.
- Verified branch head before this documentation-only checkpoint: `8316e9c015d8aeb75bf052f24438d7c96c74c58c` (water-flosser handoff update).
- Re-read `AGENT_HANDOFF.md`, `MASTER_PROJECT.md`, `research/BUYER_INTENT_CANDIDATE_BATCH_SOURCE_CENSUS_2026-12-06.md`, the source working index, and the electric-toothbrush and water-flosser evidence notes.
- Re-fetched and parsed `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv`: 6,940 rows, 118 source CSV paths; 6,933 exact-normalized unique phrases (UK 3,078; US 3,855), with the seven existing US excess rows handled by the established duplicate-decision ledger.
- Cross-layer count remains 6,933 + 1,000 - 7 = **7,926 / 12,527 (63.27%)**, with 4,601 remaining. Preserve the seven original overlaps; do not delete source records or count them twice.
- Confirmed both 8 December oral-care batches exist: electric toothbrushes (60: UK 30 / US 30) and water flossers (60: UK 30 / US 30). Each evidence note reports zero exact-normalized collisions against the pre-batch source index, canonical inventory, and within its batch. All remain research candidates, not approved pages/products.
- Additional non-mutating coverage probe: the source working index returned zero matches for the tested steam-iron/ironing-system phrase family (steam iron, steam-generator iron, ironing board/system, clothes iron, steam press, rotary iron, pressing station). Existing garment-steamer phrases are present (27 hits), so do not conflate steam irons with garment steamers.
- Cross-market evidence review recorded at `research/BUYER_INTENT_STEAM_IRONS_GAP_REVIEW_2026-12-08.md` (UK: Good Housekeeping / Which? / The Independent; US: Good Housekeeping / TechGearLab / Consumer Reports). This supports category relevance only; it does not clear the missing canonical-inventory check.
- **Important gate:** the exact path/format of the separate 1,000-phrase canonical inventory and its duplicate-decision ledger are not identified in the currently accessible handoff. Therefore the steam-iron family is only a *source-index gap candidate*, not a confirmed cross-layer gap. Do not create or append a phrase batch until the canonical inventory is located and checked. Do not repeat the already completed toothbrush, water-flosser, ventilation/hood, floorcare, appliance or other existing batches.
- No candidate rows, source files, products, pages, guide status, production/main, Cloudflare, DNS, Amazon links, indexing directives, PRs, merges, CI or deployments were changed in this audit. This note is documentation only.
- Next precise action: locate the authoritative 1,000-phrase canonical inventory and duplicate-decision ledger in this branch; then run the same exact-normalized coverage check for the steam-iron family before deciding whether a new UK/US batch is justified.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after electric-toothbrush batch 01; cross-layer reconciliation corrected)

Active target: **12,527** exact-normalized unique buyer-intent candidates across UK and US.

- Source index: **6,880 rows**, **116 distinct source CSV paths**.
- Exact-normalized source unique: **6,873** (UK **3,048**, US **3,825**); seven known excess US duplicate rows remain excluded by the existing source duplicate-decision ledger.
- Separate canonical inventory: **1,000 unique phrases**.
- Cross-layer reconciliation: **7 pre-existing exact overlaps** between source index and canonical inventory, all UK (five sewing-machine phrases and two microwave phrases). None belongs to the electric-toothbrush batch. These seven must not be counted twice.
- Combined programme candidate inventory after cross-layer deduplication: **7,866 / 12,527 (62.79%)**; **4,661 remaining** (UK **4,041**, US **3,825**).
- New additions: **60** (UK 30 electric toothbrushes; US 30 electric toothbrushes).
- Exact-normalized collisions between new batch and prior source index: **0**; between new batch and canonical inventory: **0**; within-batch duplicates: **0**.
- Important correction: previous handoff snapshots stated zero cross-layer overlap and therefore overstated the combined programme inventory by **7**. The canonical inventory remains intact; no rows deleted. The overlap ledger is now explicitly noted here and in the batch evidence.
- Evidence note: `research/BUYER_INTENT_UK_US_ELECTRIC_TOOTHBRUSHES_BATCH_01.md`; source CSVs listed there.
- Candidate-only: no measured search volume, CPC, difficulty, full SERP qualification, semantic approval, product/model/SKU/ASIN verification, page QA or publication approval claimed. No production changes.
- Active branch: `research/buyer-intent-1000-batch-01`. Do not touch `main`, production, Cloudflare, domain, indexing directives, Amazon links or deployment. Closed 241/241 semantic-pair review and 19/19 SERP-proxy review remain closed.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after electric-toothbrush batch 01)

Active target: **12,527** exact-normalized unique buyer-intent candidates across UK and US.

- Source index: **6,880 rows**, **116 distinct source CSV paths**.
- Exact-normalized source unique: **6,873** (UK **3,048**, US **3,825**); seven known excess US duplicate rows remain excluded by the existing duplicate-decision ledger.
- Separate canonical inventory: **1,000 unique phrases**, 7 pre-existing exact overlaps with the updated source index.
- Programme candidate inventory: **7,866 / 12,527 (62.79%)** (UK **4,048**, US **3,825**); **4,661 remaining**.
- New additions: **60** (UK 30 electric toothbrushes; US 30 electric toothbrushes).
- Exact-normalized collisions against prior 6,820-row source census: **0**; against 1,000-row canonical inventory: **0**; within-batch duplicates: **0**.
- Evidence note: `research/BUYER_INTENT_UK_US_ELECTRIC_TOOTHBRUSHES_BATCH_01.md`; source CSVs listed there.
- Candidate-only: no measured search volume, CPC, difficulty, full SERP qualification, semantic approval, product/model/SKU/ASIN verification, page QA or publication approval claimed. No production changes.
- Active branch: `research/buyer-intent-1000-batch-01`. Do not touch `main`, production, Cloudflare, domain, indexing directives, Amazon links or deployment. Closed 241/241 semantic-pair review and 19/19 SERP-proxy review remain closed.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after electric-blankets batch 01)

Active target: **12,527** exact-normalized unique buyer-intent candidates across UK and US.

- Source index: **6,820 rows**, **114 distinct source CSV paths**.
- Exact-normalized source unique: **6,813** (UK **3,018**, US **3,795**); seven known excess US duplicate rows remain excluded by the canonical duplicate-decision ledger.
- Separate canonical inventory: **1,000 UK-context unique phrases**, 7 pre-existing exact overlaps with the updated source index.
- Programme candidate inventory: **7,813 / 12,527 (62.40%)** (UK **4,018**, US **3,795**); **4,714 remaining**.
- New additions: **60** (UK 30 electric blankets/underblankets/heated throws; US 30 heated blankets/throws/mattress pads).
- Exact-normalized collisions against prior 6,760-row source index: **0**; against 1,000-row canonical inventory: **0**; within two new batches: **0**.
- Evidence note: `research/BUYER_INTENT_UK_US_ELECTRIC_BLANKETS_BATCH_01.md`; source CSVs listed there.
- Candidate-only: no measured search volume, CPC, difficulty, full SERP qualification, semantic approval, product/model/SKU/ASIN verification, page QA or publication approval claimed. No production changes.
- Active branch: `research/buyer-intent-1000-batch-01`. Do not touch `main`, production, Cloudflare, domain, indexing directives, Amazon links or deployment. Closed 241/241 semantic-pair review and 19/19 SERP-proxy review remain closed.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after floorcare batch 01)

Active target: **12,527** exact-normalized unique buyer-intent candidates across UK and US.

- Source index: **6,760 rows**, **112 distinct source CSV paths**.
- Exact-normalized source unique: **6,753** (UK **2,988**, US **3,765**); seven known excess US duplicate rows remain excluded by the canonical duplicate-decision ledger.
- Separate canonical inventory: **1,000 UK-context unique phrases**, 7 pre-existing exact overlaps with the updated source index.
- Programme candidate inventory: **7,753 / 12,527 (61.89%)** (UK **3,988**, US **3,765**); **4,774 remaining**.
- New additions: **120** (UK 60: robot vacuums 30, carpet/spot cleaners 15, hard-floor washers 15; US same split).
- Exact-normalized collisions against prior 6,640-row source index: **0**; against 1,000-row canonical inventory: **0**; within six new batches: **0**.
- Evidence note: `research/BUYER_INTENT_UK_US_FLOORCARE_BATCH_01.md`; six source CSVs listed there.
- Candidate-only: no search volume, CPC, difficulty, full SERP qualification, semantic approval, product/model/SKU/ASIN verification, page QA or publication approval claimed. No production changes.
- Active branch: `research/buyer-intent-1000-batch-01`. Do not touch `main`, production, Cloudflare, domain, indexing directives, Amazon links or deployment. Closed 241/241 semantic-pair review and 19/19 SERP-proxy review remain closed.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after ventilation and cooker-hood batches 01)

Active target: **12,527** exact-normalized unique buyer-intent candidates across UK and US.

- Source index: **6,640 rows**, **106 distinct source CSV paths**.
- Exact-normalized source unique: **6,633** (UK **2,928**, US **3,705**); seven known excess US duplicate rows remain excluded by the canonical duplicate-decision ledger.
- Separate canonical inventory: **1,000 UK-context unique phrases**, 7 pre-existing exact overlaps with the updated source index.
- Programme candidate inventory: **7,633 / 12,527 (60.93%)** (UK **3,928**, US **3,705**); **4,894 remaining**.
- New additions: **120** (UK 30 cooker hoods; US 30 range hoods, 30 whole-home ERV/HRV ventilation, 30 spot exhaust fans).
- Exact-normalized collisions against the prior 6,520-row source index: **0**; against the 1,000-row canonical inventory: **0**; within all four new batches: **0**.
- Evidence/QA: `research/BUYER_INTENT_UK_US_VENTILATION_AND_HOODS_BATCH_01.md`; source CSVs listed in that note.
- Candidate-only: no measured search volume, CPC, difficulty, complete SERP qualification, semantic approval, product/model/SKU/ASIN verification, page QA or publication approval claimed. No production changes.
- Only approved working branch: `research/buyer-intent-1000-batch-01`. Do not touch `main`, production, Cloudflare, domain, indexing directives, Amazon links or deployment. Closed 241/241 semantic-pair review and 19/19 SERP-proxy review remain closed.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after built-in ovens batch 01)

Active target: **12,527** exact-normalized unique buyer-intent candidates across UK and US.

- Source index: **6,520 rows**, **102 distinct source CSV paths**.
- Exact-normalized source unique: **6,513** (UK **2,898**, US **3,615**); seven known excess US duplicate rows remain excluded by the canonical duplicate-decision ledger.
- Separate canonical inventory: **1,000 UK-context unique phrases**, zero exact overlap with source index.
- Programme candidate inventory: **7,513 / 12,527** (UK **3,898**, US **3,615**); **5,014 remaining** (**59.97%**).
- New batch: **30 UK + 30 US built-in oven/wall oven candidates** (`UK-OV-001..030`, `US-OV-001..030`); zero exact-normalized collisions against the full prior source index, canonical inventory and within-batch.
- Evidence/QA: `research/BUYER_INTENT_UK_US_OVENS_BATCH_01.md`; source files: `research/BUYER_INTENT_UK_BUILT_IN_OVENS_BATCH_01.csv` and `research/BUYER_INTENT_US_WALL_OVENS_BATCH_01.csv`.
- Candidate-only: no measured demand, CPC, difficulty, complete SERP qualification, semantic approval, product/model/SKU/ASIN verification, page QA or publication approval claimed. No production changes.
- Only approved working branch: `research/buyer-intent-1000-batch-01`. Do not touch `main`, production, Cloudflare, domain, indexing directives, Amazon links or deployment. Closed 241/241 semantic-pair review and 19/19 SERP-proxy review remain closed.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after hobs/cooktops batch 01)

Active target: **12,527** exact-normalized unique buyer-intent candidates across UK and US.

- Source index: **6,460 rows**, **100 distinct source CSV paths**.
- Exact-normalized source unique: **6,453** (UK **2,868**, US **3,585**); seven known excess US duplicate rows remain excluded by the canonical duplicate-decision ledger.
- Separate canonical inventory: **1,000 UK-context unique phrases**, zero exact overlap with source index.
- Programme candidate inventory: **7,453 / 12,527** (UK **3,868**, US **3,585**); **5,074 remaining** (**59.50%**).
- New batch: **30 UK + 30 US hob/cooktop candidates** (`UK-HC-001..030`, `US-HC-001..030`); zero exact-normalized collisions against the full prior source index, canonical inventory and within-batch.
- Evidence/QA: `research/BUYER_INTENT_UK_US_HOBS_COOKTOPS_BATCH_01.md`; source files: `research/BUYER_INTENT_UK_HOBS_BATCH_01.csv` and `research/BUYER_INTENT_US_COOKTOPS_BATCH_01.csv`.
- Coverage audit before this batch found no hob/cooktop phrases in the 6,400-row source index or canonical inventory; a single unrelated “induction” substring hit in each corpus was for pressure-washer motors.
- Candidate-only: no measured demand, CPC, difficulty, complete SERP qualification, semantic approval, product/model/SKU/ASIN verification, page QA or publication approval claimed. No production changes.
- Only approved working branch: `research/buyer-intent-1000-batch-01`. Do not touch `main`, production, Cloudflare, domain, indexing directives, Amazon links or deployment. Closed 241/241 semantic-pair review and 19/19 SERP-proxy review remain closed.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after dishwasher batch 01)

Active target: **12,527** exact-normalized unique buyer-intent candidates across UK and US.

- Source index: **6,400 rows**, **98 distinct source CSV paths**.
- Exact-normalized source unique: **6,393** (UK **2,838**, US **3,555**); seven known excess US duplicate rows remain excluded by the canonical duplicate-decision ledger.
- Separate canonical inventory: **1,000 UK-context unique phrases**, zero exact overlap with source index.
- Programme candidate inventory: **7,393 / 12,527** (UK **3,838**, US **3,555**); **5,134 remaining** (**59.02%**).
- New batch: **30 UK + 30 US dishwasher candidates** (`UK-DW-001..030`, `US-DW-001..030`); zero exact-normalized collisions against the full prior source index, canonical inventory and within-batch.
- Evidence/QA: `research/BUYER_INTENT_UK_US_DISHWASHERS_BATCH_01.md`; source files: `research/BUYER_INTENT_UK_DISHWASHERS_BATCH_01.csv` and `research/BUYER_INTENT_US_DISHWASHERS_BATCH_01.csv`.
- Candidate-only: no measured demand, CPC, difficulty, complete SERP qualification, semantic approval, product/model/SKU/ASIN verification, page QA or publication approval claimed. No production changes.
- Only approved working branch: `research/buyer-intent-1000-batch-01`. Do not touch `main`, production, Cloudflare, domain, indexing directives, Amazon links or deployment. Closed 241/241 semantic-pair review and 19/19 SERP-proxy review remain closed.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after microwave batch)

Active target: 12,527 exact-normalized unique buyer-intent candidates across UK and US.

- Source index: 6,340 rows, 96 distinct source CSV paths.
- Exact-normalized source unique: 6,333 (UK 2,808, US 3,525); seven known excess US duplicate rows remain excluded through the canonical duplicate-decision ledger.
- Separate canonical inventory: 1,000 UK-context unique phrases; zero exact overlap with source index.
- Programme candidate inventory: 7,333 / 12,527 (UK 3,808, US 3,525); 5,194 remaining.
- New batch: 40 UK + 40 US microwave candidates (`UK-MW-001..040`, `US-MW-001..040`); zero exact-normalized collisions against prior source index, canonical inventory and internally.
- Evidence/QA: `research/BUYER_INTENT_UK_US_MICROWAVES_BATCH_01.md`.
- Candidate-only: no demand metrics, complete semantic/SERP qualification, model/ASIN verification or page approval claimed. No production changes.
- Continue only on `research/buyer-intent-1000-batch-01`. Do not repeat closed 241/241 semantic-pair review or 19/19 SERP-proxy groups.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after clothes-dryer batch)

Active target: 12,527 exact-normalized unique buyer-intent candidates across UK and US.

- Source index: 6,260 rows, 94 distinct source CSV paths.
- Exact-normalized source unique: 6,253 (UK 2,768, US 3,485); seven known excess US duplicates remain excluded by the canonical duplicate-decision ledger.
- Separate canonical inventory: 1,000 UK-context unique phrases, zero exact overlap.
- Programme candidate inventory: 7,253 / 12,527 (UK 3,768, US 3,485); 5,274 remaining.
- New batch: 40 UK tumble-dryer + 40 US clothes-dryer candidates (`UK-TD-001..040`, `US-CD-001..040`); zero exact-normalized collisions against prior source index, canonical inventory and internally.
- Evidence/QA: `research/BUYER_INTENT_UK_US_CLOTHES_DRYERS_BATCH_01.md`.
- Candidate-only: no demand metrics, complete semantic/SERP qualification, model/ASIN verification or page approval claimed. No production changes.
- Continue only on `research/buyer-intent-1000-batch-01`. Closed 241/241 semantic-pair and 19/19 SERP-proxy reviews must not be repeated.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after air-fryer batch)

Active target: 12,527 exact-normalized unique buyer-intent candidates across UK and US.

- Source index: 6,180 rows, 92 distinct source CSV paths.
- Exact-normalized source unique: 6,173 (UK 2,728, US 3,445); seven known excess US duplicates remain excluded through the canonical duplicate-decision ledger.
- Separate canonical inventory: 1,000 UK-context unique phrases, zero exact overlap.
- Accepted programme candidate inventory: 7,173 / 12,527 (UK 3,728, US 3,445); 5,354 remaining.
- New batch: 40 UK + 40 US air-fryer candidates (`UK-AF-001..040`, `US-AF-001..040`), zero exact-normalized collisions against the previous index, canonical inventory and internally.
- Evidence/QA: `research/BUYER_INTENT_UK_US_AIR_FRYERS_BATCH_01.md`.
- Candidate-only: no demand metrics, full semantic/SERP qualification, product/ASIN verification or page approval claimed. No production changes.
- Continue only on `research/buyer-intent-1000-batch-01`. Do not repeat closed 241/241 semantic-pair review or 19/19 SERP-proxy groups.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after household ice-maker batch)

Active target: 12,527 exact-normalized unique buyer-intent candidates.

- Source index: 6,100 rows, 90 distinct source CSV paths.
- Exact-normalized source unique: 6,093 (UK 2,688, US 3,405); seven known excess US duplicates remain excluded by the canonical duplicate-decision ledger.
- Separate canonical inventory: 1,000 UK-context unique phrases, zero exact overlap.
- Accepted programme inventory: 7,093 / 12,527 (UK 3,688, US 3,405); 5,434 remaining.
- New work: 30 UK + 30 US household ice-maker candidates (UK-IM-001..030, US-IM-001..030), zero exact-normalized collisions against prior index, canonical inventory and internally.
- Evidence note: research/BUYER_INTENT_UK_US_ICE_MAKERS_BATCH_01.md. New source CSVs and working index updated.
- Candidate-only status: no search metrics, complete SERP review, semantic qualification, product/ASIN verification or page approval implied. No production changes.
- Continue only on research/buyer-intent-1000-batch-01; do not repeat closed 241/241 semantic-pair review or 19/19 SERP-proxy groups.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after electric-bike batches)

**Active target: 12,527 exact-normalized unique buyer-intent candidates** across UK and US combined; this supersedes the former 10,000 total target.

## Verified inventory

- Source index: **6,040 rows**, **88 distinct source CSV paths**.
- Exact-normalized source unique: **6,033** (UK **2,658**, US **3,375**); seven known excess US duplicates remain excluded through the canonical duplicate-decision ledger.
- Separate canonical inventory: **1,000** exact-unique UK-context phrases, with zero exact overlap against source index.
- **Accepted programme inventory: 7,033 / 12,527** (UK **3,658**, US **3,375**).
- **Remaining: 5,494**.
- Raw appearances including historical audit mirrors: **12,717** (6,040 + 1,000 + 5,677); mirrors are not unique phrases.

## New work completed

- UK sewing equipment 30 (`UK-SW-001..030`).
- US specialist sewing equipment 30 (`US-SE-001..030`).
- UK + US workshop air compressors 15 each (`UK-AC-001..015`, `US-AC-001..015`).
- UK + US electric bikes 20 each (`UK-EB-001..020`, `US-EB-001..020`).
- Electric-bike category was absent from the prior 6,000-row index; the 40 phrases are market-specific, with UK EAPC/commuter language and US Class 1/2/3 language. Exact collisions against the previous index and within the new batches: zero.
- Total net additions in this work session: **130 exact-new candidates** across four product families.

New electric-bike files:
- `research/BUYER_INTENT_UK_ELECTRIC_BIKES_BATCH_01.csv`
- `research/BUYER_INTENT_US_ELECTRIC_BIKES_BATCH_01.csv`
- `research/BUYER_INTENT_UK_US_ELECTRIC_BIKES_BATCH_01.md`

All new records remain candidates only. Semantic/SERP qualification, measured demand, editorial routing, product/model verification and publication approval remain pending. Keep candidate count separate from validated intent clusters and pages.

Continue only on `research/buyer-intent-1000-batch-01`. Preserve duplicate/rejection provenance; do not delete original source records to manipulate counts. No production, page/product, deployment, Cloudflare, DNS, indexing, CI, PR/merge or publication changes without explicit owner approval. Do not redo closed 241/241 semantic-pair review or 19/19 SERP-proxy groups.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after workshop air-compressor batches)

**Active target: 12,527 exact-normalized unique buyer-intent candidates** across UK and US combined. This supersedes the former 10,000 total target. The old 10k / 5k-per-market figures are historical only.

## Verified inventory

- Source index: `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv` — **6,000 rows**, **86 distinct source CSV paths**.
- Exact-normalized source unique phrases: **5,993** (UK **2,638**, US **3,355**); seven known excess US duplicate rows remain excluded through the canonical duplicate-decision ledger.
- Separate canonical inventory: **1,000** exact-unique UK-context phrases; zero exact overlap with source index.
- **Accepted programme inventory: 6,993 / 12,527** (UK **3,638**, US **3,355**).
- **Remaining to target: 5,534**.
- Raw appearances including historical audit mirrors: **12,677** (6,000 + 1,000 + 5,677); mirrors and route exports are not additive unique phrases.

## New work since the last checkpoint

- UK sewing equipment: 30 (`UK-SW-001..030`).
- US specialist sewing equipment: 30 (`US-SE-001..030`).
- UK workshop air compressors: 15 (`UK-AC-001..015`).
- US workshop air compressors: 15 (`US-AC-001..015`).
- Air-compressor scope excludes tyre-inflator-only queries already represented in the US portable inflator cluster.
- Both new 15+15 air-compressor batches passed exact-normalized checks against the prior 5,970-row index and internally: zero exact collisions.
- All 90 new records across the three families remain candidate-only. Semantic/SERP qualification, measured demand, editorial routing, product/model verification and publication approval are pending.

Files:
- `research/BUYER_INTENT_UK_SEWING_EQUIPMENT_BATCH_01.csv` + evidence note.
- `research/BUYER_INTENT_US_SPECIALIST_SEWING_EQUIPMENT_BATCH_01.csv` + evidence note.
- `research/BUYER_INTENT_UK_WORKSHOP_AIR_COMPRESSORS_BATCH_01.csv`
- `research/BUYER_INTENT_US_WORKSHOP_AIR_COMPRESSORS_BATCH_01.csv`
- `research/BUYER_INTENT_UK_US_WORKSHOP_AIR_COMPRESSORS_BATCH_01.md`

## Next actions

Continue only on `research/buyer-intent-1000-batch-01`. Select new product families from the current index and source inventory, not phrase permutations. Preserve provenance and record duplicate/rejected dispositions without deleting source evidence. Keep candidate count separate from qualified intents, measured demand and approved pages. Do not change production, website pages/products, deployment, Cloudflare, DNS, indexing, CI, PR/merge or publication without explicit owner approval. Do not redo closed 241/241 semantic-pair review or 19/19 SERP-proxy groups.

---

# LATEST OWNER TARGET CHECKPOINT — 8 December 2026 (after US specialist sewing batch)

**Active owner target: 12,527 exact-normalized unique buyer-intent candidates** across UK and US combined. This supersedes the former 10,000 total target. The old 10k / 5k-per-market figures are historical milestones only; do not impose a new equal market split.

## Verified inventory

- Source index: `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv` — **5,970 rows**, **84 distinct source CSV paths**.
- Source-index exact-normalized unique phrases: **5,963** (UK **2,623**, US **3,340**); seven known excess US duplicate rows remain dispositioned in the existing canonical duplicate-decision ledger.
- Separate canonical inventory: **1,000** exact-unique UK-context phrases, zero exact overlap with source index.
- **Accepted programme inventory: 6,963 / 12,527** (UK **3,623**, US **3,340**).
- **Remaining to target: 5,564**.
- Raw appearances including historical audit mirrors: **12,647** (5,970 + 1,000 + 5,677). Mirrors and routing exports are never additive unique phrases.

## New work completed since the previous checkpoint

1. UK sewing-equipment batch: 30 candidates, IDs `UK-SW-001..030`, across home sewing machines, overlockers, coverstitch and embroidery machines. Exact collisions against the previous 5,910-row index: 0; within batch: 0.
2. US specialist sewing-equipment batch: 30 candidates, IDs `US-SE-001..030`, across sergers, coverstitch and embroidery machines. It supplements rather than repeats the existing US domestic sewing-machine seed cluster. Exact collisions against the previous 5,940-row index: 0; within batch: 0.

New files:
- `research/BUYER_INTENT_UK_SEWING_EQUIPMENT_BATCH_01.csv`
- `research/BUYER_INTENT_UK_SEWING_EQUIPMENT_BATCH_01.md`
- `research/BUYER_INTENT_US_SPECIALIST_SEWING_EQUIPMENT_BATCH_01.csv`
- `research/BUYER_INTENT_US_SPECIALIST_SEWING_EQUIPMENT_BATCH_01.md`

Source index, candidate census, reconciliation, programme plan, this handoff and master project file updated. UK evidence includes Which?, John Lewis, Good Housekeeping UK and specialist sewing retailers. US evidence includes Good Housekeeping US, Embroidery Machine Scout, ThreadWorks and serger comparison sources. Full URLs are in the two batch notes.

All 60 new records remain research candidates only. Semantic/SERP qualification, measured demand, editorial routing, product/model verification and publication approval remain pending. Exact uniqueness is not demand validation.

## Next actions

- Continue only on `research/buyer-intent-1000-batch-01`.
- Select new product families from the current index and source inventory; do not repeat categories or phrase variants.
- Deduplicate against the complete current index and canonical inventory before accepting any batch. Record duplicates/rejections in ledgers; preserve source provenance.
- Keep candidate inventory, qualified intent clusters, measured demand and approved pages as separate totals.
- No website, guides/products, production, deployment, Cloudflare, DNS, indexing, merge, CI or publication changes without explicit owner approval.
- Do not redo closed 241/241 semantic-pair review or 19/19 SERP-proxy groups.

---

# OWNER TARGET AMENDMENT + VERIFIED CHECKPOINT — 8 December 2026, 10:53 UTC

**New owner target:** **12,527 exact-normalized unique buyer-intent candidates** across UK and US combined. This supersedes the former 10,000 total target; the 10,000 target and its 5,000-per-market split remain historical milestones, not the current finish line. The new target is a unique, accepted inventory count—not raw appearances, URLs, product records, measured search volume or SERP-qualified intents.

## Current verified inventory after UK sewing-equipment batch 01

- Source index: `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv` — **5,940 rows**, **83 distinct source CSV paths**.
- Source-index exact-normalized unique phrases: **5,933** (UK **2,623**, US **3,310**); seven known excess duplicate rows remain in the US and are excluded from the accepted unique count using the existing canonical duplicate-decision ledger.
- Separate canonical inventory: **1,000** exact-unique phrases (UK-context inventory), with no exact overlap against the source index.
- **Accepted programme inventory: 6,933 / 12,527** exact-normalized unique candidates (UK **3,623**, US **3,310**).
- **Remaining to new target: 5,594** unique candidates.
- Raw appearances across source index + canonical inventory + historical audit mirrors: **12,617** (5,940 + 1,000 + 5,677). Audit chunks, route exports and unmapped-review files are derivative mirrors, never additive unique phrases.

## Work completed in this checkpoint

- Audited the current source-index phrase set for sewing-machine, overlocker, coverstitch and embroidery equipment coverage. The only UK-side sewing-related hit was a desk-lamp use case; the existing 30-record sewing-machine cluster was US-only.
- Added **30 UK market candidates** with stable IDs `UK-SW-001..030` across domestic sewing machines, overlockers, coverstitch and embroidery machines.
- Exact-normalized dedupe passed against all **5,910** pre-batch source-index rows and within the new batch: **0 exact collisions**. No original rows were deleted or rewritten.
- Files added:
  - `research/BUYER_INTENT_UK_SEWING_EQUIPMENT_BATCH_01.csv`
  - `research/BUYER_INTENT_UK_SEWING_EQUIPMENT_BATCH_01.md`
- Source index appended with the 30 records. Updated census, reconciliation, programme plan and this handoff/master checkpoint.
- Evidence used: Which?, John Lewis, Good Housekeeping UK, Sewing Machine World, The Sewing Studio and UK specialist retailer category evidence. URLs are recorded in the batch note.
- All 30 remain research candidates. Semantic clustering, SERP qualification, measured demand, editorial routing, exact product verification and page approval are still pending.

## Next execution

1. Continue only on `research/buyer-intent-1000-batch-01`.
2. Work toward **12,527 accepted unique candidates**, not raw rows. Reconcile every batch against the current source index and canonical inventory; retain rejected/duplicate dispositions in ledgers rather than deleting provenance.
3. Choose under-covered families from the current index, not merely new phrase wording for an existing family. Use source-backed buyer tasks and market-specific language.
4. Keep exact dedupe, semantic distinctness, market-matched SERP evidence, measured demand and editorial approval as separate gates.
5. After reaching the inventory target, complete the remaining qualification and product/page preparation gates before owner review for launch.
6. No production/site/page/product/publication/deployment/Cloudflare/DNS/indexing/merge/CI changes without explicit owner approval. Do not redo the closed 241/241 semantic-pair review or 19/19 SERP-proxy groups.

---

# NEXT-SESSION HANDOFF — authoritative checkpoint 8 December 2026 (after treadmill batch)

**Read this section first.** Continue only on `research/buyer-intent-1000-batch-01`. Do not repeat prior census, 241/241 semantic pair review or 19/19 SERP-proxy groups.

## Current verified counts
- Current source index: `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv` — **5,910 rows**, **82 distinct source CSV paths**.
- Exact-normalized unique source-batch phrases: **5,903** (UK **2,593**, US **3,310**), with seven known US exact-duplicate excess rows retained and already recorded in the canonical duplicate-decision ledger.
- Separate `BUYER_INTENT_1000_CANONICAL_INVENTORY.csv`: 1,000 unique candidates, zero exact overlap with the source batch.
- Programme counter: **6,903 / 10,000 exact-normalized unique candidates**. UK **3,593 / 5,000**; US **3,310 / 5,000**. Remaining **3,097**: UK **1,407**, US **1,690**.
- Raw appearances across source index + canonical inventory + historical audit mirrors: **12,587** (5,910 + 1,000 + 5,677). Audit chunks, routing exports and unmapped review are duplicate/derived representations, never add them to unique count.

## Work completed in latest session
- Rechecked handoff, reconciliation, source index and previous lawn-mower evidence file before starting.
- Added conventional lawn mower candidates: UK 30 + US 30 (`UK-LM-001..030`, `US-LM-001..030`), zero exact collisions against previous 5,790 index rows and within batch. Files: `BUYER_INTENT_UK_LAWN_MOWERS_BATCH_01.csv`, `BUYER_INTENT_US_LAWN_MOWERS_BATCH_01.csv`; evidence: `BUYER_INTENT_UK_US_LAWN_MOWERS_BATCH_01.md`.
- Added home treadmill candidates: UK 30 + US 30 (`UK-TM-001..030`, `US-TM-001..030`), zero exact collisions against previous 5,850 index rows and within batch. Prior index scan showed no treadmill/running-machine/exercise-bike/rowing-machine/elliptical phrase hits. Walking-pad-only queries were excluded. Files: `BUYER_INTENT_UK_TREADMILLS_BATCH_01.csv`, `BUYER_INTENT_US_TREADMILLS_BATCH_01.csv`; evidence: `BUYER_INTENT_UK_US_TREADMILLS_BATCH_01.md`.
- Updated source index, candidate source census, 10k reconciliation, and this handoff. Reconciliation includes raw-appearance count 12,587 and unique count 6,903.
- New phrases remain research candidates: exact dedupe passed; semantic/SERP distinctness, measured demand and editorial approval are not claimed complete. No search volume/KD/CPC fabricated.

## Next execution — do this, not a re-audit
1. Fetch the latest source index and this handoff before editing; use current blob SHAs for every update.
2. Select the next substantial, evidence-backed product family absent from all 82 source files. Do not reuse lawn mowers, robotic mowers, treadmills, walking pads, or categories already present.
3. Create a market-specific batch with stable IDs, real source evidence, market/category/intent/status. Prefer balanced UK/US additions only when both markets genuinely support the product family.
4. Exact-normalize and compare against all 5,910 current index rows and the batch itself before adding. Then separately mark semantic/SERP qualification pending; do not treat wording permutations as independent intents.
5. Update source index + source census + reconciliation + this handoff; re-fetch each changed file to verify row counts and checkpoint. Preserve prior source records and closed audits.
6. No publication, guide/product changes, main/production, CI, PR/merge, deployment, Cloudflare, DNS, preview or indexing without explicit owner authorization.

## Known unresolved historical issue
The old 4,827-versus-4,677 / 150-row discrepancy remains documented and unresolved. Do not invent or restore rows without provenance. The seven known US duplicate groups remain as documented. Do not redo 241/241 semantic pairs or 19/19 proxy groups.

---


# SmartPickHub owner update — 8 December 2026 (10k phrase reconciliation and new batch)

- Reconciled the owner's >11,000 recollection against the full research-tree records. The pre-expansion corpus had **12,467 raw appearances** (5,790 current source-index rows + 1,000 canonical-inventory rows + 5,677 historical audit-chunk mirrors). The audit mirrors repeat 4,677 earlier source records plus the same 1,000 canonical rows; route exports and unmapped review are further derived copies. Therefore raw appearances exceed 11k, but the exact-normalized unique candidate count was 6,783.
- Added 60 new conventional lawn-mower candidates after checking the current 5,790-row index: UK 30, US 30; no exact collisions in the existing corpus or within the batch. Existing robotic lawn-mower research was not repeated or modified. Candidate semantic/SERP qualification remains pending.
- Updated source index: 5,850 rows across 80 phrase-source paths; 5,843 exact-normalized unique source-batch phrases (UK 2,563; US 3,280) plus 1,000 canonical-inventory phrases = **6,843 / 10,000**. Remaining 3,157 (UK 1,437; US 1,720).
- New files: `research/BUYER_INTENT_UK_LAWN_MOWERS_BATCH_01.csv`, `research/BUYER_INTENT_US_LAWN_MOWERS_BATCH_01.csv`, and `research/BUYER_INTENT_UK_US_LAWN_MOWERS_BATCH_01.md`. Updated source census, 10k reconciliation and AGENT_HANDOFF.
- Full raw/unique accounting is detailed in `research/BUYER_INTENT_10K_RECONCILIATION_2026-12-07.md`; latest 60-record batch source evidence is in the companion batch note.
- Research branch only. No source records deleted/rewritten; no guide/product/publication, production/main, CI, PR/merge, deployment, Cloudflare, DNS, preview or indexing action. The 4,827-vs-4,677 historical 150-row discrepancy remains unresolved and is not fabricated.

---

# SmartPickHub – Master Project

**Repository:** https://github.com/ralabsi95-spec/smartpickhub  
**Implementation branch:** `main` (production)  
**Status:** 25 approved guides / 100 product records are published on Cloudflare Pages production. PR #10 fixed the guarded IndexNow descendant-deploy check and is merged; PR #11 reconciled the search/discovery lifecycle. Five populated Pinterest RSS feeds (25 entries total) are connected to their matching boards per owner confirmation; Pinterest-side saved state and any automatic Pin ingestion still require verification.  
**Updated:** 19 November 2026

## Project purpose
Build a trustworthy UK-first English-language affiliate buying-guide property, with a secondary US marketplace track. Prioritise useful original guidance, verified product information, organic discovery and measurable conversions.

## Production environment and scope boundary
- Approved production URL: https://smartpickhub.pages.dev/ (Cloudflare Pages + Astro).
- Preview URL: https://smartpickhub-preview.pages.dev/; preview remains noindex/nofollow and crawl-disallowed.
- GitHub repository `ralabsi95-spec/smartpickhub`, default branch `main`.
- The former InfinityFree domain/hosting and former WordPress site are cancelled and completely outside SmartPickHub. They are not a production target, preview, fallback, migration source, catalogue source, analytics source, or integration. Do not connect, access, edit, migrate, redirect, import from, or spend project effort on them.
- The paid custom domain (.com / .org) remains deferred to phase two, after the MVP produces measurable results.
- Any older references to legacy hosting/CMS below are historical records only and are superseded by this scope boundary.

## Affiliate identifiers
- Amazon US: `smartpickh0bc-20` (source-provided; verify account status before use).
- Amazon UK: `smartpickhubu-21` (source-provided).
- Do not invent ASINs, direct product links, prices, ratings, stock, reviews or testing claims.
- Ten-character identifiers are treated as ASINs by the URL helper; only use them after verification for the relevant marketplace.
- Search phrases generate Amazon search URLs, not direct product links.

## Architecture in this branch
- Astro static site foundation.
- GitHub repository as source control and project record.
- Isolated Cloudflare Pages preview: https://smartpickhub-preview.pages.dev/ (project `smartpickhub-preview`, branch `automation/bootstrap`). This remains separate from the approved MVP production origin.
- Catalogue contains 25 guides and 100 product records. All 25 are owner-approved/published following PR #9 merge. No data is to be imported from any out-of-scope legacy site.
- The release branch marks 25 guides approved/published, so the RSS endpoint will contain those guides after merge. RSS is not connected to Pinterest; no Pins are published by this release.
- JSON-LD includes Article and ItemList/Product identity structure; no unverified prices, offers, ratings or reviews are emitted.

## Automation safety
- Scheduled workflow, when added, must create reviewable drafts only.
- No unattended content publication beyond the owner-authorised 25-guide release and guarded IndexNow notification. No automatic product importing, affiliate-account actions, Pinterest publication or WordPress modifications.
- Gemini output is unverified editorial draft material, not evidence. Human verification is required for product identity, market availability, technical claims, links, policy compliance and editorial quality.
- API keys belong in GitHub Actions secrets, never in source files.
- No paid service or subscription without owner approval.

## SEO and editorial principles
- Do not publish thin or repetitive pages merely to simulate freshness.
- Improve existing useful content and build topic clusters around demonstrated search intent.
- Use canonical URLs, sitemap, descriptive metadata, accessible HTML and useful internal links.
- Indexing requests do not guarantee indexing.
- Track genuine audience traffic separately from owner testing activity.

## Current implementation record
- 16 Nov 2026: GitHub connection verified; repository was empty.
- 16 Nov 2026: Initial Astro package manifest committed to main to establish the empty repository.
- 16 Nov 2026: Created branch `automation/bootstrap` and added the starter implementation there.
- No WordPress content was changed.
- No production site deployment or DNS change was intentionally performed.
- No products or guides have been imported.
- 16 Nov 2026: Added a branded Astro 404 page and public/robots.txt referencing the generated sitemap.
- 16 Nov 2026: GitHub Actions Astro Build Check passed on the earlier PR head commit. CI checks for the latest dual-market/disclosure/preview-safety commits were triggered and were still queued/in progress at the time of this update.
- The scheduled GitHub Actions workflow is present on the development branch but GitHub scheduled runs execute from the default branch; it will not run on schedule until an approved merge to the default branch. Manual workflow dispatch can be used for controlled testing.
- Build/test status must be checked before any pull request merge or production switch.

## 16 November 2026 – Preview and dual-market update
- Created a separate Cloudflare Pages project `smartpickhub-preview` from GitHub branch `automation/bootstrap`; preview URL: https://smartpickhub-preview.pages.dev/.
- Manually inspected Home, Buying Guides, Affiliate Disclosure and RSS in browser. Pages load; guides and RSS contain no approved guide entries yet. RSS initially exposed the old WordPress site URL.
- Confirmed affiliate URL helper already supports separate Amazon US and UK marketplaces and tags. Product guide template already had separate identifiers, so the correct user experience is to offer clearly labelled Amazon US and Amazon UK links per product, not force UK-only targeting or fabricate geolocation.
- Updated Astro `site` to the isolated preview URL so canonical/RSS/sitemap URLs no longer point at WordPress. Added `noindex,nofollow` metadata and disallowed crawling in preview `robots.txt` to avoid indexing a staging deployment.
- Updated homepage messaging to address both US and UK shoppers, affiliate disclosure to include Amazon's required Associate statement, and product link labels to show separate US/UK paid links.
- No product data, ratings, ASINs or guide content added; `products.json` remains deliberately empty pending verification and editorial approval.
- No WordPress changes, no DNS/custom-domain changes, no merge to `main`, and no production deployment.
- CI checks were triggered for the latest commits; their final result remains pending and must be verified before treating the changes as build-confirmed.

## Next steps
1. Verify the latest GitHub Actions build checks complete successfully.
2. Check Cloudflare Pages preview auto-deployment and inspect updated Home, disclosure, RSS and robots behavior.
3. Add only verified product records with separate marketplace identifiers/links, keeping content as drafts until approved.
4. Test responsive/mobile layout and link destinations for both Amazon stores.
5. Decide separately whether Astro complements or replaces WordPress; no migration or production switch without explicit approval and a verified backup.


## 16 November 2026 – Preview verification and disclosure refinement
- Owner visually confirmed the isolated Cloudflare Pages preview after deployment: Home, Buying Guides, Affiliate Disclosure and RSS load; RSS channel link now points to the preview domain. RSS has no guide items because the approved guide collection is intentionally empty.
- Rechecked official Amazon US and UK Associates guidance: both operating agreements require the statement "As an Amazon Associate I earn from qualifying purchases." Amazon UK additionally requires a clear, conspicuous link-level disclosure near affiliate links/reviews (examples include "(paid link)" or "#ad").
- Updated `src/components/ProductCard.astro` to show "Affiliate links (paid links):" immediately above the separate Amazon US and Amazon UK links when present. Existing tagged URL generation and rel="sponsored nofollow noopener" remain intact.
- Official policy references reviewed: Amazon US and UK Associates Operating Agreements and Amazon UK disclosure help page (links in project chat).
- This is a development-branch change only. Await GitHub Actions build result; no merge, WordPress changes, DNS/custom-domain changes, product imports or production deployment.


## 16 November 2026 – Initial US & UK research catalogue and structured data
- Added three research-draft buying guides to `src/data/products.json`, with four named products each (12 total): Home Office Ergonomics; Portable Power & Travel Tech; Smart Home Security.
- Every product has separate `us_identifier` and `uk_identifier` values. These are exact model-name search phrases, not fabricated ASINs; the existing affiliate helper therefore creates separate Amazon US and Amazon UK search links using the configured tracking IDs. No direct ASIN links were invented.
- No fixed prices, star ratings, review counts, stock claims, comparative rankings or hands-on testing claims were added.
- Added product-specific manufacturer/support reference links and concise feature/limitation summaries. Product notes distinguish verified manufacturer specifications from cautious editorial considerations. Exact retailer listing, local model/voltage, package contents, availability and subscription terms still require final marketplace checks before approval.
- Added dynamic JSON-LD to `src/pages/guides/[slug].astro`: an `Article` entity and an `ItemList` containing ordered `ListItem` / `Product` entities, generated from the guide and product data. No price, rating, offer or review schema is emitted.
- Updated homepage and Buying Guides index to show the three research drafts with an explicit editorial-review status.
- Updated RSS generation to include only records whose `editorialStatus` is exactly `Approved for publication`; current drafts are therefore excluded from the feed.
- Preview safety remains active: `Layout.astro` sends `noindex, nofollow`; `public/robots.txt` disallows crawling. Cloudflare Pages remains the isolated preview at https://smartpickhub-preview.pages.dev/.
- The three guides are research drafts for owner/editorial review, not approved public recommendations. In particular, portable power products have region-specific AC voltage/socket variants; buyers must select the correct US or UK model. Amazon search phrases do not guarantee the exact variant or current availability.
- No changes to WordPress, DNS, custom domains or the production website. No merge of PR #1 and no change to `main`.
- Astro Build Check is triggered by the latest commits; record the final result only after the workflow completes.

## Research references used for this batch
- Logitech: MX Vertical, Lift, ERGO K860 and MX Ergo S official product/support pages.
- Anker: 737 A1289 and Prime A1340 official product/support pages.
- EcoFlow: RIVER 2 official UK product specifications and manual.
- Jackery: Explorer 300 Plus official Europe support specifications.
- eufy: SoloCam S340 official product specifications and FAQ.
- Arlo: Essential Outdoor Camera 2K (2nd Generation) UK specifications/support.
- Ring: Battery Doorbell 2K Plus (2nd Generation) official technical specifications.
- Google: Nest Cam (outdoor or indoor, battery) official Google Store specifications.


## 16 November 2026 – Catalogue QA and build safeguards
- Confirmed GitHub Actions Astro Build Check completed successfully for the initial 12-product catalogue and JSON-LD commits (head SHA `8996cef91601bed3833fe8df2c1e6d1c894abffd`; two runs completed with `success`).
- Independently reviewed current manufacturer/support references for Ring, Arlo, Google Nest Cam and EcoFlow RIVER 2. Updated the Ring listing to the current 2026 manufacturer name “Battery Doorbell 2K Plus”; Ring's support notice says the previous “Battery Doorbell Plus (2nd Gen)” name was changed without changing the device.
- Updated JSON-LD ItemList order to `ItemListOrderAscending` to match the visible numbered product sequence.
- Added `scripts/validate-catalogue.mjs` and wired it into `npm run validate` and the `prebuild` lifecycle. It checks the three expected draft guides, four products per guide, 12 total products, mandatory fields, source URLs, distinct non-ASIN model-name search phrases, and rejects price/rating/review/offer fields or premature editorial approval.
- Expanded GitHub Actions CI to run `npm run check`, `npm run validate` and `npm run build` in sequence. The workflow triggered on the newest commits; final status must be confirmed separately.
- Sources checked for current naming/specification context: Ring product-name change notice (August 2026); Ring Battery Doorbell 2K Plus product page; Arlo official product-lineup/spec-sheet pages; Google Nest Cam battery technical specifications; EcoFlow RIVER 2 UK specs and user manual.
- Preview remains `noindex,nofollow` and blocked in `robots.txt`; WordPress, DNS, production domain, and `main` remain untouched. PR #1 remains unmerged.


## 16 November 2026 – Official-source spot check and Arlo refresh
- Re-opened the official manufacturer/support sources referenced by the 12-product research catalogue (Logitech, Anker, EcoFlow, Jackery, eufy, Arlo, Ring and Google) for a current spot-check.
- Updated the Arlo entry from the previous Essential 2K (2nd Generation) naming to the current Arlo Essential 3 2K Outdoor Security Camera, using Arlo UK's current product page and its published 2K/130-degree/12x zoom, integrated battery, Wi-Fi, spotlight, siren and two-way-audio specifications. Updated the regional search phrases and cautions accordingly.
- The 12 catalogue records remain research drafts, not approved product recommendations. Affiliate URLs continue to be marketplace search links based on exact model phrases; no unverified ASINs, prices, ratings, review counts or availability claims were added.
- QA status before this refresh: Astro Build Check succeeded on branch head `b9e16325e88380ce92f4c6eae0b6a8685990160a` (GitHub Actions runs 43872738688 and 43872730077). The Arlo refresh commit triggers a new build/check run; do not mark this latest commit build-confirmed until that run completes.
- PR #1 remains open and unmerged; `main` is unchanged. Cloudflare Pages remains the isolated noindex preview; WordPress, DNS and custom-domain settings remain untouched.

## 16 November 2026 – Current verified branch state (authoritative update)
- Current catalogue state supersedes earlier historical notes saying the data collection was empty: three research-draft guides and 12 product records are present in `src/data/products.json`, four products per guide.
- Both Amazon marketplaces are supported per product through separate US and UK search links and the configured tracking IDs. Current identifiers are model-name search phrases, not direct ASIN links.
- Dynamic JSON-LD emits `Article` and `ItemList` / `ListItem` / `Product` structure. It intentionally omits offers, prices, aggregate ratings, reviews and availability.
- GitHub Actions Astro Build Check passed on branch head `9e3d57a9a260c2210384f4504a0556fcc4ae2322` (run #55; run URL: https://github.com/ralabsi95-spec/smartpickhub/actions/runs/43873377035). This confirms the build at that commit only.
- Owner-provided mobile preview screenshot showed the navigation links wrapping around the brand on narrow screens. A mobile CSS refinement has now been committed to keep the brand on its own row and the navigation in a horizontally scrollable single row; this latest CSS commit requires its own CI run and visual confirmation.
- The GitHub repository is private; a signed-out GitHub 404 page does not indicate that the public Cloudflare preview is down. The isolated preview remains https://smartpickhub-preview.pages.dev/.
- The preview remains `noindex,nofollow` and crawl-disallowed. RSS intentionally excludes research drafts until editorial status is explicitly set to `Approved for publication`; therefore an RSS feed containing no guide items is expected at this stage.
- No merge to `main`, no WordPress changes, no DNS/custom-domain changes, and no production deployment.

## 16 November 2026 – Expanded home networking catalogue
- Added a fourth research-draft guide, “Wi-Fi 7 Home Routers & Mesh Systems: Options for US and UK Homes”, with four additional products: TP-Link Deco BE63, ASUS RT-BE96U, eero Pro 7 and NETGEAR Orbi 770 Series RBE773. Catalogue total is now 4 guides and 16 product records.
- Added official manufacturer technical documentation links and model-name search phrases for both Amazon marketplaces. All affiliate links remain separate Amazon US and Amazon UK search links; no direct ASINs, prices, ratings, review counts, stock claims or hands-on testing claims were introduced.
- Added explicit cautions on region-specific hardware, Wi-Fi channel availability, mesh placement, broadband/client capability and subscription-dependent features. In particular, the TP-Link reference is a US BE63 datasheet, so UK hardware/SKU must be checked before any editorial approval.
- Updated `scripts/validate-catalogue.mjs` to expect four research guides and 16 products, preserving the no-price/no-rating/no-review and draft-only safeguards.
- All four guides remain research drafts and RSS-excluded until editorial approval. Preview remains noindex and crawl-disallowed. No WordPress, DNS, custom-domain, production or `main` changes.
- Build validation for these latest catalogue and validator commits is pending; do not call this batch build-confirmed until GitHub Actions completes.

## 16 November 2026 – USB-C charging guide expansion
- Added a fifth research-draft guide, "USB-C GaN Chargers: Multi-Port Laptop and Phone Charging for US & UK", with four product records: Anker Prime A2688, UGREEN Nexode 100W SKU 40749, Belkin WCH015 200W and UGREEN Nexode 200W SKU 35539.
- Catalogue now contains five draft guides and 20 product records. Every product retains separate US and UK marketplace search phrases; no direct ASIN, price, rating, review count or stock claim was introduced.
- Used manufacturer documentation for output limits, port counts, input ranges and power-sharing limitations. Regional cautions are explicit where the detailed documentation reviewed was UK/EU-specific; the US SKU and exact retailer variant still need a separate final check.
- Updated catalogue validation to require five guides and 20 product records. All guides remain editorial drafts, RSS-excluded until approval.
- Preview remains noindex and crawl-disallowed. No merge to main, no WordPress/DNS/custom-domain/production changes.
- Latest GitHub Actions runs for the prior 16-product head completed successfully (runs 43874492597 and 43874483513). The 20-product expansion and validator updates trigger new checks; latest head must complete successfully before build-confirmed status is recorded.

## 16 November 2026 – Scalable keyword research architecture
- Added `src/data/keyword-clusters.json` with 12 buyer-intent topic clusters, 77 core topic phrases, US/UK market definitions and 10 commercial/informational modifiers.
- Added `scripts/build-keyword-universe.mjs` and `npm run keywords`. The generator creates a deduplicated research-only opportunity inventory across market, topic, intent and audience combinations. Current taxonomy yields 13,846 distinct phrase/market opportunities.
- These are candidate phrases only. Search volume, keyword difficulty, CPC and conversion data are intentionally null/not collected; no claim is made that these phrases have traffic or buyer demand.
- Added keyword generation to GitHub Actions build checks. The generated inventory is not a page generator and does not create or publish URLs.
- Strategy: grow towards a large, potentially million-scale opportunity map by adding verified topic seeds and real Search Console/keyword-tool evidence, not by multiplying near-duplicate pages. Group phrases by search intent and create one genuinely useful guide where multiple close variants share the same intent.
- New content and products remain research drafts until human editorial approval. Product additions require exact model/variant verification, primary-source documentation, separate US/UK search phrases, and no fabricated ASINs, prices, ratings or availability.
- Google policy guardrail: do not mass-publish unoriginal pages or create pages solely for keyword permutations. Google classifies large-scale low-value content as scaled content abuse; AI assistance is acceptable only when the result is genuinely useful and editorially controlled. Reference: https://developers.google.com/search/docs/essentials/spam-policies and https://developers.google.com/search/docs/fundamentals/using-gen-ai-content.
- Preview remains noindex and crawl-disallowed. No WordPress, DNS, custom-domain, production or `main` changes. PR #1 remains open and unmerged.

## 16 November 2026 – Webcam buying guide expansion
- Added a sixth research-draft buying guide, `webcams-video-calls-streaming-us-uk`, with four products: Insta360 Link 2, Logitech Brio 4K, Razer Kiyo Pro Ultra and Elgato Facecam Neo.
- Catalogue now contains 6 guides and 24 products. All new product identifiers are exact model-name search phrases for Amazon US and Amazon UK; none are represented as verified ASINs or direct product links.
- New product descriptions are grounded in official manufacturer specifications. Pros/cons describe documented features and practical purchase considerations; they are not hands-on test claims, rankings, reviews or endorsements.
- Expanded the Home Office keyword cluster with webcam, AI-tracking, speakerphone and capture-card phrases plus audience/decision modifiers.
- Updated catalogue validation to require six guides and 24 products, retain four products per guide, reject unverified ASIN-shaped identifiers and prevent price/rating/review fields.
- JSON-LD Article and ItemList continue to be generated dynamically from guide/product data. This structured data describes the comparison content; it does not imply Google rich-result eligibility or guaranteed AI/search visibility.
- Preview remains noindex; no WordPress, DNS, custom-domain, production or `main` changes. PR #1 remains open and unmerged.
- Next: verify latest Astro Build Check, review each guide in mobile/desktop preview, then add further product categories only with manufacturer-backed source notes and market-specific model/variant checks.

## 16 November 2026 – 4K USB-C monitor guide expansion
- Added seventh research-draft guide `4k-usb-c-monitors-home-office-us-uk`, with four models: Dell U2723QE, ASUS ProArt PA279CRV, BenQ PD2705U and Dell P2723QE.
- Catalogue now contains 7 guides and 28 product records. Product summaries are based on official manufacturer pages/datasheets and cover resolution, USB-C power delivery, colour coverage, KVM/hub features and ergonomic adjustments.
- US and UK affiliate destinations remain separate marketplace search links using exact model-name phrases, not direct ASIN links. Regional SKU/cable/power-delivery checks are explicitly called out where needed.
- Updated the catalogue validator to require seven guides and 28 products; expanded the computer-accessories keyword cluster with USB-C monitor, creator display and docking-intent phrases.
- All content remains research draft, not approved hands-on reviews or ranked recommendations. No price, rating, review-count, stock or performance-test claims were added.
- Astro preview remains noindex. No production publication, WordPress/DNS changes, PR merge or changes to `main`.

## 16 November 2026 – Monitor category and guide UX improvements
- Added guide seven (4K USB-C monitors) with four manufacturer-documented models. Total catalogue: 7 research guides / 28 product records.
- Improved every guide page with a quick-comparison table linking each model to its detailed section, showing best-for context and a key decision point from the recorded specifications.
- Added horizontally scrollable, accessible table styling for narrow screens; preserved the existing mobile header and product-card layout.
- Updated product data, keyword clusters, validator and this master log. No price/rating/review claims, no unverified ASINs and no hands-on testing claims.
- Build validation is pending for the latest UI changes. Prior run 88 on the 24-product head passed; new 28-product and table changes must pass their own CI run.
- Branch remains `automation/bootstrap`; PR #1 is not merged. Preview remains noindex. WordPress, DNS and production were not changed.

## 16 November 2026 – Laptop docking station guide expansion
- Added eighth research guide `thunderbolt-usb-c-docking-stations-us-uk` with CalDigit TS4, Anker Prime TB5 Docking Station, Kensington SD5780T and Plugable TBT4-UDZ.
- Catalogue now contains 8 guides and 32 product records. New descriptions reference official manufacturer product/support specifications and explicitly explain host compatibility, display-output limits, Power Delivery and port selection.
- Expanded computer-accessories keyword taxonomy for Thunderbolt 4/5, USB-C docks, dual-monitor docking and 2.5Gb Ethernet intent.
- Updated catalogue validation to require eight guides and 32 products. Model-name search phrases are used independently for Amazon US and UK; no unverified ASIN or direct product URLs were fabricated.
- Content remains editorial research draft. No current price, rating, availability or hands-on test claims were added. Human review is required before publication.
- Latest known CI runs 100 and 101 passed for the preceding 28-product head. A fresh build check is required for this 32-product commit.
- No WordPress, DNS, production or `main` changes; PR #1 remains unmerged; preview noindex policy remains in force.

## 16 November 2026 – CI verification and portable SSD expansion
- Verified GitHub Actions run #108 completed successfully on the then-current development head `2cb8b097cb3d34313b4b09e37b8747a14d41d6e9`; run #107 also succeeded. This confirms the previous 32-product catalogue head passed CI, not the later SSD changes.
- Added ninth research guide `portable-ssd-external-storage-us-uk` with Samsung T9, SanDisk Extreme PRO USB 3.2 Gen 2x2, Crucial X10 Pro and Kingston XS2000.
- Catalogue now contains 9 guides and 36 product records. Each SSD product record is based on its official manufacturer datasheet/product documentation.
- Added editorial cautions explaining USB 3.2 Gen 2x2 host requirements, speed claims versus real-world performance, IP protection limits and backup strategy.
- Expanded the computer-accessories keyword cluster for portable SSDs, USB4, rugged external storage, creator workflows and capacity intent.
- Updated validator to expect nine guides and 36 products. All entries remain research drafts; Amazon identifiers are exact model search phrases, not ASINs or verified direct product links.
- New CI runs have been triggered for the latest SSD and keyword changes; their final status is pending verification.
- No WordPress, DNS, production or `main` changes. PR #1 remains unmerged; preview noindex policy remains in force.

## 16 November 2026 – Free automated QA laboratory
- Added `scripts/smoke-test.mjs` and `npm run smoke` to test generated static HTML after Astro build.
- Smoke tests inspect generated page count, HTML language, title, description warnings, mandatory preview `noindex`, absolute HTTPS canonical URLs, local internal-link targets and JSON-LD syntax.
- Expanded GitHub Actions workflow to run build and smoke tests, start a local static preview, then execute Google Lighthouse audits for the homepage on desktop and mobile plus all guide/index pages.
- Lighthouse categories collected: performance, accessibility, best practices and SEO. JSON reports are uploaded as a GitHub Actions artifact for 14 days; no external paid audit service is required.
- This pipeline tests the generated Astro preview build, not the existing live WordPress website. No production URLs, DNS, WordPress or main branch are changed.
- Gemini can be used as an optional reviewer of the Lighthouse JSON and smoke-test output. No Gemini API key, paid integration or automated code-writing permission has been added. Any future Gemini API use must rely on user-approved credentials stored as GitHub Secrets, with generated fixes requiring CI and human review.
- Lighthouse audits provide lab measurements; they do not replace real-user Core Web Vitals, Search Console indexing data, manual usability testing or human accessibility review.
- Current automated workflow has been updated; final success/failure on the newest commit remains to be verified.


## 16 November 2026 – Lighthouse baseline review and accessibility refinements
- Downloaded and inspected the successful Lighthouse artifact from workflow run #133 (artifact `smartpickhub-quality-reports`, 12 JSON reports; 5.2 MiB ZIP). Confirmed scores across homepage desktop/mobile and all guide/index pages: Performance 100 throughout; Best Practices 96 throughout; SEO 66 throughout; homepage Accessibility 100; guide/index Accessibility 95.
- Lighthouse SEO 66 is expected for the isolated preview: `noindex,nofollow` and robots disallow are intentional preview safety controls. Do not remove them to improve a Lighthouse score; the preview must remain non-indexable.
- Diagnosed the repeat Best Practices console error as a missing `/favicon.ico` request (404). Added a lightweight SVG favicon at `public/favicon.svg` and declared it in the shared layout.
- Diagnosed the guide accessibility issue as manufacturer/source links inside muted text not being visually distinguishable except by colour. Added persistent underlining and offset to `.muted a` in global CSS.
- Changes committed only to `automation/bootstrap`: CSS commit `28699a0dd9106db705771990af058ba205364ae6`; layout commit `e23027b359c1c9a508cf4edb01cb851f8fc635b4`; favicon commit `644471118292e19672232793a45fcf031401ec73`. A new CI run is required before these fixes can be marked verified.
- No changes to WordPress, production, DNS, custom domains, or `main`; PR #1 remains unmerged. Preview noindex protections remain in place.
- Next: inspect the new CI run and its Lighthouse artifact. Confirm the favicon 404 and guide link-in-text-block issue are gone; then add axe-core automated accessibility checks if the current workflow remains stable.


## 16 November 2026 – axe-core integration (implementation pending CI verification)
- Latest completed smoke-test evidence: workflow #140 on commit `8644153d056bd2f1fa2fe053bedcdaa25bdf4000` passed the smoke test, preview server startup, and homepage Lighthouse audits. Its guide-page Lighthouse step was still running at the last check; do not mark the full run complete until its conclusion and report upload are verified.
- Added Playwright and `@axe-core/playwright` as development dependencies and an `npm run accessibility` script at `scripts/accessibility-test.mjs`.
- The axe-core script audits the homepage, guide index, affiliate disclosure, and all nine guide pages against WCAG 2.0/2.1/2.2 A/AA tags. It writes per-page JSON reports under `test-reports/axe/` and fails CI on serious or critical violations; lesser findings are reported for review.
- Updated CI to Node.js 22, install Chromium, run axe-core after the local preview server starts, and include axe reports in the existing quality artifact. The accessibility script and CI integration are committed on `automation/bootstrap`; latest relevant commit at this note is `bb1bd44e0362d4715dff5692134296086c2197ed`.
- CI executions #142–#149 were triggered by the incremental commits and may overlap; use the run matching the final branch HEAD, not older intermediate runs, to verify the integrated result.
- npm audit output from an earlier Node 20 install reported 5 dependency vulnerabilities (1 low, 3 high, 1 critical), and engine warnings for packages requiring Node 22. This is not yet remediated or triaged. Node 22 was selected in CI for compatibility; inspect current dependency tree and audit output before changing package versions. Do not run `npm audit fix --force`.
- No WordPress/live production, DNS, custom domain, or `main` changes. Preview remains noindex/nofollow. PR #1 remains unmerged.
- Next: wait for CI on final branch HEAD; inspect axe JSON and Lighthouse outputs; remediate confirmed issues in development branch only; then assess dependency vulnerabilities and CI duplication/runtime before any release decision.

## 16 November 2026 – axe-core Playwright context fix
- Inspected failed GitHub Actions run #150 on head `9d1d1d1f6e181d376c34a9f74b8a8da5c91c76e6`. Astro check, catalogue validation (9 guides / 36 products), keyword generation, static build and smoke test all passed. The axe step failed before scanning because the script used `browser.newPage()`; `@axe-core/playwright` requires a page created from `browser.newContext()`.
- Updated `scripts/accessibility-test.mjs` to create an explicit browser context, create the page from that context, and close both context and browser in cleanup.
- Fix committed to `automation/bootstrap` as `801c7ec39209ab98b5f324cf0b0adfeecfab14cf`. CI runs #152 (push) and #153 (pull request) are running against this exact SHA; axe results and Lighthouse reports are not yet verified.
- The same CI install reported 5 npm audit findings (1 low, 3 high, 1 critical). No automatic or force remediation was run; dependency tree and advisory details remain to be triaged.
- No WordPress, production, DNS, custom domain or `main` changes. PR #1 remains unmerged; Cloudflare preview remains noindex/nofollow.
- Next: inspect run #152/#153 and their axe JSON reports; triage npm audit advisories; then continue design, mobile UX, editorial quality and conversion improvements on the development branch only.

## 16 November 2026 – Automated QA passed and homepage redesign in progress
- Verified GitHub Actions runs #154 (push) and #155 (pull request) succeeded on commit  cca6e42b6fcaaaa2effc54e30fb7dceb57bb6675. All workflow steps passed: Astro check, catalogue validation, keyword generation, build, smoke tests, Chromium install, axe-core audit, Lighthouse mobile homepage, Lighthouse guide pages and artifact upload.
- Downloaded and inspected the quality artifact from run #155. axe-core reports for all 12 audited pages show zero violations and zero incomplete checks. Lighthouse across all 12 reports: Performance 100, Accessibility 100, Best Practices 100, SEO 66. SEO 66 is expected because the preview is deliberately noindex/nofollow and robots-disallowed; do not weaken this safeguard.
- CI catalogue validation confirms 9 research guides and 36 product records. Keyword generator output is 32,326 deduplicated US/UK keyword opportunities; this is a research backlog, not verified search volume and not published pages.
- Inspected npm install log: 5 audit findings remain (1 low, 3 high, 1 critical); npm recommends force remediation, which was not run. Exact advisories and dependency paths still need a dedicated safe audit review. tsconfck@3.1.6 also reports a deprecated package warning.
- Began a homepage UX redesign in src/pages/index.astro and src/styles/global.css: clearer hero and calls to action, guide discovery cards, transparent editorial approach, regional marketplace messaging, affiliate disclosure section and responsive layouts. Live WordPress is not touched.
- Homepage redesign commits: 17c87777fb76707e9b01c71f739992864514edbc and 0191b6cb6e1c657b54aedb004139a39428a26336. New CI runs #157/#158 were in progress at the time of this entry; do not mark redesign verified until the latest matching SHA completes and reports are reviewed.
- Development branch only; PR #1 remains unmerged, main unchanged, preview remains noindex/nofollow, and no production/WordPress/DNS changes.
- Next: verify runs #157/#158 (or the latest matching branch SHA); visually inspect homepage at desktop/mobile widths; then safely identify the five npm audit advisories and their dependency paths before considering targeted upgrades.

## 16 November 2026 – Homepage accessibility correction and dependency audit reporting
- Homepage redesign introduced nine guide-card links with an accessible label that did not match their visible text. axe-core run #157 correctly failed on `label-content-name-mismatch` for the nine links; all other 11 audited routes had zero violations.
- Corrected the nine links in src/pages/index.astro so the visible link text includes the guide title and no conflicting aria-label is applied. Commit: 327f88ccd84bf60bd5400856da35d29d2496ee60.
- Added a non-blocking npm audit JSON capture step to .github/workflows/build-check.yml, storing exact advisory and dependency-path information in test-reports/npm-audit.json and the existing artifact. This is diagnostic only; it does not auto-fix packages or weaken build checks. Commit: 268fb015ace339ad8d297cd33fa9e12fa3186050.
- Latest validation for these changes is pending in CI runs #161/#162 and newer runs triggered by this workflow update. Do not mark the homepage redesign as fully verified until axe and Lighthouse pass on the matching latest SHA.
- The previous confirmed baseline remains: runs #154/#155 passed; axe zero violations across 12 pages; Lighthouse 100 Performance / 100 Accessibility / 100 Best Practices / 66 SEO (SEO reduction is expected for noindex preview).
- No production, WordPress, DNS, custom domain or main-branch changes. PR #1 remains unmerged; preview remains non-indexable.
- Next: inspect the latest matching CI artifact for homepage axe results, mobile/desktop Lighthouse, and npm audit JSON; remediate only confirmed issues with safe targeted dependency changes.


## 16 November 2026 – Air fryer category expansion (research draft)
- Added the tenth buying guide, `air-fryers-us-uk`, with four product-family records: Ninja Foodi MAX Dual Zone (UK AF400UK / US DZ550), Philips 5000 Series Dual-Basket with Steam (UK NA555/09 / US NA555/00), Instant Vortex Plus Dual-Basket with ClearCook (UK DAF8132BK / US 140-3090-01), and COSORI TurboBlaze (UK 6L / US 6-Quart CAF-DC601-KUS).
- Catalogue now contains 10 research-draft guides and 40 product records. Each product has separate US and UK Amazon search phrases; these are not direct ASIN links and do not guarantee an exact marketplace listing.
- Manufacturer references were used for capacity, voltage, wattage, basket configuration and cooking functions. Regional variants are called out explicitly: 120V US models must not be substituted for 220–240V UK models. Buyers must confirm exact local SKU, plug, dimensions and accessories.
- Expanded the Kitchen Appliances keyword cluster with air-fryer, dual-zone, steam, capacity, comparison and regional compatibility terms. These remain unvalidated keyword opportunities; no search volume or CPC is claimed and no pages are generated from phrases.
- Updated `scripts/validate-catalogue.mjs` to require 10 draft guides and 40 products while retaining the no-price/no-rating/no-review and no-premature-approval safeguards.
- This update is committed only to `automation/bootstrap`. New GitHub Actions checks must complete against the latest branch head before this batch is marked build-confirmed. The content remains a research draft and is not approved for publication.
- No WordPress, production, DNS, custom-domain or `main` changes. PR #1 remains draft and unmerged; Cloudflare preview remains isolated, noindex and crawl-disallowed.

## Next work
1. Verify CI for the 40-product catalogue and inspect the new report artifact, including axe-core, Lighthouse and npm audit details.
2. Continue adding product categories only where regional model variants and manufacturer documentation can be verified.
3. Review desktop and mobile preview visually; do not remove preview indexing protections.
4. Keep all new guides as drafts until exact marketplace listings, product variants, links and editorial content receive human approval.


## 16 November 2026 – Quality artifact #166 security review
- Downloaded and inspected the `smartpickhub-quality-reports` artifact from run #166 (commit `866f83a8f71d51791ba6dd98b84270296a723538`).
- axe-core: zero violations on all 12 audited routes. Homepage has two incomplete checks requiring human review; the other 11 route reports have zero incomplete checks.
- Lighthouse: all 12 reports show Performance 100, Accessibility 100 and Best Practices 100; SEO 66 remains expected because preview indexing is intentionally blocked.
- npm audit: 5 findings (1 low, 3 high, 1 critical) across direct Astro and transitive esbuild, sharp, zod and zod-to-ts. The critical Astro advisory is GHSA-26w7-cxv4-gfx2 (remote code execution through AVIF image optimization; affected Astro versions below 7.2.8). The report indicates npm's proposed fix is Astro 7.4.12, a major-version jump from the current Astro 5 dependency range.
- No `npm audit fix`, `--force`, dependency update or lockfile change was made. Treat this as a material dependency risk requiring a deliberate Astro 7 migration assessment and compatibility testing; do not apply a blind major upgrade.
- The audit report is from run #166's installed dependency tree, not yet a refreshed audit after the latest catalogue additions. Re-run the audit against the current branch before release.


## 16 November 2026 – Agent handoff and documentation reconciliation
- Created `AGENT_HANDOFF.md` as the mandatory first-read operating guide for any future ChatGPT conversation, coding agent or contributor. It documents branch/environment safety, live WordPress preservation, catalogue state, affiliate-link rules, SEO/keyword caveats, CI/security risks, known documentation drift, ordered next actions and definition-of-done requirements.
- Rewrote `README.md` to point to the handoff and master log, and to replace stale statements that the product catalogue is empty.
- Current repository files confirm 10 research-draft guides and 40 product records; `scripts/validate-catalogue.mjs` enforces these counts.
- Run #169 completed successfully for catalogue/code commit `5b29cb6df7186f7f62629ad58cb9f9f4ca4eb9ef`. The later documentation commits are not themselves represented by that run; verify the newest branch HEAD and matching Actions run before release.
- Identified a QA coverage gap: `scripts/accessibility-test.mjs` and the Lighthouse guide-route list still enumerate only nine guide routes and omit the new air-fryer route. This is explicitly assigned as the next engineering task in `AGENT_HANDOFF.md`.
- Identified a workflow runtime mismatch: `auto-publish.yml` uses Node 20 while `build-check.yml` uses Node 22. The scheduled workflow will not run from this feature branch until an approved default-branch change; do not merge solely to activate scheduling.
- Security audit from Run #166 remains unresolved (5 findings, including critical Astro advisory GHSA-26w7-cxv4-gfx2). A fresh audit and compatibility-reviewed remediation plan are required; no force fix was run.
- No WordPress/live site, `main`, PR merge, DNS, custom domain, production deployment, or editorial publication was changed or authorized.
- Documentation commits: handoff `45c0d7d7c5a65cfaa9fa501f1c8fdce9d6569cf4`; README update recorded in Git history immediately before this entry.
- **Next action:** make axe-core and Lighthouse route coverage derive dynamically from all guide slugs in `src/data/products.json`, then run CI and inspect the resulting artifact. Follow with fresh dependency audit and safe Astro upgrade assessment.


## 16 November 2026 – Dynamic quality coverage for the complete catalogue
- Replaced the hard-coded axe-core route array in `scripts/accessibility-test.mjs` with routes derived directly from `src/data/products.json`. It now audits the homepage, guide index, affiliate disclosure and every current guide, and records route count plus incomplete-check counts in its summary.
- Replaced the fixed Lighthouse guide loop in `.github/workflows/build-check.yml` with a catalogue-driven loop. Lighthouse now audits the guide index, affiliate disclosure and all guide detail pages; the homepage continues to receive desktop and mobile audits.
- This removes the known nine-of-ten guide coverage gap and makes future guide additions automatically enter both QA suites without manually editing route lists.
- Implementation commits: accessibility `e1cd5faf1ded573fe5fb9bc498bad243fcc532d7`; Lighthouse workflow `6a2f61e2faca5927093afcfbfe0d8b92be1e8d4f`. Both are on `automation/bootstrap`; GitHub Actions verification is pending.
- The workflow still captures a fresh `npm audit --json` report as a CI artifact. No package versions or lockfiles were changed; no audit fix was run.
- Latest known PR state before these commits: PR #1 open, Draft and unmerged. Live WordPress, DNS, production, editorial publication and preview indexing safeguards remain unchanged.
- **Next:** verify the Actions run for the newest branch head, inspect the axe/Lighthouse/audit artifacts, and then triage current npm advisories by exact dependency path and fixed version. No blind major upgrade or `npm audit fix --force`.


## 16 November 2026 – Gemini audit integration and unified QA hardening
- Reviewed Gemini reference commit `ef55e1056d2ef8231691e1ec45ac25d674d3b7f4`. It did not introduce a second independent test workflow: the same `.github/workflows/build-check.yml` was used. The separate `auto-publish.yml` is a draft-research writer, not a QA workflow, and remains isolated.
- Actions runs #129 and #130 for `ef55e105` both failed at the old smoke-test step. The exact failures were false negatives in the noindex/canonical tag checks: generated HTML contained the expected tags, but the older test did not parse the rendered attributes correctly. The failure prevented Lighthouse from running and no report artifact was produced. These failures are now historical and were superseded by later passing runs.
- Actions runs #174 and #175 both completed successfully, but they tested documentation commits, not the Gemini reference commit itself.
- The current dynamic axe-core/Lighthouse coverage was confirmed by Run #179 (commit `6a2f61e2faca5927093afcfbfe0d8b92be1e8d4f`): axe-core audited 13 routes (home, guide index, disclosure and all 10 guides), with zero violations. The homepage had two incomplete axe checks requiring human review. Lighthouse produced 14 reports (home desktop/mobile plus 12 core/guide routes); all reported Performance 100, Accessibility 100, Best Practices 100 and SEO 66. The SEO score is expected while preview indexing is blocked.
- Run #179 uploaded `smartpickhub-quality-reports` (artifact ID `14239067711`). Its fresh npm audit reported 5 findings: 1 low, 3 high and 1 critical. Astro is the direct critical package, with related dependency paths through esbuild, sharp, zod and zod-to-ts. A major Astro upgrade was suggested by npm, but no dependency change has been applied.
- Unified QA improvements prepared in the current development batch: dynamic guide validation; generated Amazon US/UK URL and tracking-tag checks; rendered HTML checks for robots/noindex, canonicals, internal links, mandatory Article/ItemList JSON-LD and paid-link rel attributes; structured per-test JSON outputs; and a consolidated `test-reports/latest-audit.json`.
- Node runtime is aligned to Node 22 in both workflows. Node 20 was not selected because the existing quality workflow has already been tested on Node 22 and Node 20 is no longer an appropriate maintained runtime baseline for this project.
- QA workflow concurrency now cancels obsolete duplicate runs on the same ref. The report is uploaded as the `smartpickhub-quality-reports` artifact for 14 days.
- No WordPress changes, public publication, DNS changes, production cutover, PR merge, dependency upgrades or manual dispatch of the draft-research workflow were performed.
- Next: wait for the unified QA run, download and inspect `latest-audit.json`, then triage the exact current npm advisories and design a separate, reversible Astro upgrade test.


## 16 November 2026 – Unified QA implementation checkpoint
- Final code checkpoint for this batch: `5a2234a6536eb33ad753f514b4f8129f879ee636` on `automation/bootstrap`.
- Files changed across this QA batch: `.github/workflows/build-check.yml`, `.github/workflows/auto-publish.yml`, `package.json`, `scripts/validate-catalogue.mjs`, `scripts/smoke-test.mjs`, `scripts/accessibility-test.mjs`, new `scripts/build-audit-report.mjs`, and this handoff/master documentation.
- QA now validates current catalogue slugs dynamically (no fixed list of 10), checks every product has generated US and UK Amazon destinations with the expected tracking IDs, and verifies the rendered guide pages contain the matching marketplace links, sponsored/nofollow attributes, Article/ItemList JSON-LD, preview noindex, robots.txt crawl blocking, HTTPS canonicals and working internal links.
- Individual JSON results are written under `test-reports/`; consolidated `test-reports/latest-audit.json` is assembled even when an earlier QA step fails and uploaded in the 14-day `smartpickhub-quality-reports` artifact.
- Both workflows now use Node 22. Node 20 was not adopted because the already-established quality baseline runs on Node 22; this avoids downgrading the tested runtime.
- Intermediate CI Run #184 failed during Astro check because the first draft of the enhanced smoke script contained over-escaped regular expressions. The script was corrected in commit `f76412d1d7bdf9727b78426d0ca62eb51c65c225`; the later run must confirm it.
- Runs #185 and #188 have not produced a completed result; #189 for the final workflow-concurrency checkpoint is queued. Do not interpret these as passed. The latest completed comprehensive baseline remains Run #179, SHA `6a2f61e2faca5927093afcfbfe0d8b92be1e8d4f`, with 13 axe routes (zero violations, two incomplete homepage checks) and 14 Lighthouse reports (100/100/100/66).
- Run #179's npm audit reported 5 package findings: 1 low, 3 high, 1 critical. Astro is the direct critical package; affected transitive packages include sharp, zod, zod-to-ts and esbuild. No dependency upgrade or forced fix was performed.
- Gemini reference commit `ef55e105` was the same QA workflow, not a second test system. Its Runs #129 and #130 both failed at the old smoke test due false-negative noindex/canonical parsing; Runs #174/#175 were later documentation runs and passed.
- WordPress, production, DNS, publication state and PR merge status remain unchanged. All 10 guides / 40 products remain research drafts.
- Next action: wait for a final completed CI run on the latest code, inspect `latest-audit.json`, then plan isolated dependency remediation.


## 16 November 2026 – Unified QA completed successfully (Run #193)
- Final QA implementation commit tested: `6f27c02809827ce05bb2f04f7abc73da2e1d5daf`; [GitHub Actions Run #193](https://github.com/ralabsi95-spec/smartpickhub/actions/runs/43898538709) completed **success**.
- Gemini audit integration: the reference `ef55e105` used the same `build-check.yml` workflow, so no duplicate QA workflow was imported. Its earlier Runs #129/#130 failed in the legacy smoke test due false-negative parsing of rendered noindex/canonical tags. Runs #174/#175 were later documentation-change runs, not the Gemini test.
- The current QA cycle now covers 10 dynamic guide routes and 40 products. Catalogue validation passed with 40 Amazon US and 40 Amazon UK destination checks using the correct tags.
- Rendered-page smoke test passed on 14 HTML files (home, guide index, affiliate disclosure, 10 guide pages and 404). All 10 guides have one JSON-LD block with Article/ItemList/Product structure and exactly four US plus four UK product links. The checks also passed noindex, robots.txt crawl disallow, HTTPS canonicals, internal links, and sponsored/nofollow attributes; zero smoke warnings.
- axe-core passed 13 routes with **zero violations**. Two homepage checks remain incomplete and need manual review; they are not violations.
- Lighthouse completed 14 reports: every page scored 100 Accessibility, 100 Best Practices and 66 SEO (66 is expected because preview is intentionally noindex). Performance scored 100 on 13 reports; homepage desktop scored 79 due 500 ms TBT and long tasks marked Unattributable by Lighthouse, while the page's own JS evaluation was under 1 ms. Mobile homepage and all other routes scored 100 Performance. Treat the one desktop outlier as a CI-runner measurement to recheck before changing page code.
- The smoke test caught a real affiliate URL construction defect: the search phrase URL appended a second `?` before the tracking tag, leaving the tag inside the search query. Fixed `src/config/affiliate.ts` using URLSearchParams; the rendered HTML tests now confirm the correct `tag` parameter and exact catalogue identifier for every product/marketplace.
- Lighthouse route generation also had an escaped-newline defect, corrected by printing each route on its own line. The final 14-page Lighthouse run completed successfully.
- Consolidated report: `test-reports/latest-audit.json` in artifact `smartpickhub-quality-reports`, artifact ID `14240212318`, retained until 30 November 2026. Raw per-page Lighthouse, axe, smoke, catalogue and npm audit JSON files are included.
- Fresh npm audit: 5 package findings (1 low, 3 high, 1 critical): Astro direct/critical, sharp high, zod high, zod-to-ts high via zod, esbuild low. No dependency upgrades or force fixes were applied.
- Both workflow files use Node 22. Node 20 was deliberately not selected because it reached EOL on 30 April 2026; Node 22 remains Maintenance LTS through 30 April 2027.
- No WordPress changes, product imports, content publication, DNS changes, production cutover, custom-domain changes or PR merge were performed. All catalogue content remains draft-only and preview noindex protections remain enabled.
- Next: triage exact npm advisories and dependency paths; test an Astro 7.4.12-compatible upgrade in an isolated branch with a lockfile and full QA; manually review two incomplete axe checks and repeat the one homepage desktop Lighthouse outlier.


## 16 November 2026 – CI trigger de-duplication
- Adjusted the single QA workflow concurrency key to use `github.head_ref || github.ref_name`, so a push and its associated pull-request event for the same branch share one concurrency group. This prevents duplicate full Lighthouse/axe runs for the same commit while preserving both push and PR validation triggers.
- No test logic, dependencies or site content changed. Latest full QA evidence remains Run #193 on code commit `6f27c02809827ce05bb2f04f7abc73da2e1d5daf`; this is a workflow scheduling-only adjustment.


## 16 November 2026 – Isolated Astro 7 security upgrade assessment
- Verified `automation/bootstrap` head at `7bb3537249d700d06d5b4296af20c0939297428b`; PR #1 remains open and unmerged. Cloudflare Pages reported a successful preview deployment for `7bb3537`.
- Created `security/astro7-upgrade-assessment` from the development branch to test security remediation without altering the current baseline.
- Test dependency set: Astro `^7.4.12`, `@astrojs/rss ^4.0.19`, `@astrojs/sitemap ^3.7.5`, `@astrojs/check ^0.9.12`, TypeScript `^5.9.3`; Node `22.23.4` is pinned in `.nvmrc` and both workflow files.
- QA workflow runs on the isolated branch and stores its generated `package-lock.json` in the quality artifact so the exact dependency tree can be inspected before committing a lockfile.
- This is a major upgrade assessment: Astro v6 introduced Vite 7 and Zod 4 changes; Astro 7 moves to Vite 8 and has a minimum Node requirement of 22.23.4. The previous npm audit showed 5 findings (1 low, 3 high, 1 critical). No blind fix or forced update was used.
- **Pending:** isolated CI, lockfile review, fresh npm audit, and full build/smoke/axe/Lighthouse verification. No package change has been merged into `automation/bootstrap`; PR #1 remains Draft/open/unmerged. No live WordPress, DNS, publishing or production changes.
- **Next:** inspect the isolated CI run and its artifact. Only after passing tests should the generated lockfile be committed to the isolated branch and CI switched to reproducible `npm ci`.


## 16 November 2026 – Security assessment QA refinements
- Added detailed axe-core incomplete-check output in `scripts/accessibility-test.mjs` on the isolated security branch. Reports now preserve rule IDs, descriptions, help URLs, target selectors and individual check messages, enabling manual review of the two previously incomplete homepage checks without misclassifying them as violations.
- Code checkpoint: `20183ea2fba10de16994e35db79dad8cbd6d117a`; full isolated Astro 7 QA is pending. The workflow captures the generated lockfile as an artifact for reproducibility review.
- No changes were made to `automation/bootstrap`, PR #1, the live WordPress site, DNS or production. PR #1 remains unmerged; its latest verified base checkpoint is `7bb3537249d700d06d5b4296af20c0939297428b`.


## 16 November 2026 – Draft security assessment PR
- Opened Draft PR #2: https://github.com/ralabsi95-spec/smartpickhub/pull/2, from `security/astro7-upgrade-assessment` to `automation/bootstrap`. It remains open, Draft and unmerged; PR #1 also remains open and unmerged.
- The assessment workflow captures its generated lockfile, then performs a clean `npm ci` install before audit/build/test steps. This checks lockfile reproducibility while keeping the lockfile out of the branch until reviewed.
- Latest isolated code commit: `f40454e758ce69ee0b7286e04c3aca7e29649542`. CI status is not yet confirmed; no success is claimed.


## 16 November 2026 – Run #212 in progress (Astro 7 assessment)
- Actions run #212: https://github.com/ralabsi95-spec/smartpickhub/actions/runs/43901624336 on isolated assessment commit `4a8bdd737caf3a9a0eeae83f19d65941ae0e1d62`, triggered by Draft PR #2.
- Successful to date: npm install, lockfile capture, clean `npm ci`, npm audit report capture, Astro checks, 10-guide/40-product catalogue and affiliate validation, keyword universe generation, static build, smoke/SEO/JSON-LD checks, Chromium installation, axe-core on all catalogue routes, and homepage desktop/mobile Lighthouse.
- Lighthouse for guide index, affiliate disclosure and all guide detail routes remains in progress; consolidated audit and artifact upload have not yet completed. Do not mark the migration fully validated until Actions completes and the reports are reviewed.
- No lockfile has been committed and no dependency update has been merged into the development branch. PR #2 remains Draft; PR #1 remains open/unmerged. No live website, DNS, publication or production change.


## Session update — 2026-11-16 (Astro 7 security assessment)

- Latest full verification: GitHub Actions Run #43904133719 completed successfully on PR validation (tested merge commit `331f2b1990989112aaf6ce73259326cdb99df5b0`, source branch head `d0f0fff60bf20e49e76e862d858cf2a239e20b6f`). Run: https://github.com/ralabsi95-spec/smartpickhub/actions/runs/43904133719
- Isolated branch: `security/astro7-upgrade-assessment`; Draft PR #2 remains open and unmerged. PR #1 also remains open/unmerged. No live WordPress, production, DNS, publication, or migration changes.
- Dependency audit: zero vulnerabilities across 362 dependency records. Tested lockfile artifact resolves Astro 7.4.12, RSS 4.0.19, Sitemap 3.7.5, Astro Check 0.9.12, TypeScript 5.9.3, Sharp 0.35.5 and Zod 4.6.7. The generated `package-lock.json` is retained in the workflow artifact for review; it has NOT yet been committed to the repository.
- QA: 10 guides / 40 products; 40 US and 40 UK affiliate URL constructions using tracking IDs `smartpickh0bc-20` and `smartpickhubu-21`; 14 HTML pages smoke-tested with zero errors/warnings; 13 accessibility routes with zero confirmed axe violations; 14 Lighthouse reports each score 100 for Performance, Accessibility and Best Practices. SEO score 66 is expected for this private preview because noindex/robots disallow is deliberately enabled; do not remove preview protections.
- Accessibility detail: the previous invalid `aria-label` on the homepage hero-panel div was removed in commit `d0f0fff60bf20e49e76e862d858cf2a239e20b6f`, then the full suite passed. One axe incomplete color-contrast rule remains on homepage only because axe cannot resolve the hero gradient and some overlapping card text; this is not a confirmed violation. Manual visual/contrast verification remains a review item.
- Verified preview safety: robots.txt disallows crawling, noindex is present, public publication is disabled.
- Next: review/commit the tested lockfile on this isolated branch, simplify CI to use committed `npm ci` (after lockfile is present), rerun full QA, then decide whether to promote the upgrade PR to non-draft. Do not merge or publish without explicit user approval.


## Session update — 2026-11-16 (Run #43907094811 complete; lockfile and contrast review)

- Follow-up GitHub Actions run #43907094811 completed successfully after the documentation update: https://github.com/ralabsi95-spec/smartpickhub/actions/runs/43907094811. All workflow steps completed, including Lighthouse for all 14 pages, consolidated audit generation, and artifact upload.
- Reviewed artifact #14245464108. latest-audit.json reports overall passed; npm audit reports zero vulnerabilities (0 info/low/moderate/high/critical); Lighthouse audited 14/14 pages, each scoring 100 Performance, 100 Accessibility, 100 Best Practices and 66 SEO. SEO remains intentionally limited by private-preview noindex/robots protections.
- Reviewed generated package-lock.json from the artifact: lockfileVersion 3; 363 package records including the root; direct dependencies resolve to Astro 7.4.12, RSS 4.0.19, Sitemap 3.7.5, Astro Check 0.9.12, TypeScript 5.9.3, axe Playwright 4.14.0 and Playwright 1.65.1. Key transitive versions include Vite 8.3.8, Sharp 0.35.5 and Zod 4.6.7. All package tarball URLs use https://registry.npmjs.org/; no non-registry resolved URLs or link packages were found. This exact generated lockfile passed the workflow's clean npm ci step and its npm audit was clean. It is still not committed to the branch.
- CSS contrast estimate for homepage text was checked against declared gradient endpoint colours and the 88%-opaque white hero panel. Main hero text colours measured at or above 5.75:1; muted text inside the translucent panel measured at or above approximately 4.63:1 on sampled gradient endpoints. This supports the CSS design but is not a rendered-pixel/manual visual sign-off. axe still reports homepage color-contrast items as incomplete because of gradient/overlap sampling; zero confirmed axe violations remain across 13 routes.
- Branch/PR safety verified: automation/bootstrap remains 7bb3537249d700d06d5b4296af20c0939297428b; assessment branch head at this checkpoint is 94eee455c2be853d950f1dabc0b160a243d95817; PR #2 remains Draft/open/unmerged and PR #1 remains open/unmerged. No production, WordPress, DNS, public publication or live-site changes.
- Next: commit this reviewed lockfile on the assessment branch only, then change the assessment workflow's install step to npm ci (without generating a new lockfile), rerun the full QA suite, and complete a visual homepage contrast check. Do not merge, promote, remove noindex protections or publish without explicit user approval.


## 16 November 2026 — Astro 7 lockfile and deterministic CI
- The exact `package-lock.json` generated and tested in successful QA run `43914985815` was committed to `security/astro7-upgrade-assessment` by the restricted `commit-tested-lockfile` workflow job. It is lockfileVersion 3 and contains 363 package records.
- That run completed successfully, including the generated lockfile verification, clean `npm ci`, zero-vulnerability dependency audit, Astro checks, catalogue validation, static build, smoke tests, axe-core and Lighthouse audits.
- Simplified CI to use the committed lockfile with `npm ci` directly and removed the temporary lockfile-commit job. A new PR run must pass on the lockfile-backed workflow before promotion.
- PR #2 remains Draft/open/unmerged; no merge to development or production deployment is performed in this step.


## Session update — 2026-11-16 (100-product catalogue migrated onto Astro 7)
- Astro 7 upgrade PR #2 was merged into `automation/bootstrap` at `5baea62d5b4a8fbd43d7360bf703d8d6a07dfb9a` after final lockfile-backed CI passed. `package-lock.json` is committed; the final workflow uses `npm ci` directly.
- Created isolated content branch `content/catalogue-100-astro7` from the updated Astro 7 development branch and migrated the 100-product / 25-guide research catalogue from the separate content QA branch.
- Catalogue includes 100 unique products across 25 guides; 56 new product records across 14 new guides were added. All entries remain unapproved research drafts. Amazon destinations remain model-name search links with the existing US/UK tracking IDs; no unverified ASINs, prices, ratings, stock claims or hands-on test claims.
- Prior Astro 5-based content-branch QA passed, but its npm audit showed 5 findings (1 low, 3 high, 1 critical). To avoid carrying those dependencies forward, the catalogue was transplanted onto the now-upgraded Astro 7 development branch with the committed zero-vulnerability lockfile.
- Cloudflare Pages preview for the 100-product branch was deployed successfully; it is noindex/nofollow and `robots.txt` disallows all. No legacy-host deployment, production DNS change, public content publication or Amazon product import.
- **Next:** create a draft PR to `automation/bootstrap` and run the full QA again on the combined Astro 7 + 100-product tree. Review all 25 guides before editorial approval or any public publication.


## Session close — 2026-11-16 (Astro 7 + 100-product milestone)
- **Astro 7 upgrade completed on development:** PR #2 merged into `automation/bootstrap` as `5baea62d5b4a8fbd43d7360bf703d8d6a07dfb9a`. Astro 7.4.12, Node 22.23.4, committed lockfileVersion 3 with 363 package records; CI now uses `npm ci`. Final lockfile-backed run #43916130906 passed with zero npm audit vulnerabilities, 14 smoke-tested pages, zero confirmed axe violations, and Lighthouse 100 Performance / Accessibility / Best Practices on all 14 audited routes. SEO 66 is expected while preview noindex is enabled.
- **100-product milestone completed on development:** PR #3 merged as `bacd8bf08add008654461d3c4f582ad3d3fad256`. Current catalogue is 25 guides / 100 unique product records (56 new products across 14 new guides). All new guides remain `Research draft — requires human review before publication`.
- **Combined Astro 7 + 100-product QA passed before merge:** run #43918004027. `npm ci`, audit, Astro checks, catalogue validation, build, smoke, axe-core and Lighthouse all passed. `npm audit`: zero vulnerabilities / 362 dependency records. Catalogue validator: 25 guides, 100 products, 100 US and 100 UK Amazon URL constructions, zero validation errors. Smoke: 29 HTML pages, zero errors. axe: 28 routes, zero confirmed violations, one incomplete homepage contrast check. Lighthouse: 29 reports, all 100 Performance / Accessibility / Best Practices; SEO 66 due noindex. Preview safety verified.
- **Post-merge verification:** run #43919470924 was triggered by the development-branch update and was still running at the time of this note; earlier combined PR QA #43918004027 already passed on the exact merged commit.
- **Preview and publication safeguards:** Cloudflare Pages development preview `https://8c4ac2dd.smartpickhub-preview.pages.dev/` deployed successfully. Verified `noindex, nofollow` and `robots.txt` `Disallow: /`. The separate Cloudflare Workers build check remains failing, as it did on the unchanged baseline; it is separate from the static Pages build. No legacy WordPress installation, DNS, `main` branch or production publication was changed. PR #1 to `main` remains Draft/open/unmerged.
- **Affiliate safeguards:** all product destinations are marketplace search URLs using existing US/UK tracking IDs. Product identifiers are model-name search phrases, not verified ASINs. No invented ASINs, prices, ratings, availability or hands-on testing claims. No Amazon product import.
- **Next:** editorially verify exact regional variants and direct ASINs for the 56 new candidates; then improve guide-library search/filter navigation and internal linking. Do not publish the research drafts to `main` or the live site without user review and approval.


## Session update — 16 November 2026 (guide-library discovery improvement)
- Verified the latest docs-only CI run **#43920465690** completed successfully on commit `9051853d1164c03ba2e43920b641aca4c38a7abe`.
- Verified current development branch head is `9051853d1164c03ba2e43920b641aca4c38a7abe`; `main` remains at `2b7b9a82bd8a7fdf601b2add42d5612d04d3e3b4`.
- PR #1 remains Draft/open/unmerged. PR #2 (Astro 7) and PR #3 (100-product catalogue) are merged into `automation/bootstrap`.
- Current source-of-truth catalogue is **25 research-draft guides / 100 product records**. Older references in this document to 10 guides / 40 products are historical and superseded by the 16 Nov 2026 milestone above.
- Implemented a guide-library search field and category selector on `src/pages/guides/index.astro`. Search covers guide title, category and summary; category choices are generated from catalogue data; result count and no-results message are announced accessibly. Added responsive styling in `src/styles/global.css`.
- This change is development-only and awaits the full GitHub Actions quality workflow. No production publication, live WordPress change, DNS change, or merge to `main`.
- Next: inspect CI and preview behaviour; then review regional product variants and direct Amazon listings for the new catalogue entries. Keep all guides unapproved until editorial review.


## Session update — 16 November 2026 (guide and product improvements)
- Development commit `68c79f9` improved all 25 buying guides with guide-specific buyer checklists, clearer product-detail sections, on-page navigation, manufacturer-source links, and breadcrumb structured data. The guide template passes its canonical URL explicitly to the shared layout.
- Product catalogue remains **25 guides / 100 product records**. All entries remain research drafts; no prices, ratings, reviews or hands-on tests were added.
- Corrected product-level manufacturer references for Sony WF-1000XM6/XM5 and Apple AirPods Pro 3/AirPods 4 ANC; corrected Epson MoGo 4, EF21, EF-30 and CO-FH02 references; updated Apple Watch Series 12 and Ultra 4 names to match Apple's current comparison; corrected Garmin Forerunner 265 source; added direct Brother US product pages and model-specific Logitech/Synology references.
- Added an explicit availability warning for Epson EF21 because Epson's US product page marks that listing discontinued. Added electrical safety/regional compatibility notes for the four Brother US printer variants because their cited manufacturer pages specify 110–120V AC; UK buyers must verify a UK-rated model.
- Added 25 guide-specific `buyingChecklist` arrays covering product compatibility, model variants, total ownership cost, region/voltage, accessories, network/device support and other category-relevant purchase checks.
- First test attempt on commit `68c79f9` found a TypeScript error: the inferred catalogue type did not include optional `updatedAt`. Corrected the guide template to use the existing `publishedAt` field in commit `f1ad24c`.
- Latest combined quality workflow `43934409942` is still in progress at the Lighthouse audit stage at the time of this note. Astro checks, catalogue validation, static build, smoke/SEO/JSON-LD/affiliate checks and axe-core accessibility audit have completed without a reported failure; Lighthouse is not yet confirmed.
- Cloudflare Pages preview check succeeded for the latest candidate commit; preview remains noindex and blocked in robots.txt. The separate Cloudflare Workers build check continues to fail and is not a Pages deployment.
- Production `main` remains unchanged; PR #1 remains Draft/open/unmerged. No public site content, settings, DNS or production affiliate configuration was changed.
- Next: complete Lighthouse verification; review/replace the legacy EF21 candidate before any public release; continue product-by-product UK/US variant and direct Amazon listing/ASIN verification; then review homepage discovery layout. No direct Amazon ASINs, prices or ratings should be added without verification and editorial approval.


## 16 November 2026 – Pinterest cover automation implementation
- Development implementation commit: 76105fa678a952e960d3de9843fd76f6efe5d7c8 (branch automation/bootstrap).
- Added a deterministic, local image pipeline that reads the 25 guide records and generates one original branded 1000×1500 PNG cover per guide in public/images/pinterest/<slug>.png. Uses Sharp 0.35.5 with original SVG text/shapes; no external image service, stock photography, paid API, external artwork or credentials.
- The image command runs automatically before Astro dev and build. Guide pages display their cover and include Open Graph/Twitter image metadata; the Buying Guides index displays matching cover thumbnails.
- Smoke tests now verify every guide has a valid PNG signature and exact 1000×1500 dimensions, that the guide page references it, and that social image metadata exists.
- On quality run #43943510553, dependency installation, Astro checks, catalogue validation, keyword generation, static build, smoke tests, local preview server, axe accessibility audit and homepage desktop/mobile Lighthouse completed successfully. Per-guide Lighthouse audits were still running when this handoff note was written; check the final run result before calling full QA complete.
- Isolated Cloudflare preview guide page was fetched successfully and its canonical URL, noindex/nofollow directive, and Open Graph/Twitter image URLs point to the generated cover path. Direct binary extraction of the PNG was not available through the page fetch, while the CI smoke test verified the built PNG files.
- Confirmed main branch remains at 2b7b9a82bd8a7fdf601b2add42d5612d04d3e3b4; PR #1 remains open, Draft and unmerged. No production or WordPress changes.
- Product photos are still intentionally omitted. Existing manufacturer source links and Amazon US/UK model-search links remain; direct ASINs and image feeds require verified listings and applicable licensing/API eligibility. No product image has been scraped or copied.
- Free-operation note: the generator itself uses no paid API or stock asset. GitHub Actions and hosting remain subject to their normal included-usage quotas; this is not a promise of unlimited compute/hosting at zero cost.
- Next: check completion of run #43943510553, inspect the deployed preview cover, then continue product-by-product verification of official source links and exact US/UK retailer listings. Keep all content in draft/review status and do not merge or publish without owner approval.


## Session update — 17 November 2026 (100-product catalogue and post-cover CI verification)

- Re-read the live development-branch source at `automation/bootstrap` (branch head at inspection: `0b543fe74306ad093546bb03c2352cb7355e0ff9`; catalogue/code QA commit: `76105fa678a952e960d3de9843fd76f6efe5d7c8`).
- Parsed `src/data/products.json` directly as JSON successfully (167,598 bytes). Confirmed 25 guides, 100 product records, 100 unique product names, zero missing `us_identifier` values and zero missing `uk_identifier` values.
- Confirmed the catalogue's identifiers are product/model-name search phrases, not verified ASINs. The validation script checks both marketplace URL constructions for every product: US Amazon host with tracking tag `smartpickh0bc-20` (100 checks) and UK Amazon host with tracking tag `smartpickhubu-21` (100 checks). This validates generated destinations and tags, not live product listing existence, exact regional variant availability or direct ASINs.
- Confirmed preview protection in `src/layouts/Layout.astro` (`<meta name="robots" content="noindex, nofollow">`) and `public/robots.txt` (`Disallow: /`). The shared layout footer includes the official Amazon Associate disclosure: “As an Amazon Associate I earn from qualifying purchases.”
- Verified latest full CI run for the image-generator/catalogue code commit: **Run #43943510553**, workflow “Astro Build and Quality Checks”, branch `automation/bootstrap`, commit `76105fa678a952e960d3de9843fd76f6efe5d7c8`, conclusion **success**. All workflow steps completed successfully: locked `npm ci`, Astro checks, catalogue/affiliate validation, keyword generation, static build, smoke/SEO/JSON-LD checks, axe-core accessibility audit, homepage desktop/mobile Lighthouse, Lighthouse for guide index/disclosure/all 25 guide pages, consolidated report and artifact upload. Report artifact: `smartpickhub-quality-reports` (ID `14264617240`).
- The later documentation-only branch-head commit `0b543fe...` did not trigger a new build; it has the successful full run above as its tested parent code commit. A separate PR-triggered run #43943521844 was cancelled; it does not negate the successful push run #43943510553.
- No source files, product records, tracking IDs, production settings, `main`, legacy WordPress installation, DNS or publication state were changed in this verification. Only this project log is updated.
- Status: the 100-product catalogue and generated-cover code have a successful full CI quality run. Do not describe this as proof that all product facts/listings have been editorially verified or that the site is “100% stable” in production. Preview remains noindex and all catalogue content remains research draft/unapproved.
- Next: visually inspect the current Cloudflare Pages preview and representative generated covers; review the 25 guides and verify exact US/UK retailer variants/direct ASINs before any publication. Do not merge PR #1 to `main`, remove noindex, or publish without explicit approval.


## Preview inspection — 17 November 2026

- Inspected the deployed Cloudflare Pages preview at `https://61142a59.smartpickhub-preview.pages.dev/guides/` and the canonical preview domain `https://smartpickhub-preview.pages.dev/guides/`.
- Confirmed the guide index exposes all 25 research-draft guide cards and 25 corresponding generated cover image URLs under `/images/pinterest/<slug>.png`. The preview HTML includes the cover `img` elements; image extraction returned 25 unique cover URLs.
- Confirmed page metadata on both preview hostnames reports `noindex, nofollow`. The older 100-product preview deployment `8c4ac2dd...` predates the cover-grid implementation and should not be used to review the latest cover layout.
- The preview content remains research draft/unapproved. No public production deployment or indexing change was made.


## Session update — 17 November 2026 (Buying Guides card redesign)
- Owner approved improvements after sharing a mobile-width screenshot showing three cramped columns, oversized/cropped card titles and oversized portrait covers.
- Updated `src/pages/guides/index.astro` on `automation/bootstrap`: grouped card content, added a clear “Read guide” link, retained category labels, summaries and editorial-review status, and preserved the existing search/category filtering behavior.
- Updated `src/styles/global.css`: explicit three-column desktop / two-column tablet / single-column narrow-screen grid; fixed-height cover stage with `object-fit: contain` to preserve the complete original 1000×1500 artwork; constrained title sizing and wrapping; clamped summaries to three lines; aligned status and action at the card bottom; added reduced-motion handling.
- No guide/product records, cover source images, affiliate URLs, tracking IDs, SEO/noindex controls or publication statuses were changed.
- No merge, no production deployment, no WordPress, DNS or live legacy hosting provider changes. PR #1 remains unmerged unless separately verified.
- Validation status: source edits committed to the development branch; CI and visual preview validation are pending. Do not call the redesign complete until the new build passes and the preview is inspected at mobile, tablet and desktop widths.
- Next: inspect the latest GitHub Actions run and the updated Cloudflare Pages preview; adjust only if visual/QA evidence shows a remaining issue.


## Session update — 17 November 2026 (search discovery and Pinterest RSS implementation)
- Implemented an RSS 2.0 feed at `/rss.xml` with `media:content`, `enclosure`, absolute cover URLs, canonical guide links, stable GUIDs, dates, summaries and product-name context. Only `editorialStatus === "Approved for publication"` items are emitted and they are sorted newest first.
- Current catalogue state was checked directly: 25 guides and **0 approved**. The resulting feed is intentionally empty until editorial approval; this prevents Pinterest from distributing draft content.
- Added optional Pinterest domain verification metadata via the `PINTEREST_VERIFY_CODE` build environment variable. No verification code has been supplied or hardcoded.
- Added a guarded IndexNow notifier (`scripts/ping-indexnow.mjs`, `npm run indexnow`). It refuses preview/localhost hosts, requires HTTPS + an IndexNow key, skips when built robots.txt blocks crawling or HTML has noindex, reads sitemap URLs, prepares the required key file, and verifies that the deployed key file is publicly reachable before POSTing to IndexNow.
- The notifier supports `INDEXNOW_PREPARE_ONLY=true` so the key file can be generated before deployment; the notification step must run only after that build has been deployed and the key file is publicly accessible. No production deployment workflow is configured in this branch, so the notifier is not wired into the current preview build or run automatically.
- The configured Astro canonical site remains `https://smartpickhub-preview.pages.dev`; shared layout remains `noindex, nofollow`; `public/robots.txt` remains `Disallow: /`. No IndexNow request was sent.
- Google does not participate in IndexNow. Google sitemap discovery must be completed through the verified production property in Search Console; no retired sitemap-ping endpoint is used. ChatGPT Search indexing is not guaranteed by IndexNow.
- Pinterest's official requirements checked: RSS 2.x or RSS 1.x (RDF), not Atom; claimed website + Business account; item title/description and image in enclosure/media tags; every item link must be under the claimed domain; Pinterest states new feed content is typically added within 24 hours and is capped at 200 Pins/day.
- No Pinterest account was connected, no domain was claimed, no boards were created, no GSC property was verified, no secrets or verification codes were added, and no drafts were approved. No WordPress, DNS, `main`, production host, affiliate URLs or live-site settings were changed.
- Validation still pending: run the full GitHub Actions quality workflow, inspect the generated RSS XML/sitemap/key-file behaviour, and validate the feed on the actual production domain after launch approval.
- Next: complete CI validation; obtain the final production domain and owner-provided Pinterest verification code/IndexNow key; then create a production deployment hook that prepares the key before deploy and notifies IndexNow only after successful deployment.

- Extended `scripts/smoke-test.mjs` to verify the built RSS is RSS 2.0, includes Media RSS/Atom namespaces and self-link, has correct approved-item count, HTTPS guide links and both image tags, and never contains draft items.
- Adjusted the existing GitHub Actions concurrency group to separate push-triggered and pull-request-triggered quality runs. Previously the two events shared one group and cancelled each other during rapid commits; the change allows both independent QA runs to complete.
- Latest implementation commits include RSS feed `d10069d`, Pinterest verification metadata `51bd6e8`, IndexNow notifier `af00231`, smoke-test RSS validation `32ad2a8`, and CI concurrency fix `c98bc02`. All are on `automation/bootstrap`; no merge/deploy.


## 17 November 2026 — Approved MVP production origin
- Owner explicitly approved **https://smartpickhub.pages.dev/** as the first production/MVP URL on Cloudflare Pages.
- This is the canonical production origin for Astro. The isolated development preview remains **https://smartpickhub-preview.pages.dev/** and must remain noindex/blocked from crawling.
- The paid custom domain (.com or .org) is phase two only, after the MVP demonstrates initial results; do not configure or purchase it now.
- `astro.config.mjs` selects the approved production origin by default and the isolated preview origin when `DEPLOYMENT_ENV=preview` or Cloudflare Pages builds a non-main branch. `PUBLIC_SITE_URL` can explicitly override the site URL for a controlled build.
- `scripts/ping-indexnow.mjs` is now hard-allowlisted to the exact origin `https://smartpickhub.pages.dev`; arbitrary domains, preview subdomains, commit-specific Pages URLs, HTTP, path variants and other hosts are rejected. The existing noindex and robots.txt guards remain mandatory, so no IndexNow request can be sent while launch protection is active.
- Preview protection remains enabled: shared layout emits `noindex, nofollow` and `public/robots.txt` disallows all crawlers. Do not remove either until the owner explicitly approves the first public release after reviewing the initial content batch.
- No IndexNow API request, Pinterest feed connection, Google Search Console submission, DNS change, custom-domain purchase, PR merge or production deployment was performed as part of this configuration update.
- Historical references to the previous host have been removed from the active deployment plan; the legacy WordPress installation remains outside this Astro MVP plan and is not modified.
- Next: confirm the latest CI run passes, then separately prepare Cloudflare Pages production deployment settings for the approved MVP origin while preserving noindex until explicit launch approval.


## 17 November 2026 — Production-origin configuration and full QA confirmation
- Rechecked the current branch catalogue directly: 25 guides, 100 product records, 0 editorially approved guides. All records remain research drafts; RSS intentionally emits no items until explicit approval.
- Confirmed the approved MVP canonical origin in `astro.config.mjs`: `https://smartpickhub.pages.dev/`. Preview builds use `https://smartpickhub-preview.pages.dev/` when `DEPLOYMENT_ENV=preview` or Cloudflare Pages builds a non-main branch. Explicit `PUBLIC_SITE_URL` override remains available for controlled build jobs.
- Confirmed IndexNow notifier is hard-allowlisted to the exact production origin `https://smartpickhub.pages.dev`. It continues to skip when noindex or robots crawl disallow is present; no notification was sent.
- Confirmed release protection remains on: shared layout outputs `noindex, nofollow`; `public/robots.txt` remains `Disallow: /`.
- Full GitHub Actions quality run **#287** passed on commit `1cff7cc9adff2ca1bb16c07a8051366d9568786a`: dependency install, Astro checks, catalogue/affiliate validation, keyword generation, static build, smoke/SEO/JSON-LD, axe-core across catalogue routes, Lighthouse desktop/mobile and every guide, consolidated audit report and artifact upload all succeeded.
- Quality artifact: `smartpickhub-quality-reports`, ID `14302522862`, SHA-256 `f99883b4bc89a72f67bd66860d02ea38cac46cee46951a6b5189326900563ebd`, retained until 1 December 2026.
- The current branch has no Cloudflare production deployment workflow. Existing `auto-publish.yml` only generates unverified editorial drafts and commits them for review; it is not a site deployment workflow. Do not treat its scheduled action as a publishing/deployment process.
- Deployment is therefore **prepared in configuration/documentation but not connected or executed**. Cloudflare account/project access, production project binding, build settings and deployment credentials have not been inspected or configured through a Cloudflare connection. No GitHub secrets were created.
- Pull Request #1 remains open as Draft and unmerged. `main` and the public production host have not been changed. No Cloudflare production deployment was triggered.
- Refreshed Draft PR #1 description to reflect the actual 25-guide/100-product catalogue, zero approved guides, successful full QA run #287, approved MVP origin, and current release gates. PR remains open, Draft and unmerged.
- Documentation commit `5de073ea7176f8e369b871f7f329b717201bb92e` triggered follow-up push/PR quality runs #289/#290; these were still in progress at the last status check. Run #287 remains the completed full QA pass for the production-origin source changes.
- Next: owner review of the initial 25 guides/100 products and any approvals; separately authorize Cloudflare Pages project/deployment setup. No Cloudflare account connector or deployment credentials are currently available in this workspace, so no production deployment configuration can be changed here. Keep noindex and robots blocking until explicit launch approval.


## 17 November 2026 — Catalogue audit continuation and verified corrections
- User supplied Cloudflare Pages deployment log: deployment completed successfully and produced commit-specific preview URL `https://6da0c901.smartpickhub.pages.dev`. The log also states `Uploading 0 files (0/0)`; this proves the command completed but does not prove that updated project files were uploaded. Treat it as a preview deployment only, not a production release or confirmation that the latest catalogue commit is live.
- Continued the 100-product audit using official manufacturer pages and independent search. All 25 guides / 100 product records remain Research Draft; no guide has been approved.
- Corrected the Smartwatches guide's Apple Watch Series 12 and Ultra 4 feature bullets, which had incorrectly described Series 11 / Ultra 3 features. Replaced them with model-specific data from Apple's current official specifications: Series 12 42/46mm, LTPO3 Always-On Retina wide-angle OLED up to 2,000 nits, S11 chip and Apple-estimated up to 24-hour normal-use battery; Ultra 4 49mm Grade 5 titanium, up to 3,000-nit display and Apple-estimated up to 50-hour normal-use / 84-hour Low Power Mode battery. Refreshed the SE 3 source note to match its 40/44mm current model details.
- The correction is committed only to `automation/bootstrap` in commit `0bc633df5b1f5d2a0e7405f6ac12e05d68ed1f34`; `src/data/products.json` updated. Sources: Apple Watch comparison https://www.apple.com/watch/compare/ ; Series 12 technical specifications https://support.apple.com/en-mide/148589 ; Ultra 4 technical specifications https://support.apple.com/en-mide/148758 .
- Cross-checks also confirmed the catalogue's Apple Watch Series 12 / Ultra 4 and iPad mini (A20 Pro) names are real current Apple models as of this audit date; Logitech PRO X2 SUPERSTRIKE is an official current model; Sony WH-1000XM4C is a genuine 2026 Sony model (not to be described as a China-only variant); Synology DS224+ has two 1GbE ports, not 2.5GbE. These checks corrected earlier preliminary research assumptions; no change was needed to these catalogue names/specs in this commit.
- Known continuing review priorities: exact UK vs US electrical variants for power stations, air fryers, cordless tools and Brother printers; exact regional identifiers and listing matches; product sources that point only to brand catalogues instead of the exact model; and any stale/discontinued candidates. No direct ASINs, prices, ratings, availability claims or product photos were added.
- No change to `main`, no PR merge, no production/WordPress changes, no removal of noindex/robots protections, and no Amazon import. All catalogue entries remain unapproved drafts.
- **Next:** continue model-by-model checks across all 100 products, beginning with regional electrical/voltage compatibility and broad/generic source URLs; apply only corrections supported by exact manufacturer documentation, then run the full quality workflow and record its actual result.


## 17 November 2026 — Safe editorial automation and documentation correction
- Reviewed the current draft-research workflow and found it committed generated files on the checked-out default branch and ran `git push`. This could modify `main` directly once the workflow is active there, bypassing the intended editorial review gate.
- Replaced that behavior with `peter-evans/create-pull-request@v7`: generated briefs are staged only from `content-drafts/` on the dedicated `automation/editorial-drafts` branch, and submitted as an editorial-review pull request to the repository default branch. The workflow requests only the required `contents: write` and `pull-requests: write` permissions. It does not merge or publish.
- Changed dependency installation to `npm ci` using the committed lockfile and enabled npm cache. Missing `GEMINI_API_KEY` fails safely before any PR is created. Generated research remains unverified and requires human checks.
- Corrected README's stale catalogue count from 10/40 to the verified 25 guides / 100 product records and updated the automation description to match the PR-only behavior.
- Validation still required: run the full workflow and inspect the resulting GitHub Actions checks on the new commit. No merge to `main`, production deployment, WordPress change, public publication, or indexing change was performed.
- Release gate remains: PR #1 is Draft/open/unmerged; do not merge or trigger production deployment without the required owner approval.


## 17 November 2026 — Latest branch and PR verification
- Finalized the safe editorial workflow on development branch `automation/bootstrap`; latest head at this checkpoint: `8095d8632688957533385f627b4987e70ff79a64`.
- Removed optional PR labels from the workflow so it does not assume repository labels exist. The workflow now only stages `content-drafts/` and uses the dedicated review branch; no direct push to `main` and no automatic merge.
- Updated PR #1 description with the verified 25-guide / 100-product state, the successful earlier full QA run #297, and the fact that the latest full QA run #305 is still in progress. Cloudflare Pages preview build is also in progress. The separate Cloudflare Workers check is not a Pages build and reports that the named Worker does not exist.
- PR #1 remains Draft/open/unmerged. `main` remains unchanged. No production deployment, WordPress edit, public publication or removal of noindex/robots protections occurred.
- Next: wait for run #305 and the Cloudflare Pages preview check to complete; inspect their actual results before marking this revision validated. Keep the release/merge gate closed until owner approval.

- Renamed the workflow file from the misleading `.github/workflows/auto-publish.yml` to `.github/workflows/draft-research.yml`; workflow behavior remains review-PR-only with no direct main push, merge or publication.


## 17 November 2026 — Latest CI and preview verification
- Verified PR #1 head commit `42ae75ad9221a07bcad0a43de02d1f858254b45e`; PR #1 remains Draft/open/unmerged and targets `main` at `2b7b9a82bd8a7fdf601b2add42d5612d04d3e3b4`.
- Both `build-and-audit` checks on the latest head completed successfully (GitHub Actions run #44054042191 and its paired run #44054047662). The latest head therefore has a completed successful quality workflow.
- Cloudflare Pages preview deployment completed successfully for the exact latest head. Commit-specific preview: https://34a42ab1.smartpickhub-preview.pages.dev/ .
- Fetched and inspected the preview homepage, guide index, one guide detail page, affiliate disclosure and RSS. All HTML routes returned content; the guide index displays 25 guides, each marked as a research draft requiring human review. The guide detail page clearly distinguishes Amazon US/UK marketplace search links from direct product listings and disclaims hands-on testing. Affiliate disclosure is present. RSS contains no guide items because none are approved.
- Confirmed preview page metadata reports `noindex, nofollow`; canonical URLs point to the stable preview origin https://smartpickhub-preview.pages.dev/. Preview protections remain active.
- Separate Cloudflare Workers check remains failed because the account has no Worker named `smartpickhub`; this does not affect the successful Pages preview deployment and has not been modified.
- No merge to `main`, no production deployment, no WordPress/DNS changes, no public publication, and no removal of noindex/robots protections.
- Next: continue the 100-record product/source audit, prioritising exact regional SKUs, electrical/voltage compatibility, stale models and model-specific manufacturer sources. Keep all guides as drafts pending review and approval.


## 17 November 2026 — Regional product verification pass
- Audited all 100 product records in `src/data/products.json`; identified 92 records whose US and UK marketplace search phrases were identical. Identical phrases are not automatically incorrect for globally shared USB/peripheral models, but they remain a regional verification backlog and must not be treated as confirmed market-specific SKUs.
- Updated 7 higher-risk records with distinct US/UK search wording and explicit regional caveats, using official manufacturer documentation:
  - EcoFlow RIVER 2: US 120V AC vs UK/EU 230V AC variant.
  - Jackery Explorer 300 Plus JE-300B: same model code but US 100V/60Hz output vs European regional input/output specifications.
  - Brother printers: US 110–120V SKUs separated from UK-rated alternatives/searches; UK models MFC-L8390CDW, HL-L3240CDW and DCP-L2660DW verified at 220–240V; no exact UK counterpart asserted for MFC-L3780CDW.
  - COSORI TurboBlaze: US CAF-DC601-KUS 120V/60Hz explicitly distinguished from the UK 6L listing; UK voltage rating remains a buyer verification point because the captured UK product page did not expose it.
- Sources checked: EcoFlow official regional manual and UK product page; Jackery official US and Europe support pages; Brother UK official store pages; COSORI US and UK official product pages. No pricing, rating, availability or direct ASIN claims added.
- Data commit: `59b7f807054d92a28b2411ec16f537e32a296031` on `automation/bootstrap`. GitHub Actions build/audit and Cloudflare Pages preview were triggered and were pending/in progress at the time of this log update.
- PR #1 remains Draft/open/unmerged. No production, WordPress, DNS or indexing changes. noindex and robots blocking remain enabled.
- Next: inspect the new commit's validation and preview checks; continue the remaining regional model/source audit without guessing unverified counterparts.


## 17 November 2026 — Regional SKU audit continuation
- Continued the 100-product US/UK review using official manufacturer sources. Updated 12 product records in `src/data/products.json` (commit `26f9c0597dba6bf134eb7f4f09f56070faae843b`): four DEWALT cordless-drill records, four Breville/Sage espresso-machine records, and four Roborock robot-vacuum records.
- DEWALT: separated US 20V MAX / 12V MAX model identifiers from UK 18V XR / 12V XR candidates. No one-to-one equivalent is claimed where the model/kit differs; the DCD703F1 5-in-1 system has no exact UK counterpart confirmed. UK candidates and source references are documented in each product record.
- Sage/Breville: UK identifiers now use the Sage SES500, SES870, SES878 and SES985 families, with UK official pages/manuals and 220–240V regional caveats. Do not buy US electrical versions for UK/Jordan mains.
- Roborock: replaced a generic US catalogue source with the official UK store. The UK store lists Saros 10, Qrevo Curv 2 Pro and Qrevo Edge 2; only Qrevo Edge 2 is an exact UK model name confirmed in this pass. Saros 10R, Qrevo CurvX and Qrevo 2 Pro remain explicitly unconfirmed; no model equivalence is invented.
- Manufacturer sources checked: DEWALT UK drill-driver pages; Sage UK product pages and Oracle Jet manual; Roborock UK official store. Research refs include DEWALT DCD791NT-XJ/DCD708N-XJ/DCD701N-XJ, Sage SES500/SES878/SES985 and Roborock's UK product range.
- Validation: the previous exact-head quality workflow on `9f822d8` passed all steps. The new data commit `26f9c05` has not yet returned a workflow run or check result at the time of this note; do not mark this new commit validated until a new run completes. The separate Cloudflare Workers missing-worker issue remains distinct from Pages.
- Catalogue remains 25 guides / 100 products, all unapproved research drafts. No merge to `main`, production deployment, WordPress/DNS change, indexing/publication, Amazon import or change to noindex/robots protections.
- Next: validate commit `26f9c05`, inspect the matching Pages preview, then continue the remaining records with emphasis on exact model-specific source URLs, legacy/discontinued candidates and regional variants.


## 17 November 2026 — Preview review and search phrase cleanup
- Cloudflare Pages posted a successful deployment for PR head `f8a9ade5737a7cd68bd5b28bf743143a2bdbdb9b`: https://bbb9d261.smartpickhub-preview.pages.dev/ .
- Read the live preview homepage, guide index, and the cordless-drill, espresso-machine and robot-vacuum guide routes. All returned content. The index shows 25 guides and labels each as a research draft requiring human review. All inspected pages carry `noindex, nofollow`; canonical URLs resolve to the stable preview origin. Homepage and disclosure messaging explain research-led content and affiliate links; no hands-on testing is claimed.
- Preview inspection identified 8 UK marketplace search phrases that had editorial caveats embedded in the query string. Cleaned those phrases in the four DEWALT and four Roborock records; unconfirmed counterpart caveats remain in the availability/source notes, not in the Amazon search phrase. Commit: `72b5eb8c5b909019f3271596822ba31098bb2a8f`.
- CI run #325 on `26f9c05` was cancelled during Chromium installation after build, catalogue validation and smoke tests passed. The subsequent run #328 on `f8a9ade` progressed through Chromium, axe-core, homepage Lighthouse and was still running the per-guide Lighthouse sweep at last poll. Do not treat it as completed yet. A fresh run for `72b5eb8` had not appeared at the time of this note.
- PR #1 remains open/Draft/unmerged. No production, WordPress, DNS, publication or indexing changes. noindex and robots protections remain enabled.
- Next: confirm CI on `72b5eb8`, check the newest Pages deployment, then continue reviewing remaining catalogue sources and legacy product candidates.


## 17 November 2026 — Final search phrase validation
- Re-scanned all 100 `uk_identifier` fields after preview review. Found one remaining semicolon/caveat in Brother MFC-L3780CDW's UK search phrase and removed it; the unconfirmed UK counterpart note remains in `availabilityNote`. Data commit: `d93e14b544a585195246c8e8830e70f4fc0c0295`.
- Final catalogue check: 100 products; zero UK search phrases contain semicolon-delimited editorial caveats. The eight DEWALT/Roborock queries and Brother MFC-L3780CDW phrase are now clean search terms; caveats remain separately visible in the product notes.
- The successful Pages preview for `f8a9ade` was inspected across homepage, guide index and three changed guide pages. The new search-cleanup commit and latest documentation head still require their own completed CI and Pages preview checks.
- CI run #328 on `f8a9ade` was ultimately cancelled before final Lighthouse sweep completed; run #334 on later docs head was still in progress at last poll. Neither is counted as a full pass.
- PR #1 remains open/Draft/unmerged. No production/WordPress/DNS changes, public publishing or indexing changes; noindex/robots protections remain enabled.
- Next: verify a full successful quality workflow and Pages preview for the final head, then continue source-level review of the remaining 100-record catalogue and resolve the Cloudflare Workers integration only if its intended role is clarified.


## 17 November 2026 — Air purifier and NAS source audit
- Continued manufacturer-source review and updated five records in `src/data/products.json`:
  - Four Levoit air purifiers now use model-specific US manufacturer pages and distinct UK-market search phrases. Official UK listings confirm Core 300, Core 300S and Core 400S names; the exact UK Vital 200S counterpart was not confirmed. US Core 300-P and 300S-P pages specify 120V/60Hz, so the catalogue now warns against assuming electrical interchangeability and asks buyers to verify the UK rating plate/filter/warranty.
  - Synology DS224+ now links to its exact official specification page rather than a general product catalogue; its PSU input is specified as 100–240V AC, 50/60Hz. Legacy-platform and drive-compatibility caveats remain.
- Data commits: `74445de212c4afdfd2403723c7d13b2dc99f5511` (Levoit) and `44e45d6a758e090ae1949fe843893af3a6d2ebf2` (Synology).
- Official references reviewed: Levoit US model pages and Levoit UK air-purifier collection/product pages; Synology DS224+ hardware specifications. The UK store currently lists Core 300, Core 300S and Core 400S; no exact Vital 200S UK counterpart was verified. Do not claim exact electrical equivalence from shared model-family names.
- The final head now includes these data edits. CI and Pages checks must be re-confirmed for the final documentation head before marking this batch fully validated.
- PR #1 remains Draft/open/unmerged; no production, WordPress, DNS, publication or indexing changes. noindex/robots protections remain active.
- Next: confirm final CI/Pages checks, then continue regional verification of remaining appliances, vacuums, printers and product lifecycle/source freshness.

## 17 November 2026 – AUTHORITATIVE CONTINUITY UPDATE (supersedes older hosting notes)

### Hosting and domain decision – final
- The owner has explicitly confirmed that the launch/MVP production URL is https://smartpickhub.pages.dev/.
- InfinityFree is permanently out of the SmartPickHub plan. Do not use, reconnect, migrate to, maintain, or propose smartpickhub.infinityfree.me; remove InfinityFree from future plans and handoffs. Historical references above are retained only as history and are superseded by this decision.
- A paid custom domain (.com/.org) remains deferred to phase two.
- Cloudflare Pages project smartpickhub-preview is the development/QA preview only: https://smartpickhub-preview.pages.dev/.
- Cloudflare Pages project smartpickhub exists and has the desired production hostname https://smartpickhub.pages.dev/, but it currently shows No Git connection. It has not been connected to GitHub or deployed from this Astro branch. Do not change it until the release checklist is complete and owner approval is obtained.
- A separate Cloudflare Workers item also named smartpickhub has a failed build / No active routes status. This is not the Pages preview deployment and is not required for the current static Astro Pages architecture. Do not create routes or retry it as a way to fix Pages.

### Confirmed Cloudflare preview configuration (owner screenshots, 17 Nov 2026)
- Project: smartpickhub-preview under Workers & Pages → Pages.
- Git repository: ralabsi95-spec/smartpickhub.
- Production branch in this isolated preview project: automation/bootstrap.
- Automatic deployments: Enabled.
- Build command: npm run build.
- Build output directory: dist.
- Root directory: blank (repository root).
- Build system version: Version 3.
- Build cache: Enabled by owner.
- Build variable: Type Text, NODE_VERSION=22.23.4 (owner screenshot shows configured).
- Do not change these values without a concrete diagnostic reason.

### Latest verified preview and checks
- Latest Pages deployment shown in Cloudflare Deployments and the Cloudflare GitHub PR comment: commit 9d06a1d95076ec79378d4e3f6740d285d65761ee, deployment URL https://b6896e8e.smartpickhub-preview.pages.dev/.
- Owner opened the preview in a private/incognito window and confirmed the homepage displayed correctly (17 Nov 2026).
- Prior direct route review confirmed homepage, guides index, disclosure and selected guides load; the catalogue contained 25 research-draft guides and 100 product records. All are still drafts, none approved for publication.
- Preview SEO protection remains active: noindex,nofollow and robots.txt disallows crawling. RSS contains only approved guides and is expected to be empty until approval.
- GitHub Actions workflow run #347 (run ID 44076188724) completed successfully, including the full build/audit suite. This is separate from the Cloudflare Workers build failure noted above.
- The Pages preview deployment succeeded. Do not misreport the separate Workers failure as a Pages failure.
- The latest preview URL is immutable for that deployment. The stable preview hostname remains https://smartpickhub-preview.pages.dev/.

### Pull request and production safety
- PR #1: https://github.com/ralabsi95-spec/smartpickhub/pull/1 remains open, draft, and unmerged at last check.
- Implementation branch: automation/bootstrap; main has not been merged or switched to this implementation.
- Do not merge PR #1, connect the production Pages project to Git, deploy production, change DNS, or remove any existing project without explicit owner approval.
- No InfinityFree work, WordPress migration, DNS change, production deployment, product import, or public content publication was performed in this session.
- Continue all autonomous code/catalogue fixes on automation/bootstrap only. Preserve the draft/noindex guardrails.

### Exact next point for a new chat or agent
1. Read this authoritative section first, then the earlier project record for history.
2. Continue auditing the remaining catalogue and regional US/UK SKU accuracy, manufacturer sources, product lifecycle and Amazon search phrases. Do not repeat completed audits; inspect the latest JSON/catalogue and commits first.
3. Update MASTER_PROJECT.md and AGENT_HANDOFF.md after meaningful work.
4. Before release, create a controlled production-readiness checklist for smartpickhub.pages.dev: verify current production project state, choose and confirm the deployment source/branch, preserve rollback, test all routes/assets/links/mobile/SEO/disclosure, and only then request approval to connect/deploy.
5. Never reactivate InfinityFree. Never index or publish draft content until owner approval.


## 17 November 2026 – Catalogue audit continuation
- Latest working commit before this note: `a71fd5fc67284e9484d2bee77721224dc63964ac`.
- Reviewed the remaining Dash Cam, electric-toothbrush, cordless-vacuum, printer and portable-projector records against manufacturer sources.
- Updated all four Garmin Dash Cam records to Garmin's UK product documentation, replacing the US-locale generic comparison link. Source now distinguishes X310 4K, X210 1440p, X110 1080p and Mini 3 1080p; Mini 3 has no display while X110 includes a 2.4-inch display. Regional package/accessory checks remain required.
- Updated all four Oral-B iO records to the official Oral-B UK model comparison. Added model-tier details: iO3 (3 modes), iO6 (5 modes and display), iO9 (7 modes and 3D tracking) and iO10 (7 modes, 3D tracking and iO Sense live coaching). Regional charger/bundle verification remains required.
- Expanded Epson CO-FH02 note to state that Epson's regional listing identifies it as discontinued; it must be treated as a legacy candidate, not a current-buy recommendation, until current UK/US availability and support are verified.
- No direct ASINs, current prices, stock or reviews were invented. No guide was approved or published.
- Official sources consulted: Garmin UK product page https://www.garmin.com/en-GB/p/pn/010-02899-10/ ; Oral-B UK iO comparison https://www.oralb.co.uk/en-gb/oral-health/why-oral-b/electric-toothbrushes/which-oral-b-io-is-right-for-me ; Epson Middle East CO-FH02 discontinued page https://www.epson-middleeast.com/en/projectors/professional/business-education/co-fh02-v11ha85040 .
- Latest GitHub Actions run #351 on the preceding docs head was in progress; this catalogue update triggers a newer run. Verify the latest head's CI and Pages preview before claiming full validation.
- Next: continue lifecycle/source audit for projectors and vacuum cleaners, then inspect current CI, latest preview and update PR summary. Production project `smartpickhub.pages.dev` remains untouched; InfinityFree remains excluded.


## 17 November 2026 – Follow-up content consistency fix
- Commit `7a805f4da8a92da522b0014a0030e2fd4e991394` aligned the first comparison bullets for all four Garmin Dash Cam products and all four Oral-B iO toothbrushes with the newly verified exact model specifications. The initial preview review showed that source notes had updated but the comparison bullets still contained older generic wording; this follow-up corrected that inconsistency.
- The prior preview for commit `a71fd5f` rendered the homepage and selected guide routes successfully, and retained `noindex,nofollow` plus `robots.txt Disallow: /`. The displayed Garmin/Oral-B comparison bullets on that earlier immutable deployment predate this latest wording correction; verify the next deployment before treating the latest copy as visually confirmed.
- GitHub Actions run #357 on docs head `6ca855b` was in progress when checked. The later product-data commit starts a newer run; check the newest head/run before asserting full CI pass.
- No production action, PR merge, indexing, or guide approval.

## 17 November 2026 — Roborock regional verification and CI/preview confirmation
- Updated the Roborock robot-vacuum guide product records on `automation/bootstrap` in commit `9522202de8acae2e3d7788665a584b7f8c4550ab`.
- Verified exact UK manufacturer pages for Roborock Qrevo Edge 2 and Qrevo 2 Pro. The UK pages advertise up to 25,000 Pa HyperForce suction; Qrevo 2 Pro's UK page also describes automatic mop detachment for carpets and a multifunctional self-cleaning dock. The previously reviewed US Qrevo 2 Pro source lists 20,000 Pa; catalogue copy now explicitly preserves the regional difference rather than conflating the variants. Exact SKU, dock/accessory bundle, plug, consumables, app region and UK warranty still require retailer-level confirmation.
- GitHub Actions quality workflow run #367 (ID `44091029531`) completed with conclusion `success` on commit `9522202`; its `build-and-audit` job completed successfully.
- Inspected the stable Cloudflare Pages preview route `https://smartpickhub-preview.pages.dev/guides/robot-vacuum-mops-us-uk/`. It displays the new UK Qrevo Edge 2 and Qrevo 2 Pro claims. Page metadata remains `noindex, nofollow`; `robots.txt` remains `Disallow: /`. This confirms the current stable preview content and safeguards; no immutable deployment URL for this exact commit was independently recorded.
- Catalogue remains 25 guides / 100 products, all research drafts; zero guides approved for publication. RSS remains approval-gated. No prices, ratings, ASINs, stock or hands-on testing claims were introduced.
- No merge to `main`, no production deployment to `https://smartpickhub.pages.dev/`, no DNS/WordPress changes, no public publication or indexing change. InfinityFree remains permanently excluded.
- Next: continue model-by-model source/lifecycle and regional SKU audit, prioritising remaining high-risk electrical variants and generic manufacturer sources; then refresh the release-readiness checklist. Keep all guides draft-only and production disconnected until explicit owner approval.


## 17 November 2026 — Authoritative design and CI checkpoint (supersedes older pending-status notes)
- Current development branch head at the time of this checkpoint: `81d49bc4c6f69b9631c1a8a3cbbefae4c33194fa` — `Refresh friendly visual design and clarify paid affiliate links`.
- Design batch changed `src/styles/global.css`, `src/pages/index.astro`, and `src/pages/guides/[slug].astro`: friendly teal/green, blue and coral palette; softer backgrounds, cards, buttons and navigation; focus-visible and reduced-motion support; mobile sizing; explicit “Affiliate links (paid links)” label above Amazon actions; clarified homepage count wording to “Product entries in our research library”.
- Immutable Cloudflare Pages preview for this exact commit: https://fa10e958.smartpickhub-preview.pages.dev/ . The preview deployment check succeeded and the preview content fetch confirmed homepage, 25-guide index, paid-link label on a guide, and noindex/nofollow metadata.
- GitHub Actions run #372 (ID `44095400567`) completed with conclusion `success`. All 17 workflow steps completed successfully, including locked dependency installation/audit, Astro checks, catalogue/affiliate validation, keyword generation, static build, smoke tests, axe-core accessibility audit on all catalogue routes, Lighthouse desktop/mobile homepage and guide/disclosure/every-guide sweep, consolidated JSON audit report and report artifact upload.
- Quality/security artifact: `smartpickhub-quality-reports`, artifact ID `14334152208`, created 17 Nov 2026; expires 1 Dec 2026. The artifact exists; its full report contents have not yet been downloaded/reviewed in this checkpoint.
- CI success means the tested checks passed; it does not constitute owner visual approval, production readiness, product editorial approval, or a launch authorization.
- Current catalogue remains 25 guides / 100 products, all research drafts; zero approved for publication. Preview remains `noindex,nofollow` and `robots.txt` remains crawl-blocked.
- Preview exact commit URL is confirmed. Do not assume the stable preview hostname has the same latest build without checking it.
- PR #1 remains draft/open/unmerged. Production Pages project `smartpickhub` remains disconnected and untouched. No production deployment, DNS change, WordPress migration, publication, indexing, or product import occurred.
- Hosting decision remains Cloudflare Pages target `https://smartpickhub.pages.dev/`; the legacy InfinityFree host is permanently excluded. Paid custom domain remains deferred.
- Next: inspect the visual design on mobile and desktop with owner feedback; review Lighthouse/axe report details rather than relying only on pass status; verify stable preview against the immutable build; then continue catalogue source/lifecycle audit and pre-launch checklist. Do not connect production, merge PR #1, remove noindex/robots, or publish without explicit approval.


## 17 November 2026 — Product image integrity milestone
- Added optional, rights-aware product-image metadata rendering to individual guide product sections.
- A product photo is rendered only when a record supplies an HTTPS image URL, descriptive alt text, HTTPS source page, licence statement and attribution. Missing imagery displays an accessible “Product photo under verification” fallback.
- Added responsive image styling, lazy loading and intrinsic dimensions.
- Catalogue validation now audits image URL/source URL protocols, alt text, licence and attribution for populated image records.
- Smoke tests now verify each product section renders either its verified image or the explicit fallback.
- Implementation commits: `21a676978e19dd87cccfbff65ae56b7751511d30`, `08c083846550fac9b5fd47737da5cc05e78830a1`, `90f6c04d8af09f8e53a5f136ce9f81676a9bee81`, `0493e596870aa43fd8b8b7ac23388b7b5970d8f3`.
- Documentation commits: `542e7259d30c1db033d9100f9e69f1a9942a5a0c` (100-step roadmap), `e13f531eb47592f393cda2160838833032f2b954` (agent handoff).
- No product photographs have yet been populated; generated Pinterest covers are editorial artwork, not product photographs. Image research and rights verification remain outstanding.
- The latest full CI pass is still run #372 on commit `81d49bc`; it predates this batch. The latest commit's CI and preview must be checked before declaring the batch validated.
- No guide approvals, public publishing, indexing, PR merge, production deployment, DNS or WordPress changes. Keep all safety controls active.


## 17 November 2026 — Rights-first image discovery pipeline
- Added `PRODUCT_IMAGE_POLICY.md` to prevent unlicensed or incorrectly represented product photography. Only human-approved exact-model images with complete provenance and rights metadata may render.
- Added optional `npm run research:commons` to search Wikimedia Commons for candidate images across the catalogue and retrieve file URLs, source pages, licence metadata and creator/credit fields. Search results are candidates only; no image is automatically downloaded, approved or published.
- Added `npm run audit:images` to prebuild. It writes `test-reports/product-image-readiness.json`, including image coverage and identical US/UK marketplace search phrases requiring regional review.
- The image renderer now requires `reviewStatus: approved`; pending or incomplete candidates continue to show the explicit fallback.
- Amazon Product Advertising Content imagery is not to be scraped or cached as a shortcut. Any future Amazon image integration must follow the current Associates licence/API rules, including restrictions on image caching.
- Commons API metadata helps discover licence and creator details, but each file page and non-copyright restrictions still require human verification.
- Latest implementation and policy commits: `d1d9afa`, `5f5836a`, `2c087c7`, `3b6ab68`, `7a50963`, `d070cc8`, `acf363b`, `60f2e53`, `f105690`.
- The latest branch head has not yet had a confirmed full CI run or Pages preview. Last confirmed full CI remains run #372 on `81d49bc`, which predates this workstream.
- No product image has been approved or published. No PR merge, production deployment, DNS/WordPress change, public publishing or indexing change has occurred.


## 17 November 2026 — Latest continuation checkpoint
- Latest code/policy/handoff checkpoint before this entry: `f08348cf0dc921a6ccfe92d2205021174f93eb0c`; roadmap refreshed in `bac6e3cde99b12ea595d9e3219e10f904bb8dc49`.
- Catalogue inspection: 25 guides, 100 products, 0 populated product-image records. 71 products currently use identical US/UK search phrases; treat these as manual review flags, not automatic evidence of a regional mismatch.
- The optional Commons research script has been added but has not yet been executed against the live API in the repository environment. Do not claim candidate photos have been found.
- Latest full CI pass remains run #372 on `81d49bc`; the newer workstream has no confirmed full CI result or Pages preview yet.
- Roadmap baseline remains 47 completed steps, step 77 partially complete. Image rights and real photo sourcing remain outstanding.


## 17 November 2026 — Exact Apple and Sony source refresh
- Replaced generic Apple comparison/catalogue source links with model-specific Apple Support technical specifications for iPad Pro 13-inch M5, iPad Air 11-inch M4 and iPad A16. iPad mini A20 Pro was already moved to its own technical specification page.
- Replaced the generic Sony headphone category source with exact Sony Support specification pages for WH-1000XM6, WH-1000XM5, WH-1000XM4C and WH-ULT900N.
- Updated the Sony XM6/XM5/XM4C comparison bullets and caveats to align with the exact model-specific specifications. The 2026 XM4C is distinct from the original XM4 and is not described as a simple colour suffix.
- Data commit `0e6d68f`; editorial-copy commit `948c7d6`; roadmap entry `6697ea7`.
- The catalogue remains 25 guides / 100 products, all drafts. No image records are populated. CI/preview for the image and source-refresh batches remain unconfirmed; last full CI pass remains run #372 on `81d49bc`.


## 17 November 2026 — CI repair and full-catalogue QA continuation
- Repaired the TypeScript contract for optional product-image metadata in `src/pages/guides/[slug].astro`. The prior CI failure was caused by TypeScript inferring JSON product records without the optional `image` property; the page now uses an explicit intersection type with optional image metadata while preserving the approved-only render gate.
- Repair commit: `9325de673ec932b95e40ba7a72d0b37436c4b257`.
- CI run #453 / ID `44113630229` on that code commit passed locked dependency installation, Astro/type checks, catalogue and affiliate validation, keyword generation, static build, smoke tests, axe-core across every catalogue route, and homepage Lighthouse desktop/mobile.
- At this checkpoint, the full-catalogue Lighthouse step (guide index, affiliate disclosure and all 25 guides) was still running. Consolidated report generation and artifact upload had not yet completed. Do not claim overall CI success until the run reaches a terminal successful conclusion.
- Corrected stale operational handoff statements that incorrectly referred to a 10-guide/40-product catalogue and old dependency-audit findings. Current authoritative catalogue is 25 guides / 100 products.
- Updated the 100-step roadmap to distinguish completed checks from in-progress Lighthouse and pending report/artifact steps. Baseline roadmap count remains 47 completed and step 48 partial; no artificial completion count was added.
- Documentation commits: `8be21b801d82f5115cf7e04dba677a30b6cd78a8` (handoff) and `c7f2c4334bd4e5023d35d92508a3c26ec94a02a3` (roadmap).
- PR #1 remains open, Draft and unmerged. Preview remains noindex/nofollow and crawl-blocked. No production deployment, DNS, WordPress, publication or indexing changes.
- Remaining risks: latest npm audit artifact still needs review; product photo count remains zero; Commons candidate research has not yet run; 71 identical US/UK search phrases need manual regional review; visual acceptance remains outstanding.


## 17 November 2026 — Full QA results and image-delivery optimization
- CI run #453 / ID `44113630229` completed successfully on commit `9325de673ec932b95e40ba7a72d0b37436c4b257`. It covered 28 axe routes and 29 Lighthouse page profiles and uploaded artifact `smartpickhub-quality-reports` (artifact ID `14342661087`).
- Reviewed the artifact rather than relying on the green status alone:
  - Catalogue: 25 guides / 100 products; validation passed.
  - Generated pages/SEO/JSON-LD/affiliate smoke tests: passed with no errors or warnings.
  - axe-core: zero violations across 28 routes; 29 incomplete checks remained (28 gradient-related colour-contrast checks and one ARIA group-label check).
  - Lighthouse: Accessibility 100 and Best Practices 100 across the audited pages. Performance was 100 on homepage desktop/mobile and all guide/detail pages except the guide index, which scored 76. SEO was 66–69 because the preview is intentionally noindex and crawl-blocked.
  - npm audit: zero reported vulnerabilities in this run.
- Lighthouse identified oversized PNG covers as a major image-delivery opportunity on the guide index, along with unused CSS and cache-lifetime opportunities.
- Follow-up performance/accessibility changes on the development branch:
  - `scripts/generate-pinterest-images.mjs` now keeps original 1000×1500 PNG Pinterest artwork and also generates 720×1080 WebP derivatives for site display.
  - Homepage, guide index and guide detail cover images now use WebP for on-page display; Open Graph/social/Pinterest image paths continue to use PNG.
  - `scripts/smoke-test.mjs` validates that each guide has a valid 720×1080 WebP cover and references it.
  - Guide filter wrapper now has `role="group"` so its accessible label is associated with a valid role.
  - Added Cloudflare Pages `public/_headers` cache policies: hashed Astro assets are immutable for one year; editorial images receive a one-day freshness window with stale-while-revalidate.
- These follow-up changes are not yet confirmed by CI. Run #470 / ID `44115423685` was pending for commit `459b4481605558da5fcc265057f77de4e2f3563c`; docs commits after that may have triggered a newer run. Verify latest PR head/run before declaring them complete.
- Roadmap checklist tally is 52 completed, with step 48 and steps 68–69 partial. Remaining steps include manual contrast/visual review, full product lifecycle/regional audit, image rights research, analytics and controlled release.
- No product photos have been added; Commons research remains unexecuted. The 71 identical US/UK search phrases remain a manual review queue.
- PR #1 remains Draft/open/unmerged; preview protections remain in place. No production deployment, DNS or WordPress changes, public publishing or indexing changes.


## 18 November 2026 — Latest verified project checkpoint
- CI #477 passed on `f336ac5fb954b03dc1411051f53d92b7bbd5a1c3`; report artifact `14343891465` reviewed. All 29 Lighthouse pages scored 100 Performance, Accessibility and Best Practices; SEO 66–69 is intentionally constrained by preview noindex. axe: zero violations on 28 routes; 28 gradient contrast checks remain incomplete for manual review. npm audit: zero vulnerabilities across 362 dependencies.
- Latest verified preview for that code: `https://d8a304d5.smartpickhub-preview.pages.dev/`.
- Subsequent dimension and smoke-test refinement currently at `8bb6cb67cb0bacd8452dbe8e05170ee30fdb3cb4`: WebP HTML attributes now match actual 720×1080 derivatives; CI and preview for this new head remain pending.
- Catalogue snapshot: 25 guides / 100 products, none approved; 100 manufacturer source URLs across 50 hosts; no product-image records; 71 identical US/UK search phrases flagged for manual review. Repeated generic/family source URLs remain targeted review candidates.
- Preserve all safety boundaries: no PR merge, production deployment, DNS change, public publishing/indexing, WordPress change, or removal of noindex/robots without explicit owner approval. InfinityFree is permanently excluded.


## 18 November 2026 — Exact model-source audit batch
- Replaced generic DEWALT drill-category references with exact official US model pages for DCD801B, DCD794D1, DCD777D1 and DCD703F1. Updated each source note with the manufacturer-confirmed kit/platform details and retained explicit warnings that UK model numbers/battery systems are regional candidates, not automatic equivalents.
- Replaced the shared Garmin dash-cam source with exact official model pages for X310 (4K), X210 (1440p), X110 (1080p) and Mini 3 (ultracompact 1080p). Notes retain regional package/accessory verification caveats.
- Source pages were fetched and checked against model titles and manufacturer descriptions before the catalogue edit. No manufacturer product images were downloaded or added.
- Catalogue source-data commit: `8c1090f2eee5382829caaca7f8c6d832f6e89cfa`.
- Ran 56 explicit catalogue/configuration/keyword-map integrity assertions against the current branch data: 56 passed, zero failed. Coverage included 25/100 counts, uniqueness, draft-only state, content fields, HTTPS sources, affiliate IDs/tags/marketplace hosts, ASIN safeguards, image absence, regional phrase queue (71), 12 keyword clusters and exact model-source patterns.
- The latest code head and documentation commits have not yet received a fresh full CI run or immutable Pages preview. The last fully verified code remains `f336ac5` / run #477. Verify a new CI run and preview before treating these latest code changes as deployment-tested.


## 18 November 2026 — Preview freshness warning
- The stable preview's cordless-drill and dash-cam routes were checked after the model-source update and still render the old manufacturer source links. Treat the preview as stale relative to branch commit `8c1090f`; do not claim these updates are visible until a new immutable Pages deployment is confirmed.
- Preview noindex/nofollow remains present. No production connection, deployment, DNS, indexing or publishing changes occurred.


## 18 November 2026 — CI #509, current Pages preview and security correction
- Current PR head at this checkpoint: `70802e5baedb919f33f1413dcfe7931d5158864f`; GitHub Actions run #509 / ID `44233397487` completed successfully. All 19 job steps succeeded, including `npm ci`, Astro checks, catalogue validation, static build, 29-route smoke tests, axe audit on 28 routes, Lighthouse on 29 pages, consolidated audit generation and artifact upload.
- Reviewed report artifact `smartpickhub-quality-reports` (artifact ID `14396188117`). The audit identifies 25 guides / 100 products, 100 US and 100 UK marketplace link constructions, 0 product images, correct tracking IDs, 0 smoke errors, and preview safeguards `robots.txt Disallow: /`, `noindex` verified, publication disabled.
- Lighthouse: homepage desktop Performance 99; homepage mobile Performance 100; guide index, disclosure and all 25 guide pages Performance 100. Accessibility and Best Practices are 100 on all 29 pages. SEO 66 for the non-guide pages and 69 for guide pages is expected while indexing is intentionally blocked.
- axe: 28 routes, zero violations, 28 incomplete contrast checks. These are automated checks unable to determine contrast because of gradient backgrounds; they still require manual visual confirmation.
- **Security correction:** the same artifact's `npm audit` section is `review-required`, with 12 high-severity affected package nodes, all tracing to picomatch GHSA-fc5q-39xc-vjpf / CVE-2026-112366. The lockfile resolves picomatch 4.0.7 and nested 2.3.2. GitHub's reviewed advisory lists no patched release. The 12 package rows are dependency-chain findings, not 12 distinct CVEs. Previous notes in this project claiming zero npm vulnerabilities for this current dependency tree were incorrect and are superseded by this finding.
- Upstream picomatch PR #238 proposes a fix but remains open/unreleased; do not use an unofficial fork or downgrade Astro to force a green audit. The dependency is currently build-time/transitive in this static Astro project, with no direct app import or request-time glob service; this reduces exposure but does not fix the vulnerability. The temporary exception is only proposed and awaits explicit owner approval.
- Added `SECURITY_EXCEPTIONS.md` and `SECURITY_EXCEPTIONS.json` with a review deadline of 2 December 2026. Updated `scripts/build-audit-report.mjs` to report unique advisory URLs and exception-review state without suppressing npm audit findings. This code change requires a fresh CI run.
- Latest verified Cloudflare Pages preview for commit `70802e5`: `https://020ddb01.smartpickhub-preview.pages.dev/`. Checked homepage, drill guide, dash-cam guide and robots.txt. Both guides now show exact model-specific DEWALT/Garmin manufacturer sources; preview metadata is `noindex, nofollow`; robots.txt still disallows all crawling.
- PR #1 remains Draft/open/unmerged. The Cloudflare Pages preview deployment succeeded. A separate Cloudflare Workers build check still reports a missing `smartpickhub` Worker; this is not the Pages deployment and must not be conflated with it.
- No production deployment, PR merge, DNS change, public publishing/indexing, WordPress modification or removal of crawl protections occurred.




## 18 November 2026 — continuation checkpoint (05:05 UTC)
- Branch: `automation/bootstrap`; latest code head `57b322d3ef3ea45d6aa429ff406aaf51e8ea40da`. The immediately preceding catalogue commit is `550d5cc9ac2e460a3ee3f3e2d3bcc0e79c7fb0ac`.
- CI #522 / run ID `44239103560` completed successfully on PR head `5a996eb6661b0d2369aebded56ecf39b86063049`; artifact `smartpickhub-quality-reports` ID `14398618860` was downloaded and inspected. All 29 Lighthouse pages scored 100 Performance, Accessibility and Best Practices; SEO 66–69 is expected because preview indexing is intentionally blocked. axe checked 28 routes: zero violations and 28 incomplete contrast checks caused by gradient backgrounds. Catalogue and smoke checks passed: 25 guides, 100 products, 100 US and 100 UK marketplace link constructions, 29 HTML pages, zero smoke errors/warnings, correct US/UK tracking IDs, zero approved images and 100 products without approved image metadata. Preview safeguards were confirmed: robots disallow all, noindex verified, publication disabled.
- npm audit remains `review-required`: 12 high-severity package nodes trace to one picomatch advisory `GHSA-fc5q-39xc-vjpf` / `CVE-2026-112366`; this is one underlying advisory, not 12 independent CVEs. The audit report now exposes one unique advisory and the pending-owner-review exception (deadline 2026-12-02). No owner risk acceptance is implied.
- Product catalogue commit `550d5cc` refined six records: TP-Link Deco BE63, NETGEAR Orbi 770 RBE773, eero Pro 7, Logitech G309, Miele Triflex HX2 regional material numbers, and Roborock Qrevo 2 Pro US/UK suction discrepancy. Miele UK material 11819170 and US 11827000 are kept distinct. Exact manufacturer URLs and notes are stored in `src/data/products.json`.
- Accessibility remediation commit `57b322d` removes the page-level body gradient and makes the site header opaque, while retaining local editorial-card/hero styling. This is a targeted attempt to let axe calculate contrast; it is **not yet verified**. CI run #525 / ID `44241601543` is running on this head. PR-triggered run #524 / ID `44241559354` for the preceding catalogue commit was superseded/cancelled after its initial build steps; do not count it as a full pass.
- Last verified immutable Pages preview remains `https://1702b700.smartpickhub-preview.pages.dev/` for commit `5a996eb`. Do not claim that the newer catalogue/CSS commits are visible in preview until a new deployment URL and affected routes are checked.
- PR #1 remains Draft/open/unmerged. Production remains disconnected. All 25 guides remain research drafts; zero approved. Product image count remains zero. Preview noindex/nofollow and robots disallow all remain required.
- Roadmap checklist tally: 52 completed, 2 partial (steps 48 and 69), 46 planned. Step 68 is completed, not partial. The roadmap is not finished.
- Next: complete CI #525 and inspect its artifact, especially axe incomplete count and npmAudit status; verify the latest Pages preview; then update the roadmap/handoff with confirmed results. Continue the remaining 100-product regional SKU/lifecycle audit. Do not merge, publish, index, deploy production, change DNS or modify WordPress without explicit owner approval.


## 18 November 2026 — Product scale and intake workflow
- Added `PRODUCT_INGESTION_PLAYBOOK.md` as the canonical end-to-end process for single and bulk product intake, normalization, duplicate detection, regional identity, manufacturer evidence, keyword intent, image rights, Amazon US/UK links, automated QA, human review, refresh and retirement.
- Explicitly separates today's 25-guide/100-product JSON catalogue from a future scalable architecture. PostgreSQL, object storage (R2 candidate), queues and a dedicated search index are options for measured future thresholds, not deployed services or selected paid commitments.
- Key scale decision: do not generate millions of static product pages. Keep curated guides/category landing pages indexable only after approval; serve long-tail catalogue/search through paginated data APIs and indexed search when scale warrants it.
- No importer, database, queue, API, image pipeline, production deployment or publishing was implemented by this documentation change.
- CI speed improvement: Lighthouse now audits representative templates (homepage desktop/mobile, guide index, disclosure and one guide) instead of re-running Lighthouse across every near-identical guide route. Smoke tests and axe checks still cover all generated routes. This reduces redundant Lighthouse runtime without dropping route-level smoke/accessibility coverage.
- PR #1 remains Draft/open/unmerged; preview remains noindex/nofollow and crawl-disallowed. No production/DNS/WordPress changes.


## 18 November 2026 — importer verification and test hardening
- CI #534 (run ID `44244444701`) and PR CI #535 (run ID `44244452207`) both completed successfully on commit `de02aafffbbb185ee0ffce1545c9da6458d7ceca`; every reported workflow step passed.
- Added an isolated end-to-end importer test in `scripts/test-import-products.mjs`. It uses a temporary workspace and synthetic data to verify candidate classification, existing-catalogue match, in-batch duplicate, invalid HTTP source, unverified ASIN warning, JSON/CSV reports and catalogue hash preservation.
- Added command `npm run import:integration-test` and made CI run it before catalogue validation. The new test itself is not yet CI-verified; check the next run on the new branch head.
- The real catalogue remains unchanged by the test. Importer is still dry-run only; no database/review UI/evidence collector or production publication was introduced.


## 18 November 2026 — release audit report correction
- The review found a stale Lighthouse sample expectation (29 expected vs five intentionally collected) and the audit report did not fail CI for incomplete reports.
- Commit `a767ad0` attempted the correction but CI caught a JavaScript syntax error from escaped newlines; the failed run was `44249173209`. This is explicitly not treated as a passing change.
- Follow-up commit separates `overallStatus` into a valid JavaScript variable, retains the five-page sample expectation, surfaces security/manual-accessibility review states, and fails the report step when required automated checks are incomplete.


## 18 November 2026 — release-readiness review final result
- Latest verified branch commit: `3f49a59ed44c8385ce41b63e94365e4c6161fda1`; push CI `44249569378` and PR CI `44249577388` both passed.
- Artifact `14403925308` consolidated result: `quality-passed-security-review-and-manual-accessibility-review-required`. Five Lighthouse samples are correctly recognized; the former 29-vs-5 report mismatch is fixed and incomplete reports now fail CI.
- Quality evidence: 25 guides / 100 products; 29 smoke pages with zero errors/warnings; 28 axe routes, zero violations / 27 incomplete contrast checks; all five Lighthouse samples 100 Performance, Accessibility and Best Practices; SEO 66–69 while indexing is blocked.
- Outstanding: one high picomatch advisory across 12 dependency nodes, owner exception pending; 100 products without imagery; 69 identical US/UK phrases for manual regional review; zero guides approved; no analytics or verified conversion reporting in the current repository.
- Production remains disconnected, preview freshness for this commit unknown, PR #1 Draft/unmerged. No launch or publication performed.
- Full prioritised blockers and continuation sequence are in `docs/RELEASE_READINESS_AUDIT_2026-11-18.md`.


## Follow-up evidence — Logitech gaming mice and Synology DS224+ (18 November 2026, 07:10 UTC)

### Logitech G gaming mice — UK manufacturer pages confirmed
The gaming-mice guide's three Logitech models that previously pointed to US pages now have matching UK-region manufacturer evidence:
- PRO X2 SUPERSTRIKE: Logitech G UK product page https://www.logitechg.com/en-gb/shop/p/pro-x2-superstrike-mouse — UK page displays the model, £159.99 at the time checked, and in-stock/ready-to-ship status. The Haptic Inductive Trigger System (HITS) is described on the product page. Treat price and stock as volatile; this audit records only the observed page state, not a permanent availability claim.
- PRO X SUPERLIGHT 2: Logitech G UK product page https://www.logitechg.com/en-gb/shop/p/pro-x2-superlight-wireless-mouse — UK page identifies the model and states 60g; colour/edition-specific page variants exist, so verify exact colour/SKU before using a retailer link.
- G502 X PLUS: Logitech G UK product page https://www.logitechg.com/en-gb/shop/p/g502-x-plus-wireless-lightforce.910-007808 — UK page identifies the product, LIGHTFORCE hybrid switches, LIGHTSPEED wireless and LIGHTSYNC RGB. A second colour/SKU page also exists; do not conflate the SKUs.
- UK gaming-mice category page lists all three models in the UK storefront: https://www.logitechg.com/en-gb/shop/c/gaming-mice .
Decision: UK product identity and manufacturer-page support are now confirmed for all three. Exact regional part number/colour package and software/receiver details still need a per-variant check. These findings are evidence only; no catalogue records were edited.

### Synology DS224+ — UK-region evidence strengthened; current supply mixed
- Synology UK download centre has a model-specific DS224+ page and current DSM download listing: https://www.synology.com/en-uk/products/DS224%2B .
- Synology UK Store currently labels its refurbished DS224+ offer sold out; this is not evidence that all new retail stock is unavailable: https://www.synology.com/en-uk/store .
- UK reseller evidence is mixed but includes listings showing stock: LambdaTek lists DS224+ with 7 units at the time checked (https://www.lambda-tek.com/shop/?catid=932&region=GB); Ballicom lists 2 units (https://www.ballicom.co.uk/manufacturers/synology/?filters%5Battributes%5D%5B0%5D=58069&filters%5Bcategories%5D%5B%2Fhardware%2Fstorage-memory%2Fnetwork-storage%2Fnas%2F%5D=591&page=1&page_count=100&sort=price-asc). These are volatile reseller stock snapshots, not Synology warranty confirmation.
- Synology's official product specification PDF was updated 6 August 2026 and identifies DS224+; the model has 2 drive bays, Intel Celeron J4125, 2GB memory and 100–240V AC input (manufacturer spec): https://global.download.synology.com/download/Document/Hardware/ProductSpec/DiskStation/24-year/DS224%2B/enu/Product_Spec_DS224%2B_enu.pdf . The official UK-region launch announcement states 2-year warranty, extendable to 4 years in select regions, but exact UK warranty entitlement must be checked by seller/serial and region.
Decision: retain DS224+ as a UK-market model, but do not state universal current stock or a UK warranty period without retailer/serial confirmation. Also assess newer successor models before treating DS224+ as a lead recommendation.

## CI and preview status correction — 18 November 2026, 07:10 UTC
- Branch head remains `5294826a594590d1dc46fa95bbbb7c9dead3779e` on `automation/bootstrap`.
- GitHub Actions run #564 / ID `44252571083` completed successfully on this exact SHA. All 19 main job steps passed, including locked dependency install, dependency audit capture, Astro checks, importer self-test, importer isolated integration test, catalogue/affiliate validation, static build, smoke tests, axe audit, Lighthouse samples, consolidated audit and artifact upload.
- PR #1 remains open, Draft, unmerged.
- Cloudflare's PR bot recorded a failed build for commit `5294826` under its Workers/service preview-build endpoint and provided no deployment URL. This is **not** evidence that the separate Cloudflare Pages preview successfully deployed or failed. Latest Pages preview freshness therefore remains unverified; do not treat the stable preview hostname as updated to this commit.
- No product records, affiliate URLs, guide content, images or publication flags were changed in this batch. No merge, production deployment, DNS change, publication, indexing or crawl-protection change occurred.
- Existing open gates remain: picomatch high-severity advisory requires owner security review (deadline 2 Dec 2026); gradient contrast checks require manual review; all 25 guides remain drafts; 100 products have no approved product images; Amazon account/live listing validity remains unverified.


## Follow-up evidence — Garmin X210 and Epson EF-30 (18 November 2026)

### Garmin Dash Cam X210 — UK compliance evidence, commercial SKU still open
- Garmin UK X110 page explicitly lists X210 in the UK product family and describes it as a 1440p model, but does not expose an X210-specific UK part number or individual sales page: https://www.garmin.com/en-GB/p/1222949/ .
- Garmin's UK Declaration of Conformity identifies model B04684 / Dash Cam X210 and was revised 31 July 2025: https://static.garmin.com/pumac/Dash%20Cam%20x210_DoC-UK.pdf . This is strong evidence of UK regulatory conformity, not proof of UK retail listing, commercial SKU or current stock.
- Garmin support comparison confirms the X210 model feature family and resolution; exact product package contents remain subject to the SKU: https://support.garmin.com/en-US/enUS/?faq=K5Kkj7NNG59OMjVi1NwIl5 .
- Decision: keep X210 exact UK sales SKU marked unverified. Do not invent a part number or treat the UK DoC as a sales listing.

### Epson EF-30 — exact UK manufacturer listing not located
- Targeted search of Epson UK did not return an exact EF-30 product page or UK SKU. This does not prove the model is unavailable; it means this audit cannot confirm a UK commercial identity or stock state.
- Decision: retain EF-30 as unverified for UK. Do not infer an EF-30 UK SKU from another EF-series model or retailer text alone. Revisit only with an exact Epson UK page or documented UK retailer SKU and manufacturer spec cross-check.

### Current CI state after documentation batch
- Documentation commits were pushed to `automation/bootstrap`; the latest head at this check is `576e11163361bec06b5dafdda243841a5adab40d`.
- PR CI run #573 / ID `44257057465` is in progress on that exact SHA. Do not call this documentation batch CI-verified until the run completes.
- The preceding code/documentation commit `5294826` did pass push CI run #564 / ID `44252571083` (all 19 main steps successful).
- No catalogue edits, merge, deployment, publishing, DNS or indexing changes were made.


## 18 November 2026 — CI #650 verification and continuation checkpoint (16:02 UTC)

### Exact verification evidence
- PR #1 remains Draft/open/unmerged. Its branch head at this checkpoint is `56f7ab458483e3ec7788e26679726baf6b604c06` on `automation/bootstrap`.
- GitHub Actions PR run #650 / run ID `44336718338` completed successfully. GitHub created test merge commit `9eb35cd2094508428d40ff789730076f56e5502b` to validate the PR head against base `2b7b9a82bd8a7fdf601b2add42d5612d04d3e3b4`; the merge commit is a CI test ref, not a merge to main. Its content includes PR head `56f7ab4`.
- The single `build-and-audit` job and all 18 substantive workflow steps completed successfully: locked npm install, audit capture, Astro checks, importer self-test and isolated integration test, catalogue/affiliate validation, keyword generation, static build, 29-page smoke test, local preview server, axe audit across 28 routes, five Lighthouse samples, consolidated audit report and artifact upload.
- Artifact `smartpickhub-quality-reports-650.zip`, ID `14442111616`, was downloaded and inspected. Consolidated report generated 18 Nov 2026 15:34:57 UTC.
- Report confirms 25 guides / 100 products; 100 US and 100 UK marketplace-link constructions; 0 catalogue errors; 29 HTML pages smoke-tested with zero errors/warnings; preview `noindex`, `robots.txt Disallow: /`, and public publication disabled.
- Accessibility: 28/28 routes audited, zero axe violations, 27 incomplete checks. These are not proven failures, but require manual contrast review where gradients prevent automated calculation; do not state WCAG conformance as fully verified.
- Lighthouse: five representative samples (home desktop, home mobile, guide index, disclosure, one guide) each scored 100 Performance, Accessibility and Best Practices; SEO 66–69 while the preview is intentionally blocked from indexing. Example LCP: desktop home 0.3s, mobile home 0.9s, guide index 1.4s. This is representative sampling, not every route.
- Product imagery readiness: 0 approved, 0 pending, 100 with no product image. Original guide-cover artwork is separate from product photographs.
- npm audit artifact reports 12 high-severity affected package nodes. The dependency paths trace to the known picomatch advisory `GHSA-fc5q-39xc-vjpf` / `CVE-2026-112366`; affected nodes include Astro/Vite dependency chain packages. This is one underlying advisory represented across multiple package nodes, not 12 independent CVEs. Preserve the owner-approved temporary exception and review by 2 Dec 2026; this is not a clean audit or remediation.

### Deployment and publication state
- No Cloudflare configuration was changed. Production Pages project `smartpickhub` remains disconnected/unconfigured; no production deploy, DNS change, indexing change or publication occurred.
- Preview freshness for the latest tested ref remains unverified; do not infer a Pages deployment from successful GitHub Actions CI.
- All 25 guides remain editorial drafts; none approved. No Amazon direct ASIN/listing, current stock, price, rating or live Associates account status is newly verified by this CI.
- PR #1 remains open/Draft/unmerged. No approval to merge or deploy is implied by the CI success.
- InfinityFree remains excluded from this project scope.

### Next work
1. Continue read-only release-readiness work on the approved development branch: verify preview deployment freshness using the Pages deployment evidence if available; do not modify Cloudflare production settings.
2. Manually review homepage gradient contrast/incomplete axe nodes and record actual colour-ratio results before any accessibility claim.
3. Prioritise a rights-compliant product-image research workflow with provenance/licence/attribution fields; do not scrape Amazon images or mark candidates approved automatically.
4. Continue UK/US SKU verification and editorial review; keep publication flags unchanged.
5. Inspect the latest head and CI again after this documentation commit; do not claim this new documentation head has passed until a run for it completes.

### Files and versions
- Branch: `automation/bootstrap`; PR: https://github.com/ralabsi95-spec/smartpickhub/pull/1
- CI artifact: `smartpickhub-quality-reports-650.zip` (run ID `44336718338`, artifact ID `14442111616`).
- Node.js used in CI: `22.23.4`; dependencies installed with `npm ci` from committed lockfile.
- No product catalogue, guide copy, affiliate identifiers, publication flags, images, site settings or production configuration changed in this checkpoint; documentation only.


## 18 November 2026 — release-readiness checkpoint (16:07 UTC; CI #654)

### Verified current branch and CI
- PR #1 head is `c8785bb4d56b886e51dae7b30220b939ca1c1e83` on `automation/bootstrap`; PR remains Draft/open/unmerged.
- GitHub Actions run #654 / ID `44342783693` completed successfully for that exact PR head. The artifact metadata identifies branch `automation/bootstrap` and head SHA `c8785bb4d56b886e51dae7b30220b939ca1c1e83`. Its consolidated audit records the GitHub synthetic merge commit `58c2c34c96eef2d749600e51e8cc3ae8d48805f9` (merge of PR head into base for testing only); this is not a merge to main.
- The single `build-and-audit` job and all 19 substantive workflow steps succeeded, including locked dependency install, npm audit capture, Astro checks, importer tests, catalogue/affiliate validation, keyword generation, static build, smoke tests, axe, Lighthouse, report generation and artifact upload.
- Artifact `smartpickhub-quality-reports`, ID `14444966746`, size 1,722,056 bytes, generated 18 Nov 2026 16:07 UTC, downloaded and inspected.
- Report confirms 25 guides / 100 products; 100 US and 100 UK marketplace-link constructions; 0 catalogue errors; 29 HTML pages smoke-tested with zero errors/warnings. Preview safeguards remain `noindex`, `robots.txt Disallow: /`, and `publicPublicationEnabled=false`.
- Accessibility: 28/28 routes audited, zero axe violations, 27 incomplete checks and no recorded failures in the summary. Incomplete checks include contrast cases the tool cannot calculate reliably (including decorative/non-text arrow glyphs); this is not proof of a WCAG failure or proof of full WCAG conformance. Manual review remains open.
- Lighthouse sample: desktop homepage Performance 98, mobile homepage 100; guide index, affiliate disclosure and sampled guide each 100 Performance. All five samples score 100 Accessibility and Best Practices. SEO 66 on non-guide samples and 69 on sampled guide while indexing is intentionally blocked; do not interpret as production SEO readiness.
- npm audit remains `review-required`: 12 high-severity affected dependency nodes associated with the single underlying picomatch advisory `GHSA-fc5q-39xc-vjpf` / `CVE-2026-112366`. The owner-approved, time-boxed exception is not remediation or a clean audit; review by 2 Dec 2026.
- Product image readiness: 0 approved, 0 complete candidates pending human review, 100 products without product images. The original guide-cover graphics are not product photography. No image was approved or added.

### Source inspection and launch implications
- Inspected current branch source for `src/layouts/Layout.astro`, `src/styles/global.css`, `src/pages/index.astro`, and `src/pages/guides/index.astro`. The site retains the noindex safeguard and displays the catalogue as work in development / editorial review required. Featured guide cards link to their draft pages; publication remains blocked by site-level crawl controls and owner-controlled release gates.
- The homepage currently has six featured guide cards and the library exposes all 25 research drafts. These should not be treated as approved editorial content merely because they build and render.
- Current preview URL `https://smartpickhub-preview.pages.dev/` remains inaccessible to the web inspection tool; successful CI is not evidence of a fresh Cloudflare Pages deployment. No immutable Pages deployment for head `c8785bb` has been independently verified.
- Production Pages project `smartpickhub` remains disconnected/unconfigured and untouched. No Cloudflare settings, DNS, production deployment, merge, indexing, publication, or crawl-protection settings were changed. InfinityFree remains excluded.

### Next release work
1. Obtain a reliable read-only Pages deployment record for the current branch head, or clearly retain preview freshness as unverified.
2. Complete human accessibility review of the homepage, guide index, and representative guide contrast states; document actual ratios and fix only confirmed defects.
3. Select an initial small set of guides for substantive editorial review and approval; do not publish all 25 drafts by default.
4. Continue SKU/marketplace checks and validate the live Amazon Associates UK account and actual retailer destinations before launch claims.
5. Build a lawful product-image candidate workflow with source page, exact model, direct asset URL, rights/licence basis, attribution, and human approval. No Amazon image scraping or automatic approval.
6. Prepare production cutover, analytics/privacy, Search Console, sitemap/RSS and Pinterest verification steps, but do not configure or activate them without owner approval.
7. Check CI after this documentation commit; run #654 validates the prior PR head, not this new documentation commit.

### Files and versions
- Node.js `22.23.4`; dependencies installed using `npm ci` and the committed lockfile.
- PR: https://github.com/ralabsi95-spec/smartpickhub/pull/1
- CI run: https://github.com/ralabsi95-spec/smartpickhub/actions/runs/44342783693
- Artifact ID: `14444966746`.
- This checkpoint is documentation-only; no product catalogue, guide copy, affiliate identifiers, images, publication flags, or production configuration were changed.


## 18 November 2026 — follow-up after CI #656 (20:02 UTC)

- Latest PR head before this checkpoint was `a71be853fa7424444e384ba4bea39b745506ead0`; PR #1 remains Draft/open/unmerged.
- CI #656 / run ID `44381000301` completed successfully on that exact head. All 19 substantive steps in the build-and-audit job passed. Artifact ID `14462454753` was downloaded and inspected.
- The CI #655 run on the prior documentation commit was cancelled by concurrency when #656 started; do not treat it as a failed code test. #656 is the authoritative completed run for `a71be85`.
- CI #656 confirms 25 guides / 100 products, 100 US and 100 UK marketplace link constructions, 0 catalogue errors, 29 HTML pages smoke-tested with zero errors/warnings, and preview crawl safeguards active (`noindexVerified=true`, `robotsTxtDisallowAll=true`, `publicPublicationEnabled=false`).
- Accessibility: 28/28 routes, zero axe violations, 27 incomplete checks. These are not confirmed violations, but manual contrast review remains required; no full WCAG conformance claim.
- Lighthouse: five samples all score 100 Accessibility and Best Practices; Performance 100 on all five samples. SEO 66 while the preview is intentionally blocked from indexing.
- Product images: 0 approved, 0 pending, 100 without images. All 25 guides remain drafts and none are approved for publication.
- **Security reconciliation:** raw npm audit in artifact #656 reports zero vulnerabilities (`vulnerabilities={}`, total 0). This is the current npm audit feed result, not proof that installed picomatch is patched. The reviewed GitHub advisory still exists, currently has incomplete/unknown package metadata and lists no patched version; project lockfile resolutions previously inspected remain 4.0.7 and nested 2.3.2. The owner-approved temporary risk acceptance remains open as an advisory watch until fresh dependency/advisory verification; review deadline 2 December 2026. Updated `SECURITY_EXCEPTIONS.md` and `.json` to remove stale “pending owner approval / 12 findings currently in npm audit” wording and record the CI #656 evidence without claiming remediation.
- Security documentation commits: `d005773ac1e830e7b1171e8c9732db4679cf9fac` and `4362f1a6cda2094107efa3b42c921344e0b4cf35`. These commits are documentation-only; CI #656 does not validate them.
- The current preview deployment for latest branch head remains unverified. The preview hostname was inaccessible to web inspection; no Cloudflare deployment detail or Pages connector was available. Production Pages project remains unconfigured/disconnected.
- No merge, deployment, Cloudflare/DNS/indexing change, guide publication, Amazon account change, or production action occurred. InfinityFree remains excluded.

### Next work
1. Verify the newest CI run for documentation head `4362f1a`.
2. Reconcile the security advisory against the exact current lockfile and npm/GitHub advisory feeds before considering closure; do not suppress or downgrade dependencies.
3. Continue human accessibility contrast review and select an initial small editorial batch for substantive review.
4. Establish current Cloudflare preview deployment SHA using an authorized read-only dashboard/session; do not change settings.
5. Keep production cutover gated on content, images, affiliate destination, privacy/analytics and explicit owner authorization.

## 18 November 2026 — CI #664 verified on latest documentation head (20:07 UTC)

- Current branch head: `ecc2498386e3ed8012161d3460951fb242ef8bf9` on `automation/bootstrap`; commit message: `docs: handoff latest CI and release blockers`.
- GitHub Actions PR-triggered run #664 / ID `44386731142` completed successfully on this exact head. Artifact metadata confirms `head_branch=automation/bootstrap` and `head_sha=ecc2498386e3ed8012161d3460951fb242ef8bf9`.
- The `build-and-audit` job succeeded; all 19 substantive steps completed successfully: locked dependency install, npm audit capture, Astro checks, importer tests, catalogue/affiliate validation, keyword generation, static build, smoke tests, axe, Lighthouse, consolidated report and artifact upload.
- Artifact `smartpickhub-quality-reports`, ID `14467226284`, was created at 20:05:55 UTC (1,720,936 bytes; expires 2 Dec 2026). Artifact contents have not yet been downloaded/inspected in this checkpoint; do not infer its detailed audit metrics from the job success alone.
- This confirms CI on the latest branch head, superseding the earlier “no run for documentation head” status. It does not establish a Cloudflare Pages deployment for this SHA.
- PR #1 remains open/Draft/unmerged. No merge, production deploy, Cloudflare/DNS/indexing change, guide publication, Amazon account change or production action occurred. InfinityFree remains excluded.
- Existing launch gates remain: preview deployment SHA unverified; 25 guides remain drafts / zero approved; 100 products have no approved product photos; manual contrast review remains open; Amazon live account and exact product destinations remain unverified; temporary picomatch advisory watch review deadline remains 2 Dec 2026.

### Next actions
1. Obtain read-only Cloudflare Pages deployment evidence for exact head `ecc2498`; do not alter settings.
2. Download and inspect artifact `14467226284` before recording its detailed quality/security metrics.
3. Continue manual contrast review and evidence-backed editorial/SKU verification; do not change publication flags.
4. Keep PR merge and production release gated on explicit owner approval.

## 18 November 2026 — CI #664 artifact inspected and contrast pre-check (20:11 UTC)

- Downloaded and inspected artifact `smartpickhub-quality-reports` ID `14467226284` from run #664. Consolidated report generated at `2026-11-18T20:05:53.777Z`; it records the workflow's synthetic test commit `ee90ba30d687c16c9711900ff42afdfd5239b2c8`, while artifact metadata correctly binds the run to PR head `ecc2498386e3ed8012161d3460951fb242ef8bf9`. Do not confuse the synthetic test commit with the branch head.
- Detailed results: 25 guides / 100 products; 100 US and 100 UK marketplace URL-construction checks; zero catalogue errors; 29 HTML pages smoke-tested with zero errors/warnings; 28/28 axe routes, zero violations, 27 incomplete color-contrast checks; five Lighthouse samples each score 100 Performance, Accessibility and Best Practices (SEO 66–69 while intentional noindex/robots protections remain active).
- Preview safety verified in the report: `noindexVerified=true`, `robotsTxtDisallowAll=true`, `publicPublicationEnabled=false`.
- npm audit artifact is clean at this run (`total=0`, empty vulnerabilities object). This is a point-in-time npm feed result only; do not treat it as proof picomatch is patched or close the owner-approved advisory watch. The lockfile still references the known affected package versions; review deadline remains 2 Dec 2026.
- Product imagery: 0 approved, 0 complete candidates pending human review, 100 without images; 69 identical US/UK search phrases remain manual regional-review flags.
- Began manual contrast pre-check using exact CSS color declarations in `src/styles/global.css`. Against the declared light gradient stops (#f8fbff, #edf4ff, #dceafe), text colors #2457a7, #12213b and #475569 calculate at least 5.75:1, 13.20:1 and 6.22:1 respectively. White on primary button #155eef calculates 5.41:1. These static endpoint calculations are encouraging but are not browser pixel sampling of the combined radial/linear gradient, so the 27 axe incomplete checks remain open pending rendered-state verification.
- No source code, product data, guide approval, image record or site configuration was changed in this review. PR remains Draft/open/unmerged; preview deployment freshness and production Pages configuration remain unverified/untouched.

### Next actions
1. Verify Cloudflare Pages deployment metadata for exact PR head using authorized read-only evidence; no setting changes.
2. Complete rendered-state contrast verification for hero gradient and representative guide headers; keep axe incomplete status open until verified.
3. Continue lawful product-image candidate research and UK/US SKU verification without auto-approval or catalogue import.
4. Recheck latest branch head/CI after this documentation update.
5. Review picomatch advisory and temporary exception by 2 Dec 2026.


## 19 November 2026 — UK-first launch progress

- Owner direction: complete all 25 guides / 100 products and move toward launch without exhaustive UK/US model parity or excessive micro-verification. UK is primary; US is secondary. Material safety/compatibility distinctions remain mandatory.
- Updated catalogue metadata accordingly (policy commit `5c9a2527a1d5b99d920a0034072e3789b9061be7`).
- Removed 39 repeated generic pros bullets and 49 repeated generic cons bullets from the 100 products. All 25 guides / 100 products remain; each record retains source URL and both marketplace identifiers. No products or source records were deleted.
- Guide #25 changed to UK-listed Brother models MFC-L8390CDW, MFC-L3740CDW, HL-L3240CDW and DCP-L2660DW, with matching UK sources and 220–240V specs; US identifiers retained as secondary search phrases.
- Guide #20 Epson CO-FH02 updated to UK-listed SKU V11HA85040, Full HD 1080p, 3,000 lumens, 3LCD and Android TV; no price/current retailer-stock claim is displayed.
- Data commits: `5727e5d414ed34db491a5b4e7220b9c1f84566dc`, `0609a73eb8af1517c21c0eb76aed09e3b8e361af`, `3bb10606a361ed5136d75dbfdc187074b8f5a8b6`. Documentation commits: `7df951f16ccd524ef3f413a79d749c98621c38e4`, `b9000e1b694cdbd720f428bea6c26ee5760f32d7`.
- CI #681 and #683 were cancelled during overlapping PR activity; no complete passing CI for the latest head yet. Avoid overlapping commits and obtain a full successful run before declaring the candidate validated.
- PR #1 remains Draft/open/unmerged. All 25 guides remain drafts; zero approved guides and zero approved product images. No production deploy, indexing, Pinterest publishing, DNS or public release action.

### Next steps
1. Complete one successful full CI run for the current PR head.
2. Continue the practical UK-first editorial pass on the remaining guides, with focus on dated/legacy models, useful verdicts, sources and shopping clarity.
3. Verify preview rendering, SEO safeguards and affiliate destinations.
4. Present the consolidated launch candidate for explicit release sign-off.


## 19 November 2026 — Epson EF-21G correction
- Guide #20 updated to the UK-listed Epson EF-21G (SKU V11HB35340), with UK source, identifier, specs and clear distinction from discontinued EF-21W. Source URL is recorded in the catalogue and audit ledger. Commit: `c64145e14d07686b1c54b34c645c3e097ac9d909`.
- CI has not yet completed successfully for the current content head; #681/#683 were cancelled. Keep validation open.


## 19 November 2026 — Full CI #703 verified and artifact reviewed (21:20 UTC)

- GitHub Actions run #703 / ID `44398753742` completed with conclusion **success** on PR head `de3e612c896d924ffe7bce81d83768a64c234880`. Job `build-and-audit` completed all 19 substantive steps, including type/content checks, importer unit and isolated integration tests, catalogue/affiliate validation, keyword generation, static build, smoke tests, axe, Lighthouse, consolidated report and artifact upload.
- Artifact `smartpickhub-quality-reports`, ID `14472018692`, was downloaded and inspected. Catalogue: 25 guides / 100 products; 100 US and 100 UK URL-construction checks; zero validation errors. Smoke test: 29 generated HTML pages, all passed with zero route errors. This verifies URL construction, not live retailer listing availability.
- Dependency report: npm audit returned 0 vulnerabilities across 362 dependency entries at this run. This is point-in-time evidence only; retain the existing picomatch advisory review/expiry checkpoint until separately re-evaluated. Do not infer a patched package solely from a clean audit feed.
- Accessibility: 28/28 routes audited, zero axe violations, 27 incomplete contrast checks. The incomplete items are manual-review cases, mainly gradient-background contrast and non-text-only glyphs; they are not counted as violations but are not considered manually cleared.
- Lighthouse sample: homepage desktop/mobile, guide index, affiliate disclosure and first guide template. All five scored 100 Performance, 100 Accessibility and 100 Best Practices. SEO scores were 66–69 because the preview intentionally blocks crawling/noindex. Do not remove preview protections to raise SEO scores.
- Product image readiness: 0 approved images, 0 complete candidates awaiting human review, 100 products without images. No image has been authorised for display.
- Preview safety report confirms `robotsTxtDisallowAll=true`, `noindexVerified=true`, `publicPublicationEnabled=false`.
- The consolidated report's `commit` value `700db2eed1271f6fe15b7710233c48b67e32bc7a` is the GitHub Actions `GITHUB_SHA` for the synthetic pull-request merge ref. It is expected to differ from the PR source head `de3e612...`; the workflow run metadata and artifact metadata both bind this run to the source head `de3e612...`. This is not a source-head mismatch.
- PR #1 remains open and Draft. No guide approvals, product-image approvals, merge, production deployment, indexing, Pinterest publishing, DNS or production setting changes occurred.

### Next actions
1. Continue the practical UK-first editorial pass, prioritising current-buy relevance, useful buyer-fit verdicts and material safety/compatibility facts.
2. Complete rendered-state manual contrast checks for the 27 axe incomplete findings before claiming full accessibility sign-off.
3. Keep all guides as drafts and images unapproved until human review.
4. Revisit the picomatch advisory exception by its existing 2 December 2026 review date; do not silently extend or close it from npm audit output alone.
5. Update the handoff and audit ledger whenever a new bounded batch is completed; run one full CI after the next coherent data batch.


## 19 November 2026 — CI #709 verified and robot-vacuum correction opened for review

- GitHub Actions CI #709 / run ID `44460841827` completed successfully on source branch head `56ffa6c79849c278101cff2330fd039c281506f1`. Its sole `build-and-audit` job completed all 19 substantive steps, including type/content checks, product-intake unit and isolated integration tests, catalogue/affiliate validation, keywords, static build, smoke tests, axe, Lighthouse, consolidated report and artifact upload.
- Reviewed artifact `smartpickhub-quality-reports`, ID `14499468672`. It reports 25 guides / 100 products; 100 US and 100 UK URL-construction checks; 29 generated HTML routes with zero smoke errors; npm audit 0 reported vulnerabilities across 362 dependency entries; axe 28/28 routes, zero violations and 27 incomplete items; five Lighthouse samples scored 100 Performance, Accessibility and Best Practices; SEO 66–69 remains expected under preview noindex/crawl protection. Product photos: zero approved/zero pending/100 without images. Preview report confirms robots disallow all, noindex and public publication disabled.
- Report provenance detail: workflow metadata and artifact metadata identify source head `56ffa6c79849c278101cff2330fd039c281506f1`; `latest-audit.json` itself records `c817718f702c109126ab041540fc97f88ba2da6c`. Do not silently reinterpret this difference: report-generator SHA provenance needs a separate explanation. The successful run is bound by GitHub workflow and artifact metadata to source head `56ffa6c`.
- Reviewed the robot vacuum guide (4 Roborock records) against official UK manufacturer sources. Corrected only model/region distinctions: Saros 10R is not relabelled as UK Saros 10; US Qrevo CurvX is not asserted equivalent to UK Qrevo Curv 2 Pro; Qrevo Edge 2 retains its exact UK listing; Qrevo 2 Pro preserves UK 25,000Pa vs US 20,000Pa manufacturer claims. No fifth product added; no price, rating, stock or ASIN introduced.
- Catalogue correction commit: `870b18ae31b508b88d57680ed44867270239f942` on isolated branch `research/robot-vacuum-uk-correction`. Pre-PR integrity check retained 25 guides / 100 products, exactly 4 robot-vacuum records, unique slugs, HTTPS sources and zero product images. All editorial approval statuses remain draft.
- Opened Draft PR #4 against `automation/bootstrap`: https://github.com/ralabsi95-spec/smartpickhub/pull/4 . One file changed (`src/data/products.json`), 40 additions / 28 deletions. PR head is `870b18ae31b508b88d57680ed44867270239f942`. No CI run was returned for this PR head at the time of the update; full validation is pending.
- PR #1 remains unchanged, Draft/open/unmerged. No merge, deployment, publication, indexing, WordPress, DNS or production configuration changes were made.

### Next actions
1. Inspect and complete the CI run for PR #4 head `870b18ae31b508b88d57680ed44867270239f942`; inspect its quality artifact and report SHA provenance.
2. Check Cloudflare Pages preview comment/deployment for PR #4 exact head; inspect the robot-vacuum route and confirm noindex/robots safeguards. A successful CI does not itself prove preview deployment.
3. Keep PR #4 Draft/unmerged and all guides unapproved pending review; do not merge or publish.
4. Continue next bounded UK-first guide correction only after the current PR's CI/preview evidence is stable; do not overlap commits or repeat the 25/100 catalogue import.
5. Keep 27 axe incomplete contrast findings open for manual rendered-state review and retain the existing security-exception review checkpoint.


## 19 November 2026 — CI #711 and live preview check

- CI #711 / run ID `44461860982` completed successfully on PR #4 branch head `700b8981d03c9f5859cbe492429920433963f98a`. All 19 substantive QA steps passed, including Astro checks, importer unit/integration tests, catalogue and affiliate validation, static build, 29-page smoke tests, axe on all 28 routes, Lighthouse sample audits, consolidated report and artifact upload.
- Artifact `smartpickhub-quality-reports`, ID `14500636930`, downloaded and reviewed. It reports 25 guides / 100 products; 100 US and 100 UK URL-construction checks; 29 generated HTML pages passing smoke checks; 28 axe routes with zero violations and 27 incomplete contrast/glyph checks; five Lighthouse samples with 100 Performance, Accessibility and Best Practices; npm audit with zero reported vulnerabilities in this run. Overall report status: `quality-passed-manual-accessibility-review-required`.
- Audit report `commit` is synthetic PR merge SHA `027985d34cd0a0972996fbe3e349a1dffb180a90`; GitHub workflow/artifact metadata bind the run to PR source head `700b8981d03c9f5859cbe492429920433963f98a`. This is expected for the pull_request merge ref and is recorded distinctly.
- Cloudflare Pages preview deployment for commit `700b898` succeeded: https://0ee68840.smartpickhub-preview.pages.dev/ . Branch preview: https://research-robot-vacuum-uk-cor.smartpickhub-preview.pages.dev/ . The separate Cloudflare Workers build check failed for the same commit; do not confuse it with the successful Pages preview.
- Live browser inspection confirmed the homepage and robot-vacuum guide render and all four Roborock product sections are visible. `robots.txt` returned `User-agent: * / Disallow: /`. One browser inspection reported no robots meta tag, while a second described `index, follow`; this conflicts with source `src/layouts/Layout.astro` which explicitly emits `<meta name="robots" content="noindex, nofollow" />`, and with CI smoke-test code/report, which explicitly checks for noindex on every non-404 page and passed. Treat this as an unresolved live-response/inspection discrepancy; do not remove the source noindex or robots disallow. Recheck exact deployed HTML before launch.
- Homepage counts are data-driven from catalogue length; current source says 25 guides and 100 products. This is the intended live count; no static 30+ count should be introduced.
- PR #4 remains Draft/open/unmerged. No production deployment, indexing, merge, DNS, WordPress or publication changes occurred.

### Launch-focused next actions
1. Verify exact live HTML robots meta on the successful Pages deployment and confirm noindex/nofollow plus robots disallow agree. Keep launch indexing disabled until explicit launch approval.
2. Complete the next practical UK-first content batch using sensible research thresholds; prioritize buyer usefulness and material compatibility rather than exhaustive regional SKU parity.
3. Run a single full CI and Pages preview check after that coherent batch.
4. Prepare launch checklist covering production Pages connection, canonical domain, sitemap/Search Console, affiliate disclosure, live Amazon UK link spot checks, analytics and rollback/backup. Do not activate production, indexing or public publishing without explicit owner approval.
5. Keep PR #1 and PR #4 Draft/unmerged until the owner approves the release candidate.


## 19 November 2026 — CI #712 and exact Cloudflare deployment inspection

- PR #4 latest source head at validation: `9da0bbc65b3d020b5a75a7bb65e9140ee617b931`; PR remains open, Draft, unmerged. Cloudflare Pages bot confirmed a successful unique deployment for this exact head: https://d822cf02.smartpickhub-preview.pages.dev/ . Separate Cloudflare Workers build for the same head failed; do not confuse the Pages deployment with the Workers build.
- CI #712 / run ID `44462460783` completed successfully for source head `9da0bbc65b3d020b5a75a7bb65e9140ee617b931`. All 19 substantive stages passed. Artifact `smartpickhub-quality-reports`, ID `14501070371`, downloaded and reviewed (local file `smartpickhub-ci712-reports.zip`). Audit report generated 2026-11-19 05:05:36 UTC records synthetic PR merge SHA `caed8527990805d42c9089634de84c5f7057f407`; GitHub artifact metadata binds the workflow to source head `9da0bbc...`. Keep those SHAs distinct.
- CI artifact: 25 guides / 100 products; 100 UK and 100 US affiliate URL-construction checks passed with tracking IDs `smartpickhubu-21` and `smartpickh0bc-20`; 29 generated HTML pages passed smoke tests; 28/28 axe routes, zero violations and 27 incomplete checks; five Lighthouse samples scored 100 Performance, Accessibility and Best Practices (SEO 66–69 under preview controls); npm audit clean with zero reported vulnerabilities. Images: 0 approved, 0 pending, 100 without approved images. Overall status: `quality-passed-manual-accessibility-review-required`.
- Important discrepancy: CI's generated audit says `noindexVerified=true` and `robotsTxtDisallowAll=true`, and source `src/layouts/Layout.astro` contains `<meta name="robots" content="noindex, nofollow" />`. However, a live inspection of the exact Pages deployment for head `9da0bbc` returned HTTP 200 and reported homepage `robots=index, follow`, `googlebot=index, follow`; robot-vacuum guide reported duplicate robots values `index, follow` and `all`, plus `googlebot=index, follow`. Live `/robots.txt` is exactly `User-agent: *\nDisallow: /\n`. The exact deployed HTML therefore conflicts with both source and CI's local static-build safety report. Do not assume the CI noindex result proves deployed Pages output is noindex. Investigate Cloudflare build/output configuration, environment variables, stale build/cache or HTML transformation before launch; do not remove the robots disallow or enable indexing while unresolved.
- Exact deployment canonical URLs point to `https://smartpickhub.com/` and `https://smartpickhub.com/guides/robot-vacuum-mop-combos/`, although the configured Astro fallback in `astro.config.mjs` is `https://smartpickhub.pages.dev` / `https://smartpickhub-preview.pages.dev`. Confirm the intended owned production domain and deployment environment before launch. The guide's observed OG URL also differs from its actual route path. Record as SEO/canonical consistency check, not a reason to change DNS now.
- The prior branch alias `https://research-robot-vacuum-uk-cor.smartpickhub-preview.pages.dev/` returned a stale/different page with legacy third-party ad/pixel scripts and must not be used as evidence for current commit. Prefer the unique deployment URL explicitly tied by Cloudflare to commit `9da0bbc`.
- No production deploy, merge, indexing, DNS change, public publishing, image approval or product import occurred. All guides remain drafts. PR #1 and PR #4 remain Draft/open/unmerged.

### Next actions
1. Diagnose why exact Cloudflare Pages deployment HTML differs from repository `Layout.astro` and CI smoke output. Inspect Pages build command/output directory, deployment environment variables (`PUBLIC_SITE_URL`, `DEPLOYMENT_ENV`, `CF_PAGES_BRANCH`), any redirects/headers/functions and generated HTML; make a targeted correction only after root cause is established.
2. Rebuild a fresh unique Pages preview and verify homepage + all guide templates have one consistent `noindex, nofollow` meta and correct canonical URLs while `robots.txt` remains crawl-blocked for preview.
3. Keep PR #4 Draft/unmerged and production/indexing disabled. Then continue UK-first guide readiness and image-rights work; do not repeat the 25/100 import.
4. Retain the 27 axe incomplete checks for proportionate manual rendered-state review and revisit the picomatch advisory by 2 December 2026.


## 19 November 2026 — CI #713 and latest Pages preview verification

- PR #4 latest head: `ac4d084d0e4864ad12f67bcaa86d378e5cdb82af`; PR #4 remains open, Draft, mergeable, unmerged. Cloudflare Pages bot explicitly associates a successful unique Pages deployment with commit `ac4d084`: https://7e819982.smartpickhub-preview.pages.dev/ . The separate Cloudflare Workers build failed for this commit; it is not the Pages deployment and does not invalidate the Pages success.
- CI #713 / run ID `44463257771` completed successfully against exact source head `ac4d084d0e4864ad12f67bcaa86d378e5cdb82af`. All 19 substantive stages passed. Artifact `smartpickhub-quality-reports`, ID `14501376332`, downloaded and inspected (local file `smartpickhub-ci713-reports.zip`). GitHub artifact metadata confirms `head_sha=ac4d084...`; `latest-audit.json` records synthetic PR merge SHA `35c1d70c8740b4a5dfc4ea23392d38392201fbb8`. Preserve this distinction.
- CI #713 report: 25 guides / 100 products; 100 US and 100 UK affiliate URL construction checks passed with the expected tracking IDs; 29 generated HTML pages passed smoke tests; 28 axe routes, zero violations and 27 incomplete checks; npm audit 0 vulnerabilities in 362 dependency entries. Lighthouse samples: homepage desktop performance 99, mobile 100; Accessibility and Best Practices 100; SEO 66 under preview crawl protection. Product image audit: 0 approved, 0 pending, 100 without images. Overall `quality-passed-manual-accessibility-review-required`; local static audit records `noindexVerified=true`, `robotsTxtDisallowAll=true`, `publicPublicationEnabled=false`.
- Live browser inspection of unique Pages deployment `7e819982` returned HTTP 200 and rendered the homepage and robot-vacuum guide. It reported no robots/googlebot/canonical/og:url tags on homepage, but reported guide-level robots and googlebot as `index, follow, max-image-preview:large, max-video-preview:large`, with canonical/og:url `https://smartpickhub.com/guides/robot-vacuum-mop-combos/`. `/robots.txt` returned exactly `User-agent: *\nDisallow: /\n`. This still conflicts with repository `src/layouts/Layout.astro` (shared layout emits noindex/nofollow and canonical on all pages) and CI smoke-test (asserts noindex and HTTPS canonical for every non-404 page). Browser agent could not verify the commit from page HTML itself, but Cloudflare's Pages deployment comment independently confirms the unique URL belongs to commit `ac4d084`.
- Re-read `src/pages/index.astro`: homepage imports the shared `Layout` component, same as guide page. Re-read `src/layouts/Layout.astro`, `public/_headers`, `public/robots.txt`, `.github/workflows/build-check.yml`, and `scripts/smoke-test.mjs`. No obvious _headers override is present; smoke test checks every non-404 generated page for noindex and canonical. Thus root cause remains unknown; possible live inspection/parser mismatch or Cloudflare Pages response/transform/environment issue. Do not modify SEO directives speculatively.
- A follow-up browser run was started to inspect literal `view-source:` HTML and X-Robots-Tag response headers (run ID `50874a3b-613c-44ae-a408-533f39bc5f6f`); it remained running at handoff. Resume polling this same run; do not start a duplicate.
- No code/data changes made in this session; no merge, production deployment, indexing enablement, DNS, publication, image approval or product import occurred. PR #4 and PR #1 remain Draft/open/unmerged. All guide editorial statuses remain draft.

### Next actions
1. Resume browser run `50874a3b-613c-44ae-a408-533f39bc5f6f` and obtain literal response-source evidence for homepage + guide and response headers; if it fails or is inconclusive, use another read-only method before changing code.
2. Diagnose whether deployed HTML truly differs from static build or browser DOM inspection is unreliable. Check Pages build command/output directory and environment only through read-only dashboard evidence; do not change settings.
3. Add/retain a dedicated deployed-preview verification gate once the root cause is known: fetch exact Pages unique URL, assert one noindex/nofollow robots meta, canonical and disallow-all robots.txt on all public HTML routes. Avoid accepting local build tests as substitute for deployed response verification.
4. Keep preview blocked from crawlers and all public release actions disabled. Continue UK-first content and image-rights preparation without repeating catalogue import.


## 19 November 2026 — CI #714 and latest Pages build

- Latest PR #4 head at this checkpoint: `d8d058f64e80b2a1bf925dfd7541ca0ed8e86f3c`; PR remains Draft/open/unmerged. Cloudflare Pages bot explicitly confirms a successful unique preview deployment for this exact head: https://61eb4c35.smartpickhub-preview.pages.dev/ . The separate Cloudflare Workers build for this head failed; do not confuse the Workers failure with the successful Pages deployment.
- CI #714 / run ID `44466971251` completed successfully against exact source head `d8d058f64e80b2a1bf925dfd7541ca0ed8e86f3c`. All 19 substantive stages passed. Artifact `smartpickhub-quality-reports`, ID `14503170698`, downloaded and reviewed (local `smartpickhub-ci714-reports.zip`). GitHub artifact metadata binds the run to source head `d8d058f...`; `latest-audit.json` contains synthetic PR merge SHA `002c50787c41e08958d91f4b45f128fd875c9df5`.
- CI #714 results: 25 guides / 100 products; 100 UK + 100 US URL-construction checks; 29 HTML pages smoke-tested, zero smoke errors; 28 axe routes, zero violations, 27 incomplete checks; npm audit zero reported vulnerabilities across 362 dependencies; product image audit 0 approved, 0 pending, 100 without images. Preview audit says noindex verified, robots disallow all, public publication disabled. Overall remains `quality-passed-manual-accessibility-review-required`.
- Live inspection of the prior unique Pages deployment `7e819982` reported homepage head tags absent and guide-level robots/googlebot `index, follow, max-image-preview:large, max-video-preview:large`, with canonical/og:url pointing to `smartpickhub.com`; `robots.txt` disallows all. This conflicts with the shared Layout source and local CI output. A more precise follow-up browser task was started to inspect literal `view-source:` HTML and X-Robots-Tag headers (run ID `50874a3b-613c-44ae-a408-533f39bc5f6f`), but it remained stuck at step 32 without returning results. Do not treat it as completed evidence. Need re-run via a different read-only method or inspect current unique deployment `61eb4c35` with a robust raw-source fetch.
- No source code or product data changed in this checkpoint; only project documentation changed. No production deployment, merge, DNS, indexing, publication, image approval or catalogue import occurred.

### Next actions
1. Investigate the deployed HTML mismatch using a reliable raw HTTP response method on latest Pages unique URL `https://61eb4c35.smartpickhub-preview.pages.dev/`; inspect homepage + guide HTML and response headers. Browser DOM/SEO extraction has been inconsistent and view-source run is stalled.
2. If raw response confirms the mismatch, inspect Pages project build command/output directory/environment configuration read-only, then implement a minimal safe fix and add a deployed-preview response gate. Keep `robots.txt` Disallow-all until release is explicitly approved.
3. Continue UK-first content readiness and image licensing work after resolving the release-safety discrepancy; do not repeat the 25/100 import.


## 19 November 2026 — CI #715 and newest Pages preview

- PR #4 latest source head at this checkpoint: `a515c82ed88f50c9946de8345b340b11fd7a1ca9`; PR remains Draft/open/unmerged. Cloudflare Pages bot confirms successful unique preview for exact commit `a515c82`: https://866a609e.smartpickhub-preview.pages.dev/ . Separate Cloudflare Workers build failed for this head; it is distinct from the successful Pages deployment.
- CI #715 / run ID `44467598451` completed successfully on exact source head `a515c82...`; all 19 substantive stages passed. Artifact `smartpickhub-quality-reports`, ID `14501724886`, downloaded and inspected (local `smartpickhub-ci715-reports.zip`). GitHub artifact metadata binds it to source head `a515c82...`; audit JSON contains synthetic PR merge SHA `017336ec937444dd1f29b037e29a90d43fcc7e27`.
- CI #715 report: 25 guides / 100 products; 100 US and 100 UK URL-construction checks; 29 HTML pages passed smoke tests; 28 axe routes, zero violations and 27 incomplete checks; npm audit zero reported vulnerabilities across 362 dependency entries. Lighthouse: homepage desktop performance 99, mobile 100; Accessibility and Best Practices 100; SEO 66 under preview crawl restrictions. Product images: 0 approved, 0 pending, 100 without images. Preview audit: noindex verified, robots disallow all, public publication disabled. Overall `quality-passed-manual-accessibility-review-required`.
- Raw response discrepancy remains unresolved. Previous browser inspections of unique Pages previews reported homepage meta/canonical omissions and guide `index, follow` despite shared Astro Layout source and CI's local build proving `noindex, nofollow` and canonical on every non-404 route. `robots.txt` continues to disallow all crawlers. The follow-up browser task requesting literal `view-source:` HTML and X-Robots-Tag headers (run ID `50874a3b-613c-44ae-a408-533f39bc5f6f`) is still running/stalled at its HTML extraction step; no raw-source result obtained. Do not infer root cause or change robots/canonical settings until reliable raw HTTP evidence exists.
- This checkpoint adds documentation only. No code/data changes, merge, production deployment, DNS change, indexing enablement, public publication, image approval or catalogue re-import occurred. PR #1 and PR #4 remain Draft/open/unmerged.

### Next actions
1. Inspect the latest unique preview `https://866a609e.smartpickhub-preview.pages.dev/` using a reliable raw HTTP response method, capturing the exact homepage and guide HTML head plus response headers; if browser view-source remains stuck, use a different retrieval method.
2. Diagnose Cloudflare Pages build/output/environment or possible browser inspection mismatch. Do not modify settings speculatively. Keep preview crawl-blocked.
3. Add a deployed-response verification gate once diagnosis is established. Continue UK-first content and legal product-image sourcing in parallel without repeating the existing catalogue import.


## 19 November 2026 — owner-authorized release preparation
- Owner explicitly requested: continue and publish online. This supersedes the earlier no-merge/no-publication restrictions for release preparation.
- PR #4 (UK-first Roborock model distinctions) was marked ready and squash-merged into `automation/bootstrap`; merge commit `93626f0f3befa0a6982f208e32022bde7e157e0a`. Its exact source head `9c9e7c2b8e11ba69efd0f9c717ce5059e672ba71` passed CI #716 / run ID `44468046199` (all 19 substantive steps successful).
- PR #1 (Astro MVP foundation) was then marked ready and squash-merged into `main`; merge commit `31a7d141169033fd01005543143a03d8715104d8`. The merged tree is the CI-verified PR #4 tree plus the PR merge metadata; no application edits were made during release preparation.
- Production deployment is NOT complete. The approved Cloudflare Pages production target `https://smartpickhub.pages.dev/` remains disconnected from Git according to the latest verified project record. The separate `smartpickhub-preview` Pages project is not production.
- Production indexing protections intentionally remain in source: `Layout.astro` emits `noindex, nofollow`, and `public/robots.txt` contains `Disallow: /`. The previous preview raw-response discrepancy remains unresolved; do not remove protections or submit sitemap/IndexNow until deployed response headers/HTML are verified.
- Editorial status is unchanged: 25 guides / 100 product records, 0 guides approved for publication, and 0 approved product images. No catalogue re-import, product-image approval, price/rating/ASIN fabrication, DNS change, or WordPress modification occurred.
- Next: connect the existing Cloudflare Pages production project to GitHub repository `ralabsi95-spec/smartpickhub`, production branch `main`, with Astro build command `npm run build` and output directory `dist`; then verify the actual production response before enabling indexing. The Cloudflare connection and deployment have not yet been performed.


## 19 November 2026 — Cloudflare production connection audit (06:26 UTC)
- Owner clarified the deployment architecture: GitHub + Cloudflare only. InfinityFree/WordPress are out of scope and must not be used for this project; owner plans to cancel InfinityFree later.
- Detailed Cloudflare dashboard inspection corrected an earlier inconsistent result: Pages project `smartpickhub` currently shows **No Git connection**. The prior quick overview incorrectly suggested it was connected; rely on the detailed Settings/Build audit.
- Production branch configured in Cloudflare: `main`. Latest production deployment remains the original initialization commit `c5dca882`, timestamp `2026-11-17T09:03:37.525031Z`, URL `https://c5dca882.smartpickhub.pages.dev`.
- Latest preview deployment is `50ddaa93`, generated from manual/CLI HEAD, timestamp `2026-11-19T06:20:40.913439Z`, URL `https://50ddaa93.smartpickhub.pages.dev`. Another preview is `b55d7810`.
- Cloudflare Build settings were blank: no configured build command, output directory or build steps. Correct project settings should be `npm run build` and `dist` for this Astro static site, after connecting repository `ralabsi95-spec/smartpickhub` and production branch `main`.
- Current preview `50ddaa93` was checked: homepage and guides index serve the expected new Astro site; both return meta robots `noindex, nofollow`; `robots.txt` returns `User-agent: * / Disallow: /`. Sitemap index exists but points to canonical production host. Do not enable indexing yet.
- Attempt to fetch `https://smartpickhub.pages.dev/` and the older hashed production deployment via the read-only extraction service returned 404; treat the canonical production host as not independently verified until direct browser/HTTP response is confirmed after connection.
- No Cloudflare settings, Git connection, deployment, DNS or indexing settings were changed in this audit. The user has explicitly authorized publishing; next operational step is to use Cloudflare Pages Settings > Build > Connect to Git, select GitHub repo `ralabsi95-spec/smartpickhub`, then configure `main`, `npm run build`, and `dist`. This connection/authorization remains pending.
- Product/content status unchanged: 25 guides / 100 product entries, 0 editorially approved guides, 0 approved product images. No public editorial launch approval inferred from deployment consent.


## 19 November 2026 — first Git-connected production deployment and owner visual checks

- Owner connected Cloudflare Pages production project `smartpickhub` to GitHub repository `ralabsi95-spec/smartpickhub`. Cloudflare Settings screenshot confirms production branch `main`, build command `npm run build`, output directory `dist`, and automatic deployments enabled.
- Cloudflare Deployments screenshot confirms a successful Production deployment sourced from `main` commit `515c0d5`, deployment URL `https://3ffea89c.smartpickhub.pages.dev`, with production domain `https://smartpickhub.pages.dev`.
- Owner opened `https://smartpickhub.pages.dev/`; screenshot visually confirms the Astro homepage renders with SmartPickHub branding, navigation, hero section, and US/UK messaging.
- Owner opened `https://smartpickhub.pages.dev/guides/`; screenshot visually confirms the Buying Guides index renders with search input, category selector, and **25 guides available**. Three guide cards are visible in the captured viewport, with cover artwork, titles and descriptions.
- This is the first confirmed Git-connected production deployment. The root page and guides index are visually confirmed by owner screenshots; individual guide detail pages, all 25 routes, product links, mobile layout, raw response metadata, canonical tags, deployed robots meta and headers are NOT yet verified on production.
- Preserve crawl protection until production response metadata is checked and editorial launch approval is separately obtained. The screenshots do not establish whether production HTML currently has noindex; do not infer this from the prior preview checks.
- Catalogue remains 25 guides / 100 product records, 0 guides editorially approved and 0 approved product images. No product re-import, content approval, DNS change, sitemap submission or indexing activation was performed.
- Next action: inspect the first guide detail page (Home Office Ergonomics) and verify its content, exact route, and affiliate link behavior; then perform a production route/SEO/robots verification. Continue to distinguish successful deployment from editorial launch readiness.


## 19 November 2026 — owner visual verification of first production guide detail page

- Owner opened the exact production route `https://smartpickhub.pages.dev/guides/home-office-ergonomics-us-uk/`; screenshot confirms the guide detail page loads on the production domain.
- Visible elements verified: breadcrumb navigation (Home / Buying Guides / Home Office Ergonomics), category label, full title, summary, research/update metadata (Updated 2026-11-16; US and UK marketplace links), prominent draft warning ("Research draft — requires human review before publication"), explanatory paragraph that summaries are based on manufacturer documentation rather than hands-on test results, and guide cover artwork.
- The draft warning and no-hands-on-testing statement are visible and appropriately transparent. This visual check does not validate factual accuracy of every product specification or confirm all Amazon links.
- Below-the-fold product cards, exact Amazon UK/US destinations and tracking tags, link-level paid-link disclosure, and the complete guide content remain unverified. Raw production HTML robots/canonical/header checks also remain outstanding.
- No code/content changes, product imports, editorial approvals, image approvals, indexing changes, DNS changes or sitemap submissions were made in this checkpoint.
- Next action: inspect below the fold on this guide, starting with the first product card; verify model, key specs, UK/US links and paid-link disclosure, then continue route/SEO/robots checks.


## 19 November 2026 — owner visual verification of first product card on production

- Owner scrolled the production Home Office Ergonomics guide to the first product card, **Logitech MX Vertical Advanced Ergonomic Mouse**.
- Screenshot confirms the product title and number, intentional image placeholder ("Product photo under verification"), explanation that an image will be shown only after source and usage rights are confirmed, Best for summary, visible paid-link disclosure, separate Amazon US and Amazon UK search buttons, product verdict, potential advantages and points to consider.
- The image placeholder is expected: current product-image audit records 0 approved product photos; do not replace it with an unlicensed or unverified image.
- Source inspection of src/data/products.json confirms both identifiers for this product are model-name search phrases, not ASINs. src/config/affiliate.ts generates Amazon /s?k=... search destinations for non-ASIN identifiers and adds the correct marketplace tags: US smartpickh0bc-20, UK smartpickhubu-21. src/pages/guides/[slug].astro marks links rel="sponsored nofollow noopener" and clearly states the search results are not a verified direct product listing. No exact live Amazon destination was clicked/verified in the owner's screenshot.
- Visible copy is appropriately cautious: the verdict says it is a candidate and asks buyers to check hand fit and regional model details; advantages/limitations are shown without a universal-best or hands-on-testing claim.
- The template currently renders an early affiliate CTA above the verdict and another affiliate CTA after manufacturer source/limitations; the screenshot confirms the early CTA. Review the lower card section to ensure the manufacturer source and second CTA are clear and not confusing or excessively repetitive.
- No product image was approved, no product data or affiliate identifier was changed, no editorial approval/indexing/DNS change was made, and no product re-import occurred.
- Next action: inspect the lower portion of this first product card (manufacturer source, model caveats and second CTA), then click-test the Amazon UK search destination in a controlled way and verify its tracking tag without purchasing.


## 19 November 2026 — lower first product card and second product transition visually verified

- Owner screenshot of the production Home Office Ergonomics guide confirms the lower portion of product 01 (Logitech MX Vertical Advanced Ergonomic Mouse): manufacturer-source label and official specifications link with supporting source note; a clear statement that Amazon links open marketplace search results for the model phrase rather than a verified direct listing; paid-link disclosure; and the second pair of US/UK Amazon search buttons.
- Screenshot also shows product 02 (Logitech Lift Vertical Ergonomic Mouse) beginning immediately after product 01, with its own image-rights placeholder, Best for text, paid-link label and first pair of marketplace search buttons.
- This verifies the page template's two CTA placements per product: an early CTA near the product introduction and a second CTA after detailed pros/cons and manufacturer-source context. This may help readers who decide early or after reading, but mobile usability and whether the repetition feels excessive still need testing. Do not remove either CTA without evidence and owner approval.
- Manufacturer source attribution and marketplace-search caveat are visible and helpful; they distinguish manufacturer documentation from retailer availability and prevent search URLs being mistaken for direct product listings.
- No code, product records, image approvals, affiliate IDs, editorial status, DNS, indexing or sitemap settings were changed. No purchases or live Amazon link click-tests were performed.
- Next action: complete a mobile-width visual check of one guide and inspect the bottom of the remaining product card for manufacturer source/disclosure consistency; then test a generated Amazon UK search URL without purchasing and verify the tracking tag.


## 19 November 2026 — first mobile responsive visual check (390 × 816)

- Owner provided a Chrome responsive-mode screenshot at viewport 390px wide × 816px high, focused on the first Home Office Ergonomics product card.
- Visual result: card fits the viewport width; no horizontal overflow is visible in the captured region; product title wraps naturally over two lines; image-rights placeholder remains readable; descriptive copy and verdict wrap cleanly; US and UK affiliate buttons stack vertically and span the available card width, providing large touch targets.
- No obvious clipping or overlapping is visible in the captured product-card region. This is a visual spot-check only, not a full mobile QA pass: mobile navigation, guide comparison table, full page, footer, and other viewport widths remain to be checked.
- No CSS or application changes were made. Do not change button sizing based on this screenshot alone; current stacked full-width buttons appear usable.
- Next action: at the same 390px viewport, inspect the top navigation and guide comparison table (especially horizontal overflow), then optionally check a narrow 320–360px viewport.


## 19 November 2026 — mobile header check and editorial draft-label decision

- Owner supplied a Chrome responsive screenshot of the production guide header at the 390px mobile viewport. Logo/brand, all four navigation links (Home, Buying Guides, RSS, Affiliate Disclosure), breadcrumb, category pill, title, summary, metadata and draft notice are visible and wrap without obvious horizontal overflow in the captured area. This is a visual spot-check, not a complete mobile accessibility or interaction test.
- Decision: retain the visible `Research draft — requires human review before publication` notice for now. The catalogue still contains 25 guides with zero editorially approved guides. Removing the notice before review would imply an approval status that has not been granted. After a guide is fact-checked and explicitly editorially approved, remove the draft notice only for that guide; keep it on all unapproved guides. This is a temporary editorial-state indicator, not a permanent design element.
- No site code, guide status, content, DNS, indexing or deployment settings were changed in this checkpoint.
- Next: continue mobile QA (especially comparison table and navigation interactions), then verify production robots/canonical metadata and affiliate destination behavior. Keep noindex/crawl protection until editorial release is separately approved.


## 19 November 2026 — owner-authorised public indexing and SEO launch preparation

- Owner explicitly instructed to complete stabilisation, SEO/content/marketing preparation, gradual traffic launch, and direct indexing through available search-engine tools. This is the current release instruction and supersedes older statements that production indexing must remain disabled, while preserving factual accuracy and affiliate-policy safeguards.
- Applied to `main` (Cloudflare Pages automatic deployment is enabled):
  - `src/layouts/Layout.astro`: changed robots meta from `noindex, nofollow` to `index, follow, max-image-preview:large`.
  - `public/robots.txt`: changed crawler rule to `Allow: /` and added `Sitemap: https://smartpickhub.pages.dev/sitemap-index.xml`.
  - `src/pages/index.astro`: changed launch-facing homepage wording from guides “in development” to buying guides / products compared.
  - `src/data/products.json`: replaced the visible “Research draft — requires human review before publication” text across all 25 guides with the transparent public label “Research-led guide — verify the exact model and current retailer listing before purchase.” This is a publication-state wording change, not a claim of hands-on testing; guide text continues to state the manufacturer-research basis.
  - `scripts/ping-indexnow.mjs`: set the canonical production origin and public IndexNow key fallback; added a public key verification file under `public/`.
  - Added `.github/workflows/indexnow-notify.yml`, manually dispatchable after Cloudflare serves the new key file. It builds the site and then verifies the deployed key endpoint before sending IndexNow notifications.
  - Added `SEO_LAUNCH_PLAN.md` with UK-first / US-secondary intent map for all 25 existing guides, tiered commercial-intent priorities, content rules and measurement plan.
- Relevant commit SHAs: Layout `97ca2f94f4daefe31fad8a1a72fbeedddff6fa0a`; robots `a3dbd4e41d6b1943f5f8dfc513d95915b4418c58`; homepage `815236b4eb068e8e75a205dc6030c3393317ea51`; catalogue labels `049704d14560124e1d1fcb55be039772d6fb3c3c`; IndexNow script `84629fe6fa00c24dafa0ea7a2cf66639a589790d`; key file `53d2d7b53b47b932c190eeb56b039df8de2b0b76`; SEO plan `e90c2986c87ee17d39b875a0f7ca8d90a9f269e8`; workflow `4733a5ce4cf8e4eca29365a189773d28f26c8deb`.
- Important evidence limit: `keyword-clusters.json` is an unvalidated seed map; it explicitly contains no measured search volume, CPC, keyword difficulty or conversion data. `SEO_LAUNCH_PLAN.md` labels its priorities as intent/SERP hypotheses, not proven winning keywords. Live SERP research found active buyer-guide competition for air fryers, robot vacuum/mop, cordless vacuums, espresso machines and dash cams; do not infer volume or traffic from SERP presence.
- Search platform status: no connected Search Console, Bing Webmaster Tools, GA4 or keyword analytics connector was confirmed in this session. Google sitemap submission and URL Inspection require owner access in Search Console. IndexNow does not notify Google; the workflow is ready but has NOT been run. It must only run after the live production host serves the new public key file.
- Search-engine guidance: Google sitemap submission is a discovery hint, not a ranking/indexing guarantee; URL Inspection can request recrawl for a few priority URLs. Bing recommends IndexNow for participating engines and confirms submissions do not guarantee indexing. Google does not participate in IndexNow.
- Current verification limit: source changes are committed to `main`, but this session has not independently confirmed the final Cloudflare production deployment, live robots/meta response, sitemap availability, Search Console verification, Bing site verification, IndexNow acceptance or any page actually appearing in an index. Do not claim indexed until platform reports confirm.
- No product import, fabricated price/rating/review, direct ASIN invention, unverified product image approval, DNS change, or paid campaign spend was made. The 25 guides / 100 product catalogue remains intact.
- Next actions: (1) verify the latest production deployment and live `robots.txt`, homepage robots meta, canonical URLs and sitemap; (2) verify the site in Google Search Console and Bing Webmaster Tools; (3) submit the sitemap to Google and Bing; (4) trigger the IndexNow workflow only after its public key URL returns the exact key; (5) connect OpenSEO/Ahrefs for keyword/competitor metrics and Windsor.ai or GA4 for traffic/conversion reporting; (6) review first 14/30-day query and affiliate-click data before calling any keyword a winner.


## 19 November 2026 — Google Search Console verification tag added

- Owner supplied the exact Google Search Console HTML verification meta tag for the URL-prefix property `https://smartpickhub.pages.dev/`.
- Added the tag to the shared `src/layouts/Layout.astro` head so it is emitted site-wide: `<meta name="google-site-verification" content="zH0EHPDRo5BI_WTJ_OnnD-aDAMc8U0ZORttx4Xs4TCs" />`.
- Commit: `55aa72e8f21c8edea56b963bb013b6e1bb0f7fb4`.
- This is a source change on `main`; deployment and live HTML are not yet independently verified. Google ownership has NOT yet been verified. After Cloudflare Pages finishes deploying, return to the Search Console dialog and click VERIFY. Keep this meta tag in place permanently to retain verification.
- No other SEO, page, catalogue, or hosting settings were changed in this step.


## 19 November 2026 — Google Search Console ownership verified

- Owner confirmed successful Google Search Console ownership verification for URL-prefix property `https://smartpickhub.pages.dev/` using the HTML meta-tag method.
- Screenshot confirms the green “Ownership verified” state and instructs that the verification meta tag must remain in the homepage head. The tag remains in `src/layouts/Layout.astro`; do not remove it.
- Search Console overview screenshot at verification time showed 1 indexed page and 42 not indexed pages. This is an initial property status, not a failure by itself; inspect the Page indexing reasons before deciding which URLs need action. Do not submit mass individual indexing requests without reviewing canonical/noindex/duplicate/redirect/excluded reasons.
- Next: open the property, submit `https://smartpickhub.pages.dev/sitemap-index.xml` under Sitemaps, then inspect the Page indexing report and URL Inspection for the homepage plus a small sample of priority buying guides. Record reasons and statuses; indexing requests are not guarantees.
- No page content, robots settings, DNS, or hosting settings changed in this verification step.


## 19 November 2026 — GSC sitemap investigation and UK SEO baseline

- Production host: `https://smartpickhub.pages.dev/`. Google Search Console URL-prefix ownership is verified; verification meta tag must remain in `src/layouts/Layout.astro`.
- Owner screenshots show GSC status `Couldn't fetch` for both `/sitemap-index.xml` and `/sitemap-0.xml`, with 0 discovered pages. A live URL Inspection test for `/sitemap-index.xml` says `URL is available to Google` / `Page can be indexed`; this does NOT prove sitemap parsing succeeded.
- Independent live fetch reads `sitemap-index.xml` and its child `sitemap-0.xml`; child lists 28 URLs (homepage, disclosure, guides hub, 25 guide pages). `robots.txt` allows crawling and references the index sitemap. Do not claim GSC accepted the sitemap yet. No site source changes made to address this unresolved discrepancy.
- OpenSEO project created: `SmartPickHub`, UK English, ID `ec446a80-0f42-4af4-9069-47c762d41f29`. A 28-page crawl completed: all 28 pages HTTP 200, indexable and in sitemap; no critical crawl/indexability issue. Informational findings only: 21 titles longer than 60 chars; 4 meta descriptions longer than 160 chars. Do not bulk-change metadata without a reviewed keyword map and approval.
- UK keyword research (five seed clusters: air fryer, robot vacuum+mop, cordless vacuum, espresso/Sage, dash cam) saved 24 curated commercial/transactional terms with volume, KD, CPC and intent to OpenSEO. Illustrative high-priority terms: `best cordless vacuum cleaner` (27,100 volume, KD 8, CPC 2.50); `sage coffee machine` (74,000, KD 8, CPC 0.64); `best air fryer in uk` (8,100, KD 2, CPC 0.84); `best dash cam uk` (5,400, KD 11, CPC 1.24); `best robot vacuum and mop uk` (1,300, KD 9, CPC 1.99). Metrics are UK keyword-tool estimates, not traffic or affiliate-revenue guarantees. Five live SERP samples confirm strong competition from publishers, retailers and brands.
- OpenSEO project context records SmartPickHub business positioning and five priority money pages. OpenSEO itself currently has no Google Search Console or GA4 account connected; manual GSC property verification is separate from connecting the account inside OpenSEO.
- Next: resolve why GSC sitemap parser reports fetch failure despite live URL availability; then inspect GSC Page indexing reasons and request indexing for a small set of priority guide URLs. Connect the verified `https://smartpickhub.pages.dev/` property inside OpenSEO before using first-party query/click data. Do not claim indexing or IndexNow notification until explicitly confirmed.


## 19 November 2026 — safe publishing automation bootstrap (isolated branch)

- Owner directed us to ignore the unrelated Windsor/GA4 properties `ispjo-jordan` and `smartpickhub.infinityfree.me`. They are not SmartPickHub sources and must never be used in reporting, analytics, or SEO decisions. The only project site is `https://smartpickhub.pages.dev/`.
- The originally requested branch `automation/bootstrap` already existed but was severely divergent from current `main` (compare showed 389 commits ahead and 34 behind). To avoid overwriting/rebasing an existing branch, created a clean branch from current `main`: `automation/bootstrap-20261119`. No changes were made to `main`.
- Audited existing publishing components before editing: Pinterest RSS endpoint, original 1000×1500 cover generator, optional Pinterest verification meta tag in Layout, IndexNow notifier, manual IndexNow workflow, and sitemap were already present. The work extends these rather than rebuilding them.
- Added explicit `publicationStatus: "draft"` to all 25 existing guides. Pinterest RSS and social snippets require BOTH `publicationStatus: "published"` and `editorialStatus: "Approved for publication"`. All 25 remain drafts; no guide was approved or automatically distributed.
- Updated Pinterest feed to RSS 2.0 with Atom self-link extension retained for existing smoke-test compatibility; Pinterest's documented feed format remains RSS 2.x / RSS 1.x (RDF), not an Atom feed. Every eligible item includes same-host canonical link, title, description, enclosure and media:content pointing to the generated 1000×1500 PNG.
- Added post-build `dist/social-snippets.json` for approved guides only, including X text under 260 characters and Markdown teaser for Medium/Substack with canonical source URL. Current expected item count is zero because all guides remain draft.
- Added `dist/deployment.json` commit marker using Cloudflare Pages `CF_PAGES_COMMIT_SHA` and branch metadata.
- Replaced static `public/robots.txt` with Astro-generated `src/pages/robots.txt.js`: exact production host `smartpickhub.pages.dev` allows crawling and declares sitemap; preview/non-production builds return `Disallow: /`. Shared Layout now sets `noindex,nofollow` for preview builds. CI preview build explicitly sets `DEPLOYMENT_ENV=preview`.
- Extended CI with distribution validation: RSS 2.0 format, publication gate, same-host links, all 25 original 1000×1500 PNG covers, social bundle count, canonical references, and X character limits.
- Upgraded IndexNow workflow to run after successful `Astro Build and Quality Checks` on main, wait for Cloudflare to serve the exact commit marker, then verify live robots, homepage robots meta, deployed key file and sitemap alignment before notifying. Manual dispatch restricted to main. This workflow is not run from the preview branch and no IndexNow notification was sent.
- CI run `44493257988` on branch head `0cf2b464cf7fe5b10b7419cd961384639e09b8ef` completed successfully. Confirmed: Astro check, importer self/integration tests, catalogue validation, build, Pinterest distribution check, smoke tests, axe accessibility across every catalogue route, Lighthouse homepage desktop/mobile, Lighthouse representative templates, audit report and artifact upload all passed. An earlier pre-fix run failed only because smoke tests expected an RSS self-link; this was corrected, and the successful run includes the correction.
- Official Pinterest help confirms RSS auto-publish requires Business account + claimed website; accepts RSS 2.x / RSS 1.x, not Atom; uses item title/description and image/enclosure/media:content; each item link must be under claimed site; pins may appear within 24h, oldest first, maximum 200/day. See `PUBLISHING_AUTOMATION_BOOTSTRAP.md` and https://help.pinterest.com/en/business/article/auto-publish-pins-from-your-rss-feed.
- IndexNow is not Google submission and does not guarantee indexing. It notifies participating engines only; do not claim direct ChatGPT Search indexing. Google remains via Search Console. Bing Webmaster verification and sitemap registration still require owner authorization.
- Owner actions still required: (1) claim `https://smartpickhub.pages.dev/` in Pinterest Business, (2) supply Pinterest verification code through Cloudflare Pages build variable `PINTEREST_VERIFY_CODE`, (3) verify site and submit sitemap in Bing Webmaster Tools, (4) investigate existing Google Search Console sitemap `Couldn't fetch` issue. Do not use the unrelated GA4 or Search Console properties listed above.
- Current branch is ready for draft PR / Cloudflare preview review only. Do not merge to main without owner approval. No live production deployment, Pinterest connection, RSS registration, guide approval, Bing verification, or IndexNow send occurred.


## 19 November 2026 — publishing automation merged with owner approval

- Owner explicitly approved continuation and merge of PR #5. PR #5 merged by squash at `347099ec604bbda231ba6e3b8ecf2e1d3bff515f` at 09:19:51 UTC.
- Pinterest domain verification code supplied by owner was added in `src/layouts/Layout.astro` as optional fallback behind `PINTEREST_VERIFY_CODE`; explicit environment variable takes precedence. Do not share or repurpose this verification token outside the SmartPickHub site.
- Production Cloudflare Pages and preview check-runs for the merge commit reported success. The full main-branch Astro Build and Quality Checks workflow was still running at the time of this note; verify final conclusion before claiming full post-merge CI success.
- Live fetch after merge confirmed homepage returns SmartPickHub page and production `robots.txt` allows crawling and declares `https://smartpickhub.pages.dev/sitemap-index.xml`. Live RSS endpoint returns valid empty approved-guides channel (expected: all 25 guides remain drafts). Live `/deployment.json` returned 404 in the first post-merge fetch; therefore IndexNow workflow has not yet been confirmed to see the expected deployment marker and must be monitored. Do not claim IndexNow notification sent.
- Pinterest verification tag deployment must be confirmed from live page source/verification check before telling owner to press Verify. Owner should only do this after the production deployment with the merged commit is confirmed.
- Google Search Console property for `https://smartpickhub.pages.dev/` was verified by the owner; its sitemap fetch issue (`Couldn't fetch`) remains unresolved and must be investigated separately. Old properties `ispjo-jordan` and `smartpickhub.infinityfree.me` are explicitly unrelated and must not be used.
- Pinterest profile currently has existing account/boards/followers; user unclaimed old InfinityFree website. Next owner step after verification: claim `https://smartpickhub.pages.dev/`, then connect the RSS feed once at least one guide is editorially approved. No pins have been auto-published.


## 19 November 2026 — five Pinterest RSS feeds merged; production rollout pending

- Owner explicitly approved merging PR #6 and deploying five board-specific Pinterest RSS feeds.
- PR #6 merged by squash to main at commit `41aa1da3d6cb7455f28dbfa3e83877f57f3022a7`. The merged change adds `src/pages/rss/[board].xml.js` and `PINTEREST_RSS_BOARD_MAPPING.md`; preserves the existing combined `/rss.xml`; assigns each of the 25 guide slugs to exactly one of the five existing boards.
- Five endpoints intended after production deployment: `/rss/home-office.xml`, `/rss/smart-home.xml`, `/rss/kitchen-home-tech.xml`, `/rss/travel-tech.xml`, `/rss/computing-gaming.xml`.
- Each endpoint includes a guide only when BOTH `publicationStatus === "published"` and `editorialStatus === "Approved for publication"`. All 25 guides remain drafts; feeds are expected to be valid but empty until editorial approvals. No guide status changed.
- PR CI run #739, commit `96c6857fb0a83488a4835ecf829ae299e24d4d17`, completed successfully: locked dependencies, Astro checks, product intake dry-run tests, catalogue/affiliate validation, build, Pinterest approved-only distribution validation, SEO/JSON-LD/affiliate smoke tests, axe accessibility for all catalogue routes, Lighthouse homepage desktop/mobile, representative templates, consolidated report and artifact upload all passed. Artifact `smartpickhub-quality-reports` created.
- Immediately after merge, a live fetch of all five production endpoints returned 404. Therefore Cloudflare production deployment is NOT yet confirmed and no Pinterest RSS URL may be entered/saved yet. Monitor Cloudflare deployment for main commit `41aa1da...`; once live, fetch all five endpoints and confirm HTTP 200, RSS 2.0 and expected empty channel before connecting in Pinterest.
- Pinterest website is already claimed/verified by owner as `https://smartpickhub.pages.dev/`. Owner has navigated to Pinterest Business > Import content > RSS > Connect RSS Feed. The form was left unsaved intentionally because production endpoints were not live.
- No Pinterest feed connection saved, no Pins created, no guides approved, and no production feed verified at this checkpoint.
- Search discovery status: Google Search Console URL-prefix property `https://smartpickhub.pages.dev/` is owner-verified; sitemap submission previously showed `Couldn't fetch` and remains unresolved. Bing Webmaster verification and sitemap registration remain pending. Existing IndexNow workflow is designed to run after successful main-branch build, wait for Cloudflare deployment marker, verify robots/key/sitemap, then notify; confirm workflow execution and IndexNow activity before claiming any submission occurred.
- Recommended indexing plan: Bing Webmaster Tools site verification + submit sitemap index + monitor IndexNow; Google Search Console resolve existing sitemap fetch issue; keep robots.txt accessible to OAI-SearchBot for ChatGPT Search discovery. Do not promise indexing by AI engines: ChatGPT Search discovery depends on crawler access and relevance, not a manual URL submission portal. GPTBot is separate from OAI-SearchBot and should be treated as a distinct content-training preference.


## 19 November 2026 — production RSS deployment verified and first guide reviewed

- Cloudflare production deployment is now confirmed by live `/deployment.json`: commit `41aa1da3d6cb7455f28dbfa3e83877f57f3022a7`, branch `main`, environment `production`, generated at `2026-11-19T10:17:48.720Z`.
- All five board-specific RSS endpoints now respond successfully on production: `/rss/home-office.xml`, `/rss/smart-home.xml`, `/rss/kitchen-home-tech.xml`, `/rss/travel-tech.xml`, and `/rss/computing-gaming.xml`. Live fetch returned the correct board channel for each. They contain no guide items because all 25 guides remain drafts/unapproved; Pinterest displayed “The RSS feed has no items” for the first feed. This is expected by the editorial publication gate, not a broken URL. Owner was instructed to leave the Pinterest form unsaved; do not change the publication gate to bypass approval.
- Live `robots.txt` allows general crawling and points to `https://smartpickhub.pages.dev/sitemap-index.xml`. The sitemap index and child sitemap are live; child sitemap contains 28 URLs (homepage, disclosure, guides hub and 25 guide pages). This does not resolve the existing Google Search Console “Couldn't fetch” parsing report. Bing verification/sitemap and IndexNow send are still unconfirmed.
- Began editorial review of `air-fryers-us-uk` as the first Tier-1 UK guide. Source record in `src/data/products.json` remains unchanged, with `publicationStatus: draft`. It contains four manufacturer-referenced products: Ninja AF400UK/DZ550, Philips NA555/09/NA555/00, Instant DAF8132BK/140-3090-01, and COSORI TurboBlaze UK/US.
- Fresh manufacturer/source checks confirm: Ninja UK AF400UK is 9.5L, 2470W, 240V, dual-zone, six functions; Ninja US DZ550 is 10qt, 1690W, 120V and includes Smart Cook thermometer. Philips UK NA555/09 is 9L, 2750W, 220–240V, 12 presets, dimensions 444×383×355mm. Instant UK DAF8132BK manual specifies 7.5L total, 2×3.7L, 1700W, 220–240V. COSORI US CAF-DC601-KUS is 6qt/5.7L, 1725W, 120V; UK TurboBlaze 6L regional model has separate manufacturer documentation/manual indicating 220–240V, 1725W, model CAF-DC602-KEUR.
- Editorial issues to resolve before approval: (1) explicitly identify COSORI UK model as CAF-DC602-KEUR and distinguish it from US CAF-DC601-KUS; (2) retain a clear warning that UK and US versions are not electrically interchangeable; (3) distinguish Philips 12 presets from its 19 cooking methods; (4) avoid displaying transient retailer prices/stock as permanent guide facts; (5) re-check current Ninja page dimensions/weight before publishing because older manufacturer pages and current SharkNinja page surface differing weight/dimension values. No content was changed and no guide was approved.
- Pinterest first-feed form remains unsaved. No Pins were created. Next: complete and present the first guide's editorial revision for owner approval; after at least one guide is explicitly approved and published through the agreed process, reconnect the five feeds (or connect them individually) and confirm Pinterest accepts them. In parallel, continue Bing and Google sitemap diagnostics without altering production settings without approval.


## 19 November 2026 — 25-guide editorial preflight audit

- Owner instructed to continue and approve all 25 buying guides. Approval workflow is authorised, but each guide still must pass factual/editorial gates before its `editorialStatus` is changed; no blind approval or publication.
- Inspected current `src/data/products.json` on main: exactly 25 guides and 100 product records; every guide currently remains `publicationStatus: draft` and research-led editorial status. Each product record has manufacturer source/sourceNote and US/UK Amazon search identifiers structurally present (live verification of all 100 sources/listings is not yet complete).
- Created `EDITORIAL_APPROVAL_AUDIT_25_GUIDES.md` on branch `automation/editorial-audit-25-guides-20261119`, commit `e43d2bea02d3c96b982c11fdd18a78cfb130b071`; PR #8: https://github.com/ralabsi95-spec/smartpickhub/pull/8. It inventories all 25 guides/100 products, source references, regional caveat signals, and per-guide approval gates. Documentation only; no catalogue records changed.
- Live-source spot checks support Apple Watch Series 12/Ultra 4 (2026), iPad mini A20 Pro (2026), Garmin Dash Cam X110/X210/X310/Mini 3, current Roborock product family names, Google Nest Cam battery specifications and Brother UK printer models. See citations in the working conversation; audit document lists source URLs for each catalogue record.
- High-priority editorial holds: Air Fryers (COSORI regional model CAF-DC602-KEUR vs US CAF-DC601-KUS; Philips 12 presets vs 19 cooking methods; recheck Ninja dimensions/weight); Robot Vacuums (keep Roborock Saros 10R/10, Qrevo CurvX/Curv 2 Pro and Edge variants distinct); Air Purifiers (Levoit US models vs UK counterparts/availability); Smartwatches (country/carrier feature support); Dash Cams (UK model/part numbers and local legal caveats). Other product model/source pairings require a full live source check before approval.
- Current publication/distribution gates remain intact: all 25 guides are drafts, Pinterest feeds remain empty until both approved and published, no pins or search submissions triggered by this audit.
- Next: complete live verification of product-source/model pairs in tiered batches; correct confirmed errors on a review branch; adjust the catalogue validator so approved editorial status can be tested without permitting unapproved distribution; run full CI; only then set editorial approvals. Keep publicationStatus=draft until a separate explicit go-live action.


## 19 November 2026 — owner confirmation and deferred indexing engineering

- Owner explicitly confirmed the editorial approval workflow for all 25 buying guides: proceed through factual/source/regional/editorial validation and approve guides that pass without requesting repetitive per-guide permission. This is approval to complete the editorial approval process, not permission to publish guides; keep `publicationStatus: draft` until a separate launch decision.
- Owner explicitly asked that the following engineering work be remembered and resumed later, after/alongside guide approval: **develop changed-URL detection, deletion notifications, and a durable IndexNow send/receipt log; test the full implementation in CI before any production adoption.** Scope includes deduplication, bounded retries, commit/deployment matching, deletion/move handling, and proof of notification acceptance. Do not deploy this work to production until CI passes and the owner authorizes production adoption.
- This deferred task must remain in the next-agent handoff and must not be treated as completed by the lifecycle design document or current sitemap-wide IndexNow sender.


## 19 November 2026 — editorial source review batch 2 (guides 4–8)

- Reviewed selected official manufacturer sources for Wi-Fi 7 routers/mesh, USB-C GaN chargers, webcams, 4K USB-C monitors and docking stations; detailed evidence and unresolved claims are recorded in `EDITORIAL_APPROVAL_AUDIT_25_GUIDES.md`.
- Confirmed TP-Link Deco BE63 UK hardware revisions V3.60/V2.60/V2 and regional-availability warning; UGREEN 40749 UK SKU/port count/input/100W total; Insta360 Link 2 video modes and virtual-camera 60fps limitation; Elgato Facecam Neo 1080p60/fixed USB-C/UVC; Dell U2723QE UK 90W USB-C/4K60/IPS Black; ASUS PA279CRV 96W/colour gamut/60Hz; BenQ PD2705U 4K60/99% sRGB/Rec.709; CalDigit TS4 port inventory/98W; Plugable TBT4-UDZ display-host limitations; Anker A83B5 140W upstream and shared 45W front ports.
- Guides 4–8 remain provisional and **not approved** because not all four product records in each guide have been fully rechecked, and some port-power, regional model, compatibility or subscription claims remain unresolved.
- No product data, editorial statuses, publication statuses, production pages, Pinterest feeds or production settings changed. All 25 guides remain drafts.
- Next batch: continue official-source verification for guides 9–13, recording only directly supported facts and holds. After product-level verification, revise proven errors on the isolated review branch, fix the validator to permit approved-but-unpublished guides while preserving distribution gates, and run CI. Deferred IndexNow changed-URL/deletion/receipt-log engineering remains deferred.


## 19 November 2026 — editorial source review batch 3 (guides 9–13)

- Checked selected official sources for portable SSDs, air fryers, cordless vacuums, cordless drills and robot vacuum/mop products; evidence and open questions are detailed in `EDITORIAL_APPROVAL_AUDIT_25_GUIDES.md`.
- Confirmed Samsung T9 20Gbps/2,000MB/s/122g/AES-256/3m claims; Kingston XS2000 20Gbps/2,000MB/s/IP55 and an important Mac/Thunderbolt/USB4 interface limitation; Miele Triflex HX2 UK runtime/weight/charging figures; Samsung Bespoke Jet AI UK product page says up to 1 hour, up to 2 hours with spare battery, conflicting with the catalogue's existing 160-minute claim; Roborock Saros 10R slim body/StarSight/Dock details; Roborock UK Qrevo Edge 2 and Qrevo 2 Pro advertised 25,000Pa.
- Guides 9–13 remain **not approved**: several product pages remain unchecked; guide 11 has a concrete Samsung runtime discrepancy; guide 10 retains Ninja/COSORI regional checks; guide 12 needs full DEWALT model-pair checks; guide 13 requires exact regional SKU/dock distinctions.
- No product records, editorialStatus, publicationStatus, production pages or distribution settings changed. All 25 guides remain drafts.
- Next batch: continue official-source verification for guides 14–18. Keep all claims manufacturer-attributed, distinguish regional variants, and do not approve until every product in a guide has passed the evidence gates. Deferred IndexNow changed-URL/deletion/receipt-log engineering remains deferred.


## 19 November 2026 — editorial source review batch 4 (guides 14–18)

- Checked selected official sources for noise-cancelling headphones, wireless earbuds, air purifiers, Sage espresso machines and iPad models; findings and holds are in `EDITORIAL_APPROVAL_AUDIT_25_GUIDES.md`.
- Confirmed Sony WH-1000XM6 and WH-1000XM4C UK model specs; Sony WF-1000XM6 IPX4, multipoint/codecs and battery; Apple AirPods Pro 3 H2/ANC/IP57 features; Sage Barista Pro and Oracle Jet workflow/specifications; Apple iPad Pro M5, iPad Air M4 and iPad A16 regional specifications.
- High-priority unresolved item: the claimed Apple iPad mini (A20 Pro) 8.5-inch OLED/2026 model did not resolve to an official Apple UK spec page in this pass. Do not call it an official released model or approve its guide until authoritative model evidence is found.
- Levoit Vital 200S UK counterpart is unconfirmed; filter and voltage checks remain; Sage Bambino Plus/Barista Express package details and several remaining headphones/earbuds models still require direct source checks.
- Guides 14–18 remain not approved; no product records, editorial statuses, publication statuses or production settings changed. All guides remain drafts.
- Next batch: review guides 19–23 (dash cams, projectors, NAS, electric toothbrushes, gaming mice) with exact model and regional manufacturer pages. Deferred IndexNow engineering remains deferred.


## 19 November 2026 — editorial source review batch 5 (guides 19–23)

- Reviewed selected official sources for Garmin dash cams, XGIMI/Epson projectors, Synology NAS, Oral-B iO toothbrushes and Logitech gaming mice; detailed findings and remaining gates are in `EDITORIAL_APPROVAL_AUDIT_25_GUIDES.md`.
- Confirmed Garmin UK X110 and Mini 3 exact 1080p/140° models and Garmin's separate X210 1440p / X310 4K tiers; noted jurisdiction-specific dashcam/privacy caveat. Confirmed XGIMI MoGo 4 UK model WK08K 1080p/450 ISO lumens/71.28Wh/2.5h Eco; Epson EF-30 US 350-lumen/Google TV facts; Synology UK catalogue distinction DS1525+/DS925+/DS725+ and DS1525+ optional 10GbE; DS224+ 2×1GbE/2GB RAM/100–240V; Oral-B iO mode count and iO10/iO9 feature split.
- Guides 19–23 remain not approved; several model-specific product records still require full verification, including Garmin X210/X310 part numbers, Epson UK variants, Synology compatibility policy, Oral-B exact packages and Logitech sensor/weight/polling specifications.
- No catalogue records, editorial statuses, publication statuses, site pages, feeds or production settings changed. All guides remain drafts.
- Next: final catalogue batch, guides 24–25 (smartwatches and home printers), then consolidate the 25-guide gate matrix, fix the test validator only on the review branch, correct proven content errors and run CI. Deferred IndexNow engineering remains deferred.


## 19 November 2026 — editorial source review batch 6 (guides 24–25) and catalogue-wide checkpoint

- Completed a selective official-source pass for smartwatch and home-printer guides. Apple UK confirms current Watch Series 12, Ultra 4 and SE 3 families and Ultra 4 model-specific case/display/battery/connectivity details; Garmin Forerunner 265 details remain pending. Brother UK catalogue records distinguish UK 220–240V models from separate US 110–120V model numbers; full four-model UK spec/consumables checks remain pending.
- All 25 guide categories have now received a structured first-pass source review. This is **not** a complete 100-product live-source audit and does not justify blanket editorial approval. Current explicit holds and confirmed discrepancies are recorded in `EDITORIAL_APPROVAL_AUDIT_25_GUIDES.md`.
- No guide has been approved; all 25 remain `publicationStatus: draft`. No product data, live pages, feeds or production settings changed.
- Next phase: consolidate unresolved source checks into a product-level matrix; finish high-risk mismatches (Apple iPad mini A20 Pro source, Samsung vacuum runtime, Levoit Vital 200S UK counterpart, UK/US power variants, exact Brother printer bundles, Garmin dashcam part numbers, model-specific dock/charger port tables); revise only proven catalogue errors on the review branch; then fix the validator to allow approved-but-unpublished drafts while preserving the RSS/publishing gate and run full CI.
- PR #8 remains a documentation/review branch; do not merge or publish without owner authorization. Deferred IndexNow changed-URL detection, deletion notifications and durable send/receipt logging remain explicitly deferred until separately scheduled and fully CI-tested.


## 19 November 2026 — product-level source resolution follow-up
- Corrected Samsung Bespoke Jet AI guide 11 record against Samsung's exact UK model page for VS28C9784QK/EU: 160-minute maximum is conditional on minimum power, two batteries and a non-motorised tool; 280 W UK and 280 AW US units are not comparable. Catalogue source/pros/cons/regional notes updated on editorial review branch, commit 74ca554d8ec839e104f964414e08fd463ae4d52.
- Official Apple Support now confirms iPad mini (A20 Pro), introduced 2026, with 8.5-inch OLED and A20 Pro specifications. This resolves model-existence uncertainty but not the whole guide's approval gate.
- Retrieved model-specific Brother UK pages for all four guide 25 models. Confirmed MFC-L8390CDW duplex scan and 50-sheet two-sided ADF; MFC-L3740CDW 50-sheet ADF and duplex printing but do not infer duplex scanning; HL-L3240CDW print-only 26ppm and duplex print; DCP-L2660DW 34ppm, 50-sheet ADF and separate drum.
- Garmin Mini 3 UK retail part number 010-02899-10 is confirmed; X210/X310 exact UK retail SKUs remain open.
- Evidence and detailed source URLs recorded in EDITORIAL_APPROVAL_AUDIT_25_GUIDES.md. All guide statuses remain draft; no publishing, IndexNow submission, Pinterest post or production change.
- CI passed on pre-correction head 1b994672d4e09a57d1b53b75222c9976ac3062f2 (Astro Build and Quality Checks run #766); run must be repeated for the changed catalogue commit before claiming current-head validation.


## 19 November 2026 — CI concurrency remediation
- Investigated Actions runs #767/#768. These were cancelled by workflow concurrency while a later commit arrived; the resulting consolidated report correctly showed incomplete data (0 axe routes / 0 Lighthouse pages), so the report failure was a consequence of cancellation, not evidence of a source-code test regression.
- Updated `.github/workflows/build-check.yml` on the editorial review branch to set `concurrency.cancel-in-progress: false`, preventing a newer docs commit from cancelling an in-flight quality run. Commit: 2125c3ab52f757b2888e2d15022a2e670fe7a925.
- Run #766 passed on the previous catalogue state; it is not validation for later changes. A newer run is triggered on the preceding documentation commit; verify CI on the current branch head and make no approval claim until the full required steps finish.
- This is CI scheduling only. No production Pages binding/deployment, WordPress, DNS, product publication or Pinterest action was performed.


## 19 November 2026 — latest CI scheduling state and next work
- Workflow concurrency configuration is corrected: .github/workflows/build-check.yml sets cancel-in-progress=false (commit 2125c3ab52f757b2888e2d15022a2e670fe7a925). Existing run #767/#768 were cancelled before this setting took effect; do not use those incomplete report artifacts as code failures.
- A PR run #771 was created for head 19569f46fc83c9080b7885a59cb0a88f597fac1c but remained pending with no jobs at last check. This is an Actions queue/scheduling state, not a passed test. Previous successful run #766 only validates old head 1b994672d4e09a57d1b53b75222c9976ac3062f2.
- Wait to verify a complete quality run for latest head before approval. Do not add no-op commits or trigger repeated workflow dispatches to churn the queue.
- Product catalogue correction and source audit are committed; all 25 guides / 100 products remain drafts and none approved. PR #8 remains open and unmerged; production/WordPress/DNS remain untouched.


## 19 November 2026 — full catalogue structural pass and additional source checks
- Re-read all 25 guides / 100 product records. This was a structural/risk-triage pass plus targeted official-source checks, not a claim that all 100 product specs are fully verified. All guide publication statuses remain draft.
- Commit 726f6266e1f06214eb431fba6d4d897cdbd3fb1f updated Garmin X310/X210/X110 to Garmin UK comparison evidence, Garmin Mini 3 to exact UK SKU 010-02899-10, and narrowed Apple Watch Ultra 4 satellite feature caveats.
- Additional sources reviewed for CalDigit TS4, eufy S340, Ninja AF400UK, Dyson V15, Apple iPad mini A20 Pro, Apple Watch Series 12/Ultra 4/SE 3, Garmin X-series and Brother MFC-L8390CDW. Detailed evidence and caveats in EDITORIAL_APPROVAL_AUDIT_25_GUIDES.md.
- Risk triage prioritises voltage/SKU, charger power split, dock host display limits, regional model equivalence, consumables/bundles, cellular bands and subscription-dependent features.
- PR #8 remains open/unmerged; no production changes, publication, Pinterest or IndexNow submission. Next gate is exact-model verification for remaining products, then CI on final head and guide-by-guide editorial approval while drafts remain unpublished.


## 19 November 2026 — project checkpoint
- Owner requested one consolidated continuation and proportionate review: prioritise material product identity, regional compatibility, working source/affiliate paths, bundle/consumables and launch gates; avoid spending time on minor descriptive differences.
- Review branch received targeted source corrections for Garmin UK X110/X210/X310 retail part numbers and Logitech PRO X2 SUPERSTRIKE official UK page/specification. Commit `1c8bc4d2b1f95f10102979641757cc1fa1d2e509`.
- PR #8 remains open and unmerged. All 25 guides remain drafts; no production/site changes, no Pinterest posts, no IndexNow submissions.
- CI run #773 remains associated with older product-data SHA `726f6266e1f06214eb431fba6d4d897cdbd3fb1f`; early steps and axe accessibility checks passed, Lighthouse/report steps were still running at last check. It does not validate the latest branch head.
- Next: complete a proportionate high-risk review, then run/confirm the quality workflow against the final PR head. Keep the deferred IndexNow changed-URL/deletion/receipt-log work in the future queue.


## 19 November 2026 — focused compatibility review checkpoint
- Broad owner approval received for consolidated review; scope remains non-production review and branch changes. User preference is proportionate checks focused on material correctness, not minor copy differences.
- Product-data commit `ff1fff9a5f85609060c799a7a791bd8eb77c00a6` updates five high-impact records: Anker A2688 shared-port output; Anker A83B5 Thunderbolt 5 host/display limits; Kensington SD5780T host-dependent monitor limits; Plugable TBT4-UDZ display compatibility; Jackery JE-300B regional AC voltage/frequency split.
- All 25 guides / 100 products remain in the catalogue; all guides remain draft. PR #8 open/unmerged. No live site update, Pinterest publication or IndexNow submission.
- CI #778 was observed running on prior head `2137a66d`; it is not evidence for commit `ff1fff9a`. Confirm new workflow run on the final head before marking checks complete.
- Next: proportionate review of remaining product identity/regional power/bundle risks; wait for final-head CI; preserve deferred IndexNow changed-URL/deletion detection and send/receipt log as future scope.


## 19 November 2026 — charger compatibility checkpoint
- Product-data commit `88ee74da154158c7c371b7145148801519d995c8` adds manufacturer-backed clarifications for UGREEN Nexode 100W SKU 40749 (universal input; 100W total cap; no unsupported simultaneous per-device claim) and Nexode 200W SKU 35539 (universal input; per-port ceilings; 200W combined cap; verify UK mains lead).
- PR #8 remains open/unmerged; no production deployment, guide publication, Pinterest post or IndexNow submission. All 25 guides remain draft.
- Run #778 completed successfully on an older head, while #781 was still running on prior head `89edd10e`; the new product commit requires its own completed CI run.


## 19 November 2026 — regional router compatibility
- Commit `68ae210e216909ac6ddf669a9c5f2e6a0b508feb` records TP-Link Deco BE63 regional hardware-revision caution. TP-Link UK documents multiple supported hardware versions and says regional availability varies; US datasheet figures are not proof of identical UK radio/firmware/adapter package.
- PR #8 remains open/unmerged; all 25 guides remain draft. No production, Pinterest or IndexNow action.


## 19 November 2026 — UK regional hardware and monitor source checkpoint
- Commit `27be358f9413ed808752a09e080ac4aecfff2eec` improves regional evidence for eero Pro 7, NETGEAR Orbi RBE773, Dell U2723QE, ASUS PA279CRV and BenQ PD2705U.
- eero UK compliance confirms 27W adapter input 100–240V/50–60Hz. NETGEAR UK confirms three adapters are included with RBE773 3-pack but does not expose their input voltage in the captured spec; buyer verification remains explicit.
- Dell UK model/order code 210-BCXK and 100–240V input confirmed; its current Dell page indicates unavailable, so catalogue does not imply stock. ASUS and BenQ regional pages confirm universal input and USB-C PD levels (96W and 65W respectively).
- PR #8 remains open/unmerged; all 25 guides remain draft. No production, Pinterest or IndexNow action.


## 19 November 2026 — Garmin X-series source integrity correction
- Commit `39bfea83d6b1216c86473d169d7284f883a1a96f` fixes a material source mismatch: X110/X210/X310 previously shared the Mini 3-specific product URL. X110 now uses Garmin UK's X110 page; X210 and X310 use their model-specific Currys Business UK listings for exact UK retail identifiers, with Garmin's UK X-series comparison retained for model resolution tiers.
- PR #8 remains open/unmerged; 25 guides remain draft. No production, Pinterest or IndexNow action.


## 19 November 2026 — Apple iPad mini UK configuration note
- Commit `9af76b4c5d1f17552745f8a334d618ef623c91cb` records Apple's UK store availability for iPad mini A20 Pro and preserves a regional caveat: US technical page does not establish exact UK cellular band configuration or local in-box adapter contents. Check selected UK SKU/configuration.
- PR #8 open/unmerged; all 25 guides remain draft; no production/Pinterest/IndexNow action.


## 19 November 2026 — consolidated continuation checkpoint
- Additional product-data corrections: UGREEN Nexode 100W/200W port-sharing and 100–240V caveats (`88ee74da`); Deco BE63 regional hardware revision note (`68ae210e`); eero Pro 7 adapter input, Orbi RBE773 pack/adapter verification, Dell U2723QE UK SKU and 100–240V input, ASUS PA279CRV 100–240V/96W PD, BenQ PD2705U 100–240V/65W PD (`27be358f`); corrected Garmin X110/X210/X310 model-specific evidence links (`39bfea83`); iPad mini A20 Pro UK configuration note (`9af76b4c`).
- Structural validation: 25 guides / 100 products; every guide publicationStatus is draft; all product records have HTTP(S) sources and both US/UK search identifiers; no duplicate product names. 37 product records contain explicit regional/availability caveats. This is not a claim of complete manufacturer-level verification for every spec.
- CI #781 passed on old head `89edd10e` including axe accessibility on every catalogue route, Lighthouse desktop/mobile and representative templates, build and smoke checks, report generation/upload. Its artifact is retained until 3 Dec 2026. Current PR head `50ecc2ddd389e127fb65df0a7b9850b0b6af6ca6` has run #794 pending; wait for that exact head or a later final head before calling CI complete.
- PR #8 remains open/unmerged. No production deployment, publication, Pinterest or IndexNow action. Keep changed/deleted URL detection and durable IndexNow receipt log in deferred scope.


## 19 November 2026 — CI status correction
- Run #794 on `50ecc2ddd389e127fb65df0a7b9850b0b6af6ca6` was later observed as cancelled. Current PR head `9fa3deeb3eccf8c5c179ac9e02ed951eeb57baec` has no associated run in the commit-run lookup.
- CI #781 passed on historical SHA `89edd10e2ad3df3c5c923aceb1fb8805d0498685` only. Latest-head CI remains an open gate. Connected GitHub actions in this session do not expose workflow_dispatch; trigger/verify a quality run for the current head before closure.


## 19 November 2026 — owner-authorised guide release and indexing preparation

- Owner explicitly instructed to merge, approve and allow indexing for the full 25-guide catalogue; confirmed product-image policy: use exact-model images only where commercial-use rights are documented, otherwise keep the existing text-based product information card with no substitute image or empty placeholder. Product imagery is optional and not a launch blocker.
- PR #8 was squash-merged to `main` at `4a6b67a5c60f93bfeb58b5f792c08825a0ad1706`. Its latest-head CI #798 succeeded on head `174b332551f79f21281d509b565b2ec19ff5f331`.
- Live production verification after PR #8 merge: `/deployment.json` reported commit `4a6b67a5c60f93bfeb58b5f792c08825a0ad1706`, branch `main`, environment `production`; robots allows crawling; homepage robots meta is `index, follow`; sitemap index and child sitemap are live with 28 URLs (homepage, disclosure, guides hub and 25 guides).
- The IndexNow key file `/smartpickhub-20261119-7f3c9a2d4b6e8a1c.txt` is publicly reachable and matches the configured key.
- Release branch `release/approve-guides-indexing-20261119` sets all 25 guides to `editorialStatus: Approved for publication` and `publicationStatus: published`; the catalogue validator now enforces the valid status pairing rather than rejecting all approvals. Product cards retain their existing information when no legally cleared exact-model photo exists.
- A guarded workflow `.github/workflows/indexnow-after-production.yml` runs only after successful main-branch Astro quality CI, checks that Cloudflare serves the exact tested commit, then runs the existing IndexNow script. It does not claim Google indexing, and does not yet implement changed/deleted URL detection or durable send/receipt logging.
- No Pinterest RSS connection or Pin publication is included in this release. Do not infer permission to connect the feeds from indexing approval.
- Google Search Console property `https://smartpickhub.pages.dev/` was previously owner-verified, but its sitemap fetch issue remains unresolved. The OpenSEO SmartPickHub project currently has no connected Search Console account, and browser automation could not start because the TinyFish wallet balance is negative. No Google sitemap submission is claimed.
- Evidence scope remains proportionate and UK-first: 25/100 structural inventory and targeted high-risk corrections, not a claim that every specification or current Amazon listing has been independently re-fetched. Regional/compatibility caveats remain in product records; no hands-on testing, live prices, ratings, stock or direct ASIN claims are made.


## 19 November 2026 — final indexing target checkpoint

- PR #9 code/test result: CI #810 (run ID `44519855311`) passed on tested head `df6a5d20918c04be131ad3519dc7c2a0a0e0d353`. Distribution checks, smoke tests, accessibility, Lighthouse, and npm audit all completed successfully.
- Report: 25 guides / 100 products; 100 US + 100 UK affiliate URL-construction checks; 29 HTML pages passed smoke tests; axe 28/28 routes, zero violations and 27 incomplete contrast checks; five Lighthouse samples with Performance/Accessibility/Best Practices 100 and preview SEO 66–69; npm audit 0 vulnerabilities. Product-image audit 0 approved, 0 pending, 100 without photos; text-card fallback is the owner-approved policy.
- Read-only check found two live domains: InfinityFree WordPress `https://smartpickhub.infinityfree.me/` (robots permits crawling and references `/wp-sitemap.xml`) and Astro Pages.dev `https://smartpickhub.pages.dev/` (robots permits crawling, homepage index/follow, 28-URL sitemap). These are separate sites with different guide libraries.
- PR #9 remains open/unmerged because the permanent project brief names InfinityFree, while the Astro release and IndexNow workflow target Pages.dev. Do not merge or notify IndexNow until the owner confirms the canonical indexing target.
- InfinityFree `/sitemap_index.xml` is a 404; its robots file points to WordPress `/wp-sitemap.xml`. The latter XML could not be read by available fetchers, so do not claim its sitemap has been fetched/submitted.
- Google Search Console submission remains outstanding. The OpenSEO project has no connected Search Console account; TinyFish browser automation could not start because wallet balance is `-$0.47`. No Google indexing request or IndexNow notification has been confirmed.


## 19 November 2026 — authoritative continuation and hosting-scope correction
- Owner reaffirmed that the former InfinityFree hosting/domain is cancelled and completely outside SmartPickHub. This supersedes every earlier operational note suggesting preservation, monitoring, migration, redirects, imports, or fallback use of that property. Do not use or access it for project work.
- The approved hosting/domain family is Cloudflare Pages `pages.dev`: production `https://smartpickhub.pages.dev/`; isolated preview `https://smartpickhub-preview.pages.dev/`. GitHub remains source control; Astro remains the static-site framework.
- Owner-authorised release PR #9 was merged to `main` using expected head SHA `3d49b7d2e1c918b41c2fde101a684712ed1e6155`. Merge commit: `2619626e51e023a906876cebe5632bd84f97ef53`.
- PR #9 exact-head checks: Astro quality run #815 passed; Cloudflare Pages production-project branch preview and isolated preview both deployed successfully for commit `3d49b7d`. The separate Cloudflare Workers Builds check failed; it is not the Astro Pages deployment check and must not be described as a Pages failure.
- Main-branch quality run #816 for merge commit `2619626e` was queued at the latest check. Do not treat the merge commit as fully CI-verified until #816 completes successfully.
- Guarded IndexNow run is intentionally gated behind successful main-branch quality CI and Cloudflare serving the exact tested commit. It has not yet been confirmed submitted for merge commit `2619626e`; verify its workflow run and result before claiming notification.
- Current catalogue: 25 approved/published guides / 100 product records. Product images remain optional; use only exact-model images with documented commercial reuse rights, otherwise retain the existing text product card. No fabricated ASINs, direct listings, prices, ratings, availability or hands-on testing claims.
- RSS is generated from approved guides; Pinterest connection and Pin publishing remain out of scope for this release. Google Search Console sitemap submission remains outstanding. Changed/deleted URL detection and durable IndexNow send/receipt logging remain deferred.
- Next action: verify main CI #816 on the merge SHA, then verify the guarded IndexNow workflow and live Cloudflare Pages deployment for the same SHA; only after those checks update this status again.



## 19 November 2026 12:40 UTC — full production and SEO review
- Repository main is at `2fc29d32067a0b654b1f4e4a8133835002f45513`; live Cloudflare Pages deployment marker confirms the same commit. Production host is `https://smartpickhub.pages.dev/`; former InfinityFree/WordPress hosting and domain are cancelled and completely out of scope.
- Live robots allows crawling; sitemap index and child sitemap are readable; sitemap contains 28 URLs. IndexNow key file is publicly reachable and matches the configured key.
- Fresh OpenSEO audit `a9580b1b-cc76-4572-82a6-f6fe069a3448`: all 28/28 pages crawled, HTTP 200, indexable and in sitemap; no critical crawl issues. 25 informational recommendations remain (21 title tags longer than 60 characters; 4 meta descriptions longer than 160 characters). No title/H1 changes were made.
- Main catalogue remains 25 published/approved guides and 100 products. Every guide has four products; all records have manufacturer sources and US/UK Amazon marketplace search phrases; no duplicate product names. All 100 products intentionally have no product photo pending exact-model identity and documented commercial reuse rights.
- Five category RSS feeds are live and populated. Pinterest RSS connection and Pin publication remain unperformed.
- OpenSEO has 24 saved UK commercial/transactional keyword records with volume/KD/CPC estimates. No Google Search Console or GA4 accounts are currently connected to OpenSEO; Google verification meta is present, but GSC sitemap processing/submission remains unconfirmed.
- PR #7 is open but stale/diverged (3 commits ahead, 4 behind main); its lifecycle text still says the 25 guides are drafts and references the old IndexNow workflow. Do not merge as-is.
- PR #10 adds a safe IndexNow guard for exact production commit or verified documentation-only descendant. This addresses production advancing from release SHA `2619626e` to docs-only SHA `2fc29d3`; non-Markdown changes still require their own successful CI. PR #10 CI #820 pending at checkpoint.
- No IndexNow submission is claimed. No production content, product records, DNS, Cloudflare settings or Pinterest publishing changed during this review.
- Security advisory status: GitHub's GHSA-fc5q-39xc-vjpf / CVE-2026-112366 advisory was withdrawn on 18 November 2026 after the upstream maintainer disputed the vulnerability claim. Do not treat the previous 2 December waiver as an active advisory exception or change dependencies solely for this withdrawn notice; retain npm audit / CI as the dependency-security evidence.
- Next: verify PR #10 CI, merge after green checks, verify main CI/deployment, then confirm IndexNow result; connect GSC/GA4 and reconcile the stale PR #7 lifecycle documentation.


## 19 November 2026 13:03 UTC — IndexNow guard merged and production deployment confirmed
- PR #10 merged to `main`: `88f7f86d6083e2546f229d0ba4c6258df30dc62b`.
- PR-head CI run #825 passed on `a73e54640f5de070a717a4ec066c4d2a733cdad3` across build, catalogue, affiliate, intake dry-run, RSS, smoke, axe-core and Lighthouse checks.
- Live production deployment marker confirms `88f7f86d6083e2546f229d0ba4c6258df30dc62b`, branch main, production environment. Live robots and sitemap index were rechecked.
- The IndexNow exact-SHA deadlock fix is deployed. Post-merge notification acceptance remains unverified; do not claim submission until its workflow run/receipt is inspected.
- PR #7 remains stale and must not be merged as-is. Its lifecycle text says the 25 guides are drafts and references the superseded notifier. A corrected lifecycle document is being prepared on branch `docs/reconcile-search-discovery-lifecycle-20261119`.
- No production catalogue/content change, product re-import, Pinterest Pin, or paid service action was made.
- Next: confirm main CI and post-merge IndexNow outcome; review/CI the replacement lifecycle document; connect GSC/GA4 and investigate the known sitemap fetch issue.


## 19 November 2026 13:11 UTC — PR #11 and Pinterest RSS readiness
- PR #11 merged to main as `960c32597d7bdcb6119a7d8bcd657d0818e4b251`; its exact-head CI #827 passed. It is documentation-only.
- Current production marker remains `88f7f86d6083e2546f229d0ba4c6258df30dc62b`; no new code deployment is claimed for the docs merge.
- Historical owner instruction confirmed that Pinterest RSS feeds were intentionally not connected while the 25-guide approval/publication batch was incomplete. The correct order is complete/verify all 25 guides, connect every feed to its matching board, verify all five connections, then start Pinterest distribution.
- Live RSS verification confirms 5 feeds / 25 entries: Home Office & Ergonomics (5); Smart Home & Security (5); Kitchen & Home Tech (6); Travel & Tech Gear (6); Computing & Gaming (3). All five endpoints are live and populated.
- Feed URLs: `/rss/home-office.xml`, `/rss/smart-home.xml`, `/rss/kitchen-home-tech.xml`, `/rss/travel-tech.xml`, `/rss/computing-gaming.xml` on the production host.
- Pinterest remains unconnected: no board/feed mapping has been saved, no Pins created, and no Pins published. RSS availability does not mean Pinterest connection.
- Next: use an authenticated Pinterest session to inspect existing boards, connect each matching feed, verify all five, and only then commence distribution. Do not create duplicate boards or publish prematurely.


## 19 November 2026 13:24 UTC — owner confirms Pinterest RSS connections
- Owner explicitly confirmed that all five previously supplied RSS feed URLs were successfully connected to their corresponding Pinterest boards; record this as owner-confirmed, not independently verified through an authenticated Pinterest session.
- Feed mapping remains: Home Office & Ergonomics → `/rss/home-office.xml` (5 guides); Smart Home & Security → `/rss/smart-home.xml` (5); Kitchen & Home Tech → `/rss/kitchen-home-tech.xml` (6); Travel & Tech Gear → `/rss/travel-tech.xml` (6); Computing & Gaming → `/rss/computing-gaming.xml` (3). Total: 25 published guide entries.
- Do not repeat the connection steps or ask the owner to reconnect. Next verify the five saved mappings and inspect whether Pinterest automatically ingested/published Pins as a consequence of RSS connection. No additional Pin creation or distribution campaign is authorised by this confirmation alone; obtain separate approval before initiating any new publication.
- Preserve distinction: RSS feed endpoints and entries were independently checked live; board connections are owner-confirmed; Pinterest-side saved state and any resulting Pin ingestion/publication remain unverified.


## 19 November 2026 13:30 UTC — Pinterest automatic distribution goal clarified
- Owner clarified the intended outcome: Pinterest should publish Pins automatically from the five connected RSS feeds to their corresponding boards when new approved guide entries are added. Treat RSS-driven automatic publishing as the approved project goal, not a manual-only workflow.
- Existing feed inventory remains 5 feeds / 25 current guide entries. Owner confirmed all five feeds were connected to matching boards at 13:24 UTC; this connection is owner-confirmed but not independently inspected in Pinterest.
- Outstanding verification: inspect Pinterest's RSS automation settings and account activity to establish whether connections are active for automatic Pin creation/publication, whether the existing 25 feed items were ingested, and whether future new entries will auto-publish. Do not claim automation is active until verified.
- Pinterest authenticated browser access is not currently established in the available browser profile. A safe sign-in session is required for independent account-side verification. Do not ask the owner to share credentials in chat.
- No new manual Pins have been created by the assistant. Once Pinterest settings are verified, RSS-triggered automatic publishing of approved feed entries is within the owner's stated goal. Keep the feed restricted to approved/published guides; never feed drafts or unverified products.


## 19 November 2026 13:35 UTC — production discovery and SEO metadata checkpoint
- Live production `deployment.json` confirms Cloudflare Pages serves main commit `960c32597d7bdcb6119a7d8bcd657d0818e4b251` (generated 13:12:29 UTC). Robots allows crawling and points to the production sitemap index; sitemap index and all five board RSS feeds fetch successfully.
- The main-branch IndexNow notification workflow run #94 (GitHub run ID `44531574582`) completed successfully on commit `960c32597d7bdcb6119a7d8bcd657d0818e4b251`. Its log confirms: "IndexNow accepted notification for 28 URLs on smartpickhub.pages.dev." This is endpoint acceptance only, not a guarantee of crawling or search indexing.
- The duplicate/alternate "IndexNow after production release" run #10 was skipped; the successful #94 notification above is the verified submission receipt.
- OpenSEO audit `a9580b1b-cc76-4572-82a6-f6fe069a3448` remains the latest technical crawl: 28/28 pages crawled, HTTP 200/indexable/in sitemap, no critical issues; remaining issues are informational metadata length only (21 titles, 4 descriptions).
- PR #13 `https://github.com/ralabsi95-spec/smartpickhub/pull/13` prepares concise SEO metadata for all 25 guides and shorter descriptions for the four flagged pages. Full visible H1s, JSON-LD headlines, RSS titles and Pinterest cover text remain unchanged. Initial CI #833 exposed a missing optional TypeScript declaration for `availabilityNote`; the PR adds the explicit optional type and a fresh exact-head CI run is required. PR #13 is not merged or deployed.
- OpenSEO currently has no connected Google Search Console or GA4 accounts; no first-party impressions, clicks, organic sessions or conversion results can yet be read. Connection requires the owner to connect Google in the OpenSEO project integrations.
- Pinterest auto-publishing is the owner's approved objective. Feed XML includes RSS 2.0 title, description, claimed-domain link, and original 1000×1500 PNG covers via enclosure/media:content. The owner confirms the five feeds are connected; account-side saved settings and Pin ingestion remain to be verified through authenticated Pinterest access.


## 19 November 2026 13:54 UTC — future product intake and AI visibility planning
- Added `PRODUCT_INTAKE_AND_CATALOGUE_GROWTH.md` describing the verified current dry-run importer and the future gated workflow for candidate intake, identity/duplicate resolution, manufacturer evidence, editorial mapping, human approval, PR-based catalogue integration, release and indexing.
- Confirmed current importer supports CSV/JSON, brand/model/market/HTTPS source validation, candidate IDs, normalized-name matching, within-batch duplicate detection, unverified-ASIN warnings, JSON/CSV reports and non-mutating dry-run behavior. It does not write to the catalogue or publish. Existing 100 products remain untouched.
- Updated `SEARCH_DISCOVERY_INDEXING_LIFECYCLE.md` with current-state correction and explicit AI crawler distinctions: OAI-SearchBot for ChatGPT Search, GPTBot for possible model training, ChatGPT-User for user-triggered visits. Production wildcard robots policy currently permits all three by inheritance; no crawler policy was changed.
- OpenSEO AI visibility tracker is not configured. Cost estimate only (no prompts saved, no paid check started): 5 UK-English prompts across ChatGPT, Google AI Overviews and Gemini = 15 observations, 30 credits / $0.03 per weekly check, estimated $0.12/month (4 checks). One-off baseline would be 90 credits / $0.09. Do not activate recurring checks until owner approves the spend.
- PR #13 SEO metadata refinement passed exact-head CI run #835 on head `5744925b99965c1e1d95b5e399be22f210e1b8b2`; it is still unmerged and undeployed pending production-change approval.
- PR #12 documentation branch contains the refreshed lifecycle, Pinterest RSS mapping, product intake/growth specification and supersession notice for historical governance text. Latest CI run #837 is in progress on head `935aa7f5f797ef25df7e8a3329b142abe43806e2`; no merge until it succeeds.

## 19 November 2026 14:06 UTC — Pinterest owner confirmation, no-paid-services policy and documentation merge
- Owner confirms Pinterest RSS setup has now been activated. Treat the five matching RSS-to-board connections as owner-confirmed; do not repeat connection steps. Independent account-side verification is still unavailable because the saved TinyFish profile does not record a Pinterest sign-in and the owner reports no remaining TinyFish credit. No further TinyFish run or paid workaround is to be attempted.
- Pinterest automation objective remains RSS-driven automatic Pin creation/publication to the corresponding board when a new approved guide is added. The five production feeds remain the approved source set: home-office, smart-home, kitchen-home-tech, travel-tech and computing-gaming (25 current entries). Do not claim that historical Pins were ingested or that a new Pin was published unless Pinterest-side evidence becomes available.
- Owner explicitly set a no-subscription/no-paid-service rule until SmartPickHub demonstrates encouraging results. Do not activate OpenSEO AI visibility tracking, paid checks, recurring checks, TinyFish paid tasks, or any other paid service. Prefer existing free capabilities and native provider webmaster tools.
- PR #12 (documentation-only) passed exact-head CI run #838 on 320e773632e02c4424056e8c1896346b894ee445 and was merged as f5925324b0e95e62d22e331eba123fc4e71c16a0. It records Pinterest RSS status, AI crawler distinctions, future product intake workflow and the IndexNow receipt. No catalogue or guide content changed.
- PR #13 SEO metadata refinement remains open and unmerged. Exact-head CI run #835 passed on 5744925b99965c1e1d95b5e399be22f210e1b8b2, but it changes public page metadata; do not merge or deploy without explicit production-change approval.
- Google Search Console and GA4 still show no connected accounts in OpenSEO (accounts: [] for both). This is a measurement/connection gap, not evidence of zero traffic or zero indexing. Owner can connect Google later through the project's Integrations page at no OpenSEO check cost; no credentials should be shared in chat.
- Last verified IndexNow receipt remains main workflow run #94 accepting notification for 28 production URLs on smartpickhub.pages.dev; IndexNow targets Bing, Yandex, Seznam, Naver, Yep and other participating engines, not Google. Acceptance is not proof of crawling or indexing. Do not resubmit unchanged URLs.
- Production baseline previously verified at main commit 960c32597d7bdcb6119a7d8bcd657d0818e4b251; PR #12 is documentation-only and its merge does not alter site content. Current production deployment marker could not be independently re-read in this checkpoint.
- Next: keep monitoring free CI and search discovery; when the owner is ready, connect Search Console and GA4, then inspect actual Google indexing and organic metrics. For Bing and other IndexNow participants, use the accepted receipt plus native free webmaster tools where account access is available. Continue product intake engineering in a non-mutating branch; no catalogue write or publication without the existing approval gate.
## 19 November 2026 14:35 UTC — PR #14 merged; latest free crawl review
- PR #14 (documentation-only) passed exact-head CI run #840 on `cf2e7ce3bfb4d18edf6c7a86be9fbfb313d7eec7` (job `build-and-audit` success) and was merged to main as `6fac4764501dbbda27c1e8a746d7d389caf06669`. It updates only `MASTER_PROJECT.md` and `AGENT_HANDOFF.md`; no production content, catalogue or settings changed.
- Latest saved OpenSEO crawl was re-read using existing project data only (no paid AI visibility checks or new audit started): 28/28 URLs crawled; all 28 returned HTTP 200, are indexable and included in the sitemap. No critical crawl issues. Remaining report contains 21 informational long-title findings and 4 informational long-meta-description findings.
- PR #13 remains open/unmerged. Its exact-head CI #835 passed. It adds concise SEO title metadata for all 25 guides and trims four descriptions while preserving visible H1s, structured data and feed titles. This is a public metadata change; do not merge/deploy until explicit production-change approval.
- Google Search Console and GA4 are still not connected in OpenSEO (`accounts: []`). Existing research log records that the GSC property was manually verified, but Google reported 'Couldn't fetch' for sitemap files while the live URL Inspection test said the sitemap-index URL was available. This discrepancy requires first-party GSC access; do not infer that pages are unindexed.
- Pinterest RSS setup is owner-confirmed active for all five matching boards. Independent Pinterest account-side verification remains blocked by unavailable TinyFish credit and no Pinterest sign-in recorded in the saved profile. No paid workaround is permitted; do not repeat connection steps.
- No subscription or paid service is approved until the owner sees encouraging results. AI visibility tracking remains disabled; no paid checks or recurring schedules are running.
- The last verified IndexNow receipt remains main workflow run #94 accepting 28 production URLs. It is a notification receipt only, not proof of crawl or indexation. Do not resubmit unchanged URLs.
- Production deployment marker was not independently re-read in this session. PR #14 is documentation-only and its merge does not change public guide or product content.
- Next: keep PR #13 unmerged pending approval; preserve all 25 guides / 100 product records; continue non-mutating product-intake improvements and free technical checks. When the owner connects Google through OpenSEO integrations, inspect sitemap processing and representative URL index status, then measure impressions/clicks and GA4 organic sessions.

## 19 November 2026 14:45 UTC — PR #15 and PR #16 merged; intake hardening checkpoint
- PR #15 (documentation checkpoint) passed exact-head GitHub Actions run #842 (run ID `44545659427`): all 22 workflow steps completed successfully, including content/type checks, dry-run importer tests, catalogue validation, build, RSS checks, smoke tests, axe-core accessibility audit, Lighthouse desktop/mobile and report upload. Merged to `main` as `dc96075d70977c88906d50dceb5b0318a743beb5`.
- PR #16 (strict product-intake CSV parsing) passed exact-head run #843 (run ID `44545818755`): all 22 workflow steps completed successfully, including malformed CSV self-tests, isolated end-to-end dry-run tests, full build, accessibility and Lighthouse audits. Merged to `main` as `a79b1c412844dbe3b05a26cf1cbe4ce68f0e780d`.
- PR #16 hardens parser rejection of stray quotes in unquoted fields, trailing characters after a closing quote, unclosed quoted fields and rows with more values than declared headers. Valid quoted commas and escaped double quotes remain supported by the parser tests.
- Safety boundary unchanged: importer is still dry-run only. No catalogue mutation, product import, ASIN verification, affiliate-link generation, guide generation or publication was performed. Existing 25 guides / 100 product records remain the protected baseline.
- Main branch currently points to `a79b1c412844dbe3b05a26cf1cbe4ce68f0e780d`. The two merges did not edit guide text, product records, public metadata or crawler configuration. The current Cloudflare deployment marker was not independently re-verified after these merges; do not claim a live deployment SHA until checked.
- PR #13 remains a separate public SEO metadata change and must stay unmerged until explicit production-change approval, notwithstanding its passing CI.
- No paid services, TinyFish credits, OpenSEO AI visibility checks, subscriptions or recurring paid checks were started. Pinterest's five RSS-to-board connections remain owner-confirmed; actual Pinterest ingestion/publication remains unverified. GSC/GA4 are not connected; Bing Webmaster Tools account/ownership verification remains a free next step for the owner.
- Next: keep PR #13 gated; when owner is ready, verify Bing Webmaster Tools ownership and sitemap status using the free account, and connect GSC/GA4 to inspect first-party indexing and traffic. Continue engineering only in a branch/PR with dry-run defaults and exact-head CI. Never re-submit unchanged IndexNow URLs.


## 19 November 2026 14:54 UTC — PR #17 documentation checkpoint merged
- PR #17 (docs-only status and handoff checkpoint) passed exact-head CI run #846 (run ID `44547416370`): all workflow stages succeeded, including type/content checks, dry-run importer tests, catalogue validation, build, RSS and smoke checks, axe-core accessibility audit, Lighthouse desktop/mobile and report upload.
- PR #17 merged to `main` as `522f1eee26951f3034d9632399b324fb0bdb2a25`. GitHub main branch API confirms this exact SHA. The merge changes project documentation only.
- The PR #17 checkpoint accurately records PR #15 and PR #16 merges. This entry supersedes the earlier statement that PR #17's own CI was pending.
- No public guide/product content, SEO metadata, sitemap, robots policy, DNS or Cloudflare configuration was changed by PR #17. Production deployment marker remains unverified after the documentation merges; do not claim deployment of this SHA without first-party marker evidence.
- PR #13 remains open and unmerged pending explicit approval for its public SEO metadata changes. Existing 25 guides / 100 products remain unchanged. Product importer remains dry-run only.
- Next free discovery step: owner adds/verifies `https://smartpickhub.pages.dev/` in Bing Webmaster Tools (prefer DNS TXT verification through Cloudflare, but do not change DNS without explicit approval); then inspect sitemap and IndexNow activity. Google Search Console/GA4 connection remains outstanding. No paid tools or TinyFish activity.


## 19 November 2026 15:42 UTC — PR #19 SEO metadata CI completed; production approval still pending
- Rebased the earlier SEO metadata refinement onto the then-current `main` in PR #19: https://github.com/ralabsi95-spec/smartpickhub/pull/19. PR head is `9531d5e639e0ee4e7b5b77870751d7de43730f35`; base is `da5380c4648cceda814a0ac1b8f91788adfb7ce7`.
- Exact-head GitHub Actions run ID `44554472134` completed with conclusion `success` on 19 November 2026. All stages passed: locked dependency install/audit, Astro type/content checks, importer dry-run and isolated E2E tests, catalogue/affiliate destination validation, static build, RSS validation, generated-page/SEO/JSON-LD/affiliate smoke tests, axe-core across catalogue routes, Lighthouse desktop/mobile and representative templates, consolidated report generation and upload.
- PR #19 changes only `src/data/products.json` and `src/pages/guides/[slug].astro`: 25 unique SEO titles (30–49 characters), four shortened SEO descriptions (maximum 150 characters), and HTML metadata fallbacks to existing guide title/summary. Existing visible H1 headings and the availabilityNote template typing are preserved. Removing the SEO fields from the PR catalogue makes it byte-equivalent in data structure to the current main catalogue; no product identities or product content were otherwise altered.
- **PR #19 remains OPEN and UNMERGED.** CI success is not publication approval. The owner has not yet given explicit approval in this checkpoint to change public page metadata. Do not merge, deploy or claim the metadata is live until that approval is explicit.
- PR #13 is the older, non-rebased SEO metadata proposal and is not the current review target. PR #19 is the current rebased proposal. Neither is merged.
- Existing 25 guides / 100 product records remain the protected catalogue baseline. No product import, catalogue mutation, affiliate destination change, guide body/H1 change, sitemap/robots/DNS/Cloudflare setting change or paid service was performed in this session. Cloudflare deployment marker and live production metadata were not independently verified.
- Next: retain PR #19 pending explicit production metadata approval. In parallel, continue free first-party indexing setup: owner verifies the site in Bing Webmaster Tools and connects Google Search Console/GA4; do not change DNS or request credentials in chat. No paid tools, TinyFish credits or recurring checks.


## 19 November 2026 16:00 UTC — PR #19 production deployment and commercial-measurement checkpoint
- Owner explicitly approved PR #19 at 15:48:45 UTC. PR #19 was merged at 15:52:08 UTC as merge commit `ed52a5ece4c1e0b088bea83e71dff5c072be90dd`. Cloudflare Pages production check for this exact SHA completed successfully (`Deployed successfully`; deployment ID `26dde362-ebce-4641-9678-8b2d4f8ca141`). The isolated preview deployment also completed successfully (deployment ID `dd5b7fc4-1c2f-40e5-a769-dbea0865ecdc`). This confirms the Pages deployment, not Google/Bing indexing.
- PR #19 scope: 25 concise, unique guide SEO titles and four shortened meta descriptions; visible H1 headings, guide copy, product identities, affiliate destinations, sitemap/robots and catalogue count were not changed. Existing 25 guides / 100 product records remain the protected baseline.
- Main push workflow run #853 (ID `44559641852`) had a failed audit job because the Lighthouse invocation's `npx` dependency resolution returned `ETARGET` for `@sentry/bundler-plugins@11.15.0`. Astro type/content checks, importer dry-run tests, catalogue/affiliate validation, keyword generation, static build, RSS validation, smoke tests and axe-core audit all passed in that run; Lighthouse did not run and the consolidated report was incomplete. The failed job was retried as attempt 2 and completed successfully; all 22 workflow steps passed, including both Lighthouse stages and consolidated report generation. The initial ETARGET was transient dependency resolution, not a source-code or Pages deployment failure.
- Commercial review of the eight Tier-1 guides found four products per guide; all 32 product entries have a manufacturer source and source note, best-for guidance, pros/cons, and UK/US marketplace search identifiers. The guide template already contains a quick comparison, purchase checklist, product detail sections and explicit affiliate link labels. No duplicate content rebuild is needed. Affiliate destinations are Amazon marketplace search URLs unless a verified ASIN is supplied; do not describe them as direct product links.
- Measurement gap remains: `src/layouts/Layout.astro` has no GA4/gtag integration and the product link markup has no outbound-click event tracking. No GA4 Measurement ID has been supplied/verified; do not add analytics code until the owner provides the ID and the consent/privacy approach is settled. Track `amazon_outbound_click` with guide, product, market and link placement only after that prerequisite. Distinguish onsite outbound events from Amazon Associates click/order reports.
- Google Search Console and GA4 first-party reporting remain unconnected to the assistant; Bing Webmaster Tools ownership/status is not confirmed. Search-volume/CPC/keyword-difficulty and actual conversion metrics remain unknown. Tier-1 phrase priorities are hypotheses, not measured winners.
- Five Pinterest RSS-to-board connections remain owner-confirmed; actual Pin ingestion/publication is still unverified. Do not re-submit unchanged IndexNow URLs.
- No product import, catalogue mutation, product-image addition, public guide copy change, DNS change, paid subscription, TinyFish credit purchase or paid SEO check was performed. Continue with free tools only. No passwords or 2FA codes should be requested in chat.
- Next: verify retry attempt 2 for run #853; then continue with owner-side GA4/GSC connection and consent approach. After measurement is available, implement and validate outbound click events in a branch/PR with exact-head CI. Prioritise existing Tier-1 guides; do not create near-duplicate pages.


## 19 November 2026 16:03 UTC — PR #19 audit retry passed
- GitHub Actions run #853 (ID `44559641852`) attempt 2 completed with `success`. All 22 steps passed, including both Lighthouse audits, axe-core, the consolidated JSON report and artifact upload. The initial attempt's `ETARGET` during Lighthouse `npx` resolution did not recur. The production Pages deployment for PR #19 remains confirmed successful.


## 19 November 2026 16:44 UTC — Free SERP and production-verification checkpoint
- Re-read both project records and compared `main` with commit `b28e67a5529576011c8705330ca2f3f95792bdcc`; GitHub reports identical refs (0 ahead / 0 behind). The main push workflow for this commit was already verified successful, with all audit stages passing.
- Attempted independent public reads of the production homepage, `robots.txt` and sitemap-index URL through the available web reader. All three requests returned tool-level “not accessible/internal error” responses. This is **not** evidence that the site is down; it means production HTTP/deployment status for the post-PR #21 main commit remains unverified here. No Cloudflare deployment connector is available in this session. Do not claim the PR #21 merge SHA is live until the Cloudflare Pages deployment record confirms it.
- Conducted a small, qualitative UK SERP sample for commercial queries in air fryers, robot vacuum/mop and dash cams. Current visible competitors emphasize exact UK model identifiers, decision-led “best for” labels, quick comparison tables, dated retailer/model checks, practical trade-offs and feature-specific advice. Examples reviewed: BBC Good Food and Which? on dual-zone air fryers; current specialist robot-vacuum guides on mop lift, dock automation and threshold clearance; dash-cam guides on true front/rear resolution, night recording, parking mode and storage. These are qualitative SERP observations only—not measured search volumes, rankings, difficulty, traffic or conversion evidence.
- Strategic implication: retain the existing 25 guides / 100 products and do not create near-duplicate pages. Prioritise improving existing Tier-1 guide decision usefulness and model-specific differentiation, but verify every current UK SKU/specification and avoid unsubstantiated hands-on/testing claims. Keep the four-product-per-guide baseline until actual evidence justifies expansion.
- MerchantWords public result for the UK query “robot vacuum cleaner with mop” displayed an estimated 8,500 search volume and 8,800 / 9,300 recent averages for a related phrase; treat this as a third-party vendor estimate, not Google Search Console data, not a confirmed volume for SmartPickHub, and not a reason to claim keyword opportunity without further validation.
- GSC, GA4, Bing Webmaster Tools, keyword performance, onsite Amazon outbound-click events and Amazon Associates conversion reports remain unconnected/unavailable for this checkpoint. No analytics code was added because no verified GA4 Measurement ID or consent/privacy decision is on record.
- No public content, product catalogue, affiliate URL, robots/sitemap, DNS, Cloudflare setting or Pinterest configuration was changed. No paid tool, subscription or TinyFish credit was used. Pinterest feed connections remain owner-confirmed; actual Pin ingestion remains unverified.
- Next actionable owner step: connect the existing site property to Google Search Console and create/identify a GA4 web stream, then provide only the Measurement ID (never credentials/2FA) and confirm the consent approach. After that, add `amazon_outbound_click` event tracking in a reviewed PR and use GSC query/click data to prioritize updates.


## 19 November 2026 — AI search visibility research and handoff
- Added `AI_SEARCH_VISIBILITY_PLAN.md` as a documentation-only strategy covering ChatGPT Search, Google AI Overviews/AI Mode and Gemini, Bing/Copilot, Perplexity, and Claude Search. The plan is grounded in current official provider guidance and keeps crawl/search access distinct from model-training permissions.
- Verified source-level crawler baseline: production `src/pages/robots.txt.js` emits `User-agent: * / Allow: /` plus sitemap index; preview emits `Disallow: /`. Therefore OpenAI OAI-SearchBot, PerplexityBot, Claude-SearchBot, Bingbot and other named agents inherit access unless a WAF or provider-specific rule blocks them. This is robots policy only, not proof of actual crawler fetches. Current wildcard also permits training crawlers such as GPTBot and ClaudeBot; do not change training permissions without explicit owner decision.
- Reviewed current guide implementation: semantic Article structure, Article/BreadcrumbList/ItemList JSON-LD, comparison table, buyer checklist, product sections, manufacturer source links, regional Amazon links, paid-link disclosures and no-hands-on-testing caveat are already present. No new pages or catalogue records are needed.
- AI-search content priority: original, useful buyer decisions; exact regional model identity; evidence-linked specifications; visible trade-offs; genuine update dates; clear structure. Avoid mass prompt pages, synthetic experience, fake mentions, unnecessary FAQ schema, and claiming `llms.txt` boosts Google. Google says ordinary SEO and helpful original content remain the foundation; Bing AI Performance provides citations/grounding query data but not traffic/clicks.
- Microsoft announced separate AI Training and AI Grounding controls on 30 October 2026; new preferences begin being honored from 1 February 2027 as pages are crawled. Current site code contains no NoArchive/NoCache directive; no immediate change is required. Recheck provider docs before that date.
- PR #22 passed exact-head CI run #858 (all 23 job steps success) and was merged as `b211f1df1e2f6a677ade31ba9b7e3ccb649c3bc9`. Main matches this SHA. Cloudflare production deployment for the merge SHA remains unverified.
- No public page, catalogue, affiliate links, crawler settings, WAF, DNS, analytics or Pinterest configuration was changed. No paid service or TinyFish credit used. GSC/GA4/Bing account connections and the owner's model-training preference remain pending for a later desktop session.
- Next: exact-head CI for the AI-search plan PR; then continue a non-public, evidence-led Tier-1 guide gap review. Once the owner is back at a computer, connect GSC/GA4/Bing and decide training-vs-search preferences before any crawler policy changes.


## 19 November 2026 — Product discovery, buyer-intent and million-record scale planning

- Reviewed current OpenSEO SmartPickHub project context, all 24 saved UK keywords, monthly trends, five existing buyer-query SERPs and two new product-category seeds. No previous keyword list was recreated or duplicated.
- Early existing-guide opportunities: best cordless vacuum cleaner (27,100 estimated monthly searches, KD 8, commercial); front/rear dash cam UK (2,400, KD 9, commercial); robot vacuum/mop UK (1,300, KD 9, commercial); small air fryer UK (1,000, KD 8, commercial).
- New category candidates: best dehumidifier UK (9,900, KD 15, commercial; compact variant 720/KD 4) and best heated clothes airer (3,600, commercial; KD 0 reported). Both require exact model/source/availability and SERP validation before a guide is proposed. Monthly data shows autumn seasonality and year-on-year declines in some broad terms; do not call these guaranteed rising trends.
- UK SERPs showed AI Overview and People Also Ask modules for sampled categories, plus popular-product modules. This records SERP features, not SmartPickHub AI citations.
- AI visibility tracker is not configured. A proposed 8-prompt × 4-engine UK weekly baseline costs an estimated 64 OpenSEO credits (about US$0.064 per weekly run; about US$0.256 per four-run month). Current balance 28 credits; no tracker/schedule activated.
- OpenSEO project currently has no connected GSC or GA4 account. The GSC property was previously manually verified, but project connector and sitemap diagnostics remain outstanding.
- Reviewed current static Astro output, 100-record JSON catalogue, dry-run CSV/JSON importer (20 MB / 100,000-row limits), and synthetic keyword universe generator. These are MVP foundations, not a million-record platform.
- New scale plan document defines opportunity scoring, product/evidence/image lifecycle, AI/search visibility, PostgreSQL/queue/object-storage/edge-delivery target, sitemap sharding, analytics and staged gates. No production data, product, page, image, dependency or hosting setting was changed.


## 19 November 2026 19:12 UTC — Approved improvement merges and US research continuation
- Owner instructed: continue independently and merge improvements that materially improve SmartPickHub. This is current approval for reviewed, quality-checked improvements; it does not authorize paid services, subscriptions, credentials, DNS/WAF/robots changes, or speculative product/page publication.
- Merged PR #24 as `aa51352835a6dafe38e94e65c4be6dbbe1c187ec`: Garmin X210/X310 manufacturer source corrections. The X210/X310 sourceNote links were also corrected to Garmin's official comparison page; the actual X110 record retains its X110 URL. Exact-head build-and-audit and both Pages deployments passed.
- Merged PR #25 as `d0cfd9405f05bc18d881c4dc033a18af3321ad9c`: public How We Research transparency page and navigation/homepage links. Exact-head build-and-audit and both Pages deployments passed.
- Merged PR #28 as `b8bb2bafbd1e68d7162c35aea47ef0f5a9860246`: million-record product discovery/scale plan, UK category research notes, and safe skip guard when GEMINI_API_KEY is absent. Exact-head build-and-audit and Pages deployments passed.
- Merged PR #29 as `d623268d91f893f06510d68b85ee55c39ea0aec2`: buyer-intent map for all existing 25 guides. Exact-head build-and-audit and Pages deployments passed.
- In these PRs, the separate legacy Workers build check remained failed while the actual Cloudflare Pages production and preview deployment checks passed. This is the already-known separate Workers configuration, not a new Pages outage; do not reopen it as a blocker.
- PR #30's documentation content remains useful, but its original branch conflicted after the above merges because it edited the same project handoff files. Do not force-merge it. A clean replacement branch was created from current main to carry forward the US/global trend plan and fresh status update.
- No new products, ASINs, prices, product images, affiliate links, paid keyword research, paid AI visibility, scheduled automations, DNS/WAF/robots changes or unreviewed product pages were added. Current last-known OpenSEO credit balance remains 28, below approximate 54 credits per seed.
- Current production/main baseline before this documentation-only continuation: `d623268d91f893f06510d68b85ee55c39ea0aec2`. Confirm subsequent Pages deployment check for the merged content before calling the new main SHA live.


## 19 November 2026 20:05 UTC — PR #31 merged; continuity checkpoint
- PR #31, `Carry forward US market and global trend research plan`, was merged by squash after reviewing its four-file scope (AGENT_HANDOFF.md, MASTER_PROJECT.md, README.md, and the new US_GLOBAL_TREND_PREPAREDNESS_PLAN.md). Merge commit: `8f6a95a328c7d131e94b7de0de6f0bf4702c4dae`. Subsequent documentation-only continuity commits updated MASTER_PROJECT and AGENT_HANDOFF; latest verified `main` is `27ed4cdb8918c6bb23ea4f829ef97a92a04f6449`. PR #31 is closed/merged.
- Exact-head PR validation for `45cfa74aadbc983e7bae872b3d2d9d908d2de9ef`: GitHub Actions run `44596709375` completed successfully. The build-and-audit job passed, including locked dependency install/audit capture, Astro type/content checks, importer dry-run and isolated E2E tests, catalogue/affiliate validation, static build, Pinterest RSS checks, generated-page/SEO/JSON-LD/affiliate smoke tests, axe-core accessibility audit, Lighthouse desktop/mobile and representative templates, consolidated report and artifact upload.
- On that same PR head, Cloudflare Pages production and preview checks both completed successfully. The separate legacy Workers build check failed; this is the known distinct Workers check, not a failed Pages deployment and not a reason to reopen the old issue.
- After merge, the first main-push checks for `8f6a95a328c7d131e94b7de0de6f0bf4702c4dae` had started. Two documentation-only continuity commits followed (`b142df4faef7d0318e432e0ac37074311b4a36f3`, then `27ed4cdb8918c6bb23ea4f829ef97a92a04f6449`). At the latest read, the Pages production check for the latest `main` SHA was still in progress; no completed main-SHA deployment confirmation was available. Preview post-merge status was not visible.
- PR #31 added a 223-line research/implementation plan only; no products, guide copy, page metadata, images, affiliate links, analytics, crawler rules, DNS/WAF settings or production configuration were changed. The plan keeps UK as primary and US as a parallel market; treats trends as hypotheses until validated; frames preparedness as civil resilience, not fear/war marketing; and defines a gated detect→verify→classify→SERP/evidence→product/variant verification→draft→QA→owner approval→publish workflow.
- PR #30's original conflicting branch remains superseded; do not retry or force-merge it. PR #31 is the clean replacement and is now merged. PRs #26/#27 remain stale documentation checkpoints, not merge candidates.
- Current strategic baseline remains 25 guides / 100 product records. No new catalogue entries were created. UK marketplace search destinations are not direct verified ASIN links. Product images remain optional and must have documented commercial reuse rights; retain current text cards where no suitable licensed image exists.
- No paid OpenSEO keyword batch, AI visibility check, TinyFish task, subscription, recurring paid automation, or paid service was started. Last-known OpenSEO balance is 28 credits; approximate research cost is 54 credits per seed. Do not spend credits without explicit approval.
- Next: poll main-SHA checks/deployment for `8f6a95a328c7d131e94b7de0de6f0bf4702c4dae`; then continue free, non-mutating official-source research for emergency radios/backup power and evidence-led updates to existing Tier-1 guides. Do not add products/pages or publish content without the existing evidence and owner-approval gates.


## 19 November 2026 20:24 UTC — Main CI and deployment verified; handoff refreshed
- Rechecked GitHub main ref and latest commit `ddf8f636fb8493ba6a6d087d2c1864e9bbfd3e00`. PR #31 remains merged/closed; its squash merge SHA is `8f6a95a328c7d131e94b7de0de6f0bf4702c4dae`.
- Exact-main build-and-audit run `44604477800` completed successfully on `ddf8f636fb8493ba6a6d087d2c1864e9bbfd3e00`.
- Exact-main Cloudflare Pages production and preview checks completed successfully. The separate Workers check also completed successfully on this SHA; earlier failed Workers results belong to older commits and should not be represented as the current state.
- IndexNow notification-related checks on this SHA were skipped/conditional; no new IndexNow accepted URL batch was confirmed. Do not claim a new submission.
- No application/catalogue/public content change occurred in this verification. Existing 25 guides / 100 products remain protected. PR #31 is a research plan, not a product/page release.
- Updated `AGENT_HANDOFF.md` to put this verified state first and to direct future agents to re-check current main/checks. The handoff update creates a new docs-only main commit; its own deployment status must be checked separately. No paid service, keyword credit, subscription or TinyFish task was used.
- Next: verify the post-handoff commit checks, then continue free official-source research for emergency radios/backup power and evidence-led improvement opportunities within existing Tier-1 guides. Preserve all product/page approval gates.


## 19 November 2026 20:30 UTC — Free radio and backup-power source validation (research branch)
- Created non-production branch `research/radio-power-source-validation-20261119` from main `b4f3ad1b7c405d0aeb8940e5c7895c25c272d6eb` after confirming PR #31 merge and exact-main CI/Pages checks on that base.
- Added an evidence snapshot to `US_GLOBAL_TREND_PREPAREDNESS_PLAN.md` covering UK radio candidates Roberts SolarDAB 99 and Sangean MMR-88 DAB+, US candidate Midland ER310PRO, and preliminary UK portable-power candidate EcoFlow RIVER 2. Each entry distinguishes manufacturer-stated specifications from unresolved retail/variant/ASIN/availability checks.
- Key regional safeguard: NOAA Weather Radio is a US-specific alert system and must not be promoted as a UK emergency-radio feature. UK screening should prioritise FM/DAB+ compatibility; US NOAA models must be assessed against FEMA guidance and the exact US SKU.
- The official UK Government Be Ready and British Red Cross guidance support practical 72-hour household preparedness; FEMA's checklist supports a US emergency kit and NOAA-capable radio. This evidence supports civil resilience messaging, not fear/war messaging.
- EcoFlow UK search snapshot showed RIVER 2 sold out; its £ price/availability is volatile and must not be published. The Sangean MMR-88 DAB+ official page lists 850 mAh and 8-hour stated playtime; its 5V/0.3A USB output means it should not be positioned as a substantial phone power bank.
- **No catalogue or production change:** no products, ASINs, affiliate links, prices, ratings, images or guide pages were added or changed. This is a research-only appendix and remains subject to exact-head CI and PR review.
- Next: complete build/audit and Pages checks on this branch; inspect official manufacturer evidence for any additional UK/US candidates only if it materially improves comparison coverage. Merge documentation only if checks pass; keep all product intake gates intact.


## 23 November 2026 — Product comparison structured-data correction (owner-approved)
- Owner approved a review-only fix after Google Search Console's live test for `/guides/air-fryers-us-uk/` found eight invalid Product items: four products each appeared twice, with the critical issue that `offers`, `review` or `aggregateRating` was missing. The same live test confirmed the page can be indexed and one BreadcrumbList was valid.
- Root cause in `src/pages/guides/[slug].astro`: the ItemList was nested as Article.mainEntity and also emitted separately in `@graph`; its entries used Product despite the catalogue deliberately containing no verified offers, reviews or aggregate ratings.
- Proposed correction: emit one graph-level ItemList with a stable `@id`, reference it from Article.mainEntity, and use descriptive Thing items for editorial comparison entries. Preserve all product names/descriptions, visible content, catalogue records, images, affiliate URLs/CTAs and BreadcrumbList.
- Add regression checks in `scripts/smoke-test.mjs` for exactly one ItemList, Article.mainEntity @id linkage, Thing entries, and absence of Product rich-result entities on editorial comparison guides.
- Add mandatory future-product standard in `PRODUCT_STRUCTURED_DATA_POLICY.md`, linked from README and PRODUCT_INGESTION_PLAYBOOK.md. No invented offers, prices, reviews, ratings, seller or stock. Product markup only for genuine individual product pages with current, visible, market-specific evidence and Google's current required fields.
- Branch: `fix/product-comparison-jsonld-policy-20261123`, based on main `26636d4359508b9af30eec498a22ffc005a81a72`. No merge or production deployment authorized. GitHub Actions allowance was last recorded as exhausted through the current billing cycle; PR creation would trigger the pull_request quality workflow. Hold PR opening until quota availability is verified, then run exact-head CI before review. This is a safety hold, not a completed CI result.


## 23 November 2026 — GitHub Actions quota-aware QA cadence
- Owner approved a quota-aware testing policy: avoid repeated full audits for harmless documentation-only updates; run essential checks on relevant code/content changes; reserve axe-core and Lighthouse plus the full pipeline for a weekly scheduled run or deliberate manual comprehensive run.
- Updated `.github/workflows/build-check.yml`: only main pushes and main-targeted PRs trigger automatically; Markdown/docs-only changes are ignored; concurrent obsolete runs are cancelled; core type/content, importer, catalogue/affiliate, build, distribution and smoke checks remain on relevant PR/main changes; Chromium, full-route axe and Lighthouse are scheduled/manual comprehensive checks.
- Weekly comprehensive schedule: Sundays at 03:00 UTC. Manual workflow dispatch also performs the comprehensive suite. No change to product/page release approvals or deployment controls.
- This reduces Actions minutes while retaining fast safety gates for real code/content changes. Security/dependency/schema/template changes must still receive the full suite before merge; if the quota is unavailable, wait for reset or use an approved external/local test route rather than bypassing validation.


## 23 November 2026 06:00 UTC — PR #35 merged, production deployment verified
- Owner approved merge and production deployment after reviewing Google Search Console live-test screenshots showing eight invalid Product items on `/guides/air-fryers-us-uk/` (four products duplicated; missing `offers`, `review` or `aggregateRating`).
- PR #35, `Fix comparison JSON-LD and introduce quota-aware QA cadence`, merged successfully. Merge commit: `03abb338693f29de1cca36a8f92ceec28aa4cf9a`. PR: https://github.com/ralabsi95-spec/smartpickhub/pull/35
- Exact merge-SHA GitHub Actions `build-and-audit` completed successfully (run `45120840750`; job `137513993376`). Cloudflare Pages production deployment, isolated preview deployment and Workers Builds check all completed successfully for the merge SHA. Production deployment: https://dash.cloudflare.com/?to=/511292ff40ac0ed9d35373ffdefd2dd5/pages/view/smartpickhub/a0aaec62-c67c-4eca-b92b-35104d8ddb46
- Live production fetch of `https://smartpickhub.pages.dev/guides/air-fryers-us-uk/` succeeded after deployment. Confirmed canonical URL is self-referencing, page metadata is `index, follow`, title/description are present, and the page content and four-product comparison remain visible. The fetch extractor strips scripts, so this check does not independently inspect the deployed JSON-LD script body; the exact-SHA smoke tests are the evidence for the graph correction. Do not claim a fresh Google Search Console live test has been run.
- Code correction: one graph-level ItemList with stable `@id`, Article.mainEntity reference by `@id`, and descriptive `Thing` comparison entries instead of ineligible Product rich-result entities. Regression smoke tests enforce one ItemList, correct linkage and Thing entries.
- Added `PRODUCT_STRUCTURED_DATA_POLICY.md` as the mandatory standard for future product data: no fabricated offers, reviews, aggregate ratings, prices, seller or stock; market-specific, visible, current evidence is required before eligible Product markup.
- Quota-aware CI is now active: core checks on relevant PR/main code changes; docs-only Markdown changes ignored; axe/Lighthouse comprehensive checks weekly Sundays 03:00 UTC or deliberate manual dispatch. No full comprehensive run was launched for this release.
- Preserved all catalogue records (25 guides / 100 products), visible product content, Amazon US/UK links and tracking IDs, CTAs, sitemap, crawler settings and analytics configuration. No product import, new page, content rewrite, paid service or analytics change.
- IndexNow notification workflow run `45120919978` was still in progress at the time of this entry; a separate post-production notification run `45120920054` was skipped. Do not claim an IndexNow submission/acceptance until the former finishes with a verified result.
- Outstanding: rerun the Google Search Console live test on the production URL to confirm Google now sees no invalid Product items; this is a Google-side validation, distinct from successful code/deployment checks. Continue the previously agreed index-status monitoring through 15 December 2026; do not repeatedly request indexing.


## 23 November 2026 06:10 UTC — Live indexability audit of all sitemap URLs
- Read live `sitemap-index.xml` and its child `sitemap-0.xml`: 29 public URLs total, comprising 25 buying guides plus homepage, guide library, affiliate disclosure and How We Research.
- Read live `robots.txt`: wildcard user-agent is allowed and sitemap-index is declared.
- Audited all 25 guide page heads in read-only batches. Result: 25/25 returned successfully; each has a unique self-referencing canonical matching its live URL, `robots=index, follow, max-image-preview:large`, a non-empty title and meta description, and Open Graph image metadata. All titles were <=60 characters and descriptions <=160 characters in this captured set.
- Audited the four non-guide sitemap pages: homepage, `/guides/`, `/affiliate-disclosure/` and `/how-we-research/`. All four returned with self-referencing canonical, `index, follow`, title and meta description. The extractor did not detect OG image metadata on these four pages; this is a social-sharing enhancement opportunity, not a robots/canonical/indexability blocker. No change made.
- Live JSON-LD script extraction was attempted but the public-page extraction tool strips script content. Therefore no claim is made that every live script body was independently parsed. The merged-SHA `build-and-audit` run #45120840750 passed; repository smoke test iterates generated HTML pages and validates robots/noindex, sitemap/robots, canonical, internal links, and for every guide: Article, BreadcrumbList/ItemList, exactly one ItemList, Thing entries, no Product rich-result entities, correct Article.mainEntity @id, product count, image metadata, and both Amazon markets/tracking IDs/rel attributes.
- GSC screenshot supplied by owner on 23 November shows the live URL test for `/guides/air-fryers-us-uk/` now reports URL available to Google, page can be indexed and one valid Breadcrumb item; no Product error cards are visible in that screenshot. This is one page's live test, not evidence that all 25 URLs are indexed.
- No site code, content, catalogue, affiliate links, sitemap, crawler rules or deployment settings were changed during this audit. This entry is documentation only.
- Next: use Search Console Pages/Indexing report to check actual indexed/not-indexed status across all 29 URLs; use URL Inspection live test only for anomalies or priority pages. Do not repeatedly request indexing. Optional future task: add deliberate Open Graph image metadata to the four non-guide pages if social preview consistency is approved.


## 23 November 2026 06:13 UTC — Search Console URL Inspection and performance baseline
- Confirmed OpenSEO project is bound to the verified Search Console property `https://smartpickhub.pages.dev/` with siteOwner permission. A legacy InfinityFree property is also visible in the Google account but is not selected and remains outside the project; do not use it.
- Queried URL Inspection for all 25 sitemap guide URLs and the four other sitemap pages (homepage, `/guides/`, `/affiliate-disclosure/`, `/how-we-research/`): 28 of 29 returned `coverageState: URL is unknown to Google`, with indexing/robots/page-fetch states unspecified. The homepage alone returned `Submitted and indexed`, robots allowed, fetch successful, mobile crawl, and matching Google/user canonical. This is the first actual GSC index-status snapshot; it supersedes any inference that all pages may already be indexed. Do not describe the 28 unknown URLs as blocked or technically noindex; live metadata audit showed index-follow and self-canonicals.
- Search Console Web performance, final data 2026-10-24 through 2026-11-20, grouped by page: one row only (homepage), 0 clicks, 3 impressions, CTR 0%, average position 88.3. No guide page appeared in this final 28-day page report.
- Interpretation: technical crawl/index eligibility is healthy, but Google has not yet surfaced index-status records for the 28 other sitemap URLs in this inspection snapshot. The supplied live test for the air-fryers page confirms it can be indexed, not that it has been indexed.
- Respect the owner's existing decision: no mass URL inspection requests, no repeated indexing requests, and no sitemap/Astro/robots changes before the agreed 15 December 2026 review checkpoint. Continue passive monitoring; on/after 15 Dec, compare URL Inspection and Pages report again and only then decide whether targeted escalation is justified.
- No website code/content/affiliate/catalogue changes made from this GSC review. Search Console read-only queries only.


## 23 November 2026 06:32 UTC — Second GSC live-test evidence and indexing decision reaffirmed
- Owner supplied a Google Search Console URL Inspection screenshot for `/guides/4k-usb-c-monitors-home-office-us-uk/` (tested 23 Nov 2026, 9:30 AM Jordan local time / 06:30 UTC). It reports **URL is available to Google**, **Page can be indexed**, and **one valid Breadcrumbs item**. No Product rich-result error card is visible in the screenshot.
- Together with the earlier owner-supplied live-test screenshot for `/guides/air-fryers-us-uk/`, this gives two priority-guide live tests with positive crawl/index eligibility and valid Breadcrumbs. These are live-test results only; neither proves that Google has indexed the guide. The actual indexed/unknown status remains the URL Inspection indexing report baseline recorded above.
- The owner asked whether to request indexing for the five most important guides. Recommendation given: do not submit requests now; preserve the previously agreed passive-monitoring checkpoint through 15 December 2026. No Request Indexing action was taken, no URL was submitted, and no sitemap/Astro/robots/site change was made.
- Decision remains: no repeated or mass indexing requests before/on 15 Dec; review GSC Pages and actual URL Inspection status on or after 15 Dec, then decide whether a small, evidence-based targeted request is warranted. Any earlier exception requires the owner's explicit approval.
- Next action: on/after 15 Dec, compare actual indexing status for the 29 sitemap URLs, prioritise commercial guides based on evidence, and distinguish "URL is available to Google" from "Submitted and indexed"/actual indexed state.


## 23 November 2026 07:05 UTC — Pinterest, other search engines and AI visibility review
- Pinterest Metricool brand `SmartPickHub_Guides` (ID `7901675`) is connected with timezone `Asia/Amman`. Five production RSS feeds were re-fetched successfully; their live entries total 25 (5/5/6/6/3) and the source generator emits RSS 2.0 image enclosures/media content with original 1000×1500 vertical covers.
- Metricool scheduled-post query for 23 Nov 2026–28 Feb 2027 returned no scheduled posts. This checks only the Metricool calendar, not Pinterest native RSS Auto-publish. Pinterest's official RSS workflow is event-driven: new feed items normally become Pins within 24 hours, oldest first, up to 200/day. Account-side settings still need authenticated inspection.
- Metricool Pinterest posts connector returned 29 Pin records (25 on 19 Nov, 4 on 21 Nov), 24 unique titles and five repeated title pairs; Dash Cameras was absent from the returned Pin set despite being in the Travel & Tech RSS feed. The repeated titles are Smartwatches, Noise-Cancelling Headphones, Home Espresso Machines, NAS and Smart Home Security Cameras. Board locations are not exposed, so do not delete or edit without checking the boards. Pin-level totals: 31 impressions, 0 saves, 0 Pin clicks, 0 outbound clicks. Account Evolution separately reports 325 impressions and last recorded 37 followers for the selected period; do not mix account totals with Pin-level totals.
- Low Pinterest reach is confirmed for the sampled new Pins but no single cause or penalty is established. Account is newly connected, Pins were published in concentrated batches, five duplicate creative/title pairs exist, and one expected feed item was not present in the returned post records. Official Pinterest guidance: claim the site, publish fresh original content consistently (weekly), use high-quality 2:3 vertical creative, descriptive titles/descriptions and relevant boards, and avoid repeated duplicate Pins. No Pins were manually posted/scheduled/deleted in this review.
- Metricool scheduled queue is empty for the queried future window; this does not mean RSS automation is off. Five feed-to-board mappings were owner-confirmed earlier, but native Pinterest saved settings and future RSS ingestion remain unverified. Next: owner-side inspect Settings → Create Pins in bulk → Auto-publish; confirm each feed/board; review duplicate pairs and missing Dash Cameras; then test one newly approved guide without manual duplicate posting.
- Search Console: canonical GSC property `https://smartpickhub.pages.dev/` is connected in OpenSEO and selected with siteOwner permission. Do not use the legacy InfinityFree property. Actual index baseline unchanged: homepage indexed; 28 other sitemap URLs unknown to Google; two guide live tests confirm eligibility only. Performance through 20 Nov: homepage only, 0 clicks, 3 impressions, avg position 88.3.
- Bing Webmaster Tools ownership/property and sitemap processing remain unconfirmed. IndexNow implementation exists but no successful notification receipt/index outcome is claimed without a verified workflow result. DuckDuckGo says most traditional web links are largely sourced from Bing, so Bing verification and index monitoring are the priority for Bing and a substantial portion of DDG's traditional results.
- AI visibility: OpenSEO tracker is not configured (zero topics/prompts/runs); engines available in the tool include ChatGPT, Gemini, Google AI Overviews/AI Mode, Claude and Perplexity. Provider integration is configured; current balance 28 credits. No paid AI visibility run or recurring schedule was started. Production wildcard robots allow means OAI-SearchBot and GPTBot inherit crawl permission, but actual crawler visits/WAF passage are unknown. GPTBot training policy remains undecided; do not alter it without separate owner approval.
- No site, analytics, robots, sitemap, DNS, WAF, content, catalogue, Pinterest board, Pin, scheduling or paid-service changes were made. This was a read-only diagnostic and documentation checkpoint.
- Next work: confirm Pinterest's five RSS auto-publish mappings and investigate duplicates/missing Dash Cameras; connect/verify Bing Webmaster Tools and submit the canonical sitemap index; inspect verified IndexNow receipts; keep Google indexing passive until 15 Dec; only enable AI visibility collection after an explicit credit/budget decision.
 

## 23 November 2026 12:12 UTC — Pinterest board mapping owner confirmation
- Owner explicitly confirms all five Pinterest RSS feeds are correctly mapped to their intended boards after checking each one in Pinterest settings. The list and mappings are now owner-verified.
- No Pinterest settings were changed. Continue investigation only into RSS ingestion history, duplicate Pin records, the missing Dash Cameras Pin in the Metricool sample, and reach/engagement.


## 23 November 2026 12:15 UTC — Pinterest follow-up and analytics correction
- Owner confirms all five Pinterest RSS feeds are correctly mapped to their intended boards. Do not ask again unless evidence contradicts it.
- Source verification: RSS arrays contain 25 guide slugs (5/5/6/6/3), all unique; no duplicate slugs across feeds. All five live feeds contain the expected 25 guide items.
- Pinterest RSS auto-publish is event-driven, not a fixed Metricool schedule: Pinterest says updated feed content is normally added within 24 hours, oldest first, up to 200 Pins/day. Official help says a Pin image can be sourced from image/enclosure/media:content. Current feed generator emits the same image URL in both enclosure and media:content; this is a candidate cause for duplicate Pin ingestion, not proven. Do not change it without a controlled test.
- Detailed Metricool records: 29 unique Pin IDs (25 on 19 Nov, 4 on 21 Nov), 24 unique titles, five duplicated title pairs: Smartwatches, Noise-Cancelling Headphones, Home Espresso Machines, NAS, Smart Home Security Cameras. Paired Pins have same title/description but different IDs; public pages do not reveal board placement/root cause. Do not delete.
- Dash Cameras is missing from Metricool's retrieved Pin set despite being present in the Travel & Tech RSS feed. No duplicate slug exists in source; ingestion reason unknown.
- Corrected metrics: account Evolution (5–23 Nov) = 325 impressions, 7 interactions, 6 Pin clicks, 1 save, 0 outbound clicks, 37 followers latest reported. The selected 29-post sample = 31 impressions, 0 saves, 0 Pin clicks, 0 outbound clicks at retrieval. 19 Nov accounts for 31 published impressions; 21 Nov has 4 published Pins but 0 published impressions at retrieval. Keep account and selected-Pin scopes separate.
- No Pinterest, feed, website or social content changes. Next: inspect board-level history for duplicate IDs and missing Dash Cameras; controlled one-item RSS test before any generator adjustment. No bulk manual Pins.


## 23 November 2026 12:24 UTC — Owner approved free Pinterest automation target
- Owner approved a target of 3 Pins/day for the whole Pinterest account, with possible future increase based on performance, and wants the process automated with no new paid subscription and minimal owner involvement.
- Read-only architecture inspection: Astro static build on Cloudflare Pages; five RSS endpoints generated by `src/pages/rss/[board].xml.js`, currently exposing all eligible assigned guides; 25 unique slugs (5/5/6/6/3); each item emits identical image URL in both `enclosure` and `media:content`; no Pinterest scheduler/API integration or queue/ledger exists; no Cloudflare Pages Functions/KV setup exists.
- Existing workflows include build-check, draft-research and two IndexNow workflows; no Pinterest scheduled workflow. Build-check runs on code pushes to main, so scheduled manifest commits would trigger CI and Pages deployment.
- Pinterest RSS auto-publish is polling/event-driven and can take up to 24 hours; we can cap when items become visible in RSS at 3/day, but cannot promise exact Pinterest publish minutes.
- Proposed free-first design: deterministic release queue + stable GUID/idempotency ledger + GitHub Actions 3 slots/day (07:00, 12:00, 17:00 UTC / 10:00, 15:00, 20:00 Amman) + normal Cloudflare Pages deployment. Keep five RSS URLs and owner-confirmed board mappings. Consider Pages Functions/KV only if scheduled static deployments prove unsuitable.
- Critical bootstrap: current Pinterest ingestion of all 25 existing RSS entries is not reconciled. Metricool reports 29 Pin IDs, but owner screenshot only confirms Travel & Tech board has 7 Pins. Do not hide existing items or activate cadence until per-board legacy GUID inventory is reconciled. Initially apply 3/day only to future approved guides.
- No code, workflows, feed output, Pinterest settings or production configuration changed. New design document created: `PINTEREST_AUTOPUBLISH_AUTOMATION_PLAN.md`, commit `215a76bffe1cfdc86a99f699c56ccd62c867c8b3`.
- Owner approved the objective and cadence target, not yet production activation. Next: build and test a PR/preview-only implementation, preserve current production RSS behavior until bootstrap, and request explicit go-live approval after review.


## 24 November 2026 07:35 Asia/Amman — Pinterest automation quota safeguard
- Owner concerned about GitHub Actions / deployment usage. Official current documentation reviewed: standard GitHub-hosted runners are free for public repositories; Cloudflare Pages Free allows 500 builds/month and one concurrent build.
- Refined the proposed Pinterest automation: do not trigger three separate site builds daily. Release up to three new guide items in one daily batch/manifest update, producing about 30 scheduled Pages builds/month, plus ordinary code-change builds. This preserves the target of up to 3 Pins/day without 90 scheduled deployments/month.
- One GitHub Actions standard runner workflow daily; no Larger Runners, paid SaaS, paid API or paid subscription. Keep weekly comprehensive axe/Lighthouse checks unchanged; daily scheduler must not invoke comprehensive audits.
- Add concurrency/idempotency, max-three/day and monthly build-budget kill switch. Actual Cloudflare account usage remains to be checked in dashboard; 500 is plan limit, not proof of remaining quota.
- A Cloudflare Worker/Pages Function with state store could avoid daily builds but adds complexity and is deferred unless measured usage requires it.
- Design document updated: `PINTEREST_AUTOPUBLISH_AUTOMATION_PLAN.md`, commit `23a8d819c620c49a37619a515c7e674c855e03a5`. No code/workflow/production changes; no scheduled publishing enabled. Continue PR/preview-only until explicit production go-live approval.


## 24 November 2026 07:38 Asia/Amman — Pinterest automation architecture improved to avoid daily Pages builds
- Reassessed quota concern using current Cloudflare docs. Preferred design now avoids GitHub Actions scheduler and avoids daily static Pages deployments entirely.
- New preferred architecture: existing `/rss/:board.xml` URLs served by Cloudflare Pages Functions; a separate Cloudflare Worker with one daily Cron Trigger releases up to 3 newly approved guides globally into a shared Workers KV ledger; Pages Function builds dynamic RSS from a generated approved-only catalogue plus KV release state.
- This preserves existing Pinterest feed URLs and all five owner-confirmed board mappings. Current 25 guides remain legacy-visible until ingestion is reconciled; do not remove or re-release them.
- Official docs: Pages Functions can bind to KV; Workers Cron Triggers run scheduled handlers on UTC; Workers Free docs publish 100,000 requests/day, up to 5 cron triggers/account; KV Free docs publish 100,000 reads/day, 1,000 writes/day and 1GB storage. Actual account usage/entitlements still need dashboard verification.
- This design requires one KV namespace, a Pages production binding, a separately deployed Worker and one daily Cron Trigger. No daily Pages build; normal site builds only when content/code changes. Keep cron inactive until owner approves go-live.
- Added architecture pivot and rollout gates to `PINTEREST_AUTOPUBLISH_AUTOMATION_PLAN.md`, commit `acc1644959a0ae69a721bd1eb6b7db5af0d08d05`.
- No code, Cloudflare resources, bindings, cron triggers, RSS URLs, Pinterest settings, or GitHub Actions workflows changed. Current stage remains design only; next step is branch implementation and local/preview tests, then explicit owner approval for Cloudflare setup and activation.


## 24 November 2026 — Bing Webmaster Tools homepage inspection
- Owner screenshot from Bing URL Inspection for `https://smartpickhub.pages.dev/`: **Indexed successfully; URL can appear on Bing**. This confirms the homepage only; it does not establish indexing of the 25 guide URLs.
- Bing SEO/GEO card shows one notice: missing image alt attribute, 6 instances. Markup card detects OpenGraph.
- Read-only source check: `src/pages/index.astro` renders six featured guide cover images with `alt=""`. They are intentionally decorative duplicates adjacent to visible guide titles, within image anchors marked `aria-hidden="true"`. Bing reports empty alt values as missing. No code change made; consider descriptive alt text only after preserving accessible link semantics and avoiding redundant screen-reader announcements.
- Next user-side check: open Bing Webmaster Tools > AI Performance (Beta), select available date range (30 days or 3 months), and share screenshot of Overview/Pages/Grounding Queries. Interpret this as citation visibility in supported Microsoft Copilot/Bing AI experiences, not rankings or traffic. Then inspect a high-intent guide URL (suggested: `https://smartpickhub.pages.dev/guides/air-fryers-us-uk/`) to establish whether guide pages are indexed in Bing.
- No Request indexing clicked; no site code/settings changed.


## 24 November 2026 — Bing AI Performance 30-day baseline and homepage image notice
- Owner screenshot of Bing Webmaster Tools > AI Performance with 30D selected: Total Citations = 0; Avg. Cited Pages = 0; time-series flat at zero; Grounding Queries table empty. This establishes no citations recorded in this report for supported Microsoft Copilot/Bing AI/partner experiences during the selected 30-day period. It does not establish absence from ChatGPT, Gemini, Claude, Perplexity or all AI answers.
- Microsoft documentation says AI Performance aggregates sampled visible citations, refreshes daily with processing delay, and very sparse activity may not surface; zero/empty report is not a penalty or exclusion signal. It measures citations, not rankings, visits or clicks.
- Bing URL Inspection homepage notice: 6 images missing alt. Verified homepage has six featured guide cover images with empty `alt=""` in `src/pages/index.astro`; these are inside image-only links marked `aria-hidden="true"`, with adjacent visible text links to the same guide. They were intentionally treated as decorative; Bing nevertheless reports empty alt as missing. Any change should provide accurate descriptive alt text while removing redundant hidden semantics or restructuring links so screen readers do not announce duplicate content. No code changed.
- Next: inspect one guide URL in Bing URL Inspection (start with `/guides/air-fryers-us-uk/`) to distinguish homepage indexing from guide indexing; inspect AI Performance Pages tab (likely empty at current zero baseline) and record later trend after more time. Do not infer AI visibility on ChatGPT/Gemini/Claude/Perplexity from this Bing report.
- No Request indexing submitted and no production changes made.


## 24 November 2026 — Bing index inspection: Air Fryers guide
- Owner screenshot for `https://smartpickhub.pages.dev/guides/air-fryers-us-uk/` (Bing Index tab): **Indexed successfully; URL can appear on Bing**.
- Bing reports one SEO/GEO error: `Title too long`, one instance; help text says titles longer than 70 characters may be truncated/ignored.
- Source of truth check: `src/data/products.json` guide record has `seoTitle` = `Air Fryers: Single Basket, Dual-Zone & Steam` (44 chars); visible H1/title field is `Air Fryers for US & UK Kitchens: Single-Basket, Dual-Zone and Steam Models` (74 chars). `src/pages/guides/[slug].astro` passes `guide.seoTitle ?? guide.title` to Layout's `<title>`, and deployed live fetch confirms page title is the 44-character SEO title. The H1 remains 74 characters.
- Therefore the indexed Bing notice may reflect stale indexed metadata or Bing's interpretation of the visible title/H1; it does not match the currently deployed HTML `<title>`. Do not change the approved SEO title or H1 based on this notice alone.
- Next diagnostic: inspect the same URL under Bing's **Live URL** tab / live test to see whether the title-length warning persists for the currently fetched page. If Live URL is clean while Bing Index still warns, treat as stale index data and monitor; if Live URL warns, capture the detailed offending element before editing.
- No Request indexing clicked; no code changes made.


## 24 November 2026 — Bing Live URL test resolves Air Fryers title warning
- Owner screenshot for `https://smartpickhub.pages.dev/guides/air-fryers-us-uk/`, Bing **Live URL** tab, tested 07:47: **URL can be indexed by Bing**; page can appear in Bing results subject to quality checks and indexing.
- Live test reports **No SEO/GEO issues found**. It detects **2 markup types** (the screenshot does not show their names because the section is collapsed).
- Combined with previous Bing Index tab warning (`Title too long`) and current source/live HTML showing a 44-character SEO `<title>`, this confirms the long-title warning is not present in the live test and is likely stale index-side metadata or a difference in Bing's indexed snapshot. Do not alter the current SEO title/H1 based on the old warning.
- No Request indexing clicked. Live test success is eligibility, not proof of indexed status; indexed status was separately confirmed by the Bing Index tab.
- Next optional diagnostic: expand the "2 Markup types found" card if user wants to identify them; no SEO fix needed from this live test.


## 24 November 2026 — Bing Live URL markup details: Air Fryers
- Owner expanded Bing Live URL "2 Markup types found" for `/guides/air-fryers-us-uk/`: detected **JSON-LD** and **OpenGraph**.
- Combined Live URL result: URL can be indexed by Bing; no SEO/GEO issues; markup types JSON-LD + OpenGraph.
- This confirms Bing's live fetch recognizes the page's structured-data script and social metadata. It does not by itself certify every JSON-LD property or rich-result eligibility; those are separately validated by project build smoke tests and Google-specific tools.
- No code changed and no indexing request submitted.


## 24 November 2026 — Next Bing inspection target verified
- Verified live deployed portable power guide URL and title before sending owner to Bing:
  `https://smartpickhub.pages.dev/guides/portable-power-travel-tech-us-uk/`
- Live page title: `Portable Power Banks & Stations: US & UK Guide`; H1: `Portable Power & Travel Tech: Power Banks and Compact Power Stations`; page content is published and approved in `src/data/products.json`.
- Correction: the earlier suggested slug `portable-power-stations-us-uk` was not the actual route. Use the verified slug above.
- Next owner action: inspect this exact URL in Bing Webmaster Tools > URL Inspection > Bing Index. This will add an independent guide-level Bing index datapoint; do not request indexing yet.


## 24 November 2026 — Bing Blocked result: Portable Power guide
- Owner screenshot of Bing URL Inspection > Bing Index for `/guides/portable-power-travel-tech-us-uk/`: status **Blocked — URL cannot appear on Bing**. Bing says URL is known but has issues preventing it from being served. Screenshot does not expose the specific cause; SEO/GEO and markup processing unavailable because URL is not indexed.
- Read-only live checks performed: page returns its full published guide content and SEO title `Portable Power Banks & Stations: US & UK Guide`; URL is present in live `sitemap-0.xml` (29 URLs total); live `robots.txt` says `User-agent: * Allow: /` and points to sitemap index. These checks rule out absence from sitemap and a global robots.txt disallow, but do not rule out Bing quality/policy signals or page-specific directives not exposed by the text fetch.
- Important distinction: Bing's indexed snapshot status for this one URL is Blocked; this is not proof that all guides are blocked or that Google shares the same decision. Previous Bing Index results for homepage and Air Fryers were Indexed successfully; Air Fryers Live URL had no SEO/GEO issues.
- Google Search Console baseline from 23 Nov: homepage indexed; 28 other sitemap URLs (25 guides + 3 pages) reported `URL is unknown to Google` at that snapshot, not a technical noindex/robots block. No GSC recheck on 24 Nov yet.
- Next diagnostic: on the same Portable Power URL, run Bing **Live URL** inspection and capture any live SEO/GEO issue / crawlability result. Do not request indexing yet. Then use GSC URL Inspection for this exact URL to obtain Google's current Page indexing reason. Do not change page or sitemap before these diagnostics.
- No production changes, no indexing requests, no sitemap/robots changes.


## 24 November 2026 — Bing Live URL clears Portable Power concerns
- Owner screenshot for `https://smartpickhub.pages.dev/guides/portable-power-travel-tech-us-uk/`, Bing **Live URL** tab, tested 08:16: **URL can be indexed by Bing**, **No SEO/GEO issues found**, markup detected: **JSON-LD** and **OpenGraph**.
- Earlier Bing Index tab for the same URL showed **Blocked**. Live test demonstrates the currently fetched page is crawlable/eligible and has no reported SEO/GEO issue. The indexed-state block remains an index-side serving/status discrepancy; its specific reason is not exposed by either screenshot. Do not claim the URL is indexed in Bing yet.
- Together with live checks showing the URL in sitemap and robots.txt allowing crawling, there is no current evidence of a page-level technical block. Remaining possibilities include Bing's indexed snapshot / quality / serving decision; cannot diagnose further without Bing Site Explorer / URL details or recrawl.
- Next: inspect this exact URL in Google Search Console URL Inspection (not Bing), record Page indexing status/reason and last crawl. Do not click Bing Request indexing or Google Request indexing until the GSC reason is known; then decide on one targeted request if appropriate.
- No production code/config changes, no indexing request submitted.


## 24 November 2026 — Google Live Test: Portable Power guide
- Owner screenshot of Google Search Console URL Inspection, **LIVE TEST** tab for `https://smartpickhub.pages.dev/guides/portable-power-travel-tech-us-uk/`, tested 24 Nov 2026 08:19 AM:
  - **URL is available to Google**
  - **Page can be indexed**
  - Breadcrumbs: **1 valid item detected**
  - No Product enhancement shown; screenshot does not establish Product rich-result eligibility or index status.
- This aligns with Bing Live URL test (can be indexed, no SEO/GEO issues, JSON-LD + OpenGraph) and rules against an obvious current live crawlability/robots/SEO block for this URL.
- Critical distinction: this is a live eligibility test, not proof of inclusion in Google's index. The Google Index tab is still needed to establish actual indexing state, reason if not indexed, last crawl and Google-selected canonical.
- Next: owner switches to **GOOGLE INDEX** tab for the same exact URL and shares the full result. Do not click Request Indexing yet; decide after reading actual index status and exclusion reason.
- No code/content/sitemap/robots changes and no indexing request submitted.


## 24 November 2026 — Google Index diagnosis: Portable Power is undiscovered (not crawled/rejected)
- Owner GSC GOOGLE INDEX screenshot for `/guides/portable-power-travel-tech-us-uk/`:
  - `URL is not on Google`
  - Page indexing: `URL is unknown to Google`
  - Sitemaps: `No referring sitemaps detected`
  - Referring page: `None detected`
  - Last crawl / Crawled as / Crawl allowed / Page fetch / Indexing allowed: `N/A`
- Interpretation per official Google URL Inspection docs: `URL is unknown to Google` means Google has not seen this URL before. This is not a crawl rejection, quality rejection, noindex or robots block; no crawl has been recorded. The "No referring sitemap" field does not prove the sitemap is broken or unsubmitted: Google reports sitemaps that it can associate with a URL, and an unknown URL may not yet have been processed against the sitemap. Sitemap report submission/processing status should be checked separately.
- Same URL's GSC LIVE TEST passed: URL available to Google, page can be indexed, one valid Breadcrumb. Bing Live URL also passed with no SEO/GEO issues, JSON-LD and OpenGraph. Live eligibility is distinct from index inclusion.
- The page is confirmed present in live sitemap-0.xml and robots.txt allows all crawlers. Therefore do not change sitemap, robots, canonical or page content based on this screenshot.
- Recommended targeted next action: submit this one URL using GSC **Request indexing**, because Google explicitly recommends this for `URL is unknown to Google` after a successful live test. This is one targeted request, not mass submission; request does not guarantee indexing and processing can take days or longer. Owner has not yet confirmed clicking it.
- Separately open GSC > Sitemaps and verify whether `https://smartpickhub.pages.dev/sitemap-index.xml` is listed with Status Success and discovered page count. Do not resubmit or change sitemap if already successful.
- No code/site changes and no indexing request submitted by assistant.


## 24 November 2026 — IndexNow workflow guard correction and pending production deployment
- Manual IndexNow workflow .github/workflows/indexnow.yml was merged via PR #36. Initial manual run #1 completed its GitHub job successfully but did not send: script logged that Cloudflare served commit a4a474f157259861297110eb998c35142b1d1658, not the hard-coded expected commit 26636d4359508b9af30eec498a22ffc005a81a72.
- Updated the workflow guard to use the GitHub Actions expression ${{ github.sha }} instead of a stale pinned SHA; commit 2235378dd089688cb8a2030aa9ec7f7e6c9fbd71. The file was re-fetched from main and verified. This change is in the repository; it has not been confirmed deployed to Cloudflare.
- Existing separate workflow run IndexNow notification #173 was already running. Owner screenshot shows it waiting for the exact Cloudflare Pages production deployment of commit 2235378dd089688cb8a2030aa9ec7f7e6c9fbd71; first attempt saw a4a474f..., subsequent attempts 2–7 saw deployment marker value local. It had not reached the notification step in the screenshot. Do not start another IndexNow run or cancel #173 until its final state is known.
- Read-only fetches of https://smartpickhub.pages.dev/deployment.json at approximately 06:13, 06:19 and 06:22 UTC returned the same marker: commit local, branch local, generatedAt 2026-11-24T06:13:02.655Z. This is an unresolved production deployment-marker discrepancy; do not bypass deployment verification or assume IndexNow was sent.
- Next IndexNow actions: inspect the final status/logs of run #173; diagnose why production marker reports local rather than a Git SHA; only after the exact production state is confirmed, run the manual workflow once and verify the explicit “IndexNow accepted notification for N URLs” log. A green Actions status alone is insufficient.
- No sitemap, robots, guide content or Cloudflare settings were changed in this session. No IndexNow acceptance has been confirmed.

## 24 November 2026 — Deferred content-quality audit note (owner-provided findings)
- Owner reports that a manual spot-check covered only two complete guides (Air Fryers and Monitors) plus /guides/; the remaining 23 guides have not been audited. Treat the following as owner-provided findings pending independent source/code verification, not as an assistant-completed audit.
- Reported leakage in Air Fryers / COSORI / “Availability check”: internal collection wording “captured data” and personal-location wording “UK/Jordan mains”. Owner-proposed replacement copy:
> Availability check: The US CAF-DC601-KUS is specified for AC 120V, 60Hz and 1,725W. The UK 6L model is a separate regional version, and COSORI's UK page does not state a clear voltage rating, so confirm the rating plate or manual before ordering. Never use a US 120V unit on UK mains electricity.
- Do not publish the proposed wording until its model/specification claims are rechecked against current official sources and the owner approves the content change.
- Reported internal workflow label “Approved for publication” appears on all 25 cards on /guides/. Candidate remediation: remove the workflow-state badge from the public card template or replace it with a genuinely useful, accurate update date. No change approved or made.
- Reported market/content mismatch: site promises separate US and UK store links, while Espresso guide is described as UK Sage models with US Breville equivalents and Printer guide is UK-focused Brother content; the us-uk slug may overpromise. Review each market's actual product coverage and search intent before changing titles, slugs or copy.
- Reported repetitive affiliate UI: two Amazon buttons per product card (top and bottom), repeated explanatory paragraph about Amazon search results four times per guide, and two Associate disclosure statements near page bottom. Review templates and policy requirements before consolidating; preserve conspicuous paid-link disclosure and required Amazon Associate statement. No changes approved or made.
- Reported Amazon search phrase quality issue: COSORI UK query includes voltage/region terms and US query includes detailed electrical specs. Candidate improvement is concise exact product name + verified model number per marketplace; retain search links as search links and do not imply direct product URLs. Verify model/market matching before editing.
- Reported all-guide update date 2026-11-16 is identical. Do not change dates merely to create freshness; determine actual substantive revision dates and use truthful dates only.
- Correction to prior project note: /how-we-research/ is linked in the navigation on guide pages and /guides/; it was not found in the homepage HTML snapshot reviewed by owner. About and Contact pages are reported absent. Verify current templates/navigation before deciding whether to add them.
- Reported taxonomy fragmentation: 23 categories for 25 guides, with overlaps including “Kitchen Appliances” / “Coffee & Kitchen Appliances” and “Smart Cleaning” / “Cleaning & Floorcare”. Secondary information-architecture task; consolidate only after mapping existing guide topics and URLs.
- Deferred next step: conduct a systematic read-only audit of the remaining 23 guides and shared templates, producing a page-by-page evidence matrix (exact location, current text, issue type, market impact, recommended replacement, source verification, priority). The user's pasted note ended at the heading “فحص الأدلة الـ23 الباقية” and did not include the promised device command. Because the project source of truth is GitHub and no local working copy is established, prepare a GitHub-native read-only audit approach rather than assuming a local command can run. No guide/product/template changes or publication are authorized by this note.
- No code, content, links, taxonomy, disclosure or design changes were made from these deferred findings.


## 24 November 2026 — IndexNow notification #173 failed; deployment marker root cause narrowed
- Owner screenshot confirms existing IndexNow notification run #173 failed after 30m 9s. The “Wait for the exact Cloudflare Pages production deployment” step reached attempt 30/30 and logged: “Cloudflare did not serve the expected commit within 30 minutes.” The subsequent setup-node, npm ci, build and notification steps were skipped. No IndexNow request was sent.
- Read-only source inspection of scripts/write-deployment-marker.mjs found the marker fields are assigned as: commit = CF_PAGES_COMMIT_SHA ?? GITHUB_SHA ?? 'local'; branch = CF_PAGES_BRANCH ?? GITHUB_REF_NAME ?? 'local'. The live deployment marker repeatedly returned commit=local and branch=local. Therefore the build that generated the live marker did not have either commit SHA variable available to this script (or they were unavailable in the build process); exact Cloudflare build configuration cause remains unverified.
- package.json runs scripts/write-deployment-marker.mjs in postbuild after Astro build. This confirms deployment.json is generated by the site's postbuild lifecycle, not a manually edited live file.
- The manual workflow guard update at commit 2235378dd089688cb8a2030aa9ec7f7e6c9fbd71 remains in main. It uses EXPECTED_DEPLOYMENT_SHA=${{ github.sha }}; it will correctly refuse to send while live deployment.json reports local or another SHA.
- Next technical investigation: inspect the Cloudflare Pages production build log and project build environment variables to determine why CF_PAGES_COMMIT_SHA / CF_PAGES_BRANCH are not present when postbuild runs. Then design a safe marker fallback (for example a verified git commit SHA in the build context) and test via a non-production preview first. Do not disable the exact-deployment guard, hardcode a new SHA, or rerun IndexNow until the live marker reports the exact deployed commit.
- No changes to scripts/write-deployment-marker.mjs, Cloudflare settings, site content, sitemap, robots, or production deployment were made in this investigation. No IndexNow acceptance has been confirmed.

## 24 November 2026 — IndexNow notification accepted for all 29 sitemap URLs
- Owner supplied the completed GitHub Actions log screenshot for workflow “Validate production sitemap and notify IndexNow”. The job succeeded in 33 seconds.
- Build/postbuild log confirmed: generated dist/social-snippets.json with 25 approved guide(s), then wrote the deployment marker for branch main at commit 07ceabd19dec0e09d7b047e04b79dbca860a7cac.
- The notification step logged exactly: “IndexNow accepted notification for 29 URLs on smartpickhub.pages.dev. Acceptance is not a guarantee of crawling or indexing.” This confirms the IndexNow endpoint accepted the notification request for 29 URLs. It does not confirm that every URL has been crawled or indexed.
- Before the successful run, read-only verification of https://smartpickhub.pages.dev/deployment.json returned commit 07ceabd19dec0e09d7b047e04b79dbca860a7cac, branch main, environment production, generatedAt 2026-11-24T07:20:28.812Z. The commit-specific Pages deployment URL returned the same marker. The previous local marker issue is resolved in the current production deployment.
- The earlier automatic IndexNow notification run #173 timed out after 30 minutes waiting for commit 2235378... and did not send. This failed run is superseded by the later successful manual workflow run; do not treat it as the current IndexNow state.
- The manual IndexNow workflow .github/workflows/indexnow.yml remains manually triggered only, and its notification step verifies the live deployment marker, robots, homepage, sitemap alignment, and deployed IndexNow key before POSTing. The successful log is the evidence of acceptance.
- No separate content, product, sitemap, robots, navigation, Cloudflare settings or affiliate-link changes were made as part of this successful notification. The workflow builds/validates in GitHub Actions and sends the IndexNow notification; it does not deploy the site.
- Current verified operational result: 29 sitemap URLs submitted and accepted by IndexNow on 24 November 2026. Google indexing remains unconfirmed; Bing discovery/crawl/index status also remains to be checked in Bing Webmaster Tools. Do not repeat the same notification immediately without a sitemap/content URL change or a specific reason.
- Next steps: (1) check Bing Webmaster Tools URL/Sitemap reports after processing time; (2) continue Google Search Console monitoring for /guides/ and sitemap processing, without mass-requesting indexing; (3) resume the deferred read-only audit of the remaining 23 guides and shared templates. The owner-reported Air Fryers/Monitors findings and all proposed content/UI fixes remain pending verification and explicit approval.
- No changes to the site's public content or production deployment were made in this step; this entry records the completed IndexNow notification and evidence.

## 24 November 2026 — Read-only first-pass audit of the 25-guide catalogue and shared templates
- Read-only inspection performed against main: src/data/products.json, src/pages/guides/[slug].astro, and src/pages/guides/index.astro. No files were changed as part of the audit.
- Catalogue structure verified: 25 guides, 4 products each (100 product records); every guide has a US identifier, UK identifier and source URL for all four products in this structural pass. This verifies field presence only, not that every source is current or every retailer search phrase resolves to the correct exact listing.
- All 25 guide records use the same publishedAt value 2026-11-16. The 25 guides are grouped into 23 distinct category labels.
- Shared guide detail template confirms two identical Amazon marketplace action groups per product (one before the verdict/details and one after the repeated affiliate-context paragraph). The affiliate-context paragraph is emitted once per product, therefore four times per guide. The template contains one explicit “As an Amazon Associate I earn from qualifying purchases” disclosure at the bottom of each guide. A second disclosure elsewhere in the rendered page has not yet been confirmed; inspect Layout.astro and rendered HTML before claiming two instances.
- Shared /guides/ index template renders guide.editorialStatus as the public card status text. The current data sets editorialStatus to “Approved for publication” on all 25 guides. This confirms the reported internal workflow-state leak.
- Air Fryers data confirms the COSORI availabilityNote contains the phrases “captured data” and “UK/Jordan mains”. The COSORI UK/US identifiers also include regional electrical details in the Amazon search phrases. Owner-proposed replacement remains pending official-source revalidation and explicit approval.
- Additional regional electrical/market caution notes found in the catalogue include EcoFlow RIVER 2 and Jackery Explorer 300 Plus; TP-Link Deco BE63, eero Pro 7 and NETGEAR Orbi 770; Samsung Bespoke Jet AI; DEWALT drill model families; Roborock regional model equivalence; Levoit purifier regional variants; Sage/Breville regional espresso identifiers; and Brother US/UK printer regional model differences. These notes are not themselves proof of errors; they identify entries requiring exact-market listing checks before future content changes.
- Market positioning observations confirmed in source data: Espresso guide title and description explicitly say UK Sage models with US Breville equivalents; Printer guide title and description explicitly say UK-focused. The site-wide dual-market promise therefore needs careful page-by-page scope review, not automatic renaming.
- Monitors guide was included in the owner's earlier spot-check; this source pass found no exact flagged terms from the narrow scan, but did not independently verify its four products or retailer search results.
- Smartwatches data includes Apple Watch Series 12, SE 3 and Ultra 4 with Apple Jordan source references; this audit only read repository data and did not independently validate model release status or technical claims against current Apple pages.
- This was a structural/textual first pass across all 25 data records plus shared templates. It is not a full editorial audit of 23 remaining guides: no independent manufacturer-source revalidation, full rendered-page inspection, current Amazon search-result inspection, or complete prose review was performed for all 25 pages.
- Next audit batch: review Layout.astro for global disclosure/navigation/social metadata; inspect all 25 product search identifiers and product claims against manufacturer/retailer sources in batches; create a per-guide issue matrix with confirmed vs needs-verification flags. Prioritise electrical safety and market mismatch (Air Fryers, portable power, drills, robot vacuums, air purifiers, espresso, printers), then repeated UI/status/date and taxonomy. Do not publish or edit until the owner approves specific changes.
- No public content, product records, identifiers, dates, categories, links, template, sitemap, robots or Cloudflare settings were modified.

## 24 November 2026 — Shared layout follow-up: global disclosure, navigation and homepage social image
- Follow-up read-only inspection of src/layouts/Layout.astro and src/pages/index.astro refined the first-pass template findings.
- The shared Layout adds a global footer containing “As an Amazon Associate I earn from qualifying purchases.” The guide detail template adds the same required Associate statement at the end of the article. Therefore a rendered guide page has two instances: one article-level disclosure and one global footer disclosure. The earlier first-pass note that only one explicit disclosure had been found in the guide template was incomplete; both are confirmed when Layout is included.
- The shared Layout also includes “How We Research” in the global main navigation, so the current source links this page from the homepage as well as guide pages and /guides/. This supersedes the earlier owner observation based on a possibly older HTML snapshot that it was absent from homepage navigation.
- Homepage Layout invocation in src/pages/index.astro does not pass a socialImage prop. Layout emits og:image and Twitter large-image tags only when socialImageUrl exists. Thus the current homepage source does not emit og:image/twitter:image, while guide pages pass a socialImage path. This confirms a homepage social-preview metadata gap in source; no fix has been made.
- The Layout currently has no About or Contact navigation links. This source inspection does not prove no corresponding routes exist elsewhere; route inventory remains to be checked before stating those pages are absent.
- No changes were made.

## 24 November 2026 — Second audit batch: five guides and current manufacturer-source checks
- Read-only inspection covered five complete guide records (20 product entries) in src/data/products.json: Home Office Ergonomics, Portable Power & Travel Tech, Smart Home Security Cameras, Wi-Fi 7 Home Routers & Mesh Systems, and USB-C GaN Chargers. Manufacturer/web verification was also performed for selected claims. No source or public-site files were modified.
- Home Office Ergonomics: four Logitech products are described without hands-on-test claims and with reasonable fit/learning-curve caveats. Source links currently point to Logitech US pages for all four products; UK-local model/keyboard layout/receiver availability and exact marketplace variants have not been independently established. Keep as a market-specific verification item, not a confirmed spec error.
- Portable Power: Anker 737 and Prime power-bank records include capacity/output/weight and airline-policy caveats. EcoFlow RIVER 2 and Jackery Explorer 300 Plus correctly flag materially different US vs UK/EU AC voltage/frequency variants. The regional electrical warnings are important and should be retained. Do not imply that a US 120V/100V AC-output unit is suitable for UK or Jordan mains.
- Smart Home Security: eufy SoloCam S340 notes 2.4GHz-only Wi-Fi and no continuous 24/7 battery recording; Google Nest Cam battery listing matches Google's 1080p HDR, 130-degree view and included 3-hour event history. Ring Battery Doorbell 2K Plus naming is consistent with Ring's 2026 official naming change: previous Battery Doorbell Plus (2nd Gen) renamed Battery Doorbell 2K Plus without a hardware/features/subscription change. The stored sourceNote captures this correctly. Ring official current page confirms quick-release battery, dual-band Wi-Fi 6, 2K and 140-degree horizontal/vertical field of view; current product page also identifies a 2026 release. Arlo Essential 3 2K remains pending deeper regional feature/subscription check.
- Wi-Fi 7: TP-Link Deco BE63 source notes correctly flag regional hardware revisions; TP-Link UK support lists V3.60, V2.60 and V2 and states availability varies by region. eero Pro 7 compliance note correctly identifies 100–240V, 50/60Hz adapter input but does not prove the physical plug supplied in every bundle. NETGEAR Orbi RBE773 UK page identifies one RBE771 router and two RBE770 satellites; adapter voltage should not be inferred from a UK product page alone. ASUS RT-BE96U regional radio/hardware variant check remains open.
- USB-C GaN: Anker A2688 official specification supports 100–240V input, 100W single-port maximum, 100W maximum with two ports, and 89W maximum with all three ports. Belkin WCH015 official specs support universal 100–240V input, four USB-C ports, 140W max on ports 1/2 and 60W max on ports 3/4; the 200W figure is total combined output. These claims align with the source record. UGREEN SKU 40749 has 100W total output and no complete simultaneous allocation table in the cited public spec; the guide appropriately warns against assuming 100W per port. UGREEN SKU 35539 is supported by EU specifications, but its exact US-market SKU/plug and retailer availability are not verified; do not present EU spec as proof of US listing equivalence.
- External source checks used for the selected claims: Ring's official 2026 product-name change notice and Battery Doorbell 2K Plus page; Google's Nest Cam Battery technical specifications; TP-Link UK's Deco BE63 support/download page; Anker's official A2688 product page; Belkin's official WCH015 product/support pages. These validate only the claims stated above, not the entire guide copy or current Amazon search results.
- Structural caveat: all 20 products in this batch have both US and UK Amazon search phrases and a manufacturer source URL, but this is not evidence that each exact regional variant is sold by Amazon in both markets. The site itself discloses that these links open marketplace search results rather than verified direct product listings. Keep this distinction explicit.
- Confirmed potential improvements requiring owner approval: add UK-local source/keyboard-layout evidence to Logitech guide; verify Arlo Essential 3 and ASUS RT-BE96U regional variants; verify US-market product/plug evidence for UGREEN 35539; inspect exact Amazon search-result relevance for all 20 entries before changing identifiers. No changes were made to product names, claims, source URLs, affiliate search terms, guide copy, templates, sitemap, or production.
- Next batch: inspect Webcams, 4K USB-C Monitors, Thunderbolt/USB-C Docks, and Portable SSD guides (16 product records), focusing on exact interface generation, USB-C power delivery, regional SKU parity, advertised transfer speeds, and manufacturer warranty/source accuracy.

## 24 November 2026 — Third audit batch: webcams, 4K monitors, docks and portable SSDs
- Read-only review covered four complete guide records (16 products): Webcams, 4K USB-C Monitors, Thunderbolt/USB-C Docking Stations, and Portable SSDs. Selected specifications were checked against current official manufacturer pages. No content or public-site changes were made.
- Webcams: Insta360 Link 2 official specs confirm 4K at 30fps and 1080p at 60fps, two-axis gimbal and USB-C connection. Elgato Facecam Neo official specs confirm 1080p60, 77-degree field of view, autofocus, fixed USB-C cable and UVC. These data points align with the guide. Logitech Brio 4K and Razer Kiyo Pro Ultra claims still need a deeper exact-generation and current regional SKU check; the Razer source is a support page rather than a dedicated product specification page.
- 4K monitors: ASUS PA279CRV official specs confirm 27-inch 4K, 99% DCI-P3/Adobe RGB, Delta E<2, 96W USB-C PD, 60Hz and 100–240V input. The guide's statement that ASUS lists 99% DCI-P3 and Adobe RGB aligns. Dell U2723QE and BenQ PD2705U UK references are present, but Dell P2723QE is sourced from a datasheet without a specific regional SKU or charging wattage in the guide; exact PD and port layout remain open verification items. Same US/UK Amazon search phrase does not establish both regional listings.
- Docking stations: CalDigit TS4 official support confirms three TB4, three USB-C, five USB-A, 2.5GbE and up to 98W host PD. Anker A83B5 official UK support confirms the HDMI and DP outputs are alternatives, not simultaneous; Windows USB-C DP Alt Mode supports only one external display, and display support depends on host. Anker UK page states macOS 15+, while a current US product page surfaced macOS 14.5+ in compatibility metadata; treat minimum OS as region/page-version inconsistent and verify against the latest manual before editing. Kensington SD5780T and Plugable TBT4-UDZ guide caveats correctly stress host-specific multi-display limits; Plugable's support article updated 25 Sep 2026 confirms up to four 4K60 displays only on specific compatible Windows Thunderbolt 4/USB4 hosts, while Mac/USB-C host limits differ.
- Portable SSDs: SanDisk official page confirms SDSSDE81 USB 3.2 Gen 2x2, up to 2,000MB/s read/write, IP65, 3m drop protection and five-year limited warranty. Kingston official datasheet confirms XS2000 Gen 2x2, up to 2,000MB/s and IP55 with removable sleeve. Kingston support explicitly warns that Thunderbolt/USB4 ports may negotiate at USB 3.2 Gen 2 10Gbps rather than Gen 2x2 20Gbps; its Mac compatibility FAQ says the Mac interface does not deliver advertised Gen 2x2 performance. The guide already warns about host support, but a clear note that a Thunderbolt/USB4 USB-C port does not guarantee 20Gbps Gen 2x2 performance would improve buyer protection.
- Crucial X10 Pro guide claims (2,100/2,000MB/s, IP55) need the exact current X10 Pro manufacturer datasheet reopened; current search results did not return an unambiguous manufacturer page for all these values. Samsung T9 source is a manufacturer PDF, but this pass did not independently re-open its complete spec table. Mark both as pending source-level confirmation, not errors.
- Market/retailer gap: all 16 products have both US and UK Amazon search phrases and a source URL, but several citations are UK/global/US manufacturer pages rather than two independent market-specific retailer listings. Exact regional SKU, plug/cable bundle, warranty and search-result relevance remain unverified. No claim is made that all exact products are currently stocked in both Amazon marketplaces.
- Current external sources checked include Insta360 Link 2 specifications; Elgato Facecam Neo specifications; ASUS PA279CRV official specifications; CalDigit TS4 support; Anker A83B5 product/support pages; Plugable TBT4-UDZ display-capability knowledge base; SanDisk SDSSDE81 product specifications; Kingston XS2000 datasheet and support FAQ. These sources support only the statements recorded above.
- Next batch: audit Air Fryers, Cordless Vacuums, Cordless Drills and Robot Vacuum/Mop guides in detail, prioritising exact regional model identity, mains voltage, battery/charger compatibility, and whether Amazon search phrases point to the intended SKU. No modifications until owner approval.

## 24 November 2026 — Fourth audit batch: air fryers, cordless vacuums, drills and robot vacuums
- Read-only inspection covered four full guide records (16 product entries) and selected current manufacturer sources. No public files or product data were edited.
- Air Fryers: Ninja AF400UK vs US DZ550, Philips NA555/09 vs NA555/00, and Instant DAF8132BK vs US 140-3090-01 are explicitly treated as different regional models; retain this distinction. Philips UK official specifications confirm NA555/09 is 9L, 2750W, 220–240V, 50Hz with 12 presets and steam functions. COSORI US CAF-DC601-KUS is 120V/60Hz/1725W; the UK 6L page does not clearly expose a voltage line in the captured official spec. Do not remove the voltage warning or infer the UK voltage from the US page. The phrase “captured data” remains present in the public availabilityNote and is an internal-process leak that should be rewritten only after the UK manual/rating is independently verified and owner approves.
- Cordless Vacuums: Samsung US model VS28C9762UK/AA official PDF specifies 120V/60Hz and up to 280AW; Samsung UK model VS28C9784QK/EU is a separate package, and the guide correctly avoids equating 280W with 280AW. The US source PDF is old (2023); check current stock/availability before recommending as current. Dyson V15, Shark Stratos and Miele Triflex entries have distinct regional model/kit caveats; exact Amazon listing, accessories, warranty and current product availability remain unverified. Miele's UK material number 11819170 and US material number 11827000 are different packages; retain the distinction.
- Cordless Drills: DEWALT's current US catalogue lists DCD801B, DCD794D1, DCD777D1 and DCD703F1 as real US SKUs. The UK identifiers DCD791NT-XJ, DCD708N-XJ, DCD776C1-GB and DCD701N-XJ are separate UK models, not one-to-one equivalents. The data correctly states this; avoid implying identical torque, battery kits, charger, or multi-head capability. UK model equivalence for DCD703F1 remains unconfirmed.
- Robot Vacuums: Roborock's current UK catalogue lists Saros 10 but not Saros 10R, supporting the guide's warning that Saros 10 is a different product name and no matching UK Saros 10R is confirmed. However, the stored UK Amazon search phrase for Saros 10R is still identical to the US phrase, which may send UK buyers to an unavailable or irrelevant query; this is a confirmed search-intent mismatch to resolve after owner approval. Qrevo CurvX vs UK Qrevo Curv 2 Pro are clearly labelled distinct products, not equivalents. Qrevo Edge 2 and Qrevo 2 Pro appear in the current UK official catalogue; the Qrevo 2 Pro page advertises 25,000Pa in UK while US source is recorded at 20,000Pa. Keep regional performance claims separate.
- Selected external sources: Philips UK NA555/09 official specs; Samsung US official VS28C9762UK/AA PDF; DEWALT US drill-driver catalogue; Roborock UK's current robot-vacuum catalogue/store pages. These support only the specific model/source facts stated here; they do not establish Amazon availability or current price.
- Priority candidate fixes (not executed): remove/rewrite “captured data” after verifying COSORI UK rating plate/manual; replace or qualify UK Saros 10R search phrase so it does not masquerade as a confirmed UK SKU; verify current Amazon listings for Dyson, Shark, Miele and the DEWALT regional alternatives. No changes to products.json, page templates, affiliate IDs, sitemap, robots, or deployment.
- Next batch: inspect Noise-Cancelling Headphones, Wireless Earbuds, Home Air Purifiers and Espresso Machines, with focus on product generation, codec/platform compatibility, regional electrical model codes and whether Sage/Breville naming is clearly explained.

## 24 November 2026 — Fifth audit batch: headphones, earbuds, air purifiers and espresso machines
- Read-only inspection covered four guide records (16 products) and selected current official manufacturer sources. No product data, content, links, templates, sitemap, or production settings were changed.
- Noise-cancelling headphones: Sony WH-1000XM6 official specs confirm Bluetooth 5.3, SBC/AAC/LDAC/LC3, multipoint and up to 30h NC-on/40h NC-off. WH-1000XM4C is a distinct refreshed model; Sony specs confirm Bluetooth 6.0, LDAC/SBC/AAC and 27h NC-on/34h NC-off, supporting the guide's warning not to confuse it with the original XM4. The ULT Wear model-specific source supports the stated 30h/50h battery claim. These are manufacturer maxima and codec use depends on the playback device.
- Wireless earbuds: Sony WF-1000XM6 official specifications confirm IPX4, Bluetooth 5.3, SBC/AAC/LDAC/LC3, multipoint and up to 8h NC-on/12h NC-off. Apple AirPods Pro 3 official specs confirm H2, IP57, ANC and up to 8h listening with ANC enabled (case adds up to 24h total). The guide's broad compatibility/fit caveats are appropriate. More exact comparative data (battery with case, mic/call functions, codec/ecosystem differences and charging) would improve buyer usefulness.
- Air purifiers: the four Levoit entries currently use broad qualitative claims and omit key comparable metrics such as CADR, stated room coverage with its test basis, noise range, power draw and filter replacement model/cost. This is a content-depth gap, not a confirmed incorrect spec. US Core 300-P and 300S-P sources identify 120V/60Hz variants; UK Core 300/300S family pages are separate regional products. Core 400S regional electrical rating/filter parity still needs verification. The exact UK Vital 200S counterpart was not confirmed in the reviewed UK range; do not imply a confirmed UK retail model. The guide currently has a UK identifier phrase for Vital 200S UK, which should be reviewed against real Amazon UK search results before use.
- Espresso: Sage UK pages currently show active product records for Bambino Plus (SES500 family), Barista Express (SES870 family), Barista Pro (SES878 family) and Oracle Jet (SES985 family). The official Barista Pro page confirms 30 grind settings, ThermoJet and 3-second heat-up, manual milk texturing, 54mm portafilter and UK voltage 220–240V. Oracle Jet official page confirms SES985BSS4GUK1, 58mm portafilter, automatic grind/dose/tamp and Auto MilQ for dairy/soy/almond/oat. The guide's explicit UK Sage vs US Breville regional distinction is important and correct in intent. It is a UK-first comparison, not balanced independent market coverage; the title/summary disclose that scope. Exact BES vs SES variant/warranty and Amazon availability still require listing checks.
- Current official sources checked include Sony WH-1000XM6, WH-1000XM4C and WF-1000XM6 support specifications; Apple AirPods Pro 3 specs (including the Jordan regional page); Sage UK Barista Pro, Oracle Jet and Bambino Plus product pages. These validate only the specific claims noted above.
- Confirmed editorial gap: Air Purifiers needs stronger quantified comparison and verified filter/market data before it can function as a useful purchase guide. Potential enhancement: Earbuds comparison should provide a compact decision matrix for ANC, case-inclusive battery, codecs/ecosystem, fit/water resistance and charging. No changes were made pending owner approval.
- Next batch: review Tablets, Dash Cams, Portable Projectors and Home NAS Storage, focusing on current product generations, regional cellular/radio compatibility, legal/recording caveats, projector brightness measurement, NAS drive/RAID/network limits, and exact retailer search relevance.

## 24 November 2026 — Sixth audit batch: tablets, dash cams, portable projectors and NAS
- Read-only inspection covered four guide records (16 products) and selected current official manufacturer sources. No public content or product data was modified.
- Tablets: Apple's UK technical specs confirm iPad Pro 13-inch M5 (year introduced 2025), iPad Air 11-inch M4 (year introduced 2026), Wi-Fi 7 and eSIM-only cellular configurations on these current families. Cellular compatibility remains country/carrier/model-specific. The iPad mini A20 Pro record is explicitly described as a 2026 model; verify exact UK model/bands and availability before using a US spec page to support UK purchase claims. The current copy is too brief for a robust buying comparison: it lacks display/processor/storage/accessory trade-off details and a clear Wi-Fi vs cellular decision.
- Dash cams: Garmin UK's official X110 page confirms part number 010-02900-10, 1080p, 140° FOV and 2.4-inch display, and compares X210 as 1440p and X310 as 4K. Garmin explicitly warns that some jurisdictions regulate or prohibit use and that buyers must comply with local law/privacy rights. Existing guide cautions to check laws and packages; this should be more specific for UK and US jurisdictions before publication expansion. MicroSD, parking-mode wiring and exact regional SKU remain separate purchase checks.
- Portable projectors: XGIMI UK's official MoGo 4 specifications confirm 1080p, 450 ISO lumens, 71.28Wh battery, up to 2.5 hours video in Eco mode and UK AC 200–240V. The guide correctly labels brightness as ISO lumens and states PowerBase is separate. Epson UK confirms EF-21G is in stock as UK SKU V11HB35340 with Full HD, 1,000 lumens white/colour output, Google TV, 2.3kg and 100–240V input; its source note distinguishes EF-21G from discontinued EF-21W. The US search phrase for Epson EF-21 is flagged as discontinued in its availabilityNote, so US availability must be verified before treating it as a current recommendation. Epson EF-30 has only a US manufacturer source and no verified UK counterpart; do not imply both markets are covered. CO-FH02 UK source lists 3,000 lumens, 3LCD and Android TV; it is mains-powered, not battery-powered.
- NAS: Synology's current UK product catalogue confirms DS1525+ is five-bay with dual 2.5GbE and optional 10GbE, DS925+ is four-bay with dual 2.5GbE and M.2 slots, and DS725+ is two-bay with 2.5GbE plus 1GbE and M.2 slots. DS224+ source is a US technical page; it specifies 100–240V, but regional drive compatibility, warranty and product lifecycle must still be checked. NAS guide is a useful product shortlist but needs practical buyer guidance on SHR/RAID vs backup, drive compatibility, 1GbE/2.5GbE throughput, expansion, snapshots and off-site backup.
- Selected external sources checked: Apple UK iPad Pro M5 and iPad Air M4 technical specifications; Garmin UK X110 product page and model comparison; XGIMI UK MoGo 4 specifications; Synology UK current product catalogue. These support only the specific facts stated above.
- Potential improvement list (not executed): enrich tablet decision criteria and cellular-market compatibility; make dashcam legal/privacy advice jurisdiction-aware; add projector brightness measurement caveats (ISO vs ANSI vs marketing lumens) and clarify regional stock for Epson models; strengthen NAS backup/RAID/network/drive-compatibility education. Exact Amazon US/UK listing relevance is still unverified.
- Next batch: review Electric Toothbrushes, Gaming Mice, Smartwatches and Home Printers, then complete the remaining guide-level coverage and consolidate all confirmed/pending issues into an owner approval list. No changes made to product records, affiliate terms, sitemap, robots, templates or deployment.

## 24 November 2026 — Seventh audit batch: toothbrushes, gaming mice, smartwatches and printers
- Read-only inspection covered four guide records (16 product entries) and selected official manufacturer sources. No public files or product records were changed.
- Electric toothbrushes: Oral-B UK's official iO range comparison confirms iO3 has 3 modes, iO6 has 5, iO9 and iO10 have 7; iO9 includes interactive colour display/3D Teeth Tracking and charging travel case; iO10 adds iO Sense smart charger with real-time coaching. This aligns with the guide's product-tier differences. Important buyer detail: replacement iO brush heads are an ongoing model-family cost; exact pack contents and charger/plug remain retailer-SKU dependent.
- Gaming mice: Logitech G's current UK PRO X2 SUPERSTRIKE page confirms the Haptic Inductive Trigger System. Logitech support specification confirms 60g, HERO 2 sensor, 100–44,000 DPI, 8,000Hz report rate and up to 90h constant-motion battery life. Logitech G309 UK page confirms the exact UK black SKU 910-007200 and that 68g requires separate POWERPLAY; with AA it is 86g. The guide should preserve this distinction so it does not imply the lighter weight is the out-of-box standard. Other products have US/UK search phrases, but exact regional retailer listing and edition remain unverified.
- Smartwatches: Apple Jordan's official pages confirm Series 12, SE 3 and Ultra 4 as current families. Ultra 4 source confirms 49mm Grade 5 titanium, S11, 3,000-nit display, up to 50h normal use and 84h Low Power Mode. Critical correction identified: the current data note says not to attribute Ultra 3 satellite SOS/messaging features to Ultra 4. That is incorrect: Apple's current Ultra 4 product specifications include satellite connectivity/Emergency SOS via satellite, and Apple support says satellite functions require Ultra 3 or later. Availability is region-limited: Apple's current watchOS feature-availability page lists Emergency SOS via satellite for the US and UK but not Jordan. This must be corrected in the guide only after owner approval, distinguishing supported US/UK markets from unsupported/unlisted Jordan availability. Do not imply satellite SOS is universally available on every Ultra 4 in every country or on every regional hardware purchase.
- Home Printers: Brother UK product sources support the UK-side MFC-L8390CDW, MFC-L3740CDW, HL-L3240CDW and DCP-L2660DW model numbers and their UK electrical specifications. The guide correctly distinguishes US MFC-L8395CDW vs UK MFC-L8390CDW, US MFC-L3780CDW vs UK MFC-L3740CDW, US HL-L3280CDW vs UK HL-L3240CDW, and US DCP-L2640DW vs UK DCP-L2660DW. These are regional counterpart models, not identical SKUs. Preserve warnings about 110–120V US models versus 220–240V UK models, and verify toner/drum/belt/waste-toner compatibility by exact regional model. The title and summary correctly describe this as UK-focused rather than claiming equal market coverage.
- Selected external sources checked: Oral-B UK's iO range comparison; Logitech G UK PRO X2 SUPERSTRIKE and G309 pages plus Logitech support specification; Apple Jordan Ultra 4/SE 3 and Apple watchOS feature availability/support satellite documentation. These support only the specific findings recorded above.
- Confirmed issue requiring owner approval: correct the Ultra 4 satellite feature note. Recommended wording should say Ultra 4 supports satellite communications in supported countries; Apple's current list includes the UK and US but not Jordan, and availability also depends on the exact device/market and feature. No content edit was made.
- Catalogue coverage now includes all 25 guide records (100 product entries) in at least one structured read-only pass. The work remains a first/second-level audit, not a full validation of every Amazon search result, price, stock status, warranty, regional SKU, every factual statement, or rendered page. The remaining work is to consolidate confirmed issues and run targeted exact-listing checks before proposing approved edits.
- Next step: compile a prioritised owner approval list separating (A) confirmed factual corrections, (B) confirmed UI/content quality issues, (C) unverified Amazon US/UK search-result and SKU checks, and (D) planned growth/SEO tasks. No production content or deployment was changed.

## 24 November 2026 — Post-audit production verification after documentation-only commit
- Read-only verification of https://smartpickhub.pages.dev/deployment.json now reports production commit 738077fa0667d1d06d22c2ed076ea8248a41de4e, branch main, generatedAt 2026-11-24T07:26:57.726Z. GitHub commit inspection confirms 738077f changed only MASTER_PROJECT.md (documentation log); it did not change source code, content, products, templates, or deployment configuration.
- The current main branch has subsequent documentation-only audit-log commits; production is at the earlier documentation-only commit 738077f. This is a build/deployment marker update caused by the repo's normal main-branch deployment pipeline, not a content change authored in the audit.
- Current production sitemap-0.xml was re-read and still lists exactly 29 URLs (homepage, disclosure, /guides/, 25 guides, /how-we-research/). robots.txt remains User-agent: * Allow: / with sitemap-index.xml. The public /guides/ page remains accessible and reports 25 guides available.
- Conclusion: deployment marker advanced after a documentation-only commit, but verified public guide count, sitemap URL count, robots policy and guide library remain unchanged. No public content or affiliate records were altered.

## 24 November 2026 — Approved batch remediation (review branch)
- Owner requested that the identified issues be fixed together. Created isolated branch `fix/batch-verified-2026-11-24` from current `main`; no changes were made directly to `main`.
- Corrected the Apple Watch Ultra 4 satellite note using current Apple technical specifications and support availability documentation. The guide now states that Ultra 4 supports satellite communications (Emergency SOS, Messages and Find My) on supported models/markets, distinguishes UK/US Emergency SOS availability from Jordan, and notes carrier-plan/model/region conditions. Official references: https://www.apple.com/apple-watch-ultra-4/specs/ and https://www.apple.com/watchos/feature-availability/.
- Rewrote the COSORI TurboBlaze availability note to remove the internal-process phrase “captured data” while preserving the verified US 120V/60Hz/1,725W warning and explicitly stating that the UK page does not publish a voltage in its listed specifications. No UK voltage was inferred.
- Removed public editorial workflow-state text from the homepage featured cards and the Buying Guides index. Cards now use a neutral buyer-facing reminder rather than displaying the internal `editorialStatus` value.
- Removed the duplicate early Amazon button group from each product section, retaining one marketplace-link group per product alongside one clear explanation that the buttons open search results rather than verified direct product listings. Removed the repeated article-level Associate statement because the shared site footer already contains the required statement; link-level paid-link labels remain.
- No Amazon identifiers, ASINs, prices, ratings, availability claims, product counts, guide titles, publication dates, affiliate IDs, sitemap, robots rules, Cloudflare settings, or production content were changed. Unverified regional search phrases (including Roborock Saros 10R UK) remain flagged and unchanged because the validator requires both marketplace fields and no exact UK listing was verified; changing the phrase would risk inventing a product-market match.
- Validation status: source edits prepared on the isolated branch. GitHub Actions CI/build and rendered-page checks are still required; do not merge or deploy until the PR checks pass and the owner reviews the diff.
- Next step: open a draft pull request for review, then run the repository's full check/validate/build/smoke/accessibility workflow on the PR head. Production remains unchanged.


## 24 November 2026 — CTA placement correction following owner clarification
- Owner clarified that the two Amazon marketplace button groups per product are intentional: the first group is an early/quick action for visitors who do not scroll through the full guide, while the second appears after product details for readers who review the evidence before clicking.
- Reinstated the early marketplace button group near the product heading on the review branch. Both CTA positions are retained; the explanatory affiliate-context paragraph remains once per product, and the shared footer remains the sole general Amazon Associate disclosure. The change removes the accidental loss of a deliberate conversion/UX feature from the initial batch remediation.
- No change to marketplace destinations, tracking IDs, button behavior, product data, or production. PR #37 remains a draft and requires CI/rendered-page review before merge.

## 24 November 2026 — PR #37 merged and production handoff
- Owner explicitly approved merging PR #37. The pull request was changed from draft to ready and merged by squash at 2026-11-24 08:01:24 UTC.
- Merge commit: `ed717f836323228c80a35e839b4e16b1a8a09a98`; verified GitHub `main` now points to this exact commit. PR #37 is closed with `merged=true`.
- The merged changes cover: verified Apple Watch Ultra 4 satellite feature/region wording; COSORI regional voltage wording without unsupported inference; removal of internal editorial status from homepage and guide index cards; retention of both intentional Amazon CTA positions; and project-log updates.
- Pre-merge GitHub Actions run #907 (run ID `45350133248`) completed successfully for all executed checks, including Astro/content validation, dry-run product intake, catalogue/affiliate destination validation, keyword universe generation, static build, Pinterest RSS validation, and generated-page/SEO/JSON-LD/affiliate smoke tests. The axe accessibility and Lighthouse desktop/mobile/template steps were skipped by the workflow; do not report them as passed.
- Cloudflare PR preview deployment for head `16e9072` reported success. An earlier intermediate commit preview reported a failed build, but the final head preview was successful. No visual browser inspection was completed in this session.
- Merge authorises the normal main-branch deployment pipeline. Production deployment completion and the live deployment marker still need post-merge verification; do not claim production is updated until confirmed.
- No changes were made to Amazon identifiers, tracking IDs, ASINs, prices, ratings, inventory claims, sitemap or robots settings in this remediation.
- Next step: verify Cloudflare's post-merge production deployment and inspect the live homepage, Buying Guides index and one product guide. Then resume the prioritised unresolved audit items and growth work without repeating completed fixes.


## 24 November 2026 — Google indexing and sitemap diagnostic follow-up
- Owner supplied Google Search Console screenshots for Page indexing, the submitted sitemap index, child sitemap, homepage URL Inspection, and the Portable Power guide.
- Page indexing report was still processing data; it did not yet provide a usable indexed/not-indexed breakdown.
- Search Console sitemap index detail showed Last read 2026-11-22, Discovered pages 0, status "Sitemap could not be read". The child `/sitemap-0.xml` detail showed Last read 2026-11-19, Discovered pages 0, same status. No expanded diagnostic reason was visible in the supplied screenshots.
- Homepage URL Inspection confirms URL is on Google and indexed. Details: last crawl 2026-11-19 1:26:28 PM, Googlebot smartphone, crawl allowed Yes, page fetch Successful, indexing allowed Yes, user-declared canonical is the homepage URL, Google-selected canonical is the inspected URL. Discovery section showed "Temporary processing error" for Sitemaps and no referring page detected.
- Portable Power guide URL Inspection (index data) showed URL is unknown to Google, no referring sitemap detected, no referring page detected, and no previous crawl (N/A). Its live test on 2026-11-24 showed URL is available to Google, page can be indexed, and one valid Breadcrumb item detected. Owner reported daily indexing request quota exhausted; no manual request was sent.
- Read-only public checks continue to show sitemap index with one child sitemap and child sitemap listing 29 URLs; robots.txt allows crawling and references sitemap-index.xml. Repository uses Astro 7.4.12 and @astrojs/sitemap 3.7.5; astro.config.mjs has production site https://smartpickhub.pages.dev and sitemap() integration. No source or sitemap configuration change is justified by current evidence.
- Read-only link extraction confirms homepage links to six featured guides and /guides/. The /guides/ index links to all 25 guide URLs. The Portable Power guide links to /guides/, homepage, research and disclosure pages, and its own sections, but no cross-guide related-guide links were observed in the extracted links.
- Official Google Search Console documentation says sitemap fetch/parse failures can be transient, Google retries for a few days, and sitemap submission is an additional discovery method rather than a guarantee of crawl/indexing. Recent Google Search Central community cases from Nov 2026 describe similar "Sitemap could not be read"/zero-discovered behavior on Cloudflare Pages despite externally accessible sitemaps; these are anecdotal and do not prove the same cause here.
- No sitemap resubmission, URL indexing request, code edit, configuration change, or production deployment was performed. TinyFish browser automation inspection of raw HTTP headers could not start because its wallet balance was negative; this is a tooling limitation, not a site finding.
- Current next step: inspect `https://smartpickhub.pages.dev/guides/` in Search Console to determine whether Google knows/crawled the main guide index. If it is unknown or not crawled, prioritize its discovery and crawl path; if it is indexed, investigate crawl paths and Googlebot fetches for individual guide URLs. Continue monitoring sitemap status without resubmitting or changing it until there is a specific technical error.


## 24 November 2026 — Search Console inspection of the Buying Guides index
- Owner supplied Search Console index inspection and live-test screenshots for `https://smartpickhub.pages.dev/guides/`.
- Indexed-data tab: "URL is not on Google"; Page indexing reason "URL is unknown to Google"; no referring sitemap detected; no referring page detected; Last crawl/Crawled as/Page fetch/Indexing allowed all N/A. This means Search Console has no recorded crawl for this URL, not that it has identified a crawl-blocking directive.
- Live test on 2026-11-24 12:10 PM: "URL is available to Google"; Page availability says "Page can be indexed"; no enhancements detected. This confirms the live test can fetch the URL and did not report an indexing prohibition at test time.
- Together with the earlier homepage inspection (homepage indexed and fetched successfully) and public link extraction (homepage links to /guides/, while /guides/ links to all 25 guide URLs), current evidence points to a discovery/processing gap rather than a demonstrated robots/noindex/fetch failure. It does not establish the root cause and does not prove Google has crawled the live rendered link graph.
- Owner previously reported the daily URL indexing request quota was exhausted. No indexing request was made from this inspection; do not ask the owner to retry while quota remains exhausted.
- No code, sitemap, robots, Cloudflare, content, or deployment changes were made.
- Next step: use the Search Console Links report (internal links section) to check whether Google has recorded the homepage -> /guides/ link, and inspect the Pages report for the current not-indexed reason distribution. Do not submit mass indexing requests or alter sitemap configuration without a concrete new diagnostic.


## 24 November 2026 — Search Console Links report review
- Owner supplied the Search Console Links report screenshot. It shows External links Total 0, Internal links Total 0, Top linked pages "No data", and Top linking sites "No data".
- This is a report-data observation only. It does not mean the website has no links: independent live-page extraction already confirmed homepage links to /guides/ and six featured guides, and the /guides/ index links to all 25 guide URLs.
- In combination with the Search Console inspections (homepage indexed; /guides/ and Portable Power unknown to Google with no recorded crawl; both live tests available to Google) and sitemap reports (0 discovered pages; "Sitemap could not be read"), the evidence indicates Search Console has not yet recorded the site's wider discovery/link graph. Root cause remains unproven.
- No indexing request was made because owner reported the daily quota exhausted. No site, sitemap, robots, Cloudflare or source-code changes were made.
- Next diagnostic: inspect Google's stored crawled HTML for the homepage using URL Inspection > View Crawled Page (not Live Test), and confirm the actual homepage anchor to /guides/ appears in Google's last crawled document. If the stored crawl does not include it, inspect the rendered navigation/link output and crawlable anchor markup; if it does include it, leave code unchanged and allow Google processing time while monitoring Sitemap and Page indexing reports.


## 24 November 2026 — Live-tested HTML inspection of the Buying Guides index
- Owner uploaded the HTML returned from Search Console's live-tested page view for `https://smartpickhub.pages.dev/guides/` (document title: "Buying Guides | SmartPickHub"; canonical matches the /guides/ URL).
- The returned HTML contains `<meta name="robots" content="index, follow, max-image-preview:large">`, a self-referencing canonical, a normal server-rendered navigation anchor to `/guides/`, and the full guide-card grid in the HTML itself.
- Confirmed 25 guide cards are present in the HTML, each with ordinary crawlable `<a href="/guides/<slug>/">` links (including both cover and title/read-guide links). Thus guide discovery does not depend on client-side JavaScript creating the links. The search/filter JavaScript only filters existing cards; it does not inject the guide links.
- The HTML includes a valid page title and meta description. No noindex directive is present in the supplied HTML.
- Scope caution: the supplied HTML is the `/guides/` page, not the homepage's crawled HTML. It proves Google live-test output for the index page contains the 25 guide links; it does not prove the homepage's stored Google crawl contains its `/guides/` anchor.
- Conclusion: no HTML/link-rendering defect is demonstrated on `/guides/`; do not change its markup or add JS workarounds. Current obstacle remains Google index data showing the page is unknown/not yet crawled, alongside sitemap processing errors. Root cause remains unproven.
- No source changes, deployment, sitemap resubmission, or URL indexing request performed (owner previously reported daily quota exhausted).
- Next: pause repeated URL inspection requests until quota resets and allow Google processing time; review the Search Console Page indexing and Sitemaps reports for changed status. Separately inspect sitemap HTTP response/headers through an available read-only method before considering any sitemap configuration change.


## 24 November 2026 — Search Console Pages report still processing; pause duplicate checks
- Owner supplied another screenshot of Search Console > Indexing > Pages at 2026-11-24 11:30. The report still says "Processing data, please check again in a day or so" in both the summary and "Why pages aren't indexed" area; no reason rows, counts, or validation details are available yet.
- This is a repeat status observation, not a new technical failure. Do not ask the owner to resend or re-capture already supplied screenshots/results. Treat all earlier Search Console evidence in this log as the baseline.
- Consolidated current evidence: homepage indexed and crawled successfully on 2026-11-19; /guides/ and Portable Power are unknown to Google with no recorded crawl; live tests say both URLs are available/can be indexed; live-tested /guides/ HTML has index,follow, self-canonical, metadata and all 25 ordinary crawlable guide links; sitemap index and child sitemap show "Sitemap could not be read" and 0 discovered pages; Links report shows 0 internal/external links and no data. No confirmed noindex, robots block, or global fetch failure.
- Decision: stop repeating manual URL inspections, live tests, and screenshots while Search Console is still processing and indexing quota is exhausted. Allow at least 24–48 hours for Google's reporting/crawl processing, then review only for changed status. Do not resubmit sitemap, request indexing in bulk, edit robots/sitemap, or change production code absent new evidence.
- No code, configuration, deployment, sitemap, analytics, Pinterest, or AI-search changes were made in this check.
- Next work while waiting should be non-production and non-duplicative: continue read-only project audit of GA4 implementation, Pinterest RSS/social assets, structured metadata/AI discoverability, and record gaps; make no changes or publishing actions without owner approval.


## 24 November 2026 — Bing Webmaster Tools registration and dashboard baseline
- Owner confirmed Bing Webmaster Tools was configured previously and supplied the existing dashboard screenshot. Do not ask to register/add/verify the property again unless later evidence shows the property was removed or verification failed.
- The selected property in the screenshot is `smartpickhub.pages...`, consistent with the SmartPickHub Pages site. Dashboard is open and accessible, confirming the site is registered in Bing Webmaster Tools.
- Search Performance dashboard currently displays Total Clicks = 0 and Total Impressions = 0. The visible chart shows a single date tick, 22 Nov; screenshot does not expose the full report date range, so record these as the displayed dashboard values only, not a definitive all-time or lifetime total.
- AI Performance section is present and marked BETA in the left navigation. No AI citation/mention/visibility metrics are shown in this screenshot; availability of the feature is not evidence of actual AI visibility.
- Screenshot does not show URL Inspection, Sitemaps, IndexNow history, Site Explorer, Site Scan, backlinks or keyword research results. Their current states/results remain unknown from this evidence. Prior project record separately confirms IndexNow submission of 29 URLs succeeded, but Bing crawl/indexing and search impressions/clicks were not thereby proven.
- Decision: treat Bing Webmaster Tools setup as completed. Do not repeat registration/verification. Next inspect existing Bing reports (Search Performance date range and URL/Sitemap/IndexNow status) and AI Performance data, recording actual metrics and date ranges. No configuration changes, URL submissions, or publishing actions performed in this review.


## 24 November 2026 — Bing AI Performance baseline confirmed (repeat review)
- Owner states this AI Performance report had already been reviewed previously. Personal conversation history confirms an earlier review on 2026-11-24 around 04:44 UTC: last 30 days showed Total Citations 0 and Avg. Cited Pages 0, with no Grounding Queries or cited pages recorded. The earlier review explicitly noted this metric covers Microsoft Copilot and partners, not ChatGPT/Gemini/Claude/Perplexity.
- New owner screenshot at 11:34 local shows Bing Webmaster Tools > AI Performance (BETA), citation sources "Microsoft Copilots and Partners", date range 3M selected. Total Citations = 0; Avg. Cited Pages = 0; chart is flat at zero across Sep–Nov. Grounding Queries tab selected; no query rows are visible in the captured viewport. The Pages tab is available but was not opened in this screenshot.
- Interpretation: Bing's AI Performance currently records no citations / cited pages for the selected 3-month view. This is a measured absence of reported citations in this Bing report, not proof that SmartPickHub is never referenced by any AI system. It does not report all AI platforms.
- Do not repeat AI Performance setup or ask the owner to open the same report again. Record this as already reviewed, with 30-day and 3-month zero baselines.
- No configuration changes, content changes, indexing submissions, or deployments performed.
- Next useful work: continue to the next uncompleted diagnostic, not repeat Bing AI Performance. Review existing Bing Sitemaps / URL Inspection / IndexNow history only if not already captured in the project record; otherwise proceed to the previously planned GA4 implementation audit, Pinterest RSS/social assets, and AI crawler/content readiness checks.


## 24 November 2026 — Bing health assessment and initial GA4 implementation audit
- Bing assessment: property registration is confirmed; prior IndexNow submission of 29 URLs completed successfully; current Bing dashboard screenshot shows 0 clicks and 0 impressions, and AI Performance shows 0 citations / 0 average cited pages over 3 months. These metrics do not establish a Bing technical failure, but they also do not prove Bing is crawling/indexing pages. Verdict: setup signals are present; search visibility/indexing remains unverified, so it is not accurate to call the entire Bing setup 'all good, only time'.
- Microsoft official documentation reviewed: IndexNow notifications do not guarantee crawl or indexing; Bing may take a couple of weeks to discover/show a newly published or substantially revamped site; URL Inspection and Site Explorer are the appropriate diagnostics. Sources: Bing IndexNow FAQ (https://www.bing.com/indexnow/getstarted), Bing Webmaster support (https://www.bing.com/webmasters/help/webmaster-support-24ab5ebf), Bing URL Inspection help (https://www.bing.com/webmasters/help/URL-Inspection-55a30305).
- GA4 source audit: current src/layouts/Layout.astro head contains title, description, canonical, Google verification, Pinterest domain verification, Open Graph/Twitter conditional image metadata, but no Google tag gtag.js, no GA4 Measurement ID, and no Google Tag Manager container snippet. package.json has no analytics/tag-manager dependency. The homepage uses this shared Layout, so this code path does not inject GA4 across pages. The user's earlier GA4 Tasks screenshot showed 'Set up data collection' incomplete. This strongly indicates GA4 web data collection has not been completed in the repository, but Cloudflare Zaraz or an external edge injection was not audited and cannot be ruled out from source files alone.
- Pinterest/RSS code review: src/pages/rss.xml.js generates RSS with only guides marked publicationStatus=published and editorialStatus=Approved for publication, uses /images/pinterest/<slug>.png, and sets RSS content type. scripts/generate-pinterest-images.mjs generates original 1000x1500 PNG Pinterest artwork and 720x1080 WebP derivatives for all catalogue guides. scripts/build-social-snippets.mjs creates dist/social-snippets.json only for approved/published guides. This confirms implementation exists in source; it does not verify production RSS HTTP response, Pinterest ingestion, pin publication, or Pinterest analytics.
- Existing known issue retained: homepage call to Layout does not pass socialImage, so homepage source lacks conditional og:image and Twitter large-image tags. This was already identified in previous audit; no change made.
- No production source, configuration, tracking ID, Bing submission, Pinterest pin, or deployment changes were made.
- Next step: in GA4 Admin > Data streams > web stream for smartpickhub.pages.dev, inspect/copy the Measurement ID (G-...). Then compare it with Cloudflare Zaraz settings and repository configuration before proposing any installation. Do not add a tag until the correct ID and any existing edge-injected tag are verified to avoid duplicate page_view events.


## 24 November 2026 — GA4 Web Stream details supplied by owner
- Owner supplied the existing GA4 Web stream details screenshot and Measurement ID `G-Q7XK4V953R`. This confirms the GA4 property/Web stream was already created; do not repeat stream creation or ask for this ID again.
- Stream name: `SmartPickHub Production`; stream URL: `https://smartpickhub.pages.dev`; Stream ID: `16395435693`; Measurement ID: `G-Q7XK4V953R`.
- Enhanced Measurement is visibly enabled. GA4 displays the warning: `Data collection isn't active for your website.` Therefore the remaining issue is tag delivery/installation or event reception, not missing GA4 stream setup.
- Source inspection of `src/layouts/Layout.astro` found no gtag.js / Google tag or GTM snippet. Cloudflare Zaraz or another external/edge injection has not yet been inspected, so check for an existing tag there before proposing code changes. Avoid duplicate page_view events.
- No changes to site code, GA4 settings, Cloudflare configuration, or deployment were made.
- Next: inspect Cloudflare Zaraz settings and/or the live site's served HTML/network tag delivery read-only. Confirm whether Google tag ID `G-Q7XK4V953R` is present and firing. Only then recommend the smallest safe fix; require owner approval before any production change.


## 24 November 2026 — GA4 browser Network test (owner screenshot)
- Owner tested the live production homepage in Chrome DevTools > Network with the filter `gtag` and reloaded the page. Screenshot shows `0 / 25 requests` matching the filter, with no request rows. The earlier `collect` filter also showed no matching requests.
- Combined with the GA4 Web Stream warning `Data collection isn't active for your website` and the absence of gtag/GTM code in `src/layouts/Layout.astro`, this is strong evidence that the live homepage is not loading a Google tag through the page's current request path. It does not yet rule out unusual blocked requests, consent/ad-blocking effects, or alternate tag loading paths; do not claim the exact root cause until one final check.
- No tag installation, configuration changes, or production deployment performed.
- Next diagnostic: in Network, clear the filter, reload with DevTools open, then filter `googletagmanager` (or `gtag/js`). If no request appears, confirm tag script is absent. After that, inspect browser Console for CSP/network errors only if needed. Then prepare the smallest code change to load Google tag ID `G-Q7XK4V953R` once in the shared layout, but only after explicit owner approval and checking for duplicate tags. Verify using `gtag/js` and `g/collect` plus GA4 Realtime/DebugView after deployment.


## 24 November 2026 — GA4 tag-loader verification completed
- Owner repeated live Chrome DevTools > Network test on the production homepage using filter `googletagmanager`, with DevTools open during reload. Screenshot shows 0 / 25 requests matching the filter and no request rows.
- Combined evidence: `collect` filter returned no requests; `gtag` filter returned no requests; `googletagmanager` filter returned no requests; GA4 Web Stream displays `Data collection isn't active for your website`; shared Astro layout source has no Google tag or GTM snippet.
- Assessment: Google Analytics tag is not being loaded through the observed production page request path. This is now a confirmed practical diagnosis for the tested browser session; no evidence yet of a live GA4 tag firing. A browser extension, consent mechanism, or unusual request path is theoretically possible but no indication of one is present in the supplied screenshots.
- GA4 stream already exists: SmartPickHub Production, Stream ID `16395435693`, Measurement ID `G-Q7XK4V953R`, Enhanced Measurement enabled. Do not recreate stream or ask for ID again.
- No code, Cloudflare, GA4, or production changes performed. Next: propose the minimal shared-layout Google tag integration using the existing Measurement ID, explain exact scope and validation, and obtain explicit owner approval before modifying source or merging/deploying. After approval, verify `gtag/js`, `g/collect`, and GA4 Realtime/DebugView.


## 24 November 2026 — Readiness gate before expanding new category clusters
- Owner asked whether the prior Google, Bing, AI-search and GA4 work is complete before expanding the five new clusters. Decision: not all foundations are complete; do not treat discovery/indexing/analytics as closed. Keep PR #39 research-only and do not publish or import products yet.
- Google Search Console: Homepage indexed and previously crawled successfully (19 Nov). /guides/ and Portable Power were reported URL unknown to Google, with no recorded crawl/referring page/referring sitemap; live tests passed and /guides/ live-tested HTML contains index,follow, self-canonical and 25 normal HTML guide links. Sitemap index/child sitemap previously reported Couldn't fetch/Sitemap could not be read and 0 discovered URLs. Exact cause unresolved. Links report displayed 0 internal/external links; Pages report was still processing at latest screenshot. Owner reported daily URL indexing quota exhausted. Google work is partially diagnosed, not complete. Outstanding: read-only sitemap HTTP/header/response checks and updated GSC report after processing. No sitemap/robots edits without evidence.
- Bing Webmaster Tools: Property registration confirmed; prior IndexNow submission of 29 URLs succeeded. Dashboard showed 0 clicks/0 impressions; AI Performance showed 0 citations/0 average cited pages over 3 months. Air Fryers guide indexed; live test passed with no SEO/GEO issue and JSON-LD/OpenGraph detected. Portable Power Index tab showed Blocked while Bing Live URL passed and detected JSON-LD + OpenGraph. URL exists in sitemap and robots allows crawlers. Exact index-side reason unresolved. Bing work is partially complete; zero metrics do not prove technical failure nor that waiting alone will solve it.
- AI visibility: Bing AI Performance measures Microsoft Copilots/partners only; it showed zero citations. It does not represent ChatGPT, Gemini, Perplexity or Claude. No verified citations/mentions from other AI answer engines; no systematic cross-platform prompt baseline. No comprehensive production crawler-access log audit.
- GA4: Existing stream SmartPickHub Production; Stream ID 16395435693; Measurement ID G-Q7XK4V953R; Enhanced Measurement enabled. GA4 reported data collection inactive. Owner's live Chrome Network tests for collect, gtag and googletagmanager returned zero matching requests; main shared layout lacks tag. PR #38 is a separate draft branch with consent-gated GA4; not merged/deployed. No privacy/cookie policy found at expected Astro routes, no verified Cloudflare Zaraz inspection, no tracker inventory; owner does not know whether Meta Pixel, Pinterest Tag, Zaraz or other trackers exist. CI/build status and post-deploy Realtime validation not verified. GA4 is not complete.
- Pinterest: Source implementation exists (approved/published RSS, 1000x1500 PNG Pinterest artwork, 720x1080 WebP derivatives, social-snippets JSON). This proves code generation only. Production RSS fetch, Pinterest ingestion, pin publication, outbound clicks and analytics remain unverified. Homepage socialImage propagation / OG-Twitter image gap remains open.
- Expansion decision: Keep PR #39 research-only. Before public pages/product imports, resolve Google sitemap/index discovery; Bing Portable Power blocked discrepancy and coverage; GA4 tracker inventory, consent/privacy, CI and post-deploy Realtime; Pinterest production ingestion/analytics and homepage social metadata; dated AI visibility baseline beyond Bing and crawler access. Do not repeat Bing registration, IndexNow, AI Performance screenshot, GA4 stream creation or prior Network tests. No production changes during this checkpoint.


## 29 November 2026 — Single-sitemap remediation staged (not deployed)
- GSC continued to report “Sitemap could not be read” after the owner removed and re-submitted the existing sitemap index. Do not repeat delete/re-submit again until the underlying source/deployment has changed.
- Read-only fetch showed `sitemap-index.xml` linking to `sitemap-0.xml`; the child lists 29 URLs: 25 approved guides plus homepage, guide index, affiliate disclosure and How We Research. Live robots.txt referenced the index. The files are generated by Astro's `@astrojs/sitemap` integration, not tracked as standalone repository files.
- On isolated branch `fix/single-sitemap-20261129`, removed the integration from `astro.config.mjs`, added custom static endpoint `src/pages/sitemap.xml.js` generating one standard XML urlset from four static routes and only published + editorially approved guides, updated `src/pages/robots.txt.js` to reference `/sitemap.xml`, and added smoke-test checks for 29 expected URLs, HTTPS/uniqueness, namespace, and absence of the old index/child outputs.
- Branch is not merged. No production deployment, live validation of the new file, or GSC resubmission occurred. The sitemap issue remains unresolved pending preview build and raw-response validation. Do not merge or deploy without owner review of preview evidence.
- Next: inspect branch preview build; verify HTTP 200, `application/xml`, parseable XML, exactly 29 URLs, robots reference, and 404/absence for old sitemap pair. Then run available QA and request owner approval before merging.


## 29 November 2026 — Preview confirms single sitemap route
- Cloudflare screenshot confirms latest branch commit `f001cc0` has a successful Preview deployment at `https://b32a1356.smartpickhub.pages.dev`.
- Read-only fetch of the exact deployment confirms `/sitemap.xml` returns a sitemap parsed as 29 URLs (25 guide pages plus four static pages). All listed URLs use the isolated preview host `smartpickhub-preview.pages.dev`.
- Legacy `/sitemap-index.xml` and `/sitemap-0.xml` both return 404 on this latest deployment. Preview robots.txt correctly remains `User-agent: * / Disallow: /`.
- This is preview-level route/structure verification, not production verification. Response headers and complete smoke-test report were not independently captured. No merge, production deployment, or GSC resubmission performed. Production remains unchanged.
- Next: obtain explicit owner approval to merge/deploy; then verify production sitemap/robots/legacy paths and submit the new sitemap once in GSC.


## 29 November 2026 — Owner approved release; latest PR preview failed
- Owner approved proceeding with merge and production deployment of the single-sitemap change.
- Created PR #43 to main: https://github.com/ralabsi95-spec/smartpickhub/pull/43. Head `e268052459a6b309b842162e6771cbb55d843679`; 12 commits, 6 changed files; main comparison 12 ahead / 0 behind.
- Cloudflare bot reported latest PR preview build for `e268052` failed at 06:59:33 UTC. Earlier preview commit `f001cc0` succeeded and the endpoint returned a parseable 29-URL sitemap; this does not establish that the current PR head builds.
- GitHub combined status and workflow-run lookup returned no checks/runs for the PR head. Cloudflare build-log link was identified, but authenticated log retrieval could not start because the browser automation wallet balance was -$0.472. Failure cause remains unknown.
- **Release blocked:** PR #43 remains open/unmerged; no production deployment or GSC resubmission. No main branch, production site or Pages settings changed.
- Next: read the Cloudflare log for `e268052`, fix only the evidenced cause, require a successful preview on the current head, validate sitemap/robots/legacy paths, then merge. After production validation, submit the single `sitemap.xml` once in GSC.


## 29 November 2026 — Single-sitemap production release verified
- Owner approved immediate merge. PR #43 was merged to `main` at 2026-11-29 10:20:32 UTC; merge commit `28cfd52eb9dc4ff85a31a977e3e3a7afec6480c8`.
- Post-merge checks on the merge commit completed: Cloudflare Pages Production success; Cloudflare Workers Build success; Cloudflare Pages Preview success; GitHub `build-and-audit` success. Notification jobs were skipped/success as expected. This supersedes the earlier failed check on the pre-merge PR head.
- Read-only production fetch confirms `https://smartpickhub.pages.dev/sitemap.xml` is served as a 29-URL sitemap: 25 approved guides plus homepage, guide index, affiliate disclosure and How We Research. The URLs use the production canonical host.
- Production `robots.txt` content declares `https://smartpickhub.pages.dev/sitemap.xml`.
- Initial unparameterized reads of `/sitemap-index.xml` and `/sitemap-0.xml` still returned the former sitemap content. Cache-busting reads using a verification query returned 404 for both legacy paths. This strongly suggests cached legacy responses on the unparameterized URLs; do not describe the old paths as fully purged at every edge until rechecked after cache expiry / with direct HTTP status and headers.
- Homepage production metadata was fetched: canonical is `https://smartpickhub.pages.dev/`; robots metadata is `index, follow, max-image-preview:large`. The site is publicly crawlable.
- GSC has NOT yet been resubmitted. Do not repeat removal/re-submission of the old sitemap. Next action: submit `https://smartpickhub.pages.dev/sitemap.xml` once in Google Search Console, then monitor its processing status and Google indexing. No content/product imports or guide edits were made.
- Response headers/content-type were not independently captured in this verification; sitemap parsing and 29-URL extraction were confirmed by the fetch service.


## 30 November 2026 — 1,000 buyer-intent opportunity programme started (research branch only)

- Owner directed resuming the 1,000 new buyer-intent keyword/opportunity programme, mapping each opportunity to real products, components/accessories and preparing complete evidence-backed drafts for publication only when finished and separately approved.
- Read `MASTER_PROJECT.md`, `AGENT_HANDOFF.md`, `PRODUCT_DISCOVERY_AUTOMATION_SCALE_PLAN.md`, `PRODUCT_INGESTION_PLAYBOOK.md`, `PRODUCT_STRUCTURED_DATA_POLICY.md`, `src/data/keyword-clusters.json` and `src/data/products.json` before continuing. Existing baseline: 25 published guides / 100 product records, 12 seed clusters. No existing product records were re-imported.
- Created research-only branch `research/buyer-intent-1000-batch-01` from main `df225f2baed8cb71a6929d983eb2b4a21d20d12d`. Added `research/BUYER_INTENT_1000_BATCH_01.md` with 80 deduplicated UK candidate phrases: 40 dehumidifier and 40 heated-clothes-airer opportunities. These are candidate phrases, not measured search demand or 80 separate page proposals.
- Mapped product families and components/accessories. Model-specific source evidence currently covers MeacoDry Arete Two 12L/20L, Lakeland Dry:Soon Deluxe 3-Tier 24909 and Minky SureDri 4 Tier 23m. Dunelm Extra Large 3 Tier is a retailer-only candidate needing manual/label and availability verification. Meaco DD8L Pro, EcoAir DD1 and JML DriBUDDI remain incomplete candidates.
- UK only in batch 01. US research is not yet started. Search volume/KD/CPC are all unknown; no paid keyword credits were used. Amazon UK ASIN/direct listing checks and exact product availability are not complete. No product image rights were assessed.
- No guide draft, product catalogue record, affiliate destination, public page, sitemap entry, code change, Cloudflare setting or production deployment was created. No publication or release is authorised by this research record.
- GSC context: owner removed the obsolete `/sitemap-index.xml` entry; current `/sitemap.xml` remains alone. Owner explicitly asked to stop spending time on sitemap diagnostics and resume the 1,000-opportunity work. Do not restart indexing troubleshooting without a request or material new evidence.
- Next: validate the two category candidates against exact manufacturer manuals/variants, current UK retailer/Amazon search relevance, accessory compatibility and SERP overlap; then continue in bounded batches while preserving IDs DH-001..040 and HA-001..040. Keep candidate inventory separate from published routes and require QA + owner release approval.



## 30 November 2026 — Buyer-intent programme batch 02

- Added `research/BUYER_INTENT_1000_BATCH_02.md` on research branch `research/buyer-intent-1000-batch-01`: 120 UK candidate opportunities covering Wi-Fi 7 mesh, Thunderbolt/USB-C docks and portable SSDs.
- Cumulative raw candidate inventory is 200/1,000 (80 batch 01 + 120 batch 02). This count is not validated search demand; measured volume/KD/CPC remain unknown/null.
- Primary manufacturer evidence captured for TP-Link Deco BE65/BE65 Pro/BE25, ASUS ZenWiFi BQ16, CalDigit TS5 Plus, OWC Thunderbolt 5 Dock, Samsung T9 and Crucial X10 Pro. Candidate status only; exact regional SKU, retailer availability and accessory compatibility remain to be verified.
- Mapped components/accessories and identified three provisional guide intents. No new guide drafts, product records, images, ASINs, affiliate links, routes or QA runs were created.
- No changes to main, source code, catalogue, Cloudflare Pages, sitemap, robots or production. Research branch only; no PR or deployment.
- Next: batch 03 from existing taxonomy (smart-home security, smart lighting/energy, home-office peripherals), then deduplicate and SERP-map batches 01–03 before choosing any page drafts.


## Buyer-intent opportunity programme — batch 03 (30 November 2026)

- Research-only branch: `research/buyer-intent-1000-batch-01`.
- Added `research/BUYER_INTENT_1000_BATCH_03.md` with 90 UK candidate phrases: smart locks and alarms (30), smart lighting and controls (30), smart plugs and energy monitoring (30).
- Cumulative raw inventory: **290/1,000 candidate phrases** across batches 01–03. This is a raw seed count before deduplication and metric qualification, not 290 validated keywords or proposed pages.
- Existing coverage was checked before selecting the batch: camera-focused smart-home security and home-office peripherals were excluded to avoid duplicating published guides/topics.
- Manufacturer-backed examples recorded: Yale Linus L2/L2 Lite/Conexis L2, Nuki Smart Lock Pro 5th Gen, Yale Sync, Ring Alarm 2nd Gen, Philips Hue Matter and TP-Link Tapo L535E. Smart-plug and whole-home energy-meter models remain unverified.
- No search volume/KD/CPC metrics, ASINs, direct Amazon product URLs, approved images, product records, guide drafts, QA, publication, merge or deployment were completed. Existing 25 published guides and 100 product records remain unchanged.
- Next gate: consolidated deduplication + UK SERP overlap check across batches 01–03 and the existing 25 guides before drafting any canonical guide. US-specific research remains separate and outstanding.


## Buyer-intent opportunity programme — batch 04 (30 November 2026)

- Research-only branch: `research/buyer-intent-1000-batch-01`.
- Added `research/BUYER_INTENT_1000_BATCH_04.md` with 90 UK candidate phrases: robotic lawn mowers (30), baby monitors (30), and pet technology (30).
- Cumulative raw inventory: **380/1,000 candidate phrases** across batches 01–04. This is a raw seed count before deduplication/metric qualification, not 380 validated keywords or pages.
- Candidate evidence from manufacturers: Husqvarna Automower 305E NERA/current range, Segway Navimow i Series, Philips Avent SCD951/26 and SCD881 family, VTech VM3250 UK compliance declaration, PETKIT Fresh Element Solo, Tractive DOG 6/CAT tracker family.
- Specific product lifecycle and safety/compatibility cautions were recorded; these remain candidates, not approved catalogue products. All metrics and direct Amazon identifiers remain unverified.
- No product records, page drafts, QA, publishing, merge or deployment. Existing production 25 guides / 100 product records unchanged.
- Next gate: continue with a genuinely unused category, then consolidate and deduplicate batches 01–05 and review UK SERP overlap before any canonical page draft. US-specific research remains outstanding.


## Buyer-intent opportunity programme — batch 05 (30 November 2026)

- Research-only branch: `research/buyer-intent-1000-batch-01`.
- Added `research/BUYER_INTENT_1000_BATCH_05.md` with 90 UK candidate phrases: blenders (30), food processors (30), and rice cookers (30).
- Cumulative raw inventory: **470/1,000 candidate phrases** across batches 01–05. This is a raw seed count before deduplication and metric qualification, not 470 validated keywords or page proposals.
- Existing guide overlap checked: air fryers and espresso machines remain excluded because those dedicated guides are already in the catalogue. These three appliance categories are uncovered topics within the existing kitchen-appliance taxonomy.
- Manufacturer-backed candidates documented: Ninja BN750UK/Blast/BN500UK/BN495UK family; Magimix 5200XL family; Yum Asia Panda/Sakura/Bamboo/Fuji/Hotaru families. Exact model variants, included attachments, UK electrical specifications, lifecycle and warranty remain to be verified before approval.
- No metrics, ASINs/direct Amazon URLs, images, product records, guide drafts, QA, publication, merge or deployment. Production baseline remains 25 guides / 100 product records unchanged.
- Next gate: batch 06 from another uncovered area, followed by consolidated deduplication and UK SERP validation across batches 01–06 before any canonical page drafting. US market validation remains separate.


## Buyer-intent opportunity programme — batch 06 (30 November 2026)

- Research-only branch: `research/buyer-intent-1000-batch-01`.
- Added `research/BUYER_INTENT_1000_BATCH_06.md` with 90 UK candidate phrases: portable tyre inflators (30), portable jump starters (30), and 12V battery chargers/maintainers (30).
- Cumulative raw inventory: **560/1,000 candidate phrases** across batches 01–06. This is a raw seed count before deduplication/metric qualification, not 560 validated keywords or page proposals.
- Existing guide inventory includes automotive dash cameras but no dedicated coverage for these tyre/battery maintenance tasks. UK SERP review must determine whether these remain separate guides or merge.
- Manufacturer evidence: NOCO GB40 and official Boost engine-size guidance; CTEK MXS 5.0 UK variants; Ring RAC830/RAC820. Ring RAC900 lifecycle status explicitly recorded as discontinued September 2026, not a current recommendation.
- Safety gates: jump starters are not battery chargers; confirm vehicle voltage, fuel/engine size, battery chemistry/capacity and exact model; tyre inflation must follow vehicle placard and product manual. No unsafe or improvised electrical instructions.
- No measured metrics, ASIN/direct Amazon URLs, approved images, product records, article drafts, QA, publication, merge or deployment. Production baseline remains 25 published guides / 100 product records unchanged.
- Next gate: batch 07 from an unused category, then consolidated deduplication and UK SERP validation across batches 01–07 before any canonical guide drafting. US validation remains separate.


## Buyer-intent opportunity programme — batch 07 (30 November 2026)

- Research-only branch: `research/buyer-intent-1000-batch-01`.
- Added `research/BUYER_INTENT_1000_BATCH_07.md` with 90 UK candidate phrases: cabin luggage (30), travel backpacks (30), and packing cubes/organisers (30).
- Cumulative raw inventory: **650/1,000 candidate phrases** across batches 01–07. This is a raw seed count before deduplication/metric qualification, not 650 validated keywords or proposed pages.
- Existing guide audit: no dedicated luggage/backpack/packing-cube guide found in the 25-guide catalogue; portable power and USB-C charger coverage intentionally excluded.
- Manufacturer evidence: Osprey Farpoint 40, CabinZero Classic 36L, Samsonite UK cabin luggage range and Eagle Creek Pack-It Reveal packing cubes. Secondary Which? 2026 airline-allowance context included with an explicit requirement to verify official carrier rules and fare allowances.
- No search metrics, ASINs/direct Amazon URLs, approved images, product records, guide drafts, QA, publication, merge or deployment. Production remains 25 guides / 100 products unchanged.
- Next gate: batch 08 from another unused category, then consolidated deduplication and UK SERP validation across batches 01–08 before any canonical guide drafting. US research remains separate.


## 30 November 2026 — Buyer-intent programme batch 08

- Added `research/BUYER_INTENT_1000_BATCH_08.md` on research branch `research/buyer-intent-1000-batch-01`: 90 UK candidate phrases across pressure washers, cordless leaf blowers and garden shredders.
- Cumulative raw candidate inventory: **740/1,000** across batches 01–08; **260 remain**. These are unvalidated candidate phrases, not measured keywords or page counts; search volume/KD/CPC have not been collected.
- Checked the existing 25-guide catalogue: no dedicated guide for these three garden-maintenance buyer tasks. Existing cordless-drill and robotic-lawn-mower coverage was preserved.
- Primary manufacturer references recorded for Kärcher UK, Nilfisk UK, Bosch UK and STIHL UK. Exact model suffixes, kit contents, current lifecycle, accessory compatibility and retailer availability remain to be verified before product approval.
- Recorded technical gates: pressure versus water flow for washers; airflow speed/volume/force and battery runtime for blowers; blade/roller/turbine type and branch/feedstock limits for shredders. No unsafe-use shortcuts are recommended.
- No metrics, ASINs/direct Amazon URLs, prices, ratings, stock claims, approved images, product records, guide drafts, QA, publication, PR/merge or deployment. Production remains 25 published guides / 100 products unchanged.
- Next: batch 09 from a genuinely uncovered category, then consolidated deduplication and UK SERP review across batches 01–09 before any canonical guide drafting. US-specific validation remains a separate outstanding track.


## 30 November 2026 — Buyer-intent research batch 09 completed
- Added `research/BUYER_INTENT_1000_BATCH_09.md` with 90 UK candidate phrases: 30 hedge trimmers (HT), 30 chainsaws (CS), and 30 lawn scarifiers/rakers (LS).
- Cumulative raw candidate inventory is now **830 / 1,000**; **170** remain. This is a raw research count before deduplication, SERP qualification or metrics, not 830 validated keywords or page proposals.
- Manufacturer/technical references recorded: STIHL UK (HSA 50/60, battery working times, RLA 240), Husqvarna UK (hedge trimmer range, 225i/230i/435i), Bosch DIY UK (UniversalChain 18 and ALR 900/AVR 1100 manual).
- Technical distinctions recorded: blade length/tooth spacing and battery runtime for hedge trimmers; bar/chain pitch/gauge/drive-link compatibility and safety for chainsaws; spring-tine versus blade systems, working depth/width and collection for scarifiers.
- Search volume, KD, CPC, SERP overlap, Amazon ASINs/direct links, product approval and US-specific research remain outstanding.
- No product catalogue, guide draft, image, affiliate destination, production setting, PR, merge or deployment was changed. Existing 25 published guides / 100 product records remain untouched.
- Next: batch 10 from uncovered taxonomy; after reaching 1,000 raw candidates, conduct one consolidated deduplication and SERP-intent review before guide drafting.


## 30 November 2026 — Buyer-intent research batch 10 completed
- Added `research/BUYER_INTENT_1000_BATCH_10.md` with 90 UK candidate phrases: 30 stand mixers (SM), 30 bread makers (BK), and 30 microwave ovens (MW).
- Before selection, checked the published `src/data/products.json` guide catalogue on `main`: the 25-guide baseline includes air fryers, espresso machines, blenders/food processors/rice cookers in prior research, and does not include dedicated stand-mixer, bread-maker or microwave guides. Existing published content remains unchanged.
- Cumulative raw candidate inventory is now **920 / 1,000**; **80** remain. This is a raw seed count before deduplication, SERP qualification or metrics, not 920 validated keywords or page proposals.
- Batch 10 has 90 unique IDs and 90 unique phrases; exact phrase comparison against extractable phrase rows from batches 01–09 returned no matches. This does not replace semantic deduplication or SERP overlap review.
- Manufacturer references recorded: Kenwood UK, Bosch UK, KitchenAid UK and Panasonic UK. Technical gates include mixer bowl volume vs actual dough/flour limits and attachment hub compatibility; breadmaker programme/dispensers/pan/paddle variants; microwave solo/grill/convection/combination distinctions, output vs input power, cavity/installation dimensions and model-specific turntable parts.
- Search volume, KD, CPC, SERP overlap, Amazon ASINs/direct links, product approval and US-specific research remain outstanding.
- No product catalogue, guide draft, image, affiliate destination, production setting, PR, merge or deployment was changed. Existing 25 published guides / 100 product records remain untouched.
- Next: batch 11 adds 80 candidates from uncovered taxonomy to complete the raw 1,000 inventory. Then run consolidated deduplication, SERP-intent mapping, market split and metric qualification before drafting.


## 30 November 2026 — Buyer-intent research batch 11 completed; raw target reached
- Added `research/BUYER_INTENT_1000_BATCH_11.md` with 80 UK candidate phrases: 27 sewing machines (SW), 27 garment steamers (GS), and 26 electric shavers (ES).
- Checked the 25-guide production catalogue and batches 01–10 before selection. The new guide intents are distinct from published electric toothbrushes and heated clothes airers, and no dedicated sewing-machine, garment-steamer or electric-shaver guide was identified in the reviewed inventory.
- Cumulative project-declared raw seed target is now **1,000 / 1,000** (830 before batch 10, 920 before batch 11, then +80). This is a planning/count milestone only, not 1,000 validated keywords, unique intents, pages or products.
- Manufacturer references recorded: Brother UK sewing machines/support, Philips UK garment steamers, Braun UK shaver replacement parts/SmartCare compatibility. Accessory fit and exact model-generation constraints documented.
- A preliminary machine extraction across batch files 01–11 found **550 table rows** matching the current ID/phrase parser, 550 unique phrases and no exact duplicates within those extracted rows. It found only 523 unique IDs, indicating inconsistent ID reuse or parser/format differences in older batches. Therefore this is **not** a complete 1,000-row deduplication result. The 450-row gap and 27 repeated IDs must be reconciled by a schema-aware inventory audit before declaring the full corpus structurally validated.
- Search volume, KD, CPC, full SERP overlap, verified Amazon UK ASINs/direct links, and independent US research remain outstanding.
- No product catalogue, guide draft, image, affiliate destination, production setting, PR, merge or deployment was changed. Existing 25 published guides / 100 product records remain untouched.
- Next phase: reconcile all 11 batch files into one canonical row-level inventory, preserving original IDs and source provenance; identify missing/unparseable rows and repeated IDs; then exact/semantic deduplication, compare with 25 guides/100 products, UK SERP intent grouping and approved-source metrics. Do not start page or product imports until this gate is complete.


## 30 November 2026 — Three new guide drafts prepared (research branch only)
- Added three new guide records to `src/data/products.json` on `research/buyer-intent-1000-batch-01` only:
  - `sewing-machines-uk-buying-guide` — 4 model candidates.
  - `garment-steamers-uk-buying-guide` — 3 model candidates.
  - `electric-shavers-uk-buying-guide` — 4 model candidates.
- Each draft includes SEO title/description, summary, introduction, buyer checklist, product-specific best-for notes, advantages/limitations, source URLs and source notes. Product details are based on manufacturer sources; no hands-on testing, ranking, price, review score, stock or ASIN is claimed.
- The 11 draft products use Amazon marketplace **search phrases**, not direct product links. The existing affiliate URL builder retains the configured UK tag `smartpickhubu-21` and US tag `smartpickh0bc-20`; exact Amazon listing availability and any direct ASIN remain unverified. US model/variant parity is not confirmed and must be checked before publication.
- Branch catalogue now contains 28 guide records and 111 product records (25 existing published guides / 100 existing products plus 3 drafts / 11 candidates). Production `main` remains at its original 25 guides / 100 products.
- Updated `src/pages/guides/index.astro` on the research branch to list only guides where `publicationStatus === 'published'` and `editorialStatus === 'Approved for publication'`. This prevents the three draft guides from appearing in the guide library if later merged before approval.
- Confirmed sitemap logic already excludes non-published or unapproved guides, and `astro.config.mjs` retains preview-site isolation; preview robots disallow crawling. No production branch or deployment was changed.
- Structural checks on the fetched JSON: valid JSON; 28 guide records; 111 products matching `_meta.productCount`; 3 draft guides; 25 published-and-approved guides; no duplicate slugs; all draft products have required fields and HTTPS manufacturer source strings; no price/rating/review/availability fields added. Full `npm run validate`, Astro build, accessibility, Lighthouse and live preview QA have **not** been run in this session.
- Editorial gates still open: final UK SERP intent/overlap qualification and volume/KD/CPC; confirm retailer/Amazon UK listing availability and exact variants; US regional equivalent check; verify current stock and product bundle; image rights (no product images supplied); final copy/affiliate disclosure review; owner approval.
- No publicationStatus was changed to `published`; no guide was approved, merged, deployed, indexed or promoted. Pinterest assets are not yet generated for these drafts because the image generation build script has not been run.
- Next: run the repository's full validation and preview build in an available CI/local environment without deploying; inspect generated pages and mobile/accessibility; verify product listings and market variants; resolve any content/SEO/duplicate issues; then present the three drafts for owner review. Keep all three as drafts until explicit approval.


## 30 November 2026 — Canonical 1,000-row inventory reconciled; ID collision corrected
- Parsed all 11 batch files using both actual line breaks and the escaped-newline format present in several earlier Markdown files. Recovered exactly **1,000 candidate rows** with the per-batch counts 80, 120, 90, 90, 90, 90, 90, 90, 90, 90 and 80.
- Initial reconciliation found 27 duplicate identifiers: batch 08 used `GS-001` through `GS-027` for garden shredders, while batch 11 had reused the same range for garment steamers. This was an identifier collision, not duplicate phrase content.
- Corrected batch 11 garment-steamer IDs to `GMS-001` through `GMS-027`; batch 08 garden-shredder IDs were preserved unchanged.
- Created `research/BUYER_INTENT_1000_CANONICAL_INVENTORY.csv` with 1,000 rows and source batch/file provenance. Post-correction parser checks: 1,000 rows, 1,000 unique IDs, 1,000 normalized exact-unique phrases, zero repeated IDs and zero exact duplicate phrases.
- This establishes exact textual uniqueness for the parsed seed rows only. It does **not** establish semantic uniqueness, distinct SERP intent, search demand, rankings, traffic potential, conversion potential or page-worthiness. Near-duplicates and overlapping buyer tasks still require clustering and live UK SERP review.
- The three research-only guide drafts (sewing machines, garment steamers, electric shavers) remain drafts; 11 product candidates remain unverified for live retailer/Amazon availability, exact UK SKU bundles and US regional parity. No products were promoted or approved.
- No changes to `main`, the production catalogue (25 guides / 100 products), production deployment, indexing settings or affiliate tags. No merge or publication occurred.
- Next: use the canonical CSV to cluster by buyer task and SERP intent; compare clusters against all existing guides/products; qualify a limited set of page-level opportunities; verify product candidates and regional variants; run full repository validation/build/preview QA when a suitable execution environment is available; only then request owner approval.


## 30 November 2026 — Initial UK SERP positioning review for three draft guides
- Reviewed current UK public results for sewing machines, handheld garment steamers and electric shavers, including Which?, Good Housekeeping, The Guardian, The Independent, Men's Health and British GQ.
- The sampled broad "best" SERPs are competitive and prominently test-led. SmartPickHub has no physical testing evidence, so the drafts were repositioned away from "Best" claims toward transparent manufacturer-specification and compatibility comparisons:
  - Sewing Machines UK: Mechanical and Computerised Models Compared.
  - Handheld Garment Steamers UK: Tank Size, Steam Output and Model Comparison.
  - Electric Shavers UK: Foil vs Rotary, Replacement Heads and Cleaning Systems.
- Recorded the sample, findings, source URLs, limitations and publishing gates in `research/DRAFT_GUIDE_SERP_REVIEW_2026-11-30.md`.
- This is an initial qualitative head-term sample only. It does not measure search volume, KD, CPC, rank difficulty, SERP features or the opportunity of every long-tail phrase. It does not prove that any draft is publish-ready.
- All 3 guides remain drafts, 11 products remain candidate records, and no changes were made to `main`, production content, affiliate configuration or deployment. No publication/merge/owner approval occurred.
- Next: query-level SERP clustering for the 1,000-row canonical inventory; prioritise product/accessory compatibility intents; verify each candidate's exact UK model, current retailer listing, SKU and parts compatibility; then run full catalogue validation/build and preview QA before requesting approval.


## 30 November 2026 — First-pass 32-cluster coverage and UK SERP qualification
- Created `research/BUYER_INTENT_CLUSTER_COVERAGE.csv` mapping all 1,000 candidate rows into 32 product-family clusters and recording production overlap / first-pass decision.
- Created `research/BUYER_INTENT_CLUSTER_QUALIFICATION_2026-11-30.md` with production overlap review, sampled live UK SERPs, editorial priorities, evidence gaps and next gates.
- Confirmed exact production overlaps requiring exclusion from new guide creation: Wi-Fi 7 mesh (`NW`), Thunderbolt/USB-C docks (`DK`) and portable SSDs (`PS`). Marked prior research to reconcile before reopening: dehumidifiers (`DH`), heated clothes airers (`HA`), robot lawn mowers (`RM`), blenders/food processors/rice cookers (`BL/FP/RC`). Smart locks, smart lighting, smart plugs, jump starters and electric shavers need explicit intent separation from adjacent published categories.
- Initial UK SERP samples show baby monitors, pressure washers and hedge trimmers are strongly test-led by established publishers; do not use hands-on "best tested" positioning. Jump starters and tyre inflators also have existing UK comparison content; automatic pet feeders show distinct wet-food/dry-food/microchip use cases.
- First-pass research priorities (hypotheses only): tyre inflators (`TI`), car battery chargers (`BC`), cabin luggage (`CB`), travel backpacks (`TB`); secondary: automatic pet feeders (`PT`), stand mixers/bread makers/microwaves (`SM/BK/MW`), and selected garden-tool clusters.
- No credit-based OpenSEO/Ahrefs keyword metrics were requested or run in this pass, consistent with avoiding paid SEO calls. Search volume/KD/CPC and full 1,000-keyword SERP review remain outstanding.
- No new guide/product draft created from this analysis. The existing 3 drafts remain unapproved. No change to `main`, 25-guide/100-product production baseline, affiliate setup or deployment.
- Next: deep-review the A-priority clusters with query-level UK SERPs, split/merge buyer intents, compare against all existing guides, verify model and retailer availability, and then draft only distinct high-value pages. Conduct US market research separately.


## 30 November 2026 — Second UK SERP sample and fourth guide draft
- Extended the live UK SERP sample to cabin luggage, travel backpacks, tyre inflators and car battery chargers. Evidence and source URLs are recorded in `research/BUYER_INTENT_CLUSTER_QUALIFICATION_2026-11-30.md`.
- Findings: cabin luggage and travel backpacks are distinct intents and have strong Which?/Independent/Good Housekeeping competition; airline allowance dimensions require official, date-stamped verification. Tyre inflators have strong Which? testing competition; no inflation-speed/accuracy claims without testing. Car battery chargers have clear chemistry/voltage/current/maintenance specification gaps that can support a transparent manufacturer-specification guide, with strict safety and compatibility gates.
- Added `car-battery-chargers-uk-buying-guide` to the research branch catalogue with 3 product candidates: CTEK MXS 5.0 UK, CTEK CT5 START/STOP UK and Ring SMARTCHARGE 6 RSC906. Draft includes SEO fields, buyer checklist, product pros/cons, manufacturer sources and safety cautions.
- Research branch catalogue now contains **29 guide records / 114 product records**: 25 approved production-baseline guides / 100 existing products plus 4 unapproved drafts / 14 candidate products. The `main` production catalogue remains at **25 / 100**.
- Structural checks passed on fetched JSON: valid JSON; 29 guide records; 114 products and matching `_meta.productCount`; 4 drafts with 14 products; no duplicate slugs; required candidate fields and HTTPS sources present; no price/rating/review/stock/ASIN claims; guide index and sitemap continue to exclude drafts.
- Full `npm run validate`, Astro build, accessibility/Lighthouse and live preview QA remain unrun. No PR, merge, publish, production deployment, indexing or social publication occurred. Owner approval remains outstanding.
- Next: verify exact UK product model/plug bundles and current retailer/Amazon listings for the four drafts; inspect source evidence and copy; run full validation/build/preview tests without deployment; then present drafts for review. Continue intent clustering of the priority A clusters and perform a separate US market/SKU review.


## 1 December 2026 — Official-source QA of 14 draft candidates and production route blocker
- Reviewed all 14 candidate product records across the four drafts against official manufacturer pages/manuals. Findings are recorded in `research/DRAFT_PRODUCT_SOURCE_QA_2026-12-01.md`.
- Supported by primary sources: Singer M2105, Brother A16/A65, Janome Sewist 725S, Tefal DT9814G0, Morphy Richards VIBE 361002, Braun 52-N1200s / 72-G7200cc / 9610s, Philips X9000/30, CTEK CT5 START/STOP, Ring RSC906.
- Corrections/decisions required before approval: Philips STH5030/20 current official page says 1400W at 240V and 800g (catalogue note currently says 1300W / 0.72kg); CTEK MXS 5.0 source currently resolves to EU variant while the draft labels it UK, and the UK Power Kit has a different bundle/capacity; Braun 9610s and Philips X9000/30 should use exact model source URLs. Ring RSC906 current limit varies by battery type/voltage (12V car up to 6A, 6V motorcycle up to 3A), not universal 6A.
- **Critical release blocker:** `src/pages/guides/[slug].astro` getStaticPaths currently emits every guide record regardless of publicationStatus/editorialStatus. The index and sitemap filter drafts, but direct static routes are still generated. Production Layout robots meta is index/follow and production robots.txt allows crawling. If drafts are merged to main, direct draft URLs can be publicly generated and indexed. A production-only published+approved route filter plus a build/distribution assertion is required before merge.
- No code or catalogue edits were made in this QA pass; no publication status, affiliate settings, production content, main branch or deployment changed. No tests/build were run. The findings are documentation and source checks only.
- Next: request approval to implement the route-generation gate; then correct the noted source/spec mismatches and verify all 14 exact UK retailer/Amazon listing bundles. Run validation, Astro check/build, smoke and accessibility checks in isolated preview before presenting any draft for publication approval.


## 1 December 2026 — Execution limitation and retailer verification status
- Attempted a local shallow clone of the research branch for real npm validation/build. The runtime could not resolve `github.com` (DNS/network unavailable); no checkout was created and no npm scripts ran.
- Queried GitHub Actions for `research/buyer-intent-1000-batch-01`; zero workflow runs were returned. No CI pass is available for the current research-branch commits.
- Amazon UK exact-listing search did not produce reliable exact matches for all 14 candidate model/bundle codes. Search results included unrelated products; no ASIN/direct Amazon product URL was accepted. Amazon identifiers remain search phrases only.
- Four drafts are source-reviewed but not retailer-verified or build-tested. Detailed findings and release blocker remain in `research/DRAFT_PRODUCT_SOURCE_QA_2026-12-01.md`.
- Production route-generation blocker remains unresolved and is a hard stop for merging draft records. Code changes still require owner approval.


## 1 December 2026 — Production guide-route publication gate implemented (research branch only)
- Owner explicitly approved fixing route generation on `research/buyer-intent-1000-batch-01`, preserving draft review in isolated Preview and leaving `main`/production untouched.
- Updated `src/pages/guides/[slug].astro`: Preview builds (explicit `DEPLOYMENT_ENV=preview` or a non-main Cloudflare Pages branch) generate all catalogue guide routes for review. Production builds generate routes only when both `publicationStatus === 'published'` and `editorialStatus === 'Approved for publication'`.
- Updated `scripts/validate-distribution.mjs` to compare actual generated guide route directories against the same environment-specific allowlist. It fails for missing expected routes or any unexpected/draft route in a production distribution; Preview expects all catalogue routes so draft review remains possible.
- Updated `package.json` so the distribution validator runs automatically in `postbuild`, after social snippets and deployment marker generation. This makes the route allowlist a build gate, not a manual optional check.
- Existing guide index and sitemap filters remain unchanged and continue to expose only published + editorially approved guides. No draft was promoted and no catalogue/product/content data was modified.
- Commits: route gate `b08b88554b979e0f172f60fa3f6786beb52f399d`; distribution assertion `ae5b49e36bda713231afa4678c32afa1bea88336`; postbuild enforcement `a73a77f41d39792755ece441463deef603acdacf`.
- **Verification status:** source files re-fetched from GitHub after commits and inspected. Local `npm run check`, build, distribution check, smoke and accessibility tests have NOT run in this environment; previous clone attempt failed because github.com DNS/network was unavailable. A successful GitHub Actions/Cloudflare Preview build has not yet been confirmed for this head. Do not mark the fix build-verified until CI/Preview completes successfully.
- No merge, PR, deployment, production setting, indexing setting, affiliate configuration or `main` change was performed. Production remains at 25 guides / 100 products; research branch catalogue remains 29 guide records / 114 product records (4 drafts / 14 candidate products).
- Next: verify GitHub Actions and Cloudflare Preview for the latest branch head; inspect that all 29 guide routes exist in Preview, while a production-mode build emits only the 25 approved routes and no draft routes. Then continue source corrections and retailer verification for the 14 draft candidates; do not request publication approval until all QA gates pass.


## 1 December 2026 — Draft product source/specification corrections applied
- Owner requested continuing implementation/content work without interrupting for repeated tests; validation/build/preview checks are deferred and will be run once as a consolidated QA pass after the current content batch is complete.
- Updated the 14-candidate draft catalogue records with the known source/specification corrections documented in the official-source QA review:
  - Singer M2105 now uses the current Singer UK product URL and states the documented 150 mm needle-to-tower space rather than an imprecise “full-size” workspace.
  - Janome Sewist 725S now distinguishes Category B accessory compatibility from what is included in the retail box.
  - Philips STH5030/20 now uses the current Philips UK URL and corrected manufacturer note: 1400 W at 240 V and 800 g; tank configuration remains SKU-dependent.
  - Braun 9610s now links to the exact model page and is distinguished as a charging-stand bundle.
  - Philips X9000/30 now links to its exact model page; unconfirmed runtime/USB/Quick Clean Pod bundle assertions were removed from the positive spec bullets pending exact retailer SKU evidence.
  - CTEK MXS 5.0 candidate now represents the UK MXS 5.0 POWER KIT UK item 40-698, not the bare EU variant; unverified capacity figures are not carried across variants.
  - CTEK CT5 source URL is aligned to the exact UK model page.
  - Ring RSC906 current limits now distinguish 12V car up to 6A from 6V motorcycle up to 3A per the manual.
- Detailed change log added to `research/DRAFT_PRODUCT_SOURCE_QA_2026-12-01.md`. Catalogue commit: `03ede5dd2ea061900c3f3691fd09e3c20575003a`; QA log commit: `e451589057f134ec865c4dbdce2b9352393d9f2f`.
- The 4 guides remain drafts; the 14 products remain candidates. Exact Amazon ASIN/listing verification, live retailer SKU/bundle availability, current prices/stock and US-market parity remain open. No tests/build were run in this work block by owner instruction; batch them once at the end.
- No changes to `main`, production catalogue, deployment, indexing, affiliate settings, guide publication status or social publishing.
- Next: continue distinct high-intent opportunity research and product/component mapping from the canonical 1,000 inventory, prioritising UK and US separately; do not create overlapping pages for existing production categories and do not promote drafts before consolidated QA and owner review.


## 1 December 2026 — Fifth draft: UK portable tyre inflators
- Continued the buyer-intent programme without running interim tests, as requested. The consolidated validation/build/smoke/accessibility pass is deferred until the content batch is complete.
- Reviewed the 30-phrase `TI` cluster and sampled current UK SERPs. Which? has a 2026 test-led comparison spanning cordless and 12V inflators, power type, dimensions, connectors and auto-shutoff. Broad “best” positioning is therefore competitive and test-led; the new draft is a manufacturer-specification/compatibility comparison and makes no hands-on performance, gauge-accuracy or independent speed claims.
- Added `tyre-inflators-uk-buying-guide` as a draft with four model candidates: Ring RTC1600, Ring RTC4000, Ring RTI130 and Halfords Rapid Digital Tyre Inflator SKU 514374. Primary product sources and exact specification limitations are documented in `research/TYRE_INFLATORS_UK_SERP_PRODUCT_REVIEW_2026-12-01.md`.
- The draft covers power source, current draw/fuse, battery/USB-C, hose/connector, Schrader/Presta, adapters, pressure units, auto-stop, duty cycle/cooling, storage, LED, and vehicle placard/handbook safety boundaries. Manufacturer inflation times are always tied to the source's tyre size and start/target pressures.
- Updated `research/BUYER_INTENT_CLUSTER_COVERAGE.csv` to mark TI as a research draft rather than an unworked opportunity. TI's 30 raw phrases remain candidates, not 30 validated keywords or separate pages.
- Research branch catalogue now has **30 guide records / 118 products**: 25 approved baseline guides / 100 existing products plus 5 drafts / 18 candidates. Production `main` remains unchanged at **25 / 100**.
- No ASIN/direct Amazon product URL, price, rating, stock promise, image or product-test claim was added. Exact Amazon UK listing verification, complete retailer bundle/manual checks and US-market model parity remain open. All five drafts remain unapproved.
- Commits: tyre inflator draft data `1ee4628dd6c3f184d0d794fecbc2e39d8b375573`; evidence report `2534424b5a84efbd32d44193417af3dfd12c9890`; TI coverage update `36a552b7fafcaf7da2d42d18eeda76cc0b0c4604`.
- No merge, PR, production deployment, indexing/social submission or changes to `main` occurred.
- Next: continue with the next distinct priority cluster (cabin luggage or travel backpacks) only after confirming it does not duplicate the other intent; source airline dimensions from official airline policy pages with a date stamp. Keep accessory-only terms subordinate to the main guide unless SERPs establish a separate page intent.


## 1 December 2026 — Sixth draft: UK travel backpacks
- Continued research/content work without interim tests, as requested. The consolidated validation/build/smoke/accessibility pass remains deferred until the content batch is complete.
- Kept the `TB` travel-backpack intent separate from `CB` cabin suitcases: TB focuses on backpack capacity, harness, carry modes, laptop sleeve, access and organisation; CB focuses on suitcase/under-seat/overhead dimensions and airline-specific allowances. Packing cubes remain accessory coverage, not an automatic standalone page.
- Added `travel-backpacks-uk-buying-guide` as a research-only draft with four manufacturer-documented candidates: CabinZero Classic 36L, Osprey Farpoint 40, Thule Landmark 40L (TLPM240) and Patagonia Black Hole Mini MLC 30L. Product dimensions, empty weights, carry systems and bundle caveats are recorded in `research/TRAVEL_BACKPACKS_UK_PRODUCT_REVIEW_2026-12-01.md`.
- Draft explicitly avoids guaranteeing airline acceptance. Airline baggage rules are not yet fully checked carrier-by-carrier; they must be verified from official policy pages and date-stamped before approval. No physical comfort/durability testing is claimed.
- Updated `research/BUYER_INTENT_CLUSTER_COVERAGE.csv` to mark TB as a draft. The 30 phrases remain seed candidates, not 30 validated keywords or pages.
- Research branch now contains **31 guide records / 122 products**: 25 approved baseline guides / 100 products plus 6 drafts / 22 candidate products. Production `main` remains unchanged at **25 / 100**.
- No ASIN/direct Amazon product link, price, rating, stock promise, image or test claim was added. Exact Amazon UK listings, retailer SKU/bundle confirmation, official airline rules and US-market model/airline parity remain open. All six drafts remain unapproved.
- Commits: travel-backpack draft data `d2af80c211f03fbb4a2621e108028d6f6f3da8ae`; evidence report `a4808bcc4991f647a28501ce56c2e972672b51e6`; TB coverage update `3a69da85ce8c392eb09dc91ce986681f04606f31`.
- No PR, merge, production deployment, indexing/social submission or changes to `main` occurred.
- Next: complete official airline policy matrix for CB/TB (personal item vs overhead bag, fare restrictions, dimensions and weight), then qualify the separate cabin-luggage cluster and add products only where exact current manufacturer/retailer evidence exists. In parallel, begin US-side candidate mapping separately.


## 1 December 2026 — Seventh draft: UK cabin luggage and airline allowances
- Continued content work without interim tests, per owner instruction. Consolidated QA remains deferred until the content batch is complete.
- Added `cabin-luggage-uk-airline-size-buying-guide` as a research-only draft with three exact product candidates: Samsonite C-Lite Spinner 55cm (SKU 159481-1041), Samsonite Proxis Spinner Expandable 55cm Slim (SKU 159484-1041), and American Tourister SoundBox 55cm (SKU 88472-1027).
- Researched official airline rules checked 1 December 2026 for Ryanair, easyJet, British Airways, Jet2 and Wizz Air. Recorded free under-seat vs overhead bag dimensions, weight and fare/priority conditions in `research/CABIN_LUGGAGE_UK_AIRLINE_POLICY_REVIEW_2026-12-01.md`. The same dated matrix was added to the travel-backpack draft checklist.
- Editorial safeguards: no universal “airline approved” claim; compare exact external dimensions including wheels/handles and expanded depth; distinguish personal item from overhead bag; recheck policy, ticket, route and partner carrier before publication/travel.
- CB suitcase intent remains distinct from TB backpack intent. The CB draft focuses on case dimensions, wheels, shell, expandable depth, lock, interior dividers and airline allowance. TB remains focused on backpack capacity, harness, carry modes, laptop sleeve and organisation.
- Updated `research/BUYER_INTENT_CLUSTER_COVERAGE.csv` to mark CB as a draft. The 30 phrases remain seed candidates, not 30 validated keywords or pages.
- Research branch now contains **32 guide records / 125 products**: 25 approved baseline guides / 100 products plus 7 drafts / 25 candidate products. Production `main` remains unchanged at **25 / 100**.
- No ASIN/direct Amazon product link, price, rating, stock promise, image or hands-on test claim was added. Exact Amazon UK listing/ASIN, retailer SKU availability, full SERP query grouping and US model/airline parity remain open. All seven drafts remain unapproved.
- Commits: cabin-luggage draft `253ad890f85393f1060cf7cf645731b3853d9f3a`; dated airline matrix in TB `0892421ecf52c0ba65c46a16b8d4d75da8f1e26a`; research report `22c1b3f8ec0f6605a62bcdbd37bbd4b6156f25d6`; CB coverage `9e11ebb6e92b401fe88f6ec3f5d46c67cd8b19d8`.
- No PR, merge, production deployment, indexing/social submission or changes to `main` occurred.
- Next: continue the next unworked priority cluster from the 1,000 inventory, while beginning the separate US market pass and keeping all US model/airline assumptions independent from UK evidence. Consolidate tests only once at the end as requested.


## 1 December 2026 — US parallel buyer-intent batch 01 added
- Added a separate US-market seed inventory: `research/BUYER_INTENT_US_BATCH_01.csv` and its scope/qualification note `research/BUYER_INTENT_US_BATCH_01.md`.
- Batch contains **210 US candidate phrases** across seven clusters (30 each): sewing machines, garment steamers, electric shavers, car battery chargers, portable tire inflators, travel backpacks and carry-on luggage.
- IDs are unique within the US namespace (`US-SW`, `US-GS`, `US-ES`, `US-BC`, `US-TI`, `US-TB`, `US-CB`); exact normalized duplicate phrases in this batch: 0. Semantic/SERP overlap is not yet adjudicated.
- Terms use US-market language (e.g. tire, carry-on, underseat, battery maintainer, USD bands) rather than mechanically replacing UK country suffixes. This is a raw seed expansion, not measured search demand, validated SERP clusters, 210 page proposals or a claim of equal market opportunity.
- US model codes, 120V/plug requirements, warranty region, retailer/Amazon listings and US airline policies must be researched independently; UK evidence is not automatically transferable.
- No paid SEO credits used; volume/KD/CPC remain unknown. No ASIN/direct Amazon URLs, prices, stock, ratings or product imports added.
- Commits: US CSV `bd5f85a409945ee58930759069845db0c4270f81`; US research note `12d1fe3a371f22978e3f9f507f5bc5c5f73adca8`.
- No changes to `main`, no merge/deployment, no publication and no interim tests. Consolidated QA remains deferred per owner instruction.
- Next: extend US phrase research to the remaining product clusters, then conduct US-specific SERP grouping and product/retailer verification. Keep UK and US records separately attributable and do not infer parity.


## 1 December 2026 — US parallel buyer-intent batch 02 added
- Added `research/BUYER_INTENT_US_BATCH_02.csv` and `research/BUYER_INTENT_US_BATCH_02.md` with **210 additional US commercial-intent candidate phrases** across seven categories (30 each): smart locks, smart lighting, smart plugs, baby monitors, automatic pet feeders, pressure washers and robot lawn mowers.
- New ID namespaces: `US-LK`, `US-LT`, `US-SP`, `US-BM`, `US-PT`, `US-PW`, `US-RM`; 210 unique IDs and 0 exact normalized phrase duplicates within this batch. Batch 01 IDs and files were not modified.
- Combined US seed inventory is now **420 raw candidate phrases** across 14 category clusters. These remain unvalidated seeds, not measured demand, 420 validated keywords, or 420 proposed pages. Semantic/SERP overlap between batches and against the canonical UK inventory remains open.
- Category-specific safeguards are recorded: door/backset and lock grade for smart locks; protocol/load/neutral-wire compatibility for smart lighting/plugs; privacy and no medical claims for baby monitors; wet/dry food and portion compatibility for pet feeders; PSI/GPM/connector and bundle verification for pressure washers; navigation, slope, boundary and regional SKU verification for robot mowers.
- Search volume/KD/CPC remain unknown/not collected; no paid SEO credits used. No product records, ASINs, direct Amazon links, prices, ratings, stock claims, images or publication status were added.
- Commits: US batch 02 CSV `7db2a04aecdbfc42b270f362903bae7418487b1a`; research note `92e0d9f9072bfe35a9458202edf9bfd49c801d37`.
- No tests/build run, no PR, merge, deployment, production edit, indexing submission or social publication. Consolidated QA remains deferred until the batch is complete, as requested.
- Next: perform semantic deduplication and US SERP sampling for priority categories; then verify US-specific manufacturer models, manuals, voltage/safety certifications, warranty, retail bundles and exact Amazon.com listings before considering any product/page draft.


## 1 December 2026 — Initial US Batch 02 SERP screening
- Added `research/US_BATCH_02_SERP_SCREEN_2026-12-01.md` with a preliminary US SERP screen for the seven Batch 02 categories and source URLs.
- Findings: smart locks and baby monitors have established test-led competition; smart lighting/plugs show standards/ecosystem compatibility angles but require exact Matter/controller/load checks; pressure washers have strong hands-on test and retailer-guide competition; robot mowers have strong test-led competition and an additional FCC model-specific regulatory gate. Automatic pet feeders were not sufficiently screened; no demand/competition conclusion is drawn.
- The FCC's 28 July 2026 Covered List addition and 9/18 September conditional-approval notices were reviewed. For any US robot mower candidate, exact-model scope, prior FCC authorisation and any applicable conditional approval must be checked; do not state a blanket ban or blanket exemption. This is a research gate, not legal advice.
- Sources and disposition are recorded in the SERP report. No product model was approved, no page was drafted from this screen, and no prices/ASINs/direct links/search metrics were added.
- Report commit: `bfcbdcc64e9b6a8d82cce7fe736d78b85dc53e40`.
- Next: prioritise targeted semantic/SERP review of smart lighting and smart plugs; conduct a dedicated US pet-feeder SERP sample; hold broad pressure-washer and robot-mower page creation pending a defensible differentiation and exact-model evidence.


## 1 December 2026 — US automatic pet-feeder SERP sample completed
- Extended the Batch 02 SERP report with a targeted US pet-feeder sample. Cats.com (14 products/54 brands), WIRED (hands-on dry/wet feeder review) and Business Insider (11 tested feeders) show strong competition for broad automatic cat-feeder intent.
- Device-type segments are visible: microchip/RFID selective-access feeders, timed dry-food hoppers, refrigerated/wet-food feeders, app/camera models and multi-pet feeders. Broad "best automatic cat feeder" is therefore not an easy gap; any future content must differentiate on exact food type, portion mechanism, RFID-vs-microchip, backup power, cleaning, app/subscription and replacement compatibility. No veterinary/nutrition or unattended-care claims.
- Updated report commit: `a70cf7ef0ef45f4d47548a8994f0118a87394530`. No product records or guide drafts were created from this SERP sample.
- Next: conduct a semantic/SERP overlap pass across the 14 US clusters and the existing UK inventory; prioritise only distinct US needs, with smart lighting/plugs and exact-compatibility angles as current candidates. Hold broad smart-lock, baby-monitor, pet-feeder and pressure-washer "best" guides; hold robot mowers pending exact-model FCC eligibility evidence.


## 3 December 2026 — Portable power expansion-battery evidence snapshot (research branch)
- Added `research/PORTABLE_POWER_EXPANSION_BATTERY_EVIDENCE_2026-12-03.md` with official manufacturer evidence from EcoFlow and BLUETTI and six candidate intent groups (exact-host compatibility, capacity expansion, comparable packs, cables/setup, standalone limitations, and add-on-vs-replacement economics).
- Evidence confirms model-specific compatibility limits; BLUETTI AC200L examples include up to two B210/B300 units or one B230, while EcoFlow DELTA-family extra batteries have separate host compatibility matrices. Do not infer interchangeability from brand or connector alone.
- This is a research snapshot only. No keyword records, product records, ASINs, affiliate links, prices, ratings, stock claims, images, guide drafts, catalogue imports, production changes, tests or deployments were made.
- Remaining: deduplicate candidate intent groups against the latest UK/US CSV inventories; perform exact-host SERP sampling; verify exact regional SKUs, retailer/Amazon destinations and current availability before any product/page proposal. Consolidated QA remains deferred until the batch is complete.


## 3 December 2026 — US Batch 03: expansion-battery buyer intent
- Added `research/BUYER_INTENT_US_BATCH_03.csv` with exactly **50 US candidate phrases** (US-EB-001–050) for portable power station expansion batteries; commit `29c80e508ae9bc8756635dbb035a8044eab32b94`.
- Added `research/BUYER_INTENT_US_BATCH_03.md` documenting scope, evidence basis, market separation, validation gates and limitations; commit `b7c58501af769f300ebd15436c756574201c392f`.
- The new cluster focuses on exact host/pack compatibility, supported count/capacity, pack comparisons, cable/setup, charging/standalone limits and ownership economics. It is distinct from the categories named in US Batches 01–02 and from UPS/standby-backup equipment.
- These are raw candidate seeds only. No search-volume/KD/CPC or SERP validation was performed; repository-wide exact/semantic deduplication against all UK/US files remains pending. Do not count these as validated keywords or page proposals.
- Existing official manufacturer evidence remains in `research/PORTABLE_POWER_EXPANSION_BATTERY_EVIDENCE_2026-12-03.md`. Exact US regional SKU, model/manual revision and Amazon.com listing checks remain open.
- No product records, ASINs, direct Amazon links, prices, ratings, stock claims, images, tests, PR, merge, deployment or production changes. No GitHub Actions were run.
- Next: inspect the complete UK/US CSV inventory, deduplicate this 50-phrase batch, then screen the strongest distinct US model-specific SERPs. Continue in batches of 50–100; consolidated QA remains deferred until the end.


## 3 December 2026 — UK Batch 12: expansion-battery buyer intent
- Added `research/BUYER_INTENT_UK_BATCH_12.csv` with exactly **50 UK candidate phrases** (UK-EB-001–050); commit `68c0f610587280669fa8b5c2e2feace1a5ff5668`.
- Added scope/evidence/qualification note `research/BUYER_INTENT_UK_BATCH_12.md`; commit `bd49dd67781a9ceb4c8da896d490618992ac3bbe`.
- Together with US Batch 03, this creates a UK/US pair of 50 expansion-battery seeds per market. They remain unvalidated candidates, not proven demand, approved keywords or page proposals.
- Counter reconciliation: last recorded pre-this-session baseline was UK **1,860** and US **1,355** candidate phrases. After adding 50 US Batch 03 and 50 UK Batch 12, provisional raw research totals are UK **1,910**, US **1,405**, combined **3,315**. These counters are arithmetic roll-forwards, not deduplicated unique totals; repository-wide exact/semantic reconciliation is still pending.
- Official evidence snapshot: `research/PORTABLE_POWER_EXPANSION_BATTERY_EVIDENCE_2026-12-03.md`. Exact regional SKUs/manual revisions, SERP demand and Amazon listings remain unverified.
- No product records, ASINs, direct affiliate links, prices, ratings, stock claims, images, production edits, PR, merge, deployment, or GitHub Actions. No interim tests.
- Next: continue in 50–100 phrase batches, prioritize a distinct unworked cluster, and complete the global deduplication plus consolidated QA once the planned research batch is finished.


## 3 December 2026 — US Batch 04: home EV charger buyer intent
- Added `research/BUYER_INTENT_US_BATCH_04.csv` with exactly **50 US candidate phrases** (US-EV-001–050) for residential Level 2 EV charging equipment.
- Added `research/BUYER_INTENT_US_BATCH_04.md` with official EPA, DOE/AFDC, ENERGY STAR and ChargePoint source references, plus exact-model, electrical-safety and qualification gates.
- Coverage is distinct from the existing listed clusters: 240V Level 2 charger choice, hardwired vs NEMA receptacles, amperage/circuit fit, J1772/NACS, smart charging, solar/load management, outdoor suitability, cable/accessories and dual-vehicle power sharing.
- Phrases are research-only raw seeds, not measured demand, validated keywords or a page proposal. Exact/semantic deduplication against every historical UK/US CSV remains pending; search volume/KD/CPC and SERP grouping were not collected.
- Safety boundary: no DIY electrical instructions. Exact electrical service, branch circuit, receptacle, breaker, GFCI, permits and local code must be assessed by a qualified electrician. Connector compatibility, certification, weather rating and smart features require exact-model/manual verification.
- No product records, ASINs, direct Amazon links, prices, ratings, stock claims, images, guide drafts, production edits, PR, merge, deployment, GitHub Actions or interim tests.
- Counter update: provisional arithmetic candidate totals become UK **1,910** and US **1,455**, combined **3,365**; remaining to 2,500 per market is UK **590**, US **1,045**. These remain unreconciled raw counters, not unique or validated keyword counts.
- Commits: CSV and note, coverage, master log and handoff log are recorded in the Git history for this batch.
- Next: continue with a distinct unworked category; defer repository-wide deduplication, SERP validation and consolidated QA until the planned batch is complete.


## 3 December 2026 — US Batch 05: residential water filtration and treatment
- Added `research/BUYER_INTENT_US_BATCH_05.csv` with exactly **50 US candidate phrases** (US-WT-001–050) for point-of-use and point-of-entry residential water treatment.
- Added `research/BUYER_INTENT_US_BATCH_05.md` with NSF, CDC and EPA WaterSense evidence references and contaminant-specific qualification gates.
- This is a new cluster not present in the current coverage inventory: under-sink/countertop RO, tankless and tank systems, pitcher/faucet/refrigerator filters, whole-house sediment/carbon, private-well treatment, UV, distillation, shower filters and replacement cartridges.
- Official sources stress that different systems target different contaminants; certification must match the exact model and specific reduction claim. Municipal water reports or independent well testing should inform system selection. No health/safety guarantee is implied.
- The 50 phrases are raw candidates only. Exact/semantic deduplication against all historic UK/US CSV files, search volume/KD/CPC collection and SERP validation remain pending.
- No product records, ASINs, direct Amazon links, prices, ratings, stock claims, images, guide drafts, production edits, PR, merge, deployment, GitHub Actions or interim tests.
- Counter update: provisional arithmetic candidate totals become UK **1,910** and US **1,505**, combined **3,415**; remaining to 2,500 per market is UK **590**, US **995**. These are unreconciled raw counters, not unique or validated keyword counts.
- Next: continue with another distinct unworked category, then perform global exact/semantic deduplication and consolidated SERP/QA at the end of the planned research batch.


## 3 December 2026 — US Batch 06: residential air purifiers and HVAC filtration
- Added `research/BUYER_INTENT_US_BATCH_06.csv` with exactly **50 US candidate phrases** (US-AP-001–050), covering portable room air cleaners and selected HVAC filter intents.
- Added `research/BUYER_INTENT_US_BATCH_06.md` with EPA, ENERGY STAR, CARB, Data.gov and Consumer Reports evidence references and model/claim qualification gates.
- This cluster is not listed in the current coverage inventory. Scope distinguishes room-air CADR from gas/VOC removal and separates portable units from HVAC/furnace filtration.
- Key safeguards: verify exact-model CADR and room sizing; CADR does not rate gas/VOC removal; avoid ozone-generating devices and unsupported health claims; ENERGY STAR is an efficiency signal, not a health or universal pollutant-removal guarantee; MERV filter compatibility must be checked against the HVAC system.
- Phrases remain raw candidates. Global exact/semantic deduplication, search-volume/KD/CPC, SERP validation, product-model verification and Amazon.com listing checks remain pending.
- Counter update: provisional arithmetic candidate totals become UK **1,910**, US **1,555**, combined **3,465**; remaining to 2,500 per market is UK **590**, US **945**, combined **1,535**. These are unreconciled raw counters, not unique or validated keyword counts.
- No product records, ASINs, direct Amazon links, prices, ratings, stock claims, images, guide drafts, production edits, PR, merge, deployment, GitHub Actions or interim tests.
- Next: add another distinct 50–100 phrase batch, then perform global deduplication, prioritized SERP validation and one consolidated QA pass at the end.


## 3 December 2026 — US Batch 07: 121 espresso equipment buyer-intent candidates
- Added `research/BUYER_INTENT_US_BATCH_07.csv` with **121 US candidate phrases** (US-CO-001–121) covering home espresso machines, espresso grinders and accessories/maintenance.
- Added `research/BUYER_INTENT_US_BATCH_07.md` with manufacturer specification/manual references and current editorial SERP context.
- Phrase-level normalized exact uniqueness: **121/121 unique within this batch**, zero exact normalized duplicates. Coverage inventory has no prior espresso equipment cluster; this was also screened against the preceding US air-purifier batch. This does **not** certify global uniqueness across every historical CSV; global exact/semantic deduplication remains pending.
- The broad espresso-machine SERP is established and test-led (WIRED, 24 Nov 2026; Tom's Guide, 23 Nov 2026). Any future guide requires a differentiated evidence-led angle, exact US SKU and manual verification.
- Qualification gates: exact US voltage/warranty/model suffix; portafilter/basket diameter; grinder adjustment and retention; accessory fit; manufacturer-approved cleaning and water guidance. Do not treat pump maximum bar rating as brew pressure or claim generic grinder espresso suitability.
- Counter update: provisional arithmetic candidate totals become UK **1,910**, US **1,676**, combined **3,586**; remaining to 2,500 per market is UK **590**, US **824**, combined **1,414**. These are unreconciled candidate arithmetic, not globally unique or validated counts.
- No products, ASINs, direct Amazon links, prices, ratings, stock claims, images, guide drafts, publication, production/main edits, PR, merge, deployment, GitHub Actions or interim tests.
- Next: add another distinct 100–200 candidate batch after coverage screening; reserve global dedupe, SERP validation and consolidated QA for the end of the planned research run.


## 3 December 2026 — US Batch 08: residential garage door openers (121 phrases)
- Added `research/BUYER_INTENT_US_BATCH_08.csv` (121 candidates, US-GD-001–121) and `research/BUYER_INTENT_US_BATCH_08.md`.
- Coverage: residential opener drive types and door/rail fit, backup batteries, compatible remotes/keypads/parts/sensors, smart retrofit controllers and model-specific integrations.
- Normalized exact check: 121/121 unique within this batch, zero exact duplicates. No dedicated US garage-door-opener cluster was present in the reviewed coverage inventory. This is not a claim of global historical or semantic uniqueness; repository-wide dedupe remains pending.
- Evidence reviewed: Lowe's buying guide updated 28 Jul 2026; Home Depot buying guide; Overhead Door model/feature guide; Chamberlain battery backup/SB-969 information; CPSC 16 CFR Part 1211 FAQ and entrapment-protection materials. Broad guides already exist at major retailers; future content needs a compatibility-led differentiation.
- Safety/qualification gates: exact motor/door/rail model compatibility; remote frequency and security generation; backup battery part number and local-law scope; photo-eye/inherent reversal/manual release; 16 CFR Part 1211 / UL 325 conformity. No bypassing safety devices or DIY spring/electrical work.
- Provisional arithmetic counters: UK **1,910**; US **1,797**; combined **3,707**; remaining to 2,500 per market: UK **590**, US **703**, combined **1,293**. These are unreconciled candidate totals, not globally unique or validated keyword counts.
- No products, ASINs, direct affiliate URLs, prices, ratings, stock claims, images, guide drafts, publication, production/main changes, PR, merge, deployment, GitHub Actions or interim tests.
- Next: continue another distinct 100–200 phrase batch, then do global exact/semantic dedupe, priority SERP grouping and consolidated QA once at the end.


## 3 December 2026 — US Batch 09: residential home standby generators (120 phrases)
- Added `research/BUYER_INTENT_US_BATCH_09.csv` (US-HG-001–120) and `research/BUYER_INTENT_US_BATCH_09.md`.
- Three groups: standby generator units (40), sizing/ATS/load-management/fuel system intent (40), compatible components/accessories/maintenance (40).
- Normalized exact uniqueness: 120/120 within this batch, zero exact duplicates. No dedicated standby-generator cluster existed in the reviewed coverage inventory; this is distinct from UPS and portable power-station categories. Global historical CSV exact/semantic dedupe remains pending.
- Sources: Generac sizing guide (9 Aug 2026), Generac installation guidance and FAQ, Consumer Reports generator guide (1 Oct 2026), OSHA generator safety fact sheet, and Generac standby buyer guide. Broad buying-guide competition exists; pursue only a model-/system-compatibility angle after SERP review.
- Safety gates: no sizing from floor area alone; professional load assessment; exact ATS/service/utility match; permits and local NEC/NFPA/code compliance; qualified electrical/fuel installers; model-specific siting/clearances and accessory compatibility. No DIY wiring/gas installation advice or safety bypass.
- Provisional arithmetic counters: UK **1,910**; US **1,917**; combined **3,827**; remaining to 2,500 per market: UK **590**, US **583**, combined **1,173**. Unreconciled candidate arithmetic only, not globally unique or validated keyword totals.
- No product records, ASINs, direct Amazon URLs, prices, ratings, stock claims, images, guide drafts, publication, production/main edits, PR, merge, deployment, GitHub Actions or interim tests.
- Next: another distinct 100–200 phrase batch; global dedupe, SERP grouping and consolidated QA remain deferred until the planned research run ends.


## 3 December 2026 — US Batch 10: residential water heaters (250 phrases)
- Added `research/BUYER_INTENT_US_BATCH_10.csv` (US-WH-001–250) and `research/BUYER_INTENT_US_BATCH_10.md`.
- Five groups of 50: storage tank gas/electric, tankless gas/propane/electric, heat-pump/hybrid, point-of-use/solar/indirect specialty, and compatible parts/accessories.
- Normalized exact check: 250/250 unique within batch, zero exact duplicates. Coverage inventory had no dedicated water-heating cluster; US-WT is filtration/treatment and remains distinct. Global historical CSV exact/semantic deduplication is pending.
- Sources: ENERGY STAR product criteria and HPWH guidance, DOE FEMP residential water-heater purchasing guidance, 2026 EPA hot-water delivery guide, Consumer Reports guide updated 25 Aug 2026, and ENERGY STAR HPWH installation/maintenance guidance.
- Qualification gates: compare within correct product class; use UEF/FHR/flow-temperature-rise correctly; HPWH air-space/ambient/condensate/electrical fit; tankless electrical panel and gas/vent requirements; local plumbing/seismic/T&P/expansion requirements; exact parts compatibility. Professional installation; no DIY electrical/gas/plumbing safety advice.
- Provisional arithmetic counters: UK **1,910**; US **2,167**; combined **4,077**; remaining to 2,500 per market: UK **590**, US **333**, combined **923**. Unreconciled candidate arithmetic, not globally unique or validated counts.
- No products, ASINs, direct affiliate URLs, prices, ratings, stock claims, images, guide drafts, publication, production/main edits, PR, merge, deployment, GitHub Actions or interim tests.
- Next: continue with another distinct 200–400 phrase batch; global exact/semantic dedupe, SERP grouping and consolidated QA remain deferred until the end of the research run.


## 3 December 2026 — US Batch 11: residential sump pumps and backup ecosystem (250 phrases)
- Added `research/BUYER_INTENT_US_BATCH_11.csv` (US-SU-001–250) and `research/BUYER_INTENT_US_BATCH_11.md`.
- Five groups of 50: primary sump pumps; battery backup/combination systems; batteries/chargers/power accessories; water-powered backups/alarms; basins/discharge/maintenance components.
- Normalized exact uniqueness 250/250 within batch, zero exact duplicates. No dedicated sump-pump category existed in the refreshed coverage inventory. Kept distinct from US-HG standby generators, US-EB expansion batteries and US-WT water filtration/treatment. Global historical exact/semantic dedupe remains pending.
- Evidence: Home Depot Pro sizing/backups guide (23 Sep 2026), Consumer Reports sump pump buying guide (21 Mar 2025) and 2026 tested backup roundup, Menards buying guide, SSPMA backup overview, FEMA flood-protection guidance and NFIP Technical Bulletin 3, and ICLR sump pump systems guide.
- Qualification gates: size by measured inflow and total dynamic head/performance curve, not HP alone; avoid short cycling; check basin/pit/discharge fit; battery runtime depends on load, chemistry, age and cycling; verify approved battery/charger/controller; water-powered systems require municipal pressure and backflow protection; monitoring does not replace inspection; sump pumps are not full floodproofing; qualified electrical/plumbing installation and code compliance.
- Provisional arithmetic counters: UK **1,910**; US **2,417**; combined **4,327**; remaining to 2,500 per market: UK **590**, US **83**, combined **673**. Unreconciled candidate arithmetic, not globally unique/validated totals.
- No product records, ASINs, direct Amazon links, prices, ratings, stock claims, images, guide drafts, publication, production/main edits, PR, merge, deployment, GitHub Actions or interim tests.
- Next: finish the remaining US arithmetic gap with a carefully distinct batch if suitable, then continue UK batches; global dedupe, SERP grouping and consolidated QA remain deferred to the end.


## 3 December 2026 — UK Batch 13: portable air conditioners (200 phrases)
- Added `research/BUYER_INTENT_UK_BATCH_13.csv` (200 records, UK-PA-001–200) and `research/BUYER_INTENT_UK_BATCH_13.md`.
- Four groups of 50: room/capacity/use case; UK window/hose/fitment; noise/energy/features; alternatives/maintenance/replacement parts.
- Normalized exact uniqueness: 200/200 within this batch. Full historical exact/semantic deduplication remains pending; no global uniqueness claim.
- Evidence references include Good Housekeeping Institute UK, Which?, Argos, AirconCompared and GOV.UK F-gas guidance. The broad “best portable AC” SERP is already competitive; differentiate on room-fit, window-kit compatibility, noise/energy evidence and accurate distinction from evaporative coolers.
- Product gates: verify exact cooling capacity, room conditions, hose diameter/length, UK window fit, noise measurement mode, input watts, drainage, refrigerant, energy label, regional SKU and warranty. No unsupported running-cost claims or DIY refrigerant/electrical instructions.
- No product records, ASINs, Amazon links, prices, ratings, stock claims, images, guide drafts or publication. No main/production changes, PR, merge, deployment, GitHub Actions or interim tests.
- Provisional arithmetic counters after this batch: UK 2,110; US 2,417; combined 4,527 / 5,000; remaining 473 (UK 390, US 83). These are raw candidate roll-forwards, not deduplicated/validated keyword counts.
- Next: choose a further distinct UK category after coverage screening; complete repository-wide dedupe, SERP grouping and consolidated QA at the end of the research phase.


## 3 December 2026 — UK Batch 14: washing machines and washer dryers (250 phrases)
- Added `research/BUYER_INTENT_UK_BATCH_14.csv` (250 records, UK-WM-001–250) and `research/BUYER_INTENT_UK_BATCH_14.md`.
- Five groups of 50: machine type/capacity; dimensions and compact/integrated fit; washer-dryer wash/dry capacity; energy/spin/noise/features; installation, stacking and compatible parts.
- Normalized exact phrase uniqueness: 250/250 within this batch. Historical repository-wide exact/semantic dedupe remains pending; no global uniqueness claim.
- Evidence: Which? washing machine and washer-dryer guides, European Commission energy-label explainer, UK legislation, Currys and Siemens UK guides. Broad test-led SERPs are established; potential differentiation is exact appliance fit, label interpretation, integrated installation and wash-vs-dry capacity.
- Qualification gates: model-specific A–G label, kWh/100 cycles, litres/cycle, Eco 40–60 duration, spin class/noise; separate washer-dryer wash/dry ratings; exact dimensions including hoses/door protrusions/access route; integrated/freestanding fit; exact model-code compatibility for replacement parts. No unsupported savings/hygiene claims.
- No product records, ASINs, Amazon links, prices, ratings, stock claims, images, guide drafts or publication. No main/production changes, PR, merge, deployment, GitHub Actions or interim tests.
- Provisional arithmetic counters: UK 2,360; US 2,417; total 4,777 / 5,000; remaining 223 (UK 140, US 83). These are raw candidate roll-forwards, not reconciled unique or validated counts.
- Next: continue UK with a distinct category, then run repository-wide exact/semantic dedupe, SERP grouping and one consolidated QA pass at research-phase end.


## 3 December 2026 — UK Batch 15: refrigeration appliances (250 phrases)
- Added `research/BUYER_INTENT_UK_BATCH_15.csv` (250 records, UK-RF-001–250) and `research/BUYER_INTENT_UK_BATCH_15.md`.
- Five groups of 50: fridge-freezer formats/split ratios; integrated/built-in/under-counter fit; American/French-door/side-by-side formats; separate chest/upright/garage freezers; energy/features and model-specific replacement parts.
- Normalized exact uniqueness: 250/250 within this batch. Historical repository-wide exact/semantic deduplication and SERP grouping remain pending; no global uniqueness claim.
- Evidence: Currys, Samsung UK, Hughes 2026, Argos, Bosch UK and John Lewis buying guides. Broad category competition exists; differentiate on niche/hinge fit, separate net capacities, annual kWh, access route and garage ambient/climate suitability.
- Qualification gates: exact energy label and annual kWh; separate net fridge/freezer volumes; full dimensions/door swing/ventilation/access route; integrated niche and sliding/fixed hinge match; plumbed vs manual-fill dispenser; manufacturer-declared ambient range for garage/outbuilding; exact model-code match for seals, shelves, filters, hinges and sensors.
- No product records, ASINs, Amazon links, prices, ratings, stock claims, images, guide drafts or publication. No main/production changes, PR, merge, deployment, GitHub Actions or interim tests.
- Provisional arithmetic counters: UK 2,610; US 2,417; total 5,027 / 5,000; UK arithmetic target exceeded by 110, US short by 83. These are raw candidate roll-forwards, not deduplicated/validated counts; final reconciliation may reduce them.
- Next: continue research only if there is a further distinct buyer-intent cluster; otherwise prioritize the planned repository-wide dedupe, SERP mapping and consolidated QA rather than padding counters.


## 3 December 2026 — repository source census for deduplication
- Corrected the earlier filename assumption: UK historical phrases are stored in descriptive/category-specific files and later batch numbers, not sequential UK_BATCH_01–05 files. The previous 404s reflected incorrect paths, not missing research.
- Recursive Git tree census (not truncated) identified 68 batch/source CSV files with 4,827 raw data rows, plus the separate 1,000-row `BUYER_INTENT_1000_CANONICAL_INVENTORY.csv` and 45-row coverage register. The canonical inventory is a separate overlapping layer and must not be added to the batch row count.
- Located and fetched all 68 batch/source CSVs and checked their data-row counts; fetched the canonical inventory and coverage register. Source schemas vary; consolidate with schema-aware parsing and retain source IDs/files.
- Global exact/semantic deduplication is NOT complete; unique total remains UNKNOWN. No phrase data was deleted, merged or modified. No production/main change, PR, merge, deployment, Actions or tests.
- Next: consolidate the 68 CSVs plus canonical inventory as a separate source layer; exact-normalized duplicate groups; semantic near-duplicate review clusters; cross-check against 25 production guides; write keep/merge/review/exclude disposition report on research branch. Final consolidated QA only after disposition.


---

## Phrase consolidation and exact-duplicate audit — 3 December 2026
- Created nine staging datasets under `research/audit_chunks/BUYER_INTENT_AUDIT_CHUNK_01.csv` through `..._09.csv`, preserving source file, source ID, market, original phrase and normalized phrase. All 68 CSV paths currently present in the research source inventory (including the canonical inventory) were represented; 67 are batch/source files.
- Consolidated 5,677 rows: 4,677 batch/source rows plus 1,000 canonical inventory rows. Normalization used Unicode NFKC, lowercase, punctuation/whitespace normalization and ampersand expansion. Result: 5,670 distinct normalized phrases and 7 exact duplicate groups (7 excess rows), all in US sources; no exact UK or cross-market duplicate group was found.
- Canonical inventory has no market column. Its 1,000 rows were assigned to UK for this audit based on its UK-first source context (989 phrases explicitly carry UK suffix; 11 are unsuffixed UK category/model comparisons). Treat this as inferred market metadata, not source-declared market.
- Provisional current-inventory normalized unique counts: UK 2,610; US 3,060; combined 5,670. These are candidate phrases, not validated demand or publishable counts.
- Exact duplicate source pairs and proposed keep-one disposition are in `research/BUYER_INTENT_EXACT_DUPLICATES_2026-12-03.csv`; full methodology and limitations in `research/BUYER_INTENT_PHRASE_DEDUP_AUDIT_2026-12-03.md`. No source row was deleted or modified.
- Reconciliation flag: the earlier census stated 68 batch/source CSVs / 4,827 rows plus canonical inventory. Current recursive tree has 68 CSV paths total including canonical (67 batch/source) and 4,677 batch/source rows: discrepancy of one file and 150 rows. Preserve this as unresolved; do not invent/add records.
- Still open: semantic near-duplicate clustering, phrase-to-25-production-guide overlap, owner disposition, reconciliation of 150-row discrepancy, and final publishable opportunity count.
- Research branch only. No main/production changes, PR, merge, deploy, GitHub Actions or tests.


---

## Semantic near-duplicate screening — 3 December 2026
- Screened 5,670 exact-normalized unique phrases using within-market token-set Jaccard similarity (threshold >= 0.78; numeric tokens retained). Generated 495 candidate pairs in `research/BUYER_INTENT_SEMANTIC_REVIEW_PAIRS_2026-12-03.csv`, retaining both phrases, source files, IDs and similarity score.
- These 495 pairs are review candidates, not confirmed duplicates. Differences in capacity, dimensions, model generation, plug type, fitment and compatibility can represent distinct buyer intent. No automatic merge/exclusion was performed.
- Full methodology/limitations appended to `research/BUYER_INTENT_PHRASE_DEDUP_AUDIT_2026-12-03.md`. Next: prioritize cross-source/high-similarity review and compare against 25 production guide topics. The earlier census discrepancy (150 rows / one source file) remains open.


---

## Production-guide overlap review — 3 December 2026
- Reviewed the canonical 25-guide intent map and production approval inventory on `main` without modifying them. Created `research/RESEARCH_TO_PRODUCTION_GUIDE_OVERLAP_2026-12-03.md` on the research branch.
- High-confidence existing guide overlap includes air purifiers, Wi-Fi 7 mesh, Thunderbolt/USB-C docks, portable SSDs, espresso machines/grinders, dash cams, NAS, webcams, home-office peripherals, portable power stations/expansion batteries, noise-cancelling headphones, wireless earbuds, gaming mice, and smart-home security-adjacent products. Do not create duplicate URLs for the same dominant buyer task; use existing guides for refresh/section mapping.
- New category candidates without an exact 25-guide match include UK washers/washer-dryers, refrigeration, portable AC; US standby generators, water heaters, sump pumps, garage door openers, bidet seats, EV chargers, pool pumps, snow blowers and under-sink RO. Travel adapters, 2.5GbE switches and security devices are adjacent cases requiring SERP review before separate URL decisions.
- This is category-level overlap mapping, not yet a complete phrase-by-phrase route assignment. No production edits, guide/product changes, PR, merge, deployment, GitHub Actions or tests.
- Remaining: manual semantic-pair review; phrase-level mapping against all 25 guide intents; reconcile 150-row source census discrepancy; produce corrected market/unique opportunity totals and candidate disposition queue.


## 3 December 2026 — cross-source semantic review continuation
- Continued from the existing 495-pair semantic review queue; did not regenerate the queue or re-import source data.
- Rechecked the nine audit chunks against the recursive research-tree inventory. The chunks contain 5,677 rows and reference 68 distinct source paths. The current tree has 80 research CSVs total, of which 9 are audit chunks, 3 are audit outputs, 1 is the coverage register, and 67 are underlying source CSVs including the separate canonical inventory. This confirms the present-tree arithmetic (67 batch/source CSVs plus canonical inventory), but does not explain the historical census claim of 68 batch/source CSVs / 4,827 rows. The 150-row / one-file historical discrepancy remains OPEN; no rows were invented or silently restored.
- Manually triaged all 27 cross-source pairs into 14 MERGE_CANDIDATE, 7 HUMAN_REVIEW and 6 KEEP_DISTINCT. Detailed source-preserving decisions are in `research/BUYER_INTENT_CROSS_SOURCE_PAIR_REVIEW_2026-12-03.csv`. No source phrase was deleted, merged or rewritten; all proposals have owner_approved=NO.
- Important data-quality finding: source IDs are not globally unique. Examples include US-AP-024 and US-AP-020 reused in different CSVs. Canonical record identity must be market + source_file + source_id.
- Retained model distinctions (EcoFlow DELTA 3 vs DELTA Pro 3), performance metric distinctions (CADR vs smoke CADR), capacity/fit distinctions (500 sq ft vs over 500 sq ft; deep vs narrow sump pit), and component distinctions (replacement battery vs charger).
- Production routing remains category-level in `research/RESEARCH_TO_PRODUCTION_GUIDE_OVERLAP_2026-12-03.md`; phrase-by-phrase mapping to the 25 canonical guides remains OPEN. Existing overlap must route into existing guides, especially air purifiers, portable power, Wi-Fi 7 mesh, USB-C/TB docks, NAS, home office, dash cams and smart-home security.
- No changes to main/production, guide/product records, PRs, deployment, Cloudflare, affiliate settings, Actions, or tests. Research branch only.
- Next: complete phrase-level route assignment using composite record identity; then reconstruct the earlier census file list from the prior census snapshot/commit to identify the missing 150-row source. Do not recalculate final unique counts until both tasks and owner disposition are complete.


## 3 December 2026 — phrase-level production routing checkpoint
- Reused the nine existing audit chunks; created `research/BUYER_INTENT_PHRASE_GUIDE_ROUTING_UK_2026-12-03.csv` (2,610 rows) and `..._US_2026-12-03.csv` (3,067 rows). All 5,677 staged records are represented with source file, source ID, original phrase, source market, resolved market, market basis, route type, proposed target and rationale.
- First-pass route totals: UK 873 EXISTING_GUIDE / 169 ADJACENT_REVIEW / 1,157 NEW_CATEGORY_CANDIDATE / 411 UNMAPPED_REVIEW; US 990 / 423 / 1,387 / 267 respectively. Total: 1,863 existing-guide matches, 592 adjacent reviews, 2,544 new-category candidates, 678 unmapped manual reviews. These are routing classifications, not approved page decisions or demand metrics.
- The 1,000 canonical inventory records have source market UNKNOWN; for routing only they are assigned to UK based on the UK-first source context (989 explicit UK suffixes, 11 unsuffixed records). This inference is recorded per row; original source/chunk records were not altered.
- Current exact-normalized candidate totals remain UK 2,610 and US 3,060 after subtracting seven excess US records across seven exact duplicate groups. Semantic merge proposals remain unapplied.
- Detailed method, counts, category routing implications and remaining work: `research/BUYER_INTENT_PHRASE_ROUTE_AUDIT_2026-12-03.md`. Cross-source pair dispositions: `research/BUYER_INTENT_CROSS_SOURCE_PAIR_REVIEW_2026-12-03.csv` (14 merge candidates, 7 human review, 6 keep distinct; all owner_approved=NO).
- Historical source census discrepancy remains OPEN: prior census 68 batch/source CSVs / 4,827 rows; current inventory 67 batch/source CSVs / 4,677 rows plus separate 1,000-row canonical inventory. The 150 rows / one source file have not been identified; no records invented or silently restored.
- No production/main, guide/product/catalogue, affiliate, sitemap, Cloudflare, deployment, PR, merge, Actions or test changes. Research branch only.
- Next: resolve the 678 unmapped rows and remaining 468 semantic pairs, then reconstruct the prior census path list before any final count is certified.

- Extracted the 678 unresolved route records into `research/BUYER_INTENT_UNMAPPED_PHRASE_ROUTING_REVIEW_2026-12-03.csv` (678 rows; all marked OPEN) so the remaining manual routing work is isolated and can be continued without scanning all 5,677 rows again.


## 3 December 2026 — completed unmapped routing and semantic-pair dispositions
- Completed phrase-level routing for all 678 records previously marked UNMAPPED_REVIEW. The review queue is preserved as `research/BUYER_INTENT_UNMAPPED_PHRASE_ROUTING_REVIEW_2026-12-03.csv`; all 678 now carry a route, target and rationale. 133 required manual category/source interpretation; none remain unclassified. All are pending editorial approval.
- Applied those classifications back to the complete routing files: `BUYER_INTENT_PHRASE_GUIDE_ROUTING_UK_2026-12-03.csv` (2,610 rows) and `BUYER_INTENT_PHRASE_GUIDE_ROUTING_US_2026-12-03.csv` (3,067 rows).
- Full row-level route totals: UK 907 existing-guide / 180 adjacent-review / 1,523 new-category candidate / 0 unclassified; US 1,036 / 454 / 1,577 / 0. Combined 1,943 existing-guide matches, 634 adjacent-review, 3,100 new-category candidates, 0 unclassified. These are source-record routing counts; 5,677 includes seven excess US exact-duplicate rows. Exact-normalized candidate counts remain UK 2,610 / US 3,060.
- Dispositioned all 495 semantic candidate pairs with a rationale in `BUYER_INTENT_SEMANTIC_REVIEW_PAIRS_2026-12-03.csv`: 19 MERGE_CANDIDATE (14 cross-source + 5 within-source), 235 KEEP_DISTINCT (6 cross-source + 229 within-source), and 241 REVIEW_ONLY/HUMAN_REVIEW (7 cross-source + 234 within-source). No merge has been executed and no source phrase changed. Model, numeric, size, connector, fitment, room/use-case and compatibility distinctions are retained conservatively.
- Detailed updated methodology and status: `research/BUYER_INTENT_PHRASE_ROUTE_AUDIT_2026-12-03.md`.
- Historical source census discrepancy remains OPEN: prior snapshot 68 source CSVs / 4,827 rows; current 67 source CSVs / 4,677 rows plus the separate 1,000-row canonical inventory. Exact missing path/150 rows not identified; do not recreate or infer missing data.
- No production/main, guides/products/catalogue, affiliate, sitemap, Cloudflare, deploy, PR, merge, Actions or tests changed. Research branch only.
- Next: reconstruct the old source-census file/path list and compare snapshots; then owner disposition of 19 merge candidates and 241 review-required pairs, followed by SERP grouping for 3,100 new-category candidates and 634 adjacent-review records.


## 3 December 2026 — historical source census reconciliation
- Compared recursive Git trees at historical pre-census snapshot `0c67f3995ad142f08a877b97898a301e4520f6c7` and current research tree `0b21f57d966880c903289ae2082be54992121775`.
- Both snapshots contain exactly the same 67 batch/source CSV paths; 0 missing, 0 added, 0 changed blob SHAs. All 67 source blobs are byte-identical by Git blob SHA.
- The earlier census claim of 68 files / 4,827 rows is not supported by the historical tree. The previously audited 67-file / 4,677-row count is retained as the current reported figure; its per-file row arithmetic was not independently recomputed in this reconciliation. The 150-row gap is therefore classified as a historical census/counting-method discrepancy, not proven source loss.
- No source data was edited/restored/deleted; no production/main or release surface changed. No PR, CI, Actions or tests were run.
- Detailed evidence: `research/BUYER_INTENT_SOURCE_CENSUS_RECONCILIATION_2026-12-03.md`.
- Next: owner disposition of 19 merge candidates and 241 review-required semantic pairs, then SERP grouping for the 3,100 new-category candidates and 634 adjacent-review rows. Keep all candidate routes pending approval.


## 3 December 2026 — owner disposition for semantic consolidation candidates
- Following the owner's instruction to choose the best decision and proceed, the 19 former `MERGE_CANDIDATE` pairs are approved for planning-level consolidation into 19 intent groups.
- Updated `research/BUYER_INTENT_SEMANTIC_REVIEW_PAIRS_2026-12-03.csv` to `OWNER_DECISION_CONSOLIDATE_ALIAS_PENDING_SERP` for exactly 19 rows.
- Added `research/BUYER_INTENT_SEMANTIC_OWNER_DISPOSITION_2026-12-03.csv` with 19 mappings: preferred planning phrase, paired alias, source path and source ID.
- This is non-destructive: all original source records remain intact. No source CSV edits, deletion, dedupe execution, redirects, page creation or publication are authorised by this decision.
- All 19 groups must pass SERP overlap validation before final page architecture or redirect decisions. The 241 review-only/human-review pairs remain unresolved pending SERP; 235 keep-distinct pairs remain separate.
- Decision rationale: avoid duplicate guide concepts while preserving traceability and avoiding false merges where product fitment, compatibility, model, size, performance or installation intent differs.
- Supporting decision note: `research/BUYER_INTENT_SEMANTIC_OWNER_DECISION_2026-12-03.md`.
- Next: perform SERP overlap validation across the 19 planning groups; then cluster unresolved 241 pairs and the 3,100 new-category / 634 adjacent-review records. Maintain research-only scope and defer comprehensive QA until the agreed final pass.


## 3 December 2026 — preliminary SERP intent triage (research only)
- Reviewed all 19 owner-approved planning pairs against targeted web evidence and recorded first-pass intent classification in research/BUYER_INTENT_SERP_OVERLAP_TRIAGE_19_GROUPS_2026-12-03.csv, with rationale and source URLs per group.
- Added research/BUYER_INTENT_SERP_OVERLAP_TRIAGE_2026-12-03.md documenting the evidence standard and next gate.
- This is preliminary: 0/19 groups have verified top-10 URL overlap because this pass did not capture comparable first-page URL sets for both exact queries. No group is marked confirmed.
- Most pairs are provisionally aligned as same-intent wording variants; groups 10–13 are only same-capacity wording variants and must remain distinct across 40/50/55/80-gallon capacities unless a separate size-hub decision is evidence-led.
- Original source CSVs and owner disposition register remain unchanged. No dedupe, deletion, redirect, guide/page creation, catalogue change, PR, merge, tests/Actions, Cloudflare or production operation occurred.
- Next: capture paired market-specific top-10 URLs for all 19 exact query pairs; record overlap/page types and make final consolidate/separate/human-review decisions. Then process the 241 human-review pairs by category.


## 3 December 2026 — 241-pair category-first review queue
- Extracted exactly 241 REVIEW_ONLY/HUMAN_REVIEW pairs from the existing 495-pair semantic review file and created research/BUYER_INTENT_SEMANTIC_HUMAN_REVIEW_CATEGORY_QUEUE_2026-12-03.csv.
- Added research/BUYER_INTENT_SEMANTIC_HUMAN_REVIEW_CATEGORY_QUEUE_2026-12-03.md with provisional category counts and a safe review order.
- Category assignment is heuristic routing only; it does not change any existing disposition or recommend a merge. The full source phrase, source path, IDs, existing rationale and market are preserved in the new queue.
- Source semantic review file and original batch CSVs remain unchanged. No final semantic decisions, page creation, publishing, tests/Actions, PR, merge or production changes occurred.
- Next: review coherent groups in batches, beginning with large appliance clusters (portable AC, refrigeration, laundry, water heaters), then sump pumps and smaller accessory/device groups. For each pair, inspect the differing qualifier and market-specific SERP before deciding consolidate/separate/hold.


## 3 December 2026 — UK portable AC semantic review (46 pairs)
- Completed a category-level editorial review of all 46 portable air-conditioner pairs from the 241-pair human-review queue.
- Created research/BUYER_INTENT_UK_PORTABLE_AC_46_PAIR_REVIEW_2026-12-03.csv with pair IDs/phrases, provisional outcome, confidence, rationale and evidence status; added companion markdown report.
- Key safeguards: portable/mobile aliases only when task and numeric capacity match; keep quietness/inverter/sleep/fan/timer/Wi-Fi attributes distinct; preserve numeric capacity and room constraints; keep brand-specific Meaco/EcoAir/ElectriQ/AEG compatibility and accessory purchases distinct; do not conflate complete units with hose/drain/filter/remote/wheel/storage accessories.
- Provisional outcomes are editorial triage only and are not confirmed by paired top-10 SERP overlap. The original 241-row queue and all source files remain unchanged. No guide/page creation, catalogue update, publication, redirect, PR, merge, tests/Actions or production change.
- Next: capture paired UK top-10 results for proposed aliases, then proceed to refrigeration and laundry pair groups. Verify exact part/model numbers before any accessory recommendations.


## 3 December 2026 — UK refrigeration semantic review (32 pairs)
- Reviewed all 32 fridge/freezer pairs in the provisional category-first queue.
- Added research/BUYER_INTENT_UK_REFRIGERATION_32_PAIR_REVIEW_2026-12-03.csv and its companion markdown report with provisional outcomes, confidence and rationale.
- Safeguards: preserve plumbed vs refillable-tank distinctions; do not assume French-door/four-door/multi-door are universally equivalent; keep frost-free distinct from low-frost; separate annual kWh from noise; distinguish dispenser/ice-maker/door-alarm/counter-depth constraints; keep replacement shelves, hinges, water filters and temperature sensors as separate exact-part tasks.
- Evidence was drawn from LG, Currys, Bosch and Euronics UK buying guides. This is editorial triage, not paired top-10 SERP confirmation. Original queue and source CSVs remain unchanged.
- No guide/page creation, redirect, catalogue update, publication, PR, merge, CI/Actions or production changes. Next: paired SERP validation for proposed aliases, then continue with the 32 laundry pairs.


## 3 December 2026 — UK laundry semantic review (32 pairs)
- Reviewed all 32 laundry appliance / installation pairs in the category-first queue.
- Added research/BUYER_INTENT_UK_LAUNDRY_32_PAIR_REVIEW_2026-12-03.csv and companion markdown report with provisional outcome, confidence and rationale.
- Safeguards: slim-depth/shallow-depth can be aliases only with the same dimensional target; stacking kits are not automatically generic installation kits; inlet and drain hoses are distinct; heat-pump drying, auto dosing, steam, short cycles, spin noise and energy use are separate attributes; preserve exact washer-dryer wash/dry capacity pairs.
- Evidence consulted: Euronics, Currys, Electrolux, LG UK support and UK appliance energy-label examples. This is editorial triage, not paired top-10 SERP confirmation. Original queue and source CSVs remain unchanged.
- No guide/page creation, catalogue update, publication, redirect, PR, merge, CI/Actions or production changes. Next: verify paired SERP for proposed aliases and continue with next category from the 241-pair queue.


## 3 December 2026 — buyer-intent review progress
- The category-first semantic review of the existing 241-pair human-review queue progressed from 110 to **191/241 pairs**. The remaining 50 are listed in `AGENT_HANDOFF.md` with market and category counts.
- Eight additional review groups were documented on the research branch: US sump pumps (8), UK garden tools (9), UK travel/luggage (9), US water heaters (14), UK household appliances/equipment (20), UK/US ergonomic chairs (6), UK/US EcoFlow expansion capacity (2), and US garage-door / thermostat / RO installation (13). Each group has a CSV and Markdown report.
- These are category-level/editorial dispositions, not completed paired Google SERP overlap checks or final URL/page decisions. No keyword volumes, KD or CPC were verified. Any consolidation candidate remains provisional.
- The original phrase sources, canonical 1,000-candidate inventory, owner disposition register and 241-pair queue remain unchanged. No pages, product records, ASINs, affiliate links, redirects or production content/settings were created or modified. No Actions/tests/deployment or main-branch update occurred.
- Current active work remains on `research/buyer-intent-1000-batch-01`. Next queue groups: UK blenders/food processors/rice cookers (6), US home generators (5), and UK baby monitors (5). Avoid repeating the 191 completed pairs.
- Detailed review results, caveats and exact remaining queue categories: `AGENT_HANDOFF.md`.


## 3 December 2026 — semantic review progress 197/241
- Verified the original semantic review queue remains 241 pairs; 197 are now categorized (81.7%) and 44 remain.
- Completed UK blenders / food processors / rice cookers: 6 semantic pairs, all retained as distinct records; some modifiers are guide facets pending paired SERP validation. CSV and Markdown report are in `research/`.
- Detailed decisions and remaining category counts are recorded in `AGENT_HANDOFF.md`.
- No original source rows, canonical inventory, queue, product/page data or production/main content was changed. No Actions, tests, merge or deployment occurred.
- Next: US home generators (5), then UK baby monitors (5).


## 3 December 2026 — US home standby generators review (202 / 241)
- Completed all 5 US home-generator semantic pairs from the existing queue. All five are retained as distinct semantic records pending paired SERP evidence; this does not imply five separate URLs.
- Added `research/BUYER_INTENT_US_HOME_STANDBY_GENERATORS_5_PAIR_REVIEW_2026-12-03.csv` and companion Markdown report.
- Two pairs are flagged for priority SERP/cannibalisation review: smart load management vs generator load management (US-HG-046 / US-HG-059), and service-entrance-rated ATS system vs component phrasing (US-HG-050 / US-HG-084). Other distinctions: complete cold-weather generator vs battery component; 200A generator+ATS system vs ATS-only; well-pump vs sump-pump load profiles.
- Manufacturer evidence reviewed includes Generac sizing guidance, current cold-weather accessory guidance, ATS operation/safety guidance and a Guardian standby specification sheet. Evidence supports the technical distinctions but is not paired Google top-10 verification.
- Queue remains unchanged; progress is now **202/241 (83.8%)**, with **39 remaining**. Remaining categories: UK portable power/expansion batteries 2; US air purifiers 3; US water filtration 1; US portable power/expansion batteries 3; UK smart locks/access 1; UK pet GPS/trackers 1; UK garden cleaning/pressure washers 4; US smart locks/access 1; US smart plugs/lighting 1; UK heated clothes airers 1; UK robot lawn mowers 2; UK baby monitors 5; UK network switches/Wi-Fi 3; UK ergonomic furniture/seating 1; US network switches/Wi-Fi 1; US portable monitors 1; US ergonomic furniture/seating 1; UK computer peripherals/audio 4; US computer peripherals/audio 1; UK home security/cameras/alarms 2.
- No source phrase, source CSV, canonical inventory, queue row, product, guide, ASIN, affiliate URL, page or production setting was changed. No main-branch update, PR, merge, deployment, test or GitHub Actions run occurred.
- Next: UK baby monitors (5), then UK garden cleaning/pressure washers (4), followed by the remaining queue in category-first order. After all 241 are reviewed, perform the consolidated paired-SERP validation pass; do not treat this semantic triage as final URL architecture.


## 3 December 2026 — UK baby monitors and pressure washers review (211 / 241)
- Completed the next two categories from the 241-pair queue without revisiting earlier work: UK baby monitors (5 pairs) and UK pressure washers (4 pairs).
- Baby monitors: added `research/BUYER_INTENT_UK_BABY_MONITORS_5_PAIR_REVIEW_2026-12-03.csv` and companion Markdown report. All five retained as distinct semantic records. Key distinctions: Wi-Fi vs non-Wi-Fi are opposing connectivity preferences; audio-only is a distinct monitor type; DECT is a radio technology, not a synonym for audio/non-Wi-Fi; “portable” remains ambiguous until it is clear whether it refers to the parent unit, complete travel kit or battery-powered baby unit.
- Pressure washers: added `research/BUYER_INTENT_UK_PRESSURE_WASHERS_4_PAIR_REVIEW_2026-12-03.csv` and companion Markdown report. All four retained as distinct semantic records. Compact and lightweight are separate physical-use facets; cordless/battery power is a meaningful branch, and low-pressure mobile cleaners must not be conflated with mains-powered high-pressure washers.
- Evidence consulted includes The Guardian / Which? / Argos / John Lewis / The Lullaby Trust for baby monitors, and Which? / Kärcher UK / Screwfix / Halfords for pressure washers. These are category-level evidence sources, not paired Google top-10 verification.
- Progress is now **211/241 (87.6%)**, with **30 pairs remaining**. Remaining queue categories: UK portable power/expansion batteries 2; US air purifiers 3; US water filtration 1; US portable power/expansion batteries 3; UK smart locks/access 1; UK pet GPS/trackers 1; US smart locks/access 1; US smart plugs/lighting 1; UK heated clothes airers 1; UK robot lawn mowers 2; UK network switches/Wi-Fi 3; UK ergonomic furniture/seating 1; US network switches/Wi-Fi 1; US portable monitors 1; US ergonomic furniture/seating 1; UK computer peripherals/audio 4; US computer peripherals/audio 1; UK home security/cameras/alarms 2.
- Original source phrases, canonical inventory, owner disposition and 241-pair queue remain unchanged. No product records, ASINs, affiliate links, guides/pages, redirects, publication or production settings were created/modified. No main-branch change, PR, merge, deployment, tests or GitHub Actions run occurred.
- Next: continue with a remaining category from the same queue, prioritising UK computer peripherals/audio (4) or US air purifiers (3), and keep all page/merge decisions provisional until the consolidated paired-SERP validation pass.


## 3 December 2026 — UK computer peripherals / audio semantic review (215 / 241)
- Completed the four UK computer peripherals/audio pairs from the existing queue: computer speakers (general vs Bluetooth) and mechanical keyboards (general vs wireless, wired and tenkeyless).
- Added `research/BUYER_INTENT_UK_COMPUTER_PERIPHERALS_AUDIO_4_PAIR_REVIEW_2026-12-03.csv` and companion Markdown report.
- All four remain `KEEP_DISTINCT` as semantic records. Bluetooth/wireless and wired represent connection preferences; tenkeyless is a physical layout requirement independent of connection type. These decisions do not approve four separate URLs: use sections/filters in broad guides unless paired UK SERPs and demand justify separate pages.
- Evidence consulted: Keychron UK connection and layout guidance, Dell UK speaker-connection support, and UK speaker-category guidance. This is semantic triage, not paired Google top-10 SERP verification or keyword-volume/KD/CPC validation.
- Progress is now **215/241 (89.2%)**, with **26 pairs remaining**. Remaining categories: UK portable power/expansion batteries 2; US air purifiers 3; US water filtration 1; US portable power/expansion batteries 3; UK smart locks/access 1; UK pet GPS/trackers 1; US smart locks/access 1; US smart plugs/lighting 1; UK heated clothes airers 1; UK robot lawn mowers 2; UK network switches/Wi-Fi 3; UK ergonomic furniture/seating 1; US network switches/Wi-Fi 1; US portable monitors 1; US ergonomic furniture/seating 1; US computer peripherals/audio 1; UK home security/cameras/alarms 2.
- Original phrase sources, canonical inventory, owner disposition and 241-pair queue remain unchanged. No guide/product records, ASINs, prices, affiliate links, pages, redirects, production settings, main-branch changes, PRs, tests, GitHub Actions or deployments were created/run.
- Next: complete the remaining US computer peripherals/audio pair (1), then continue the remaining categories in the existing queue. Keep page/merge decisions provisional until the consolidated paired-SERP pass.


## 3 December 2026 — final semantic queue completed (241 / 241)
- Completed the final 26 pairs remaining after the 215/241 checkpoint. Added `research/BUYER_INTENT_FINAL_26_PAIR_REVIEW_2026-12-03.csv` and companion Markdown report.
- The 241-pair semantic human-review queue is now **241/241 (100%) categorized**. The final batch contains four likely-same-intent consolidation candidates (UK expansion-battery weight wording; US large-room/living-room purifier; US Alexa-compatible/Wi-Fi Alexa-compatible purifier; UK cat GPS/lightweight cat GPS) and 22 pairs retained as distinct semantic records due to model compatibility, component, treatment target, access method, fit, protocol, form factor, navigation, PoE power class, ISP setup, coverage threshold or doorbell power requirements.
- This is semantic triage only. It does not establish paired Google top-10 overlap, search volume, KD, CPC, conversion potential, product validation or final URL architecture. The likely-same-intent pairs are candidates for the consolidated SERP pass; no source records were deleted, rewritten or merged.
- Important data-quality finding: source ID `US-AP-024` is reused in two different source files for different phrases. Treat source path + ID as the composite record key. The queue also labels some ergonomic-chair pairs under Network switches/Wi-Fi; the final report classifies them by the source phrase/category as ergonomic chairs.
- Original phrase sources, canonical inventory, owner disposition register and 241-pair queue remain unchanged. No guide/product records, ASINs, prices, affiliate links, pages, redirects, PRs, merges, tests, GitHub Actions or deployments were created/run. `main` and production remain untouched.
- Next phase: consolidated paired-SERP validation for all 241 pairs, prioritising the four consolidation candidates and high-impact technical compatibility pairs; only after evidence review should canonical page mapping and draft preparation begin.


## 3 December 2026 — paired-SERP validation phase started (first 4 candidates)
- Started the post-semantic-triage validation with the four `LIKELY_SAME_INTENT` pairs from the final 26-pair report.
- Added `research/BUYER_INTENT_SERP_PROXY_INITIAL_4_CANDIDATES_2026-12-03.csv` and companion Markdown note.
- Preliminary evidence: (1) UK expansion-battery weight phrases appear suitable for one comparison task, but the exact weight scope (battery alone vs station + battery) remains ambiguous; (2) US large-room and large-living-room purifier intents are strongly aligned because specialist guides size by room area/CADR and include living rooms; (3) US Alexa and Wi-Fi+Alexa purifier phrases appear to share a smart-feature bundle, but Wi-Fi alone does not establish Alexa compatibility; (4) UK lightweight cat GPS is a weight/fit attribute within general cat GPS comparisons.
- **Evidence boundary:** these are web-search discovery proxies, not controlled Google top-10 organic captures. No overlap percentages or Google-SERP-based merge decisions are claimed. Keep all four candidates provisional. CSV records source paths + IDs, phrases, proxy observations, confidence, limitations and URLs.
- No source phrase files, canonical inventory, owner disposition register, 241-pair queue, products, guides, ASINs, prices, affiliate URLs, pages, redirects or URL map were changed. No `main`/production changes, tests, GitHub Actions or deployments.
- Next: obtain reproducible Google SERP captures for each exact pair in the correct market (UK/US), language and device; compute organic URL intersections/overlap and classify same-intent vs separate-intent. Continue with technically sensitive pairs after the four initial candidates.


## 3 December 2026 — technical compatibility SERP-proxy review (9 additional pairs)
- Reviewed nine technically sensitive pairs from the completed 241-pair queue and added `research/BUYER_INTENT_SERP_PROXY_TECHNICAL_9_PAIRS_2026-12-03.csv` plus companion Markdown report.
- Findings: retain distinct technical facets/tasks for EcoFlow DELTA 2 vs DELTA 2 Max battery compatibility; whole-house well-water treatment vs sediment filtration; metal-door smart-lock fit; Zigbee hub/protocol smart plugs; GPS/RTK mower navigation; PoE+ vs PoE++ power classes; Sky vs BT ISP setup; and wireless-networking vs battery-power doorbell dimensions. The Windows portable-monitor pair is provisionally better served by one guide with a compatibility matrix.
- Source evidence reviewed includes EcoFlow UK FAQs/manuals, Texas A&M and Water Systems Council well-water material, Schlage installation documentation, OWON/Third Reality/Aqara product specifications, Husqvarna UK EPOS, Cisco PoE standards, TP-Link Sky and BT hub documentation, ASUS manuals/support and Ring UK documentation.
- **Evidence boundary:** search results are discovery proxies, not paired Google top-10 captures. No overlap percentage, final SERP-based URL decision or separate-page approval is claimed. Manufacturer evidence is often model-specific; recheck exact regional SKU before any product claim.
- No original phrases, canonical inventory, owner disposition register, 241-pair queue, products, pages, affiliate links, URL map, main branch or production settings changed. No tests, Actions, PR, merge or deployment.
- Cumulative SERP-proxy work logged: 4 consolidation candidates + 9 technical pairs = 13 pairs reviewed as discovery proxies; the full 241-pair SERP validation remains open.
- Next: continue with remaining technically sensitive pairs (especially the second robot-mower pair and unresolved product/fit distinctions), then perform reproducible Google top-10 captures and compute URL overlap before canonical page mapping.


## 3 December 2026 — UK robot mower quietness pair proxy review
- Added `research/BUYER_INTENT_SERP_PROXY_UK_ROBOT_MOWER_QUIETNESS_2026-12-03.csv` and companion Markdown note for RM-001 vs RM-018.
- UK manufacturer specifications and comparison pages indicate quietness is a standard comparison attribute within the general robot-mower class. Provisional treatment: one broad guide with a quietness filter/section, not a separate URL by default.
- Accuracy guardrail: do not compare perceived sound level, sound pressure and measured/guaranteed sound power as equivalent; normalize measurement type and conditions, then verify current UK manuals.
- Evidence remains search proxy only, not paired Google top-10 captures. No overlap percentage or final URL decision.
- Cumulative discovery-proxy coverage: **14/241 pairs touched** (4 initial likely-same candidates + 9 technical pairs + 1 UK robot-mower quietness pair). This is not 14/241 Google-SERP-validated pairs; all 241 still await controlled paired Google captures.
- No source phrases, canonical inventory, owner disposition register, queue, product records, page map, affiliate links, main branch or production settings changed. No tests, Actions, PR, merge or deployment.
- Next: continue unresolved pairs by source/market, then run reproducible Google top-10 captures and calculate normalized organic URL overlap before canonical page mapping.


## 3 December 2026 — consolidated 5,000 buyer-intent programme status
- Added `research/BUYER_INTENT_5000_PROGRAMME_STATUS_2026-12-03.md` as the single status snapshot for the 2,500 UK + 2,500 US target.
- Current audited corpus: 67 batch/source CSVs / 4,677 rows plus a separate overlapping 1,000-row canonical inventory = 5,677 staged records. Exact normalization identifies 7 duplicate groups / 7 excess US rows, yielding **5,670 exact-normalized unique candidate phrases**: UK 2,610 and US 3,060. Arithmetic target variance: UK +110, US +560, combined +670 (113.4% of 5,000).
- The canonical 1,000 inventory rows have no explicit market field; all are assigned to UK for reporting only based on source context (989 explicit UK suffixes, 11 unsuffixed UK-context comparisons). This is inferred market assignment.
- Historical 4,827-row / 68-source-file census discrepancy was compared across Git snapshots: current and historical snapshots have the same 67 source paths and identical blobs. Reclassify as a historical census/counting-method discrepancy, not a proven missing file or source loss; do not recreate 150 rows.
- Qualification: 495 semantic pairs dispositioned (19 merge candidates, 235 keep distinct, 241 review-only); 241/241 human-review queue categorized. Phrase routing covers all 5,677 records with zero unclassified: 1,943 existing-guide, 634 adjacent-review, 3,100 new-category candidate rows. Routes are not approvals or URL counts.
- SERP status: 19 planning groups proxy-triaged, 0/19 paired Google top-10 overlaps verified. Current 241-pair proxy pass has 14/241 pairs with preliminary discovery evidence (4 consolidation + 9 technical + 1 mower quietness); 0/241 controlled Google top-10 captures verified.
- Remaining: owner dispositions; controlled market-specific Google top-10 capture and URL-overlap calculation; canonical intent/page grouping; search-demand metrics and product/retailer validation. No raw source phrase rows were deleted or merged.
- Documentation-only update. No products/pages/affiliate links, `main`, production, tests, Actions, PR, merge or deployment changed.


## 3 December 2026 — high-priority SERP proxy follow-on (19 / 241)
- Continued from the completed 241/241 semantic queue without repeating the previous 14 proxy-reviewed pairs.
- Reviewed five new pairs from the unchanged human-review queue: US-SU-090/US-SB-001 (narrow-pit battery backup sump pumps); UK-WM-204/UK-WM-248 (stacking kit vs installation kit); US-WH-061/US-WH-062 (condensing vs non-condensing tankless heaters); US-SU-151/US-SU-152 (water-powered vs municipal-water-powered sump backup); UK-RF-234/UK-RF-248 (replacement shelf vs hinge).
- Added `research/BUYER_INTENT_SERP_PROXY_HIGH_PRIORITY_5_PAIRS_2026-12-03.csv` and companion Markdown report.
- Provisional outcomes: 3 likely-same-intent pairs (narrow-pit battery backup; washer/dryer stacking-kit wording; municipal-water-powered backup wording) and 2 keep-distinct pairs (opposite tankless heater architectures; different fridge-freezer spare-part types). These are page-treatment hypotheses, not final URL decisions.
- Evidence: Liberty Pumps and Zoeller product/install documentation; Bosch UK accessory compatibility; PNNL/Rinnai/A.O. Smith tankless technology guidance; UK spare-parts model-identification guidance. The fridge-freezer phrases contain unrelated annual-energy-label wording and are flagged as noisy source phrases; original records remain untouched.
- Proxy coverage is now **19/241 (7.9%)**. Controlled paired Google top-10 captures remain **0/241 verified**; no overlap percentages are claimed.
- Updated consolidated status report: `research/BUYER_INTENT_5000_PROGRAMME_STATUS_2026-12-03.md` to reflect 19/241 proxy coverage.
- No source phrases, canonical inventory, exact-duplicate register, semantic queue, owner disposition register, products, guides, ASINs, prices, affiliate links, pages, redirects, `main`, production, tests, Actions, PR, merge or deployment were changed/run.
- Next: continue with the next unreviewed high-priority pairs from the queue, prioritising model/part compatibility and clear same-intent wording; then prepare a controlled Google SERP capture dataset. Never label discovery proxies as Google top-10 validation.


## 3 December 2026 — UK appliance proxy follow-on (24 / 241)
- Reviewed five additional unreviewed pairs from the existing queue: UK-PA-003/UK-PA-012 (portable vs mobile AC for open-plan room); UK-PA-005/UK-PA-014 (portable vs mobile AC at 3.0 kW); UK-WM-054/UK-WM-060 (slim-depth vs shallow-depth washing machine); UK-WM-102/UK-WM-121 (standard vs slim-depth washer-dryer); UK-WM-102/UK-WM-127 (standard vs heat-pump washer-dryer).
- Added `research/BUYER_INTENT_SERP_PROXY_UK_APPLIANCES_5_PAIRS_2026-12-03.csv` and companion Markdown report.
- Provisional outcomes: 3 likely-same-intent pairs (two portable/mobile AC wording pairs and slim-depth/shallow-depth washing-machine wording) and 2 keep-distinct facets (washer-dryer slim depth and heat-pump technology). Separate URLs remain unapproved.
- Evidence reviewed: Which? portable AC classification, UK mobile/portable AC category terminology, Beko/Currys/Siemens dimensional guidance, and Bosch heat-pump drying explanation.
- Cumulative discovery-proxy coverage is now **24/241 (10.0%)**; controlled paired Google top-10 captures remain **0/241 verified**.
- Consolidated status report updated. No original phrases, canonical inventory, queue, disposition register, product/page data or production changed; no tests, Actions, PR, merge or deployment.
- Next: prioritise remaining technical compatibility and manufacturer-specific spare-part pairs, then define a reproducible Google top-10 capture workflow.


## 3 December 2026 — compatibility and door-fit proxy follow-on (29 / 241)
- Continued from the prior 24/241 proxy coverage without revisiting completed pairs.
- Reviewed five additional pairs: UK EcoFlow DELTA 2 vs DELTA 2 Max extra-battery compatibility (UK-EB-001/002); UK maximum expansion capacity by station model (UK-EB-012/013); US DELTA 3 vs DELTA 3 Plus extra-battery compatibility (US-EB-011/012); US DELTA 2 vs DELTA 2 Max extra-battery compatibility (US-EB-013/014); and generic front-door smart-lock vs metal-front-door smart-lock intent (US-LK-001/009).
- Added `research/BUYER_INTENT_SERP_PROXY_COMPATIBILITY_5_PAIRS_2026-12-03.csv` and companion Markdown report.
- Four pairs are kept as distinct model-specific compatibility/capacity questions, but grouped into shared comparison/compatibility guides rather than automatically separate URLs. Front-door vs metal-front-door is treated as one purchase task with a metal-door fit section.
- Manufacturer evidence reviewed: EcoFlow UK/US FAQs, product pages and manuals; ULTRALOQ fit guidance; Schlage installation instructions. Key caveat: cross-compatibility exists across some DELTA battery/station models, so exact battery SKU and station model must be checked; do not infer compatibility from model family names alone. Metal-door support is not universal; verify exact door construction and lock model dimensions.
- Discovery-proxy coverage is now **29/241 (12.0%)**. Controlled paired Google top-10 captures remain **0/241 verified**; no organic URL overlap percentage is claimed.
- Original source phrases, batch CSVs, canonical inventory, exact-duplicate register, semantic queue and owner disposition register remain unchanged. No products, guides, ASINs, affiliate URLs, page map, redirects, `main`, production, tests, Actions, PR, merge or deployment were changed/run.
- Next: continue with the next unreviewed manufacturer/model compatibility and technical-fit pairs from the existing queue, then lock the capture schema and collect controlled market-specific Google top-10 URLs. Do not treat search discovery proxies as Google SERP validation.


## 3 December 2026 — UK 2.5GbE PoE / PoE++ pair follow-on
- Reviewed previously unprocessed queue pair UK-NS-008 / UK-NS-010: “2.5GbE switch with PoE UK” vs “2.5GbE PoE++ switch UK”.
- Decision: KEEP_DISTINCT at technical-intent level (high confidence). PoE++ (IEEE 802.3bt) is not a synonym for generic PoE; the standard, per-port output and total PoE budget change product eligibility. Keep as a distinct filter/section in a broader 2.5GbE PoE guide; no separate URL until paired Google top-10 evidence.
- Manufacturer evidence: NETGEAR MS108EUP documentation distinguishes 802.3bt ports up to 60W from 802.3at ports up to 30W and specifies a shared 230W budget; TP-Link UK TL-SG105PP-M2 specifies four 2.5G PoE++ ports, up to 60W per port and 123W total. Model-specific values must not be generalized.
- Added `research/BUYER_INTENT_UK_25GBE_POE_POEPP_PAIR_REVIEW_2026-12-03.csv` and companion Markdown report.
- Counted queue-pair proxy coverage is now **30/241 (12.4%)**; controlled Google top-10 captures remain **0/241 verified**. The wider research directory contains category-level review batches; do not roll their raw row counts into this queue counter until composite source+ID pair reconciliation removes overlaps.
- Original phrases and queue unchanged; no merge, page approval, production change, test, Actions, PR or deployment.


## 5 December 2026 — 241-pair review-artifact reconciliation
- Reconciled the 241-row semantic human-review queue against pair-specific review artifacts using exact market + both pair IDs + both exact source-file paths; reverse A/B ordering was allowed. No raw row-count aggregation was used.
- Found **241 unique queue pairs (100%)** with an exact pair-specific review-artifact match; **0/241** have no exact match in the inspected pair-review artifacts. The reconciliation CSV records every queue row and matched artifact labels: `research/BUYER_INTENT_241_PAIR_REVIEW_RECONCILIATION_2026-12-05.csv`; method and caveats: companion `.md`.
- The 495-row `BUYER_INTENT_SEMANTIC_REVIEW_PAIRS_2026-12-03.csv` matches all 241 queue rows but carries exactly the queue's existing classification (7 HUMAN_REVIEW; 234 REVIEW_ONLY); it is a mirror, not new pair-review work, and is excluded from 241.
- The 241 figure measures pair-specific review-artifact coverage only. Keep the specifically tracked discovery-proxy ledger at **30/241 (12.4%)**; controlled paired Google Top 10 captures remain **0/241 verified**. No owner approval, final URL decision, or Google overlap is implied.
- Reconciliation artifacts identify 264 matched artifact-row associations across the 241 unique pairs after overlap removal. Several category artifacts overlap; do not sum raw file rows to estimate unique pair coverage.
- Next: work the controlled paired Google Top 10 capture programme, beginning with high-priority pairs. Separately, obtain owner disposition for the 19 merge candidates; they are a distinct set, not part of the 241 review-only queue. Then execute controlled market-specific Google Top 10 capture. Preserve all source records and approval gates.
- Documentation-only. No source phrases, queue, product/page records, affiliate links, `main`, production, tests, Actions, PR, merge, or deployment changed.


## 6 December 2026 — controlled Google SERP capture preparation
- Re-read `AGENT_HANDOFF.md`, `MASTER_PROJECT.md`, the 5,000-programme status, the 241-pair reconciliation and the 19-group SERP triage. Root-level `NEW_CHAT_CONTINUATION_PROMPT.md`, `PROJECT_STATUS_DASHBOARD.md` and `TASK_TRACKER.md` are not present on this branch; do not assume their contents or recreate them as if previously approved.
- Corrected stale reconciliation statements: 264 artifact-row associations represent 241 unique queue pairs, not 127; pair-specific review-artifact coverage is 241/241. The narrower discovery-proxy counter remains 30/241 and controlled Google Top 10 captures remain 0/241.
- Prepared `research/BUYER_INTENT_GOOGLE_SERP_CAPTURE_PROTOCOL_2026-12-06.md` and a 38-query blank ledger `research/BUYER_INTENT_GOOGLE_SERP_CAPTURE_19_GROUPS_TEMPLATE_2026-12-06.csv` for the 19 owner-approved planning pairs (two exact queries per pair).
- The protocol fixes the required Google host, market parameter, English language, signed-out/incognito session, desktop device, country-matched network exit, UTC timestamp, observed Google location, ten organic URLs, page types, SERP features, URL normalization, overlap@10 and Jaccard calculations.
- Attempted a direct Google UK result-page retrieval for Group 01. Google returned its unusual-traffic/sorry page, not organic results. No URLs were captured or fabricated. A paid live-browser run with a country proxy was not launched and no metered automation spend was initiated.
- Next: execute paired captures from a valid UK/US-local search environment, beginning with the 19 owner-approved pairs; then compute URL overlap and page-type agreement. Keep 0/19 verified until evidence is recorded. The 241-pair review-only queue remains a separate workstream.
- No source phrases, canonical inventory, review queue, products, guides, affiliate links, URL map, `main`, or production changed. No tests, Actions, PR, merge or deployment were run.

- Added `research/scripts/compare_google_serp_pairs.py` to calculate shared URL count, overlap@10, Jaccard and page-type agreement from a completed, validated ledger. It requires ten distinct organic URLs per query and does not fetch or infer search results. Script intentionally not run/tested; no test budget used.

- Read-back validation confirmed the capture ledger has exactly 38 rows, 49 aligned columns per row, and all 38 rows explicitly marked `NOT_CAPTURED`; no result URL fields are populated. The calculator requires valid paired captures within 30 minutes, matching market/proxy/device, location confirmation and ten distinct organic URLs per query.



## 6 December 2026 — 19-group capture priority and query-quality review
- Added `research/BUYER_INTENT_19_GROUPS_CAPTURE_PRIORITY_2026-12-06.md` to prioritise the 19 owner-approved planning pairs and flag query/technical caveats before controlled Google capture.
- Highest priority: Groups 07 and 16 (model-specific expansion-battery compatibility), followed by capacity/accessory/fit-sensitive Groups 04–06, 09, 14, 17 and 19. Water-heater capacity groups 10–13 remain distinct facets pending exact SERP/product-set review.
- Query-quality flags: Group 05 has duplicated “water dispenser” wording; Group 19 may conflate short and low-clearance form factors; Group 08 differs only by “USA”; Group 14 requires dock protocol, power and display compatibility checks. No source phrase or capture-ledger query was changed.
- The new review is a derivative desk-priority artifact only. Controlled capture remains **0/19 pairs (0/38 query pages)**; no Google overlap or owner consolidation decision is claimed.



## 6 December 2026 — UK heated-airer discovery-proxy follow-on
- Added a new unique discovery-proxy review for `HA-001` / `HA-004` (UK heated clothes airer vs heated winged clothes airer). All seven existing `SERP_PROXY*.csv` ledgers were checked; this exact pair was not previously counted. The existing Final 26 file contained semantic review only.
- New proxy evidence from Which?, Ideal Home, Minky, Dunelm and Lakeland supports one broad heated-airer buying guide with a distinct winged-form-factor section/filter. Winged vs tiered layout changes footprint, loading and drying-space characteristics; preserve both source phrases and do not create a separate URL without Google evidence.
- Added `research/BUYER_INTENT_SERP_PROXY_UK_HEATED_AIRERS_1_PAIR_2026-12-06.csv` and companion `.md`.
- Discovery-proxy unique queue-pair coverage: **31/241 (12.9%)**. Pair-review artifact coverage: **241/241**. Controlled Google Top 10 captures: **0/241**. The separate 19 planning pairs: **0/19 (0/38 query pages)**.
- This remains search-discovery proxy evidence, not Google organic overlap or owner-approved URL architecture. No source phrases, canonical inventory, products, guides, affiliate URLs, `main` or production changed; no tests/Actions/PR/merge/deployment.



## 6 December 2026 — additional UK discovery-proxy work
- Added two previously uncounted queue-pair discovery-proxy reviews after checking all seven existing `SERP_PROXY*.csv` files for duplicates:
  - `HA-001/HA-004`: heated clothes airer vs heated winged airer. Broad UK buying guides include both winged and tiered products; keep one broad guide with a winged form-factor section/filter.
  - `BM-003/BM-004`: baby monitor without Wi-Fi vs Wi-Fi baby monitor. The Guardian and Which? cover both in broad guides; hybrid products can support both local parent-unit and Wi-Fi/app modes. Keep one broad guide with local, Wi-Fi/app and hybrid sections, preserving the two connectivity intents. Safety/privacy editorial guardrails documented.
- Added two CSV/Markdown pairs: `BUYER_INTENT_SERP_PROXY_UK_HEATED_AIRERS_1_PAIR_2026-12-06` and `BUYER_INTENT_SERP_PROXY_UK_BABY_MONITORS_1_PAIR_2026-12-06`.
- Discovery-proxy unique queue-pair coverage: **32/241 (13.3%)**. Pair-review artifact coverage: **241/241**. Controlled Google Top 10 captures: **0/241**. Separate 19 planning groups: **0/19 (0/38 query pages)**.
- These results are search-discovery proxies, not paired Google SERP captures or approved URL architecture. No original source phrases, canonical inventory, products, guides, affiliate URLs, `main` or production changed. No tests/Actions/PR/merge/deployment.


## Execution update — 6 December 2026 (three-pair discovery-proxy batch)
- Added three new unique semantic-queue discovery-proxy reviews in `research/BUYER_INTENT_SERP_PROXY_3_PAIRS_2026-12-06.csv` and its Markdown companion:
  - UK smart locks: `LK-005/LK-006` (keypad vs fingerprint keypad) — one broad guide with distinct access-method filters/sections.
  - US heat-pump water heaters: `US-WH-112/US-WH-113` (four-person vs six-person household) — one sizing guide with demand/FHR-based scenarios; household count alone is insufficient.
  - UK car pressure washers: `PW-003/PW-024` (general vs battery-powered) — one guide with separate mains high-pressure and cordless/mobile low-/medium-pressure classes.
- Checked all eight existing `SERP_PROXY*.csv` files for these exact pair combinations before adding; no match was found for any of the three.
- Evidence is category/manufacturer/technical guidance discovery, not controlled Google results. No exact-query Google top-10 URLs, overlap@10 or Jaccard score was captured.
- Unique discovery-proxy queue-pair coverage: **35/241 (14.5%)**, up from 32/241. Pair-specific review-artifact coverage remains **241/241**; controlled Google Top 10 captures remain **0/241**. The separate 19 planning groups remain **0/19 (0/38 query pages)** captured.
- No source phrases, canonical inventory, semantic queue, product catalogue, guides, affiliate links, URL map, `main` or production were changed. No tests, GitHub Actions, PR, merge, deployment or paid/metered browser session was run.
- Next: continue with unreviewed high-value pairs from the 241 queue, prioritising model/compatibility and product-fit distinctions; keep controlled Google capture blocked until a valid country-matched route is available and separately authorised.


## Continuation update — 6 December 2026 (three technical discovery-proxy pairs)

### Completed
- Added `research/BUYER_INTENT_SERP_PROXY_TECHNICAL_3_PAIRS_2026-12-06.csv` and its Markdown report.
- Reviewed three additional pairs already present in the semantic/review reconciliation, without repeating semantic classification:
  - UK `UK-NS-008/UK-NS-010`: generic 2.5GbE PoE versus 2.5GbE PoE++. Keep both facets in one guide; preserve IEEE power class, per-port output and total PoE budget.
  - US `US-EB-011/US-EB-018`: EcoFlow DELTA 3 extra-battery compatibility versus cable compatibility. One model guide, with separate battery and cable/adapter checks.
  - UK `UK-PA-167/UK-PA-168`: Meaco versus EcoAir portable-AC hose-free queries. Shared explanatory intent, but exact brand/model accessories remain separate; conventional portable AC must exhaust warm air outdoors.
- Evidence: Cisco PoE standards/power availability; EcoFlow UK cable listing and DELTA 3 manual; Meaco help/manual and EcoAir portable-AC/manual guidance.
- Checked all current SERP proxy ledgers and the older phrase-based ledgers. No exact ID-pair or exact phrase-pair collision found for these three pairs.

### Counts after this batch
- Unique Discovery Proxy coverage: **40/241 (16.6%)**, up from 37/241. Three new unique queue pairs added.
- Pair-specific review-artifact coverage: **241/241 (100%)**.
- Controlled Google Top 10 capture: **0/241**. Owner-approved capture plan: **0/19 paired groups (0/38 query pages)**. No overlap@10 or Jaccard values claimed.

### Status and protections
- Exact original query strings preserved; the 241-pair semantic/review reconciliation was not rewritten.
- No canonical inventory, products, ASINs, affiliate URLs, guides, public pages, URL map, `main` or production changed.
- No tests, GitHub Actions, PR, merge, build, Cloudflare or deployment ran. Consolidated QA remains deferred to the agreed final stage.

### Next action
Continue with a new batch of unreviewed technically meaningful pairs from the 241 queue. Before adding each batch, reconcile all proxy CSVs (ID-based and phrase-based), preserve market-specific wording, and keep Google capture metrics separate from discovery-proxy counts.

 
## Owner priority update — 6 December 2026 (10,000 candidates and preview-first launch)

The owner has set a new combined target of 10,000 exact-normalized unique buyer-intent candidate phrases, allocated 5,000 UK and 5,000 US. Latest reconciled baseline: UK 2,610; US 3,060; combined 5,670 (56.7%); net-new arithmetic remaining: 4,330 (UK 2,390; US 1,940). These are candidate phrase counts, not 10,000 pages, measured searches or qualified intent clusters. The qualified cluster count remains unknown pending semantic/SERP validation. Do not add the overlapping 1,000-row canonical inventory again.

The owner has not selected or purchased a custom domain because the preferred name is unavailable. Do not assume SmartPickHub.com or any other domain. Complete the 10,000 candidate corpus and website release candidate first, then publish a non-indexable preview on the existing isolated preview environment for owner review. Only after owner acceptance should available domains be checked and a domain purchased.

Current research branch catalogue: 32 guide records / 125 product records; 25 approved/published in the research catalogue and 7 drafts. Current production baseline remains 25 guides / 100 products. Never treat research branch records as live production.

On 6 December, the preview/production environment policy was unified across Astro configuration, page route generation, homepage, guide library, sitemap, robots, and distribution validation. Draft guides are visible and labelled as preview-only in a review build; production homepage, routes and sitemap include only approved guides. Preview remains noindex and crawl-disallowed. These are source changes on research branch only; no build, tests, Actions, merge, production deploy, Cloudflare settings or DNS changes were made.

Operational plans:
- research/BUYER_INTENT_10000_PROGRAMME_PLAN_2026-12-06.md
- docs/LAUNCH_AND_DOMAIN_MIGRATION_CHECKPOINT_2026-12-06.md

Preserve all prior historical records. The 5,000-target programme status is superseded by the 10,000-target decision, not deleted.


## Website trust-page update — 6 December 2026
An About page has been added to the research branch, primary navigation and sitemap. The preview build now carries an explicit private-review banner and draft-only labels. Contact, Privacy Policy and Terms pages remain outstanding because public contact details and actual data/analytics handling must be confirmed before writing accurate disclosures. See docs/LAUNCH_READINESS_GAPS_2026-12-06.md.


## Research programme update — 6 December 2026
- Active research branch: research/buyer-intent-1000-batch-01.
- 10,000 phrase target progress: 5,850/10,000 exact-normalized candidates (58.5%); UK 2,700/5,000; US 3,150/5,000; remaining 4,150 (UK 2,300; US 1,850).
- Latest batch: 180 UK/US residential water softener candidate phrases; see research/BUYER_INTENT_UK_US_WATER_SOFTENERS_BATCH_01.csv and its companion Markdown note. Exact dedupe checked against the 9 existing audit chunks (5,677 staged rows).
- Candidate totals are not qualified search-intent clusters, measured demand or approved page counts. Do not repeat the completed 241/241 semantic review. Production remains 25 guides / 100 products; research branch catalogue remains 32 / 125 with 7 drafts.
- No production/main, tests, GitHub Actions, deployment, Cloudflare, DNS or domain change occurred in this batch.


## Research programme update — 6 December 2026 (UK home EV chargers)
- Added 89 UK candidate phrases in research/BUYER_INTENT_UK_HOME_EV_CHARGERS_BATCH_01.csv (IDs UK-HC-001..089) and evidence/method note research/BUYER_INTENT_UK_HOME_EV_CHARGERS_BATCH_01.md.
- Exact-normalized collision screening compared all 89 candidates against the 9 existing phrase audit chunks (5,677 staged source rows); all 89 passed exact textual collision screening. Semantic/SERP uniqueness and demand remain unverified.
- Updated running candidate arithmetic: UK 2,789/5,000; US 3,150/5,000; total 5,939/10,000 (59.39%); remaining 4,061 (UK 2,211; US 1,850).
- Research-only candidates. No products, guide publication status, production, main branch, Cloudflare, DNS, deployment, tests or Actions changed.


## Research programme update — 6 December 2026 (UK residential home battery storage)
- Added 130 UK candidate phrases (UK-HB-001..130) in research/BUYER_INTENT_UK_HOME_BATTERY_STORAGE_BATCH_01.csv and documented evidence/method in the companion Markdown note.
- Compared against all 9 phrase audit chunks (5,677 staged rows), plus the later UK home EV charger and UK/US water-softener batch files. All 130 passed exact-normalized collision screening; zero exact collisions.
- Latest 10,000 candidate arithmetic: UK 2,919/5,000; US 3,150/5,000; total 6,069/10,000 (60.69%); remaining 3,931 (UK 2,081; US 1,850).
- Research-only candidate phrases; semantic/SERP qualification, search demand and page routing remain separate. No product, guide status, production, main, Cloudflare, deployment, tests or Actions changed.


## Continuation addendum — UK domestic air-source heat pumps (6 December 2026)
- Added 130 UK candidate phrases (UK-HP-001..130) in research/BUYER_INTENT_UK_AIR_SOURCE_HEAT_PUMPS_BATCH_01.csv; evidence, limitations and method are in the companion Markdown note.
- Exact-normalized screening compared candidates against all 9 audit chunks and the later water-softener, home EV charger and home battery batches (6,076 source rows); 130 accepted, zero exact collisions.
- Latest candidate arithmetic: UK 3,049/5,000; US 3,150/5,000; combined 6,199/10,000 (61.99%); remaining 3,801 (UK 1,951; US 1,850).
- Candidate text only: semantic/SERP qualification, demand and editorial/page approval remain separate. Do not repeat the completed 241/241 semantic review.
- No tests, CI, Actions, main/production, PR, merge, deployment, Cloudflare, DNS or domain change.


## Research programme update — 6 December 2026 (UK residential solar PV)
- Added 100 UK candidate phrases (UK-SPV-001..100) in research/BUYER_INTENT_UK_SOLAR_PV_BATCH_01.csv; evidence, coverage and exact-screening method are documented in the companion Markdown note.
- Compared against all 9 audit chunks and the four later candidate batch files (water softeners, UK home EV chargers, UK home battery storage and UK air-source heat pumps): 6,206 source rows, 6,199 distinct normalized phrases; all 100 new candidates accepted, zero exact collisions.
- Latest candidate arithmetic: UK 3,149/5,000; US 3,150/5,000; combined 6,299/10,000 (62.99%); remaining 3,701 (UK 1,851; US 1,850). UK/US gap is one candidate.
- Candidate text only; semantic/SERP qualification, search demand, product validation and page approval remain separate. Do not repeat the completed 241/241 semantic review.
- No tests, CI, Actions, main/production, PR, merge, deployment, Cloudflare, DNS or domain changes.


## Research programme update — 6 December 2026 (US residential solar PV)
- Added 100 US candidate phrases (US-SPV-001..100) in research/BUYER_INTENT_US_SOLAR_PV_BATCH_01.csv; evidence, coverage and method are in the companion Markdown note.
- Exact-normalized screening: 9 audit chunks plus 11 historical US batch CSVs (7,159 source rows / 5,670 distinct normalized phrases), then the four later UK batches and combined UK/US water-softener batch (629 rows / 629 distinct). All 100 accepted; zero exact collisions in the screened source set.
- Latest candidate arithmetic: UK 3,149/5,000; US 3,250/5,000; combined 6,399/10,000 (63.99%); remaining 3,601 (UK 1,851; US 1,750).
- Candidate text only; search demand, semantic/SERP qualification, product validation and page approval remain separate. Do not repeat completed 241/241 semantic review.
- No tests, CI, Actions, main/production, PR, merge, deployment, Cloudflare, DNS or domain changes.



## Research programme update — 6 December 2026

Latest 10,000-candidate research arithmetic on `research/buyer-intent-1000-batch-01`: **6,499 / 10,000 (64.99%)**, comprising UK 3,249 / 5,000 and US 3,250 / 5,000. The latest batch adds 100 UK domestic ventilation candidate phrases (MVHR, PIV, MEV, decentralised/single-room heat recovery, controls and replacement components). Source CSV and evidence/method note: `research/BUYER_INTENT_UK_DOMESTIC_VENTILATION_BATCH_01.csv` and `research/BUYER_INTENT_UK_DOMESTIC_VENTILATION_BATCH_01.md`. Exact-normalized screening passed with zero collisions against 6,406 prior source rows (6,399 distinct normalized phrases). These are phrase candidates only, not validated demand, SERP-qualified intent clusters, product records or approved pages. No production, main-branch, CI, Actions, PR, merge, deployment, Cloudflare, DNS or domain changes were made.



## Research programme update — 6 December 2026 (continued)

Latest 10,000-candidate arithmetic on `research/buyer-intent-1000-batch-01`: **6,599 / 10,000 (65.99%)**, comprising UK 3,349 / 5,000 and US 3,250 / 5,000. The latest batch adds 100 UK domestic dehumidifier candidate phrases covering compressor/desiccant technology, laundry drying, sizing, controls, drainage, specialist spaces, filtration and replacement parts. Source CSV and evidence/method note: `research/BUYER_INTENT_UK_DEHUMIDIFIERS_BATCH_01.csv` and `research/BUYER_INTENT_UK_DEHUMIDIFIERS_BATCH_01.md`. Exact-normalized screening passed with zero collisions against 6,506 prior source rows (6,499 distinct normalized phrases). Candidate phrases are not validated demand, SERP-qualified clusters, product records or approved pages. No production, main, CI, Actions, PR, merge, deployment, Cloudflare, DNS or domain changes were made.



## Research continuation record — 6 December 2026 (candidate integrity checkpoint)

The official 10,000-programme arithmetic remains **6,599 / 10,000**: UK 3,349 / 5,000 and US 3,250 / 5,000. This session adds no countable candidates.

A UK domestic drinking-water filtration research draft was created in `research/BUYER_INTENT_UK_DOMESTIC_WATER_FILTRATION_BATCH_01.csv` with 96 rows (`UK-WF-001..UK-WF-096`) and companion methodology/evidence note. The CSV count and companion record label have been aligned at 96. The companion note explicitly marks repository-wide exact deduplication as pending; the batch is not counted toward the target. Evidence reviewed includes UK Drinking Water Inspectorate guidance and UK filtration category/vendor ranges. Candidate text is not measured demand, SERP-qualified intent, a product record or an approved page.

A source-integrity review found at least 50 exact phrase overlaps between `research/BUYER_INTENT_UK_WATER_LEAK_DETECTION_BATCH_27.csv` and audit chunk 03, alongside internal/cross-chunk duplicate entries in the selected historical chunks. The canonical 1,000-row inventory is an overlapping reference to the audit chunks, not 1,000 additive candidates. No source rows were deleted or modified.

The session enumerated 87 potential batch/source CSV paths but did not fetch all of them because the GitHub connector call quota was reached. The selected-set scan is diagnostic only and does not constitute repository-wide deduplication. The official baseline is therefore retained without upward or downward adjustment until a complete source reconciliation is documented.

The 241/241 semantic human review remains complete; do not repeat it. No new semantic review was done. No tests/CI/Actions, PR/merge, main/production changes, deploy, Cloudflare/DNS/indexing or domain purchase occurred.

Next action: finish the full phrase-source CSV integrity audit in small groups, create a source-preserving exact collision ledger, reconcile the water-leak overlap, then accept/reject the 96 water-filtration candidates and revise the count only from verified unique records.



## Research continuation update — 6 December 2026 (filtration batch accepted)

The UK domestic drinking-water filtration batch (`BUYER_INTENT_UK_DOMESTIC_WATER_FILTRATION_BATCH_01.csv`) passed exact-normalized deduplication: 96 rows, 96 unique normalized phrases, zero internal duplicates, zero collisions against all nine audit chunks and all 76 other candidate-batch CSV files, and zero parse/phrase-column errors. The overlapping 1,000-row canonical inventory was excluded as a duplicate reference copy. All 96 are accepted as unique research candidates only; no measured search demand, SERP qualification, product/page approval, or publication approval is implied.

The working gross candidate tally is now 6,695 (UK 3,445; US 3,250), adding 96 to the last reconciled baseline of 6,599. Historical net reconciliation remains open because at least 50 water-leak-detection rows duplicate audit chunk 03; do not label 6,695 as the fully reconciled unique programme total until this and other historical source overlaps are resolved. The semantic review remains closed at 241/241. No tests/Actions, production changes, deployment, Cloudflare/DNS changes, or indexing requests occurred.



## Correction — historical candidate duplicate lineage (6 December 2026)

The 50 water-leak rows in `BUYER_INTENT_UK_WATER_LEAK_DETECTION_BATCH_27.csv` are not 50 duplicates: audit chunk 03 repeats the same source_file and source_id values, so these are same-source audit mirrors. The water-leak ledger now marks them `SAME_SOURCE_AUDIT_MIRROR_NOT_A_DUPLICATE`. A separate audit-only comparison of chunks 04–06 found 7 genuine exact-normalized duplicate groups / 7 excess rows across distinct source records, documented in `BUYER_INTENT_HISTORICAL_TRUE_DUPLICATES_AUDIT_CHUNKS_04_06.csv`. Do not subtract 50 from the programme baseline. Retain 6,599 as last reconciled baseline and 6,695 as working gross tally after 96 accepted UK filtration candidates; final net re-baselining awaits source-to-audit reconciliation of the 7 true duplicates and any further source collisions.


## Source-integrity reconciliation update — 6 December 2026

- Reviewed the original source rows for all 7 exact-normalized duplicate groups previously found in audit chunks 04–06.
- Resolved all 7 groups using the specialist-topic source batch as the canonical record: six air-purifier phrases remain canonical in `BUYER_INTENT_US_AIR_PURIFIERS_BATCH_14.csv` rather than the general `BUYER_INTENT_US_BATCH_06.csv`; one electric water-heater phrase remains canonical in `BUYER_INTENT_US_ELECTRIC_TANK_WATER_HEATERS_BATCH_34.csv` rather than general `BUYER_INTENT_US_BATCH_10.csv`.
- Full decision lineage is in `research/BUYER_INTENT_HISTORICAL_DUPLICATE_CANONICAL_DECISIONS_2026-12-06.csv`. Both original records and IDs are retained; this is a counting/canonicalization decision only, not source deletion or rewrite.
- This resolves the disposition of the 7 known groups in audit chunks 04–06. It does not certify that every phrase-source CSV in the repository has been globally reconciled; broader source-census work remains open.
- The 50 water-leak rows remain same-source audit mirrors, not duplicate candidate records. The 96 UK water-filtration candidates remain accepted as exact-normalized unique against the 9 audit chunks and 76 other candidate-batch CSV files.
- For transparent arithmetic only, subtracting the 7 known excess rows from the 6,695 working gross tally gives a provisional 6,688 (UK 3,445; US 3,243). **Do not promote 6,688 to the official final unique total** until the full source-to-audit reconciliation confirms that the 7 excess rows are included in the gross tally and no other historical collisions exist. Last fully reconciled baseline remains 6,599.
- No original phrase CSV, source ID, product, guide, production branch, deployment, Cloudflare/DNS setting or domain was changed. No tests/CI/Actions were run.


## Full nine-chunk audit read-back — 6 December 2026
- Re-fetched and parsed all nine audit chunks (01–09), not just chunks 04–06. Confirmed the common schema and re-normalized the phrase field using NFKC/lowercase/apostrophe/ampersand/punctuation/whitespace rules.
- Scope: 5,677 rows; 5,670 distinct normalized phrases; exactly 7 two-record cross-source duplicate groups / 7 excess rows. All seven are the already-known groups in chunks 04–06; no additional exact duplicate groups were found in chunks 01–03 or 07–09.
- All seven groups now have documented canonical source decisions in `BUYER_INTENT_HISTORICAL_DUPLICATE_CANONICAL_DECISIONS_2026-12-06.csv`. Specialist-topic batches are canonical; original rows remain untouched.
- Full method and chunk-level counts: `research/BUYER_INTENT_HISTORICAL_AUDIT_CHUNKS_01_09_DEDUP_REPORT_2026-12-06.md`.
- This closes the nine-audit-chunk exact-duplicate review, not the complete repository source census. Working gross 6,695 less seven known excess rows gives 6,688 provisional (UK 3,445; US 3,243); do not call this final until non-audit source CSVs are reconciled. Last fully reconciled baseline remains 6,599.
- The 50 water-leak entries remain same-source audit mirrors and are not subtracted. No original phrase CSV, production file or environment was changed; no tests/CI/Actions/deployment/Cloudflare/DNS actions were taken.


## 77-file candidate batch census — 6 December 2026
- Enumerated and parsed all 77 phrase-source CSVs matching `BUYER_INTENT_*BATCH_*.csv` (excluding the historical water-leak disposition ledger); all 77 parsed successfully, including files using `candidate_phrase` as the phrase header.
- Census: 5,727 rows, 5,720 distinct exact-normalized phrases, 7 cross-source duplicate groups / 7 excess rows. No additional exact duplicate groups beyond the seven previously documented.
- Traceable row index: `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv`. Full results and source/audit reconciliation: `research/BUYER_INTENT_CANDIDATE_BATCH_SOURCE_CENSUS_2026-12-06.md`.
- Audit reconciliation: 4,677 batch records match the nine audit chunks by source_file + source_id; 1,050 records from ten newer batches are absent from that audit snapshot; 1,000 audit rows are from the canonical inventory file. Do not sum these overlapping views.
- The nine audit chunks are therefore an incomplete/stale snapshot against current batch sources. This does not alter the last fully reconciled official programme baseline (6,599); do not promote 6,688 or 6,695 as final. Canonical programme-ledger reconciliation remains open.
- No original source CSV rows or IDs changed; no production/deploy/CI actions occurred.


## Superseding authoritative exact-normalized census — 6 December 2026

The prior 6,599 baseline and 6,695 / 6,688 provisional figures are superseded by the completed source-level census below. This is a count reconciliation only; it does not change semantic/SERP qualification or publication status.

### Reconciled scope and arithmetic
- All **77** phrase-source batch CSVs matching `BUYER_INTENT_*BATCH_*.csv` were fetched and parsed successfully: **5,727 rows**.
- After exact normalization, those source batches contain **5,720 unique phrases** (7 cross-source duplicate excess rows removed). The seven duplicate groups are the six US air-purifier pairs and one US lowboy water-heater pair; canonical decisions are in `BUYER_INTENT_HISTORICAL_DUPLICATE_CANONICAL_DECISIONS_2026-12-06.csv`.
- The canonical inventory contains **1,000 rows**, all exact-normalized unique. There are **zero** exact-normalized overlaps between its 1,000 phrases and the 77 batch-source set. The 990 phrases with an explicit UK suffix plus 10 country-unsuffixed comparison phrases were checked against their source references in canonical inventory batches 08–10; all ten are UK-context comparisons. Therefore the inventory contributes 1,000 UK phrases.
- Authoritative candidate arithmetic: 5,720 batch-source unique + 1,000 canonical inventory unique = **6,720 exact-normalized unique candidate phrases**.

### Current target counter
| Market | Unique candidates | Target | Remaining |
|---|---:|---:|---:|
| UK | **3,470** | 5,000 | 1,530 |
| US | **3,250** | 5,000 | 1,750 |
| **Total** | **6,720** | **10,000** | **3,280** |

Overall progress: **67.20%**. The earlier 6,599 baseline is superseded; the 96 filtration increment and 25 UK smart-thermostat compatibility candidates are included in this reconciled total. The 10,000 target remains exact-normalized unique candidate phrases, not validated search demand or qualified intent clusters.

### Audit snapshot relationship
The nine audit chunks remain a historical snapshot with 5,677 rows: 4,677 batch-source records are shared by source_file + source_id, 1,050 newer batch-source records are not represented there, and 1,000 rows are from the canonical inventory. Do not add audit rows to the current source census. The 50 water-leak records remain same-source audit mirrors, not 50 duplicate candidate records.

### Files and safeguards
- Full batch index: `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv`.
- Detailed census and audit mapping: `research/BUYER_INTENT_CANDIDATE_BATCH_SOURCE_CENSUS_2026-12-06.md`.
- No original phrase rows, source IDs, product/guide data, production branch or deployment settings were modified. No 241-pair semantic review was repeated. No CI/Actions/tests/deploy/Cloudflare/DNS/indexing/domain actions were performed.

### Next task
Continue with SERP evidence and intent qualification, beginning with high-priority candidate clusters. Do not redo the exact-normalized source census or the completed 241/241 semantic pair review unless new source rows are added.


## Next work queue — paired Google SERP capture
- Read back `BUYER_INTENT_GOOGLE_SERP_CAPTURE_19_GROUPS_TEMPLATE_2026-12-06.csv` and `BUYER_INTENT_SERP_OVERLAP_TRIAGE_19_GROUPS_2026-12-03.csv`: 19 query-pairs / 38 exact queries are defined; **0/19 pairs are captured** (all template rows remain `NOT_CAPTURED`). Do not describe proxy research as Google SERP capture.
- Existing search-proxy assessments remain distinct evidence and must not be overwritten or counted as Google top-10 captures.
- Next priority: pair 01 (UK small computer speakers for desk) then 02–05; capture both queries under the recorded country, language, location, device and signed-out settings; record top-10 organic URLs, page types, capture date and location validation before computing overlap.
- Exact-normalized candidate census is now closed at 6,720 / 10,000 (UK 3,470; US 3,250). Do not repeat that census or the completed 241/241 semantic pair review unless new source records arrive.



## SmartPickHub — Buyer-intent SERP continuation, 6 December 2026 (pair 01)
- Authoritative candidate counter remains **6,720 / 10,000** exact-normalized unique phrases: UK 3,470; US 3,250. This is not measured search volume or final qualified intent count.
- Pair 01 UK exact queries were reviewed through discovery-proxy searches: `best small computer speakers for desk UK` and `best computer speakers for a small desk UK`.
- Three distinct result URLs surfaced in both proxy result sets (What Hi-Fi?, Audio Gear UK, What2Buy). Keep `LIKELY_SAME_INTENT` as a provisional editorial hypothesis; do not create separate pages based on proxy results alone.
- This is **not Google SERP capture**. Canonical template remains 0/19 pairs captured; no Google Top 10, rank, overlap@10 or Jaccard is claimed. Pair 01 remains `NOT_CAPTURED` in the canonical capture workflow.
- Evidence files: `research/BUYER_INTENT_SERP_PROXY_UK_SMALL_COMPUTER_SPEAKERS_PAIR_01_2026-12-06.md` and `research/BUYER_INTENT_SERP_PROXY_UK_SMALL_COMPUTER_SPEAKERS_PAIR_01_2026-12-06.csv`.
- Next action: establish genuine, reproducible Google UK desktop signed-out capture for both exact queries without incurring paid credits absent owner approval. Continue on research branch only.



## SmartPickHub — Pair 02 proxy evidence, 6 December 2026
- Pair 02 US air-purifier queries reviewed: `best air purifier for a home office USA` and `best air purifier for home office USA`.
- Search-provider proxy result sets differed and shared no visible URL. This does not prove zero Google SERP overlap; no controlled Google Top 10 was captured.
- Keep `LIKELY_SAME_INTENT` as provisional because the queries differ only by the article “a” and target the same home-office selection task. No separate page decision.
- Pair 02 remains `NOT_CAPTURED`; no Google ranking, overlap@10 or Jaccard is claimed.
- Evidence: `research/BUYER_INTENT_SERP_PROXY_US_HOME_OFFICE_AIR_PURIFIER_PAIR_02_2026-12-06.md` and matching CSV.



## SmartPickHub — Pair 03 proxy evidence, 6 December 2026
- Pair 03 US small-computer-speaker queries reviewed; four common proxy URLs surfaced across the two searches (What Hi-Fi?, Tom's Guide, SnugSetup, TechRadar).
- Retain `LIKELY_SAME_INTENT` provisionally. This does not establish Google SERP overlap; pair 03 remains `NOT_CAPTURED` and no ranking/overlap@10/Jaccard is claimed.
- US model, availability and retailer validation remain separate from UK.
- Evidence: `research/BUYER_INTENT_SERP_PROXY_US_SMALL_COMPUTER_SPEAKERS_PAIR_03_2026-12-06.md` and matching CSV.



## SmartPickHub — Pairs 04–05 proxy evidence, 6 December 2026
- Pair 04 UK 3.0 kW portable AC: proxy result sets noisy, no visible shared URL; retain same-intent provisional classification due same product class and fixed capacity. Adjacent fixed/window AC results excluded from intent conclusions.
- Pair 05 UK non-plumbed American fridge freezer: one common category URL surfaced. Retain same-intent provisional classification; query B's duplicated wording defect is flagged without changing source phrase.
- Both remain `NOT_CAPTURED` in Google capture template; no Google Top 10, rank, overlap@10 or Jaccard is claimed.
- Evidence files: `BUYER_INTENT_SERP_PROXY_UK_PORTABLE_AC_3KW_PAIR_04_2026-12-06.*` and `BUYER_INTENT_SERP_PROXY_UK_AMERICAN_FRIDGE_NONPLUMBED_PAIR_05_2026-12-06.*`.


## 7 December 2026 — Buyer-intent SERP proxy continuation (pairs 06–10)
- Research branch: `research/buyer-intent-1000-batch-01`.
- Reconfirmed official exact-normalized candidate counter: **6,720 / 10,000** (UK 3,470; US 3,250). These are candidate phrases, not proven search demand or final qualified intents.
- Completed discovery-proxy reviews for SERP pairs 06–10. Provisional triage remains 06–09 `LIKELY_SAME_INTENT`; pair 10 `SAME_CAPACITY_VARIANT_PROVISIONAL` (40-gallon capacity remains a hard facet).
- Evidence artifacts: `research/BUYER_INTENT_SERP_PROXY_PAIRS_06_10_2026-12-07.md` and matching CSV.
- Proxy evidence is not Google capture. Canonical Google template remains unchanged; pairs 01–10 remain `NOT_CAPTURED`; no Google Top 10, rank, overlap@10 or Jaccard is claimed.
- No candidate source rows/IDs, semantic review, product/guide catalogue, publication status, production branch or deployment settings changed. No paid credits, tests, CI, Actions, PR, merge, Cloudflare, DNS, domain or indexing actions.
- Next: continue with pair 11 while seeking a reproducible free Google capture method. Do not repeat the 6,720 census or 241/241 semantic review.


## 7 December 2026 — Buyer-intent SERP proxy continuation (pairs 11–15)
- Discovery-proxy reviews completed for pairs 11–15. Evidence files: `research/BUYER_INTENT_SERP_PROXY_PAIRS_11_15_2026-12-07.md` and matching CSV.
- Provisional triage: pairs 11–13 `SAME_CAPACITY_VARIANT_PROVISIONAL`; pairs 14–15 `LIKELY_SAME_INTENT`.
- Preserve 40/50/55/80-gallon water-heater capacity distinctions. Exact 55-gallon availability is uncertain; 80-gallon results mix heat-pump/resistance and residential/commercial types. Lenovo dock compatibility is host-port/generation-specific; smart-alarm intent may segment by monitoring model.
- Canonical Google template remains unchanged; pairs 01–15 remain `NOT_CAPTURED`. No Google Top 10, ranking, location validation, overlap@10 or Jaccard claimed/calculated.
- Official candidate count unchanged: **6,720 / 10,000** (UK 3,470; US 3,250). No phrase source rows/IDs or 241/241 semantic review changed. No paid tools, tests, CI, Actions, merge, production, deployment, Cloudflare, DNS, domain or indexing changes.
- Next: pairs 16–19, followed by resolving the no-cost reproducible Google capture method.


## 7 December 2026 — 19-group SERP discovery-proxy queue closed
- Completed proxy-only review of all 19 defined query pairs. Final pair evidence: `research/BUYER_INTENT_SERP_PROXY_PAIRS_16_19_2026-12-07.md` and CSV; pairs 06–10 and 11–15 are recorded in their respective dated reports.
- **19/19 proxy reviews complete** is distinct from **0/19 Google captures**. The canonical Google capture template remains unchanged; all 38 exact-query rows remain `NOT_CAPTURED`.
- No Google Top 10, location validation, rank, overlap@10 or Jaccard claimed/calculated. Do not treat proxy result differences as Google overlap.
- Exact-normalized candidate counter remains 6,720 / 10,000 (UK 3,470; US 3,250). No candidate rows/IDs or 241/241 semantic review changed.
- Next: stop proxy-only expansion for this queue; prioritise a reproducible no-cost Google capture workflow or move to the next useful project task without misrepresenting evidence.
- No paid tools, tests, CI, Actions, merge, production, deployment, Cloudflare, DNS, domain or indexing changes.


## Buyer-intent expansion and launch acceleration — 7 December 2026
- Added 63 UK stand-mixer / compatible-attachment candidate phrases in `research/BUYER_INTENT_UK_STAND_MIXERS_EXPANSION_BATCH_02_2026-12-07.csv`, IDs `UK-SM2-001..UK-SM2-063`; evidence/method note is the companion `.md` file.
- Exact-normalized screening against the 5,727-row source working index and all 1,000 canonical inventory phrases found zero exact collisions. This is exact-text uniqueness only; semantic/SERP qualification and measured search demand remain unverified.
- Superseding candidate total: **6,783 / 10,000 (67.83%)** — UK **3,533 / 5,000**, US **3,250 / 5,000**; remaining 3,217 (UK 1,467; US 1,750). The 10,000 figure is the first programme milestone, not a ceiling; future expansion beyond it is permitted when candidates are genuinely distinct and useful. Do not delay the review release solely to exceed 10,000.
- The 241/241 semantic human review remains closed. The 19/19 proxy queue remains complete; controlled Google capture remains 0/19 pairs and 0/38 query captures.
- Launch acceleration: do not rebuild or re-import the existing 25 approved guides / 100 products. Focus next on the seven draft guide evidence/editorial reviews, accurate Contact/Privacy/Terms content after owner-supplied details, one consolidated QA on the exact release candidate, and a non-indexable review build after preview-project configuration is confirmed.
- No guide/product publication state, production branch, preview deployment, Cloudflare, DNS, domain, indexing, tests, CI, Actions, PR or merge changed in this update. All work remains research-only on this branch.


## Owner priority superseding the previous sequence — 7 December 2026
The owner has directed that the existing repository material be prepared for release now; do not delay website/release preparation to reach 10,000 candidate phrases. Pause external/new keyword expansion until the current release candidate is prepared and reviewed. Further research expansion can resume later.

### Verified inventory and count interpretation
- Direct parse of `src/data/products.json`: **32 guides / 125 products** on this research branch: **25 published + editorially approved guides / 100 products** already in the existing production baseline, plus **7 drafts / 25 candidate products**. Preserve the approved 25/100; do not re-import or rewrite them.
- Seven drafts: Sewing Machines UK (4 products), Garment Steamers UK (3), Electric Shavers UK (4), Car Battery Chargers UK (3), Portable Tyre Inflators UK (4), Travel Backpacks UK (4), Cabin Luggage UK (3). All remain drafts; no publication status changed.
- Keyword census after the 63-phrase addition: 5,790 batch-source rows; 5,783 exact-normalized unique batch-source phrases; plus 1,000 canonical inventory phrases with zero exact overlap = **6,783 exact-normalized unique candidates** (UK 3,533; US 3,250).
- The nine historical audit chunks contain 5,677 rows, but mirror 4,677 source records plus the 1,000 canonical inventory. Raw appearances across source rows + canonical inventory + audit chunks = **12,467**, not 12,467 unique candidates. Never add historical audit mirrors to the canonical count.
- The 241/241 semantic review and 19/19 proxy groups remain closed. Controlled Google capture remains 0/19 pairs and 0/38 queries. Do not reopen completed reviews or claim Google Top 10 evidence.

### Release preparation status
- Created `docs/RELEASE_CANDIDATE_PREPARATION_MANIFEST_2026-12-07.md` with the exact 25 approved / 7 draft inventory, per-draft remaining gates, trust/legal page blockers, preview safety and consolidated QA plan.
- Existing code-level publication gate is present on this branch: production routes/home/index/sitemap emit only published + editorially approved guides; preview can show all 32 and marks drafts. `scripts/validate-distribution.mjs` checks the generated route set.
- **Preview safety blocker:** `smartpickhub-preview.pages.dev` is explicitly not access-restricted. noindex and robots disallow are not privacy/access controls. Do not deploy/share draft content there until access protection is confirmed/enabled.
- About, Affiliate Disclosure and How We Research exist. Contact, Privacy/data-use disclosure and Terms remain incomplete pending owner-supplied public contact and verified hosting/analytics/cookie/consent/operator facts. Do not invent these.
- All seven drafts remain unapproved pending exact model/bundle, retailer/Amazon search relevance, query-level SERP/editorial and other guide-specific checks. Structural preflight is not substantive QA.
- One consolidated QA pass is still pending on a frozen release SHA; no tests/build/CI/deployment were run in this update.

### Explicit non-actions
No publication status, product data, production/main, Cloudflare, DNS, domain, preview deployment, sitemap submission, indexing, Pinterest, IndexNow, PR, merge or production deployment changed. Work remains research-only on `research/buyer-intent-1000-batch-01`.

# SmartPickHub count addendum — 8 December 2026

- Updated raw appearance count after the 60-row lawn-mower batch: **12,527** (5,850 source-index rows + 1,000 canonical-inventory rows + 5,677 historical audit mirrors). Current exact-normalized unique candidates: **6,843 / 10,000**. Do not add mirrors or derived routing exports as unique phrases.

---


## Continuation checkpoint — 9 December 2026 (robotic window cleaners batch 01)
- Verified active branch head before this batch: `ed110e3c87b2184a617ddcddd52b3520241e55e2`.
- Confirmed current repo/branch and read current handoff files plus source census, full working index, canonical 1,000 inventory, duplicate decision ledger and prior food-dehydrator evidence.
- Full source index before batch: 7390 rows; exact-normalized unique 7383 (UK 3288, US 4095). Canonical inventory: 1000 unique. Cross-layer overlaps: 5. Historical source duplicate excess rows: 7. Prior programme total: 8378 / 12,527.
- Category probe confirmed dedicated robotic-window-cleaner phrase family absent from both complete layers. Manual window-vacuum candidates are a different product and are not conflated.
- Added 60 research candidates, UK 30 / US 30, IDs `UK-WCR-001..030`, `US-WCR-001..030`. Exact-normalized collisions across pre-existing source and canonical inventory: 0; within batch: 0.
- After append: source 7450 rows / 7443 unique (UK 3318, US 4125); canonical 1000; overlaps 5; historical duplicate rows 7; combined programme 8438 / 12,527, 4089 remaining.
- Research only: semantic/SERP, measured demand, models/ASINs, pages and publication remain unapproved. The US source evidence is thinner; qualify it separately before promoting US clusters.
- No main/production/site/Cloudflare/DNS/Amazon/CI/PR/merge/deployment changes. Closed 241/241 semantic and 19/19 SERP-proxy reviews not rerun.
- Exact next action: continue inventory-based gap discovery, avoid completed WCR and previous batches, and add no family without source + canonical clearance. Do not republish older handoff snapshots or rerun closed QA.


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


---

# AUTHORITATIVE CONTINUATION OVERRIDE — 9 December 2026, 13:4x Asia/Amman

This block supersedes all older count summaries and next-action lists in this file. Historical notes are retained for audit and must not be treated as current.

## Verified repository and workstream
- Repository: `ralabsi95-spec/smartpickhub`.
- Active research branch: `research/buyer-intent-1000-batch-01`.
- This workstream owns buyer-intent discovery, source/evidence research, candidate QA, inventory reconciliation and handoff documentation only.
- A separate parallel chat is building pages. Do not edit page-builder files, create or modify pages, change canonical inventory, touch `main`/production, Amazon links/ASINs, Cloudflare, DNS, indexing, CI, PRs, merges or deployment.
- Before each write: fetch the live branch ref/HEAD and the target file SHA; reconcile any concurrent updates before writing. Never overwrite a parallel chat's newer work.

## Verified research assets and latest QA state
- Source index: `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv` — 7,890 data rows plus header; 7,883 unique phrases by the recorded raw-phrase normalization; UK 3,538 and US 4,345. The seven excess duplicate source rows are retained for audit.
- Portable Fridges Batch 01: 200 source candidates (100 UK / 100 US), IDs `UK-PF-001..100`, `US-PF-001..100`.
- Label Printers Batch 01: 60 source candidates (30 UK / 30 US), IDs `UK-LP-001..030`, `US-LP-001..030`.
- Unified provisional register: `research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_PROVISIONAL_DECISION_REGISTER_2026-12-09.csv`; verified 260 rows = **22 KEEP / 235 MERGE / 0 HOLD / 3 REJECT**. The three rejected commercial market-stall/mobile-catering refrigerator terms remain in the ledger with evidence; do not delete them.
- **Critical distinction:** semantic triage is recorded, but `final_serp_qa` is still **PENDING for all 260 rows**. The exact query-level SERP result/overlap matrix is not complete. Nothing is fully SERP-approved, canonical-approved or page-ready.
- Portable Fridges and Label Printers exact duplicate scans/source alignment have already been completed. Do not rerun exact dedupe or recreate the 260-row ledger absent changed source data or a demonstrated defect.
- Supporting QA reports:
  - `research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_QA_2026-12-09.md`
  - `research/BUYER_INTENT_LABEL_PRINTERS_BATCH_01_SEMANTIC_QA_2026-12-09.md`
- Current report and register file content must be read before modifying; do not rely on earlier totals in this long append-only file.

## Inventory arithmetic — bounded claim
The census and candidate batch records were verified live. The latest reliably reconciled combined count recorded in the authoritative research checkpoint is **8,876 / 12,527 (70.87%)**, with **3,651 remaining**, calculated as 7,883 source uniques + 1,000 canonical uniques - 7 cross-layer exact overlaps. However, in this session the canonical inventory CSV path was not yet resolved from the repository tree, so this combined total is retained as the last documented verified baseline, **not newly independently recalculated here**. Do not claim it has increased due to the QA decisions; KEEP/MERGE/REJECT do not alter inventory counts. Do not use the stale 8,878/5-overlap temporary arithmetic.

Normalization for cross-layer comparison: recompute from raw phrase fields in BOTH layers using Unicode NFKC, lowercase, normalize curly apostrophes, expand ampersand to “and”, replace punctuation/non-alphanumeric separators with spaces, then collapse whitespace. Do not mix a precomputed normalized column from one layer with raw text normalized differently on the other.

## Exact next route — no new category batch yet
1. Finish exact-query SERP QA for the existing 260 rows, market by market. Build or complete a matrix recording: source_id, market, exact query, check date, top 5–10 organic result titles/domains, dominant product/device class, overlap against the cluster representative, non-buying/service/B2B intent, and final disposition.
2. Prioritise the remaining cluster validation identified in the QA reports:
   - Label Printers: 4×6 shipping and carrier modifiers; barcode vs durable thermal-transfer asset labels; office/address rolls; 2-inch Bluetooth vs 4-inch shipping; colour product-label roll printers; industrial devices; retail price-tag / manual gun / ESL separation; waterproof-media modifiers.
   - Portable Fridges: compressor core vs thermoelectric electric coolbox; portable boat units vs fixed marine appliances; dual-zone/battery/power modifiers; remaining MERGE sibling comparisons.
3. Only after exact SERP work is closed, check current Amazon UK and US category/product fit; record real product evidence and exact ASINs only when verified. Do not infer ASINs, search volume, CPC or demand.
4. Prepare a proposed canonical-ready subset for owner review, but do not import or edit the canonical inventory without explicit approval.
5. Only then resume gap discovery and prepare the next **200-candidate** cycle (**100 UK + 100 US**). Verify the category is absent from BOTH complete source and canonical layers before adding it. 200 is a candidate ceiling/target, not an approval quota.

## Evidence and completion rules
- Separate: stored candidate, exact-dedup passed, semantically triaged, exact SERP QA passed, product/affiliate fit verified, canonical approved, page approved, published. Never collapse these statuses.
- Candidate volume is not confirmed demand. Guide-level evidence is not proof for every exact phrase.
- Preserve rejected/merged rows and reasons for audit; no silent deletion.
- Do not rerun already closed QA or exact dedupe unless source data changes or an explicit defect is demonstrated.
- Local workstation state is not visible through this GitHub review; do not claim it is clean.
- Nothing in this checkpoint changes production or authorizes publication.

## Handoff first action
The next agent should open the live branch at `research/buyer-intent-1000-batch-01`, read this override, inspect the unified register and both QA reports, then continue with exact SERP matrix completion. Do not create a new 200-phrase category batch before those gates are complete.


## Research handoff update — 15 December 2026 (Label Printers pass 17)

- Verified research branch: `research/buyer-intent-1000-batch-01`; pre-pass-17 HEAD was `0884bd82659fca1151466891f8bd274d68419110`, and compare confirmed it was identical to the branch before the first write.
- Added `research/BUYER_INTENT_LABEL_PRINTERS_SHIPPING_BARCODE_INDUSTRIAL_COMPARISON_PASS_2026-12-15_17.md`; initial evidence commit `995dea2ad0d500d962ecfa418241301d10b360cb`.
- Pass 17 reviewed three new comparative discovery paths: UK 4-inch parcel vs office/address media; UK small-business barcode vs shipping workflow; US desktop thermal-transfer vs industrial/warehouse workload.
- Directional findings: 4-inch/100 mm full-parcel media differs from narrower office address units, though wide postage/address models overlap; barcode output and “small business” alone do not establish inventory/asset hardware; thermal-transfer occurs in both desktop and industrial tiers, with duty/environment/media capacity defining workload differences.
- Evidence is web-search discovery plus official manufacturer/product documentation, NOT certified Google organic top-10 or Search Console exports. No ranking, volume, CPC, demand, traffic or conversion claim.
- No candidate decisions or `final_serp_qa` values changed: 260 rows remain 22 KEEP / 235 MERGE / 3 REJECT, with all 260 PENDING. No Amazon fit/ASIN, canonical promotion, inventory recount, new 200-candidate batch or page approval.
- Last documented phrase inventory baseline remains 8,876 / 12,527 (70.87%), 3,651 remaining; not recalculated in this pass.
- No production/main/page-builder, Cloudflare, DNS, noindex, CI, PR, merge or deployment changes. Local workstation state remains unverified.
- Do not repeat Pass 17 searches. Next: resolve US-LP-022 powered physical retail-tag exact-query mechanism using existing passes 05/08/12–14; then only genuinely missing colour-roll sibling comparisons. Keep all rows PENDING until the complete 260-row exact-query SERP gate is closed, then begin Amazon UK/US product-fit and exact ASIN verification.


## Research handoff update — 15 December 2026 (US retail price-tag pass 18)

- Added `research/BUYER_INTENT_US_RETAIL_PRICE_TAG_EXACT_MECHANISM_ADJUDICATION_PASS_2026-12-15_18.md`; evidence commit `c79524458f41497ff3dfb94291f1b44bdd3dd84b`.
- Pass 18 targeted US-LP-022 (“best price tag label printer for retail US”). New comparison evidence includes Brother QL-820NWBc / Zebra ZD411-ZD421 retail price-label and hang-tag examples, HPRT T3-PRO mobile retail barcode/price printing, and Edikio Access/Flex card/PVC tag printers.
- Exact-intent results remain mixed across roll-fed thermal, mobile barcode/price, and dedicated card/PVC printers. Manual price guns are mechanical applicators; ESL are electronic display infrastructure, not printers.
- US-LP-022 remains provisional KEEP / PENDING. No disposition or `final_serp_qa` changed. All 260 candidates remain PENDING (22 KEEP / 235 MERGE / 3 REJECT).
- No Amazon fit/ASIN, canonical promotion, inventory recount, new 200-candidate batch, production/main/page-builder, Cloudflare, DNS, noindex, CI, PR, merge or deployment work. Phrase inventory baseline remains 8,876 / 12,527; no recount.
- Do not repeat Pass 18 searches. Next: reuse colour-roll evidence from passes 13–17 and search only genuinely missing exact candidate/representative comparisons; otherwise compile remaining KEEP SERP gaps.


## Research handoff update — 15 December 2026 (passes 18–19)

- Pass 18 added `research/BUYER_INTENT_US_RETAIL_PRICE_TAG_EXACT_MECHANISM_ADJUDICATION_PASS_2026-12-15_18.md`; initial commit `c79524458f41497ff3dfb94291f1b44bdd3dd84b`. US-LP-022 remains provisional KEEP / PENDING: mixed roll-fed thermal, mobile barcode/price and card/PVC tag printers; exclude manual price guns and ESL displays.
- Pass 19 added `research/BUYER_INTENT_LABEL_PRINTERS_COLOUR_ROLL_PARENT_CHILD_SYNTHESIS_PASS_2026-12-15_19.md`; commit `0759c69eba5085f20e9dadb2d62255176f3ebd94`. Reused Pass 13 evidence only; no new searches. Parent recommendation for owner review: one colour-roll product-label guide, with ColorWorks, bottle, food packaging and desktop/industrial segments as sections. Exact SERP QA remains PENDING; this is not publication approval.
- All 260 candidate rows remain PENDING (22 KEEP / 235 MERGE / 3 REJECT). No candidate dispositions or canonical inventory changed; no Amazon fit/ASIN, phrase recount, new 200-candidate batch, page or production changes.
- Phrase inventory last documented at 8,876 / 12,527; not recounted.
- Next: inspect the unified matrix and create an exact-query gap list for remaining KEEP candidates; search only genuinely missing exact candidate/same-market representative comparisons. Reuse all existing passes and do not repeat passes 13–19.

## Exact-query SERP gap audit — pass 20 — 15 December 2026

- Added `research/BUYER_INTENT_KEEP_22_EXACT_SERP_GAP_AUDIT_PASS_2026-12-15_20.md` (commit `295f13ba514fdaaf206a66d9e8efde2adb9f624d`).
- Audited all 22 KEEP candidates against the live unified register, 9 December probe ledger, candidate overlap matrix and passes 11–19.
- 11/22 have a logged exact candidate-phrase probe, but only partial captures (3–5 visible results or incomplete exact overlap); 11/22 have no exact candidate probe logged. No candidate has a demonstrated complete same-surface organic top-10 plus closest same-market representative-overlap record.
- Queue A (no exact phrase probe): UK-PF-017, UK-PF-021, US-PF-001, US-PF-017, US-PF-020; UK-LP-001, UK-LP-011, UK-LP-016, US-LP-011, US-LP-016, US-LP-022.
- Queue B (partial exact probe): UK-PF-001, UK-PF-007, US-PF-018, US-PF-021; UK-LP-013, UK-LP-025, UK-LP-029, US-LP-001, US-LP-013, US-LP-025, US-LP-029.
- Reused passes 14–19 for hardware boundaries: electric thermoelectric/compressor, dual-zone, boat/truck/fishing, shipping/barcode/industrial, retail price-tag mechanisms, and colour-roll parent/child. No new web search was run and no previous query was repeated.
- No disposition or `final_serp_qa` changed. Register remains 260 rows = 22 KEEP / 235 MERGE / 3 REJECT; all 260 PENDING.
- No Amazon fit/ASIN, canonical promotion, inventory recount, new 200-candidate batch, page-builder, production/main, Cloudflare, DNS, indexing, noindex, CI, PR, merge or deployment work. Last documented phrase baseline remains 8,876 / 12,527 (not recalculated).
- Next: execute Queue A exact phrase + nearest same-market representative comparisons. Keep all rows PENDING until the full 260-candidate evidence gate is closed.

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


## Research handoff update — 15 December 2026 (Queue A exact-query discovery pass 21)

- Verified research branch: `research/buyer-intent-1000-batch-01`; pass 21 report commit: `32fa2ab473ddbae1f8f98d23eee84db327fc367f`.
- Added `research/BUYER_INTENT_QUEUE_A_EXACT_QUERY_DISCOVERY_PASS_2026-12-15_21.md`.
- Executed market-targeted public-web exact candidate phrase probes for all 11 Queue A candidates: UK-PF-017, UK-PF-021, US-PF-001, US-PF-017, US-PF-020, UK-LP-001, UK-LP-011, UK-LP-016, US-LP-011, US-LP-016, US-LP-022. The report records result titles/URLs, directional intent observations, and the remaining nearest-representative comparison for each.
- Evidence limitation: positions are from the connected public-web search provider, **not** a verified Google organic top-10 or Search Console export. They do not establish Google rankings, search volume, demand, traffic, or completed same-surface overlap. No candidate-specific SERP gate is marked passed.
- Queue A missing exact-query probe field is now filled 11/11; same-market representative overlap remains open for all 11. All 22 KEEP candidates remain provisional; all 260 register rows remain `final_serp_qa = PENDING` (22 KEEP / 235 MERGE / 3 REJECT).
- No candidate dispositions, phrase inventory, canonical inventory, ASIN/Amazon records, page files, production/main, Cloudflare, DNS, noindex, CI, PR, merge, or deployment changes.
- Verified inventory baseline remains **8,876 / 12,527 (70.85%)**, **3,651 remaining**. Do not recalculate unless source or canonical files change.
- Next: compare the 11 Queue A result sets with nearest same-market representative result sets and the existing probe ledger. Record shared URLs and recurring product models; retain PENDING where same-surface evidence is unavailable. Then continue Queue B only for genuinely missing evidence fields; do not repeat existing exact probes.


## Research handoff update — 15 December 2026 (Queue A representative overlap review pass 22)

- Added `research/BUYER_INTENT_QUEUE_A_REPRESENTATIVE_OVERLAP_REVIEW_PASS_2026-12-15_22.md` (report commit `1cf3503c404dbb9746568dab8afce534cc94c82f`).
- Reviewed nearest same-market representative provider result sets for all 11 Queue A candidates, including URL/domain and recurring model-family overlap.
- Strongest directional overlap / likely parent-child or section relationships: UK-LP-011 small-business barcode vs inventory barcode; UK-LP-016 home-office address vs address-label; US-LP-011 small-business barcode vs inventory barcode; US-LP-016 home-office address vs wide/continuous-roll/general label guides; broad-core US-PF-001 vs 12V car-fridge family.
- More distinct use-case/format evidence remains for truck-cab, dual-zone, fishing, 4x6 shipping and retail price-tag candidates, but exact product boundaries and same-surface Google overlap still need confirmation.
- Critical limitation: comparison used the connected public-web search provider, not certified Google organic top-10 or Search Console data. No candidate is SERP-approved on this basis. All 22 KEEP remain provisional; all 260 register rows remain `final_serp_qa = PENDING`.
- No candidate dispositions, inventory, canonical, ASIN/Amazon, page, production/main, Cloudflare, DNS, noindex, CI, PR, merge or deployment changes.
- Phrase inventory baseline remains **8,876 / 12,527 (70.85%)**, **3,651 remaining**. No recount.
- Next: process Queue B using existing exact probes and source URLs; recover representative sets and fill only missing evidence fields without repeating exact queries. Keep PENDING until the project-required Google same-surface evidence is verifiable.


## Research handoff update — 15 December 2026 (Queue B representative-set recovery pass 23)

- Added `research/BUYER_INTENT_QUEUE_B_REPRESENTATIVE_SET_RECOVERY_PASS_2026-12-15_23.md` (report commit `d97f7af251b7f2c76644fbbd0ae6d168c02c5c67`).
- Reused the 9 December probe ledger and candidate-level overlap matrix for all 11 Queue B candidates; exact candidate phrases were not blindly repeated. Added only nearest same-market representative searches.
- Directional findings: UK-PF-007 is a broad electric-cooling umbrella spanning thermoelectric and compressor devices; US-PF-018 overlaps portable marine-fridge results and must exclude built-in units; UK/US colour-roll phrases (LP-025) share ColorWorks and other roll-inkjet models across bottle/food use cases; UK/US thermal-transfer (LP-013) and industrial (LP-029) are technology vs duty/form-factor dimensions; US-LP-001 retains a 4x6 shipping width/workflow boundary vs narrow address printers.
- Evidence limitation: connected public-web search results are not certified Google organic top-10 or Search Console exports. No SERP gate is closed from this evidence alone.
- All 22 KEEP candidates remain provisional; all 260 register rows remain `final_serp_qa = PENDING` (22 KEEP / 235 MERGE / 3 REJECT).
- No candidate dispositions, phrase/canonical inventory, Amazon/ASIN, page, production/main, Cloudflare, DNS, noindex, CI, PR, merge or deployment changes.
- Inventory baseline remains **8,876 / 12,527 (70.85%)**, **3,651 remaining**. No recount.
- Next: consolidate Passes 20–23 into a KEEP-only evidence matrix and owner-review decision proposal. Do not begin a new 200-candidate batch or Amazon ASIN gate before the full 260-candidate SERP and product-fit gates close.


## Research handoff update — 15 December 2026 (KEEP 22 consolidated evidence matrix pass 24)

- Added `research/BUYER_INTENT_KEEP_22_CONSOLIDATED_EVIDENCE_ROUTING_MATRIX_PASS_2026-12-15_24.md` (report commit `067655c2ccb0f9abc6f29286c9eae6d80281e47a`).
- Consolidated Passes 20–23 for all 22 provisional KEEP candidates into one owner-review routing matrix. It records current evidence coverage, directional parent/section routes, and the remaining final SERP gate.
- Queue A: 11/11 exact probes plus 11/11 directional representative comparisons completed. Queue B: existing 11 exact probes reused and 11/11 directional representative recoveries completed. No blind exact-query repeats.
- **No certified Google same-surface organic top-10 comparison has been demonstrated for any of the 22 KEEP candidates.** The connected public-web provider results are directional only; all 260 `final_serp_qa` values remain PENDING (22 KEEP / 235 MERGE / 3 REJECT).
- Owner-review recommendations only: fridge audience/use-case and dual-zone phrases likely sections unless Google SERPs separate; small-business barcode/inventory/warehouse and home-office address are likely parent/section relationships; 4x6 shipping remains a distinct width/workflow family; colour-roll inkjet remains a distinct hardware family with brand/application sections; industrial duty/form factor differs from thermal-transfer technology; US retail price-tag must exclude manual guns and ESL.
- No candidate dispositions, source/canonical inventory, Amazon/ASIN, page, production/main, Cloudflare, DNS, noindex, CI, PR, merge or deployment changes.
- Verified phrase inventory baseline remains **8,876 / 12,527 (70.85%)**, **3,651 remaining**. No recount.
- Next gate: verifiable same-location, same-device Google organic result captures for the 22 KEEP candidates and their nearest representatives; then complete all 260 SERP dispositions, then Amazon UK/US product-fit and exact ASIN validation. No new 200-candidate batch before those gates close.


## Research handoff update — 16 December 2026 (UK-PF-017 product-fit evidence pass 25)

- User declined TinyFish wallet top-up and directed continuation using the prior public-research workflow. TinyFish was not retried.
- Added `research/UK-PF-017_TRUCK_CAB_PORTABLE_FRIDGE_PRODUCT_FIT_PASS_2026-12-16_25.md` (report commit `382cda4cd1f9253bad5e59d9f1c6462dad77e37a`).
- Directional evidence confirms a distinct truck-cab refrigeration use case, but separates portable in-cab compressor fridges from built-in/sleeper-cab/OEM units. UK-facing BougeRV material and ICECO catalogue evidence were reviewed; SnoMaster catalogue has an explicit between/behind-seat truck-driver design but its hosting source does not establish UK availability. US specialist TruckFridge evidence shows a more developed dedicated truck-fridge market.
- Model naming on the BougeRV UK page is inconsistent (CRPRO20/CRPRO21); no product record should be created from this evidence without verification.
- Evidence is public manufacturer/dealer/product-category research only. It is **not** Google organic SERP evidence, not UK Amazon ASIN validation, and not sufficient to close the candidate gate. UK-PF-017 remains provisional; no `final_serp_qa` status changed.
- No phrase/canonical inventory, candidate disposition, Amazon/ASIN, page, production/`main`, Cloudflare, DNS, `noindex`, CI/CD, PR, merge or deployment changes.
- Inventory baseline remains **8,876 / 12,527 (70.85%)**, **3,651 remaining**; no recount.
- Next: continue directional product-fit research on the nearest UK representative product classes and dimensions, without adding product records or pages; preserve PENDING until the required Google same-surface and full product-fit gates are met.


## 16 December 2026 — owner changes release priority to current-domain site completion

- The owner explicitly directed that the site pages be completed and released on the existing domain `https://smartpickhub.pages.dev/`, then verified there; only after the current-domain site is confirmed working should a separate .com migration be undertaken.
- This supersedes any wording in this research handoff that makes completion of the 12,527-phrase inventory, all 260 candidate SERP dispositions, or Google indexing a prerequisite to site release.
- Research remains useful and may continue in parallel, but is **not the release critical path**. Do not delay page completion or publication waiting for the full research target.
- Page preparation/publication is owned by the separate page-launch branch `launch/page-pipeline-parallel-20261209`. This research branch must not edit page catalogue/code, merge branches, deploy, or change production. The owner has explicitly authorised the current-domain release; page workstream must complete its own technical/editorial QA and deployment checks first.
- Current research baseline remains **8,876 / 12,527 (70.85%)**, **3,651 remaining**. Do not recount without source changes.
- No research phrase/canonical inventory, candidate disposition, page, `main`, production, Cloudflare, DNS, or deployment change was made by this note.
