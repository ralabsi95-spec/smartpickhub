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
