# Historical source census reconciliation — 3 December 2026

## Result

The previously reported one-file / 150-row discrepancy is **not evidence of a missing source file**. A direct recursive Git-tree comparison was performed between:

- Historical snapshot immediately before the census note: `0c67f3995ad142f08a877b97898a301e4520f6c7` (parent of the census commit `ece9bcdc07712f6aeeef0d43e1642441119f928e`).
- Current research snapshot: `0d389535b54b3d2f4876bf2d046042ba55d38e87` (tree `0b21f57d966880c903289ae2082be54992121775`).

After excluding the separate canonical inventory, coverage register, audit chunks and derived audit outputs, both snapshots contain the exact same **67 batch/source CSV paths**. All 67 source blob SHAs are identical between the two snapshots:

| Comparison | Result |
|---|---:|
| Historical batch/source CSV paths | 67 |
| Current batch/source CSV paths | 67 |
| Historical paths missing now | 0 |
| Current paths absent historically | 0 |
| Source blobs changed | 0 |
| Source blobs identical | 67 |

Therefore no source CSV was deleted, renamed, replaced or altered between these two Git snapshots. No 68th batch/source CSV can be identified in the actual historical tree used for the comparison.

## What remains unresolved

The earlier census note `BUYER_INTENT_SOURCE_CENSUS_2026-12-03.md` claimed 68 source CSVs and 4,827 data rows. The actual tree comparison establishes 67 source CSVs, but does not independently reproduce the earlier per-file row-count calculation. Consequently the reported 150-row difference (4,827 versus 4,677) cannot responsibly be assigned to a missing file or to specific records from the available evidence.

The 4,677-row current source total remains the prior audited figure, not a newly recomputed result in this reconciliation. The earlier 4,827-row figure is retained as a historical reported count, not certified. The discrepancy is reclassified as a **historical census/counting-method discrepancy**, not a proven source-loss incident.

## Safeguards and disposition

- No source CSV was edited, restored, deleted, renamed or regenerated.
- No phrase was removed, merged or rewritten.
- The canonical 1,000-row inventory remains a separate overlapping layer and is not added to source totals.
- No production/main, catalogue, guide, product, route, affiliate, sitemap, Cloudflare or deployment change was made.
- No PR, GitHub Actions run or CI/test workflow was started.

## Next action

Treat the 67 source CSV paths and their identical blob SHAs across the compared snapshots as the stable source baseline. If the owner later supplies the original 68-file manifest or per-file 4,827-row count sheet, compare it against this baseline to identify the exact origin of the 150-row arithmetic difference. Until then, do not invent a missing file or restore 150 rows. Proceed with editorial disposition of the 19 merge candidates and 241 review-required semantic pairs, followed by SERP grouping only after the owner approval gate.
