# Phrase consolidation and exact-duplicate audit — 3 December 2026

## Scope and method
- Branch: `research/buyer-intent-1000-batch-01` only.
- Consolidated every CSV under `research/` in the source inventory, excluding the cluster coverage register and the newly created audit staging files: 68 CSV paths were present, including the 1,000-row canonical inventory; 67 of these are batch/source files.
- Created nine append-only staging chunks under `research/audit_chunks/`. Each row retains source path, source ID, market field/inference, original phrase and normalized phrase.
- Normalization: Unicode NFKC, lowercase, curly-apostrophe normalization, ampersand expanded to "and", punctuation converted to spaces, whitespace collapsed.
- No source CSV was changed or deleted.

## Consolidated counts
| Measure | Count | Status |
|---|---:|---|
| CSV paths included in source inventory | 68 | Verified from recursive tree |
| Batch/source CSVs excluding canonical inventory | 67 | Verified |
| Canonical inventory rows | 1,000 | Verified |
| Batch/source rows excluding canonical inventory | 4,677 | Parsed from current tree |
| Total staged records | 5,677 | Verified |
| Distinct normalized phrases | 5,670 | Exact-normalization result |
| Exact duplicate groups | 7 | Verified |
| Excess duplicate records | 7 | Verified |
| Distinct phrases after exact dedupe | 5,670 | Before semantic review |

## Market assignment
- Canonical inventory has no explicit market column. It contains 989 phrases explicitly ending in UK and 11 UK-category/model-comparison phrases without a country suffix. For this audit only, all 1,000 canonical records are assigned to UK based on the inventory's UK-first source context; this is an inference, not an explicit source field.
- Batch/source rows: UK 1,610; US 3,067.
- Provisional market totals before exact dedupe: UK 2,610; US 3,067.
- Exact duplicate groups found in US: 7; none found in UK or cross-market.
- Provisional normalized-unique totals: UK 2,610; US 3,060; combined 5,670.
- These are counts of candidate phrases in the current research CSV inventory, not measured search demand, approved content, or publishable opportunities.

## Exact duplicate groups
See `research/BUYER_INTENT_EXACT_DUPLICATES_2026-12-03.csv` for all 14 source records, IDs and proposed disposition.
- Six repeated air-purifier phrases occur between `BUYER_INTENT_US_BATCH_06.csv` and `BUYER_INTENT_US_AIR_PURIFIERS_BATCH_14.csv`.
- One repeated lowboy electric water-heater phrase occurs between `BUYER_INTENT_US_BATCH_10.csv` and `BUYER_INTENT_US_ELECTRIC_TANK_WATER_HEATERS_BATCH_34.csv`.
- Proposed handling: retain one canonical phrase record per group, preserve both source references in the audit trail, and mark the extra source row as duplicate only after owner-approved disposition. No automatic deletion performed.

## Reconciliation issue — census count discrepancy
The earlier source census reported 68 batch/source CSVs and 4,827 batch/source rows, plus a separate 1,000-row canonical inventory. The current recursive tree and phrase-level consolidation show 68 CSV paths total including the canonical inventory (therefore 67 batch/source CSVs), with 4,677 batch/source rows. This is a discrepancy of one source-file count and 150 rows versus the earlier census. The present tree-based extraction is internally consistent and all 68 current CSV paths were represented in the audit chunks, but the historical census count must be reconciled against its original path list/commit before being treated as a closed discrepancy. Do not silently add 150 rows or invent a missing file.

## Not yet completed
1. Semantic near-duplicate clustering. Exact normalization does not catch wording variants with equivalent intent.
2. Full phrase-level comparison against the 25 production guide topics and routes.
3. Human disposition of duplicates and near-duplicates (keep / merge / review / exclude).
4. Reconciliation of the 150-row historical census discrepancy.
5. Final corrected target progress and publish-ready counts.

## Safety and production boundary
- All new work is on the research branch.
- No production/main file, guide, product, route, sitemap, deployment or affiliate setting changed.
- No PR, merge, GitHub Actions run or interim test was triggered.
- Original phrase source files remain untouched.


## Semantic near-duplicate screening — 3 December 2026
- Compared 5,670 exact-normalized unique phrases within the same inferred/declared market using token-set Jaccard similarity. One-character numeric tokens were retained so capacities, sizes and model distinctions are not silently erased.
- Generated 495 candidate pairs at similarity >= 0.78 in `research/BUYER_INTENT_SEMANTIC_REVIEW_PAIRS_2026-12-03.csv`. Each row retains both phrases, source files, IDs, market and score.
- This is a broad review queue, not 495 confirmed duplicates. High lexical similarity may represent genuine separate intents (for example different litres/GPM, dimensions, model generations, plug types, compatibility or installation formats). No pair was automatically merged or excluded.
- Initial review signal: some obvious wording variants occur in portable air conditioners, washer-dryers, fridge-freezers, computer speakers, ergonomic mice, water heaters and sump-pump accessories. Numeric/model/fitment distinctions must be retained unless evidence proves equivalence.
- Next: prioritize cross-source pairs and highest-similarity pairs for human review; then compare the 25 published production guide routes/topics to avoid cannibalisation. The 150-row source-census discrepancy remains unresolved.
