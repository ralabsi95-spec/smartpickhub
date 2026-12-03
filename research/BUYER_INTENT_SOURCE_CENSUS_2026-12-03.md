# Repository buyer-intent source census — 3 December 2026

## Purpose
Locate the actual historical phrase sources before attempting repository-wide deduplication. Earlier attempts assumed UK_BATCH_01–05 filenames; those paths return 404 and must not be treated as missing historical work.

## Repository tree findings
A recursive Git tree read of `research/buyer-intent-1000-batch-01` found 73 relevant files:
- 68 batch/source CSV files containing 4,827 data rows in total (each CSV was fetched and its data-row count checked).
- `research/BUYER_INTENT_1000_CANONICAL_INVENTORY.csv`: 1,000 rows, a canonical inventory from the earlier foundational batch series.
- `research/BUYER_INTENT_CLUSTER_COVERAGE.csv`: 45 data rows, a category coverage register.
- `MASTER_PROJECT.md`, `AGENT_HANDOFF.md`, and two dated handoff snapshots were also present in the filtered tree result.

The 4,827 rows are the sum of the 68 batch/source CSVs only. Do not add the 1,000-row canonical inventory to this figure: it may represent/overlap earlier candidate material, and must be reconciled by phrase and source ID rather than summed as an independent set.

## Important findings
- Historical UK sources are not named sequentially as `BUYER_INTENT_UK_BATCH_01.csv` through `_05.csv`. The tree reveals descriptive filenames, category-specific files, and later batch numbers (for example UK batches 12–27 and dedicated category files).
- The earlier fetch attempt therefore produced false 404s due to incorrect filename assumptions, not evidence that the underlying work is absent.
- The source inventory contains multiple overlapping representations: canonical 1,000-row inventory, foundational category CSVs, later category expansions, and the recent US/UK batches. Raw row totals are not a count of unique phrases.
- Some source CSVs use different column names, quoting, capitalization and intent labels. Normalize headers and phrase text before comparisons; retain original source file and ID for traceability.

## Audit scope completed
- Recursive tree census completed; Git tree was not truncated.
- All 68 batch/source CSVs were located and fetched; row counts were inspected.
- The 1,000-row canonical inventory and 45-row coverage file were located and fetched.
- The 250-row UK Batch 15 source is included in the 68-file source set.
- No source phrase was deleted, edited, merged or overwritten.
- No production/main changes, PR, merge, deploy, GitHub Actions, or tests were run.

## Deduplication status — NOT YET COMPLETE
A full phrase-level global exact and semantic comparison has not yet been executed. The current tool workflow can enumerate and fetch the sources, but the content must be consolidated into a single machine-readable working dataset before making defensible global duplicate claims. The 4,827 batch rows and canonical 1,000 rows must be cross-matched; do not report a unique total yet.

## Next actions
1. Consolidate all 68 source CSVs with schema-aware parsing into a single temporary audit dataset, preserving source file, source ID, market and original phrase.
2. Add canonical inventory rows as a separate source layer, not as additive unique candidates.
3. Run normalized exact duplicate detection across all sources, grouped by UK/US and cross-market.
4. Produce semantic near-duplicate clusters for human review; do not auto-delete.
5. Cross-check candidate phrases against production's 25 existing guides and the current coverage register.
6. Publish a dedupe report and proposed disposition file (keep / merge / review / exclude) on the research branch only.
7. Run one consolidated QA pass after the owner-approved candidate disposition; keep GitHub Actions unused until that final pass.

## Count status
- Batch/source CSV rows: 4,827 across 68 files (raw rows; not unique).
- Canonical inventory: 1,000 rows (separate overlapping source layer).
- Coverage register: 45 data rows.
- Globally unique, deduplicated candidate count: UNKNOWN pending consolidated comparison.
