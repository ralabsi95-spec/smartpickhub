# Unique buyer-intent phrase inventory recalculation — 15 December 2026

## Verified result

The live research branch inventory was independently recalculated from the raw phrase fields in the complete source census working index and the separate canonical inventory.

| Layer | Data rows | Unique normalized phrases |
|---|---:|---:|
| Source census working index | 7,890 | 7,883 |
| Canonical inventory | 1,000 | 1,000 |
| Exact cross-layer overlap | — | 7 |
| **Combined unique stock** | — | **8,876** |

- Programme target: **12,527 unique phrases**.
- Verified current stock: **8,876 / 12,527 = 70.85%**.
- Remaining gap: **3,651 unique phrases**.
- The target is a target/ceiling, not a claim that 12,527 phrases have already been collected.

## Recalculation method

Both layers were recalculated from their raw text fields, not by comparing a precomputed normalized column against a differently normalized raw phrase.

Normalization applied identically to both:
1. Unicode NFKC.
2. Lowercase.
3. Normalize curly apostrophes to straight apostrophes.
4. Expand ampersand to the word “and”.
5. Replace punctuation and non-alphanumeric separators with spaces.
6. Collapse repeated whitespace and trim.

The source index's stored `normalized_phrase` value matched the recomputed raw `phrase` key for all **7,890/7,890** source rows (zero mismatches).

## Duplicate and overlap details

- Source index: 7,890 rows; 7,883 unique; 7 excess duplicate rows retained for audit.
- Source unique market split: UK **3,538**, US **4,345**.
- Source raw row split: UK **3,538**, US **4,352**.
- Canonical inventory: 1,000 rows and 1,000 unique.
- Exact source/canonical overlap: **7**, all UK:
  - best sewing machine for beginners uk
  - best sewing machine under 150 uk
  - best sewing machine under 300 uk
  - best sewing machine for dressmaking uk
  - best sewing machine with automatic thread cutter uk
  - best combination microwave oven uk
  - best microwave with sensor cooking uk

Therefore: 7,883 + 1,000 − 7 = **8,876**. No source row, canonical row, or duplicate audit record was deleted or modified.

## Source coverage check

- The source index references **136 distinct source CSV paths**.
- All 136 referenced source paths exist in the current research branch tree; no missing referenced source file was found.
- The other research CSVs in the tree include the separate canonical file and derived audit, review, routing, SERP, coverage and decision ledgers. They are not added as new source rows merely because they are CSV files.
- The 202 research CSV file count is not itself a phrase count; counting every CSV would double-count derived records and QA artifacts.
- The source index currently contains 7,890 rows. This calculation certifies the index plus canonical layer at the recorded branch snapshot; it does not assert that every research note or QA artifact is an additional phrase source.

## Corrections and interpretation

- Correct percentage for 8,876 / 12,527 is **70.85%** (rounded to two decimals), not the previously displayed 70.87%.
- The previously recorded 8,876 count is confirmed by a fresh raw-field recalculation.
- Earlier conflicting 5-overlap / 8,878 arithmetic is not supported by the current raw-field comparison. The live intersection is 7.
- “70.85% complete” means phrase inventory stock accumulated against the target. It does **not** mean 70.85% has passed SERP QA, Amazon product-fit, canonical approval, page QA or publication.

## Exact state and non-actions

- Source census working index unchanged.
- Canonical inventory unchanged.
- No phrase added, removed, merged, renamed or deduplicated.
- No candidate KEEP/MERGE/REJECT or `final_serp_qa` status changed.
- No SERP side research, Amazon ASIN verification, page-building, publication, production/main, Cloudflare, DNS, indexing, noindex, CI, PR, merge or deployment work.
- Existing 260-candidate QA gates remain as documented; this pass is inventory arithmetic only.

## Verified inputs

- Repository: `ralabsi95-spec/smartpickhub`
- Branch: `research/buyer-intent-1000-batch-01`
- Branch HEAD before documentation: `e65ef71c07ae8c2436853ae540c4362a85157352`
- Source index: `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv`
  - Blob SHA: `bac780239d54ddb9ef025d54ec3d360ae44562d8`
- Canonical inventory: `research/BUYER_INTENT_1000_CANONICAL_INVENTORY.csv`
  - Blob SHA: `42cf1f32a507ceab24b8bb50c73e665ec03f56de`

## Next route

Continue the approved research workstream without repeating the inventory calculation or reopening closed dedupe:
1. Treat **8,876 / 12,527 (70.85%)** as the verified baseline until either source index or canonical inventory changes.
2. Add only genuinely new, unique accepted phrases through the established 200-candidate cycle and existing approval gates; never count raw rows as unique phrases.
3. Update the source index and recalculate the cross-layer overlap only when a new accepted batch is actually integrated.
4. Keep phrase inventory, SERP QA, Amazon product fit, canonical approval and page publication as separate completion states.
5. Preserve the parallel page-building workstream and production untouched.
