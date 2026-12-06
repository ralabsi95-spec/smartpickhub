# Historical audit-chunk exact-deduplication report — 6 December 2026

## Scope and method
All nine files `research/audit_chunks/BUYER_INTENT_AUDIT_CHUNK_01.csv` through `..._09.csv` were fetched from the active research branch and parsed. Every file used the same explicit schema: `source_file, source_id, market, phrase, normalized_phrase`. The audit used the phrase field and recomputed normalization consistently: Unicode NFKC, lowercase, curly apostrophes normalized, ampersand expanded to “and”, punctuation/non-alphanumeric separators collapsed to spaces, and whitespace collapsed.

## Results
| Audit chunk | Rows |
|---|---:|
| 01 | 1,670 |
| 02 | 560 |
| 03 | 380 |
| 04 | 791 |
| 05 | 921 |
| 06 | 380 |
| 07 | 360 |
| 08 | 380 |
| 09 | 235 |
| **Total** | **5,677** |

- Distinct exact-normalized phrases across all nine chunks: **5,670**.
- Exact-normalized duplicate groups involving distinct source-file/source-ID records: **7**.
- Excess rows from those seven two-record groups: **7**.
- All seven groups are already enumerated in `BUYER_INTENT_HISTORICAL_TRUE_DUPLICATES_AUDIT_CHUNKS_04_06.csv`; no additional exact duplicate groups were found in chunks 01–03 or 07–09.
- Canonical source decisions for all seven groups are recorded in `BUYER_INTENT_HISTORICAL_DUPLICATE_CANONICAL_DECISIONS_2026-12-06.csv`. Specialist-topic source batches are canonical; original source rows remain intact.

## Interpretation and limits
This establishes exact-normalized uniqueness within the nine audit chunks only. It is not a complete scan of every phrase-source CSV in the repository, does not validate semantic distinctness or search demand, and does not by itself prove how the seven excess rows map into every historical programme snapshot. The 50 water-leak rows remain same-source audit mirrors (same source file and IDs), not 50 additional duplicates.

For transparency, the 6,695 working gross tally less the seven known excess rows is **6,688 provisional** (UK 3,445; US 3,243; 66.88%). This must remain provisional until all non-audit source CSVs are reconciled against the audit set and each other. Last fully reconciled programme baseline remains 6,599.

No original candidate CSV was changed. No tests, CI, GitHub Actions, PR, merge, main/production edits, deployment, Cloudflare/DNS, indexing or domain actions occurred.
