

## Latest checkpoint after UK/US electric-bike batches — 8 December 2026

| Measure | UK | US | Total |
|---|---:|---:|---:|
| Source index rows | 2,658 | 3,382 | **6,040** |
| Exact-normalized source unique | 2,658 | 3,375 | **6,033** |
| Known excess exact duplicates | 0 | 7 | **7** |
| Canonical inventory | 1,000 | 0 | **1,000** |
| **Accepted unique programme inventory** | **3,658** | **3,375** | **7,033** |

- Active owner target: **12,527**; remaining **5,494**.
- Raw appearances including historical audit mirrors: **12,717** (6,040 + 1,000 + 5,677).
- Source index: **6,040 rows / 88 source CSV paths**.
- Added 20 UK + 20 US electric-bike candidates; the category was absent from the previous 6,000-row index. Exact collisions against the previous index and within batches: zero.
- Batch evidence: `BUYER_INTENT_UK_US_ELECTRIC_BIKES_BATCH_01.md`.
- Candidate-only; semantic/SERP, measured-demand and editorial qualification remain pending.


## Latest checkpoint after UK/US workshop air-compressor batches — 8 December 2026

| Measure | UK | US | Total |
|---|---:|---:|---:|
| Source index rows | 2,638 | 3,362 | **6,000** |
| Exact-normalized source unique | 2,638 | 3,355 | **5,993** |
| Known excess exact duplicates | 0 | 7 | **7** |
| Canonical inventory | 1,000 | 0 | **1,000** |
| **Accepted unique programme inventory** | **3,638** | **3,355** | **6,993** |

- Active owner target: **12,527**; remaining **5,534**.
- Raw appearances including historical audit mirrors: **12,677** (6,000 + 1,000 + 5,677).
- Source index: **6,000 rows / 86 source CSV paths**.
- Added UK and US workshop air-compressor batches: 15 each, IDs `UK-AC-001..015` and `US-AC-001..015`.
- Zero exact-normalized collisions against the prior 5,970-row index and within the 30-record batch.
- Existing four US portable tyre-inflator phrases were retained; the new batch covers workshop/garage pneumatic-tool tasks and excludes tyre-inflator-only intent.
- Evidence note: `BUYER_INTENT_UK_US_WORKSHOP_AIR_COMPRESSORS_BATCH_01.md`.
- Candidate-only. Semantic/SERP, demand and editorial qualification remain separate pending gates.


## Latest checkpoint after US specialist sewing-equipment batch — 8 December 2026

The active owner target is **12,527** exact-normalized unique candidates, replacing the former 10,000 total target.

| Measure | UK | US | Total |
|---|---:|---:|---:|
| Source index rows | 2,623 | 3,347 | **5,970** |
| Exact-normalized source unique | 2,623 | 3,340 | **5,963** |
| Known excess exact duplicates | 0 | 7 | **7** |
| Canonical inventory | 1,000 | 0 | **1,000** |
| **Accepted unique programme inventory** | **3,623** | **3,340** | **6,963** |

- Target: **12,527**; remaining: **5,564**.
- Raw appearances including historical audit mirrors: **12,647** (5,970 + 1,000 + 5,677).
- Index covers **84 source CSV paths**.
- Added 30 UK sewing-equipment candidates (`UK-SW-001..030`) and 30 US specialist sewing-equipment candidates (`US-SE-001..030`).
- Both batches had zero exact-normalized collisions against the pre-batch index and zero within-batch collisions.
- The existing 30 US domestic sewing-machine seed records were not repeated; the new US batch covers sergers, coverstitch and embroidery equipment.
- New batch evidence notes: `BUYER_INTENT_UK_SEWING_EQUIPMENT_BATCH_01.md` and `BUYER_INTENT_US_SPECIALIST_SEWING_EQUIPMENT_BATCH_01.md`.
- All new candidates remain research-only; semantic/SERP, demand and editorial qualification remain pending.
- No production or publication changes.


## Owner target amendment and verified checkpoint — 8 December 2026, 10:53 UTC

The owner has superseded the former 10,000 total target with **12,527 exact-normalized unique buyer-intent candidates** across UK and US combined. The former 5,000-per-market allocation is retained only as historical planning context; no unsupported equal split is imposed on the new total.

### Updated inventory after UK sewing-equipment batch 01

| Measure | UK | US | Total |
|---|---:|---:|---:|
| Source index rows | 2,623 | 3,317 | **5,940** |
| Exact-normalized source unique | 2,623 | 3,310 | **5,933** |
| Known excess exact-duplicate rows | 0 | 7 | **7** |
| Canonical inventory | 1,000 | 0 | **1,000** |
| **Accepted unique programme inventory** | **3,623** | **3,310** | **6,933** |

- New target: **12,527**.
- Remaining unique candidates: **5,594**.
- Raw appearances including the 5,677 historical audit mirrors: **12,617**. The mirrors are not additive unique phrases.
- Current index contains **5,940 rows across 83 source CSV paths**.
- Added 30 UK candidates (`UK-SW-001..030`) in `BUYER_INTENT_UK_SEWING_EQUIPMENT_BATCH_01.csv`; exact-normalized collisions against the prior 5,910-row index: **0**; within-batch collisions: **0**.
- Batch evidence and scope: `BUYER_INTENT_UK_SEWING_EQUIPMENT_BATCH_01.md`.
- The seven known US exact-duplicate excess rows remain excluded from accepted unique count under the existing canonical duplicate decisions; source provenance is preserved.
- All new candidates remain research-only. Semantic/SERP qualification, measured demand, editorial approval and page routing are not implied by exact uniqueness.
- No production, website, product, guide, publication, deployment or indexing change occurred.
# 10,000 Buyer-Intent Programme — Exact Inventory Reconciliation (7 December 2026)

**Branch:** `research/buyer-intent-1000-batch-01`  
**Scope:** research inventory only. No production, page, product, affiliate, SEO index, deployment or publication change.

## Recomputed source-census result

Re-read and recomputed `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv` directly from its 5,790 data rows using the stored `normalized_phrase` and market as the uniqueness key.

| Measure | UK | US | Total |
|---|---:|---:|---:|
| Source-census raw rows | 2,533 | 3,257 | 5,790 |
| Exact-normalized unique rows | 2,533 | 3,250 | 5,783 |
| Exact duplicate excess rows | 0 | 7 | 7 |
| Current programme accepted inventory | 3,533 | 3,250 | 6,783 |
| Target | 5,000 | 5,000 | 10,000 |
| **Remaining unique gap** | **1,467** | **1,750** | **3,217** |

The seven exact duplicate groups are all in the US source census and are already covered by:
- `research/BUYER_INTENT_HISTORICAL_TRUE_DUPLICATES_AUDIT_CHUNKS_04_06.csv`
- `research/BUYER_INTENT_HISTORICAL_DUPLICATE_CANONICAL_DECISIONS_2026-12-06.csv`

The seven canonical source rows are retained; their duplicate aliases are not counted twice. The historical audit chunks are mirrors used for audit and must not be added as new candidate phrases.

## Why raw appearances exceed the unique programme count

The previously reported 12,467 raw appearances comprise:
- 5,790 source-census rows;
- 1,000 legacy reference-inventory records;
- 5,677 historical audit-chunk mirror rows.

These are not 12,467 unique purchase-intent phrases. Audit mirrors are not additional opportunities, and the seven exact duplicate rows in the source census are excluded from the accepted count. The reconciled programme count remains **6,783 unique candidates**, not 10,000.

## Authoritative files and status

- Source census: `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv`
- Historical duplicate groups: `research/BUYER_INTENT_HISTORICAL_TRUE_DUPLICATES_AUDIT_CHUNKS_04_06.csv`
- Canonical decisions: `research/BUYER_INTENT_HISTORICAL_DUPLICATE_CANONICAL_DECISIONS_2026-12-06.csv`
- Nine-chunk reconciliation report: `research/BUYER_INTENT_HISTORICAL_AUDIT_CHUNKS_01_09_DEDUP_REPORT_2026-12-06.md`
- Latest working handoff: `AGENT_HANDOFF.md`

No original candidate CSV was modified during this reconciliation. No new phrase was invented or added. No keyword volume, difficulty, CPC, demand, SERP validation or page approval is inferred from exact-text uniqueness.

## Required work to reach 10,000

The current repository source census does **not** contain another 3,217 already-existing unique candidates. To reach the defined 10,000 unique target, new market-specific buyer-intent research is required:
- UK: add and exact/semantic-check 1,467 net-new unique phrases.
- US: add and exact/semantic-check 1,750 net-new unique phrases.

New candidates must be sourced into traceable batch CSVs, assigned stable IDs, checked against the existing 6,783 accepted inventory and each other, and kept at candidate/research status until evidence review. Do not inflate the total with audit mirrors, duplicate aliases, synthetic wording permutations, or unsupported keyword metrics.

**Disposition:** 6,783/10,000 reconciled; 3,217 genuinely missing. This reconciliation is complete; the 10,000 target itself is not complete.


## Repository-wide file-tree revalidation — 8 December 2026

The owner correctly recalled that the repository contains more than 11,000 phrase-record appearances. A fresh inventory of the active research branch clarifies why that figure is larger than the unique-candidate counter.

### Files and overlapping representations checked
- The repository root contains the project source, documentation and the dedicated `research/` directory; the research directory listing contains **287 entries**, including **133 CSV files**.
- The current source index contains **5,790 data rows** and references **78 distinct phrase-source CSV paths**. Re-parsing the index confirms UK 2,533 rows / 2,533 exact-normalized unique and US 3,257 rows / 3,250 exact-normalized unique.
- The separate `BUYER_INTENT_1000_CANONICAL_INVENTORY.csv` contains **1,000 records**. The candidate census records zero exact-normalized overlap with the 78 current phrase-source CSVs; these 1,000 records are therefore additive to the source-batch unique count.
- The nine `research/audit_chunks/BUYER_INTENT_AUDIT_CHUNK_*.csv` files contain **5,677 historical audit rows**: 4,677 source-batch records already represented in current source files plus the same 1,000 canonical-inventory records. They are a historical mirror, not a new phrase set.
- The UK and US phrase-guide routing exports contain **2,610 + 3,067 = 5,677 rows**, a derived routing view of that earlier 5,677-record snapshot. The 678-row unmapped-routing review is a subset of the routing export, not additional phrases.
- Other CSVs in the research directory include semantic-pair queues, duplicate ledgers, SERP capture/proxy worksheets, routing reviews and coverage registers. These are audit/qualification derivatives and are not additive phrase sources.

### Correct interpretation of the >11,000 figure
The documented raw-appearance arithmetic is:

| Representation | Rows / appearances | Additive unique phrases? |
|---|---:|---|
| Current 78 phrase-source CSVs (working index) | 5,790 | Yes, after 7 exact duplicate excess rows: 5,783 |
| Separate canonical inventory | 1,000 | Yes: 1,000 |
| Historical audit chunks | 5,677 | No; mirrors 4,677 source records + 1,000 canonical records |
| **Raw appearances across these three layers** | **12,467** | **Not 12,467 unique phrases** |

Thus the owner's recollection of **more than 11,000 appearances is correct**. The current exact-normalized unique candidate corpus remains **6,783** (UK 3,533; US 3,250), because the historical audit chunks repeat earlier source records. The routing exports and unmapped review repeat the same material again and must also not be added to the total.

### Validation and limitations
- Independently re-parsed the 5,790-row working index: 78 distinct source paths, 5,783 exact-normalized unique phrases, seven duplicate groups / seven excess rows (all US).
- Re-parsed the 1,000-row canonical inventory: 1,000 rows; the existing census records zero exact overlap with the 78 source-batch set.
- Rechecked the repository research-directory listing, the full candidate-source census, routing exports, unmapped review, audit-chunk manifest, current programme plan, root `MASTER_PROJECT.md`, and `AGENT_HANDOFF.md` count history.
- The old 4,827-versus-4,677 / 150-row historical census discrepancy remains an explicitly documented historical discrepancy; it is not evidence that 150 source phrases are currently missing, and no unverified rows were added.
- No phrase/source file, ID, guide, product, publication state or production setting was changed. This update only clarifies the repository-wide accounting and preserves the owner's >11,000 raw-appearance figure.

**Disposition:** 12,467 documented raw appearances; 6,783 exact-normalized unique candidates; 3,217 more exact-normalized unique candidates required to reach the defined 10,000 target. Semantic distinctness, measured demand and final SERP qualification remain separate gates.


## New net-new batch checkpoint — 8 December 2026

The repository-wide accounting above is preserved. A separate 60-record conventional lawn-mower batch has now been added and checked:

| Market | New exact-unique candidates | Previous total | Updated total | Remaining to 5,000 |
|---|---:|---:|---:|---:|
| UK | 30 | 3,533 | **3,563** | 1,437 |
| US | 30 | 3,250 | **3,280** | 1,720 |
| **Total** | **60** | **6,783** | **6,843** | **3,157** |

- New source files: `research/BUYER_INTENT_UK_LAWN_MOWERS_BATCH_01.csv` and `research/BUYER_INTENT_US_LAWN_MOWERS_BATCH_01.csv`; evidence: `research/BUYER_INTENT_UK_US_LAWN_MOWERS_BATCH_01.md`.
- Source index: 5,850 rows across 80 distinct phrase-source CSV paths; 5,843 exact-normalized unique source-batch phrases (UK 2,563; US 3,280) plus the separate 1,000-row canonical inventory = **6,843** exact-normalized unique candidates.
- Exact collision screening: zero against the previous 5,790-row index and zero within the new batch. The seven known US duplicate groups remain unchanged.
- The new candidates are conventional walk-behind/riding mowers, not robotic mowers. Exact uniqueness does not prove semantic/SERP uniqueness; that gate remains open.
- Updated 10,000 target gap: **3,157** (UK 1,437; US 1,720). The 12,467 raw-appearance explanation above remains historically correct for the pre-batch checkpoint; do not add the audit mirrors again.
- Research-only changes. No source files were rewritten, no original IDs were changed, and no guide/product/publication/production/Cloudflare/DNS/deployment/indexing state was touched.


**Updated raw-appearance counter after this batch:** 5,850 current source-index rows + 1,000 canonical-inventory rows + 5,677 historical audit-chunk rows = **12,527 raw appearances**. The 5,677 audit rows remain mirrors; exact-normalized unique candidate total is **6,843**.


## New net-new batch checkpoint — 8 December 2026 (home treadmills)

| Market | New exact-unique candidates | Previous total | Updated total | Remaining to 5,000 |
|---|---:|---:|---:|---:|
| UK | 30 | 3,563 | **3,593** | 1,407 |
| US | 30 | 3,280 | **3,310** | 1,690 |
| **Total** | **60** | **6,843** | **6,903** | **3,097** |

- Added `research/BUYER_INTENT_UK_TREADMILLS_BATCH_01.csv`, `research/BUYER_INTENT_US_TREADMILLS_BATCH_01.csv`, and evidence note `research/BUYER_INTENT_UK_US_TREADMILLS_BATCH_01.md`.
- Treadmill family had no prior hits in the 5,850-row source-index scan for treadmill, running machine, exercise bike, rowing machine or elliptical. Walking-pad-only phrases excluded.
- Zero exact-normalized collisions against the previous index and within the new 60-record batch. Source index now **5,910 rows / 82 distinct source files**, with **5,903 exact-normalized unique** source-batch phrases (UK 2,593; US 3,310). Add the 1,000-row canonical inventory = **6,903** unique programme candidates.
- Updated raw-appearance arithmetic: 5,910 current index rows + 1,000 canonical-inventory rows + 5,677 historical audit mirrors = **12,587 raw appearances**. Audit mirrors remain non-additive.
- Remaining target gap: **3,097** (UK 1,407; US 1,690). Semantic distinctness, controlled SERP validation, measured demand and editorial approval remain separate qualification gates.
- No previous phrase/source record, ID, guide, product or publication state changed. No production/main, CI, PR/merge, deployment, Cloudflare, DNS, preview or indexing action.
