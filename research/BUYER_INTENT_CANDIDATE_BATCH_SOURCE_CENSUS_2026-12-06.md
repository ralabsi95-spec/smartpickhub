# Candidate batch source census and audit reconciliation — 6 December 2026

## Scope
Enumerated the active research branch tree and identified **77 phrase-source CSV files** matching `research/BUYER_INTENT_*BATCH_*.csv`, excluding the historical water-leak disposition ledger. Fetched and parsed all 77 files, including two files whose phrase column is named `candidate_phrase` rather than `phrase`. All 77 parsed successfully.

A working normalized index is retained at `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv` with 5,727 source rows and original phrase, market, source path, and ID.

## Source batch results
- Source files parsed: **77 / 77**
- Phrase rows: **5,727**
- Distinct exact-normalized phrases across these batch sources: **5,720**
- Exact duplicate groups across distinct source records: **7**
- Excess rows: **7**
- All seven duplicate groups are the already-known six air-purifier pairs and one lowboy water-heater pair. No additional duplicate groups were found in the 77 batch CSVs.
- The 7 canonical dispositions are documented in `BUYER_INTENT_HISTORICAL_DUPLICATE_CANONICAL_DECISIONS_2026-12-06.csv`; specialist-topic batches are canonical and original source rows remain intact.
- No additional exact phrase overlap was found between the 77 batch-source set and the 1,000-row canonical inventory after matching audit-record provenance. (This does not replace semantic review.)

## Reconciliation against nine audit chunks
The nine audit chunks contain 5,677 rows / 5,670 distinct normalized phrases. Matching by original `source_file + source_id` yields:
- **4,677** source-batch records present in both the current 77 batch-source set and the audit chunks.
- **1,050** source-batch records not represented in the nine audit chunks. These belong to ten newer batch files listed below.
- **1,000** audit rows originate from `BUYER_INTENT_1000_CANONICAL_INVENTORY.csv`, which is a canonical reference inventory rather than one of the 77 additive batch-source files.

The 1,050 batch rows absent from the audit snapshot are:
| Source file | Rows absent from audit |
|---|---:|
| `BUYER_INTENT_UK_AIR_SOURCE_HEAT_PUMPS_BATCH_01.csv` | 130 |
| `BUYER_INTENT_UK_DEHUMIDIFIERS_BATCH_01.csv` | 100 |
| `BUYER_INTENT_UK_DOMESTIC_VENTILATION_BATCH_01.csv` | 100 |
| `BUYER_INTENT_UK_DOMESTIC_WATER_FILTRATION_BATCH_01.csv` | 96 |
| `BUYER_INTENT_UK_HOME_BATTERY_STORAGE_BATCH_01.csv` | 130 |
| `BUYER_INTENT_UK_HOME_EV_CHARGERS_BATCH_01.csv` | 89 |
| `BUYER_INTENT_UK_SMART_THERMOSTAT_COMPATIBILITY_BATCH_35.csv` | 25 |
| `BUYER_INTENT_UK_SOLAR_PV_BATCH_01.csv` | 100 |
| `BUYER_INTENT_UK_US_WATER_SOFTENERS_BATCH_01.csv` | 180 |
| `BUYER_INTENT_US_SOLAR_PV_BATCH_01.csv` | 100 |
| **Total** | **1,050** |

## Important interpretation
The audit chunks are a stale/incomplete snapshot relative to the 77 current batch-source CSVs: they do not include the ten newer batches (1,050 rows). The 1,000 canonical-inventory rows explain why the audit row count is not directly comparable to the batch-source row count. Do not add the audit-chunk row count to the 77 batch-source row count; these are overlapping views with different scope.

This report establishes exact normalized duplication only within the 77 named batch-source CSVs and their record-level relationship to the nine audit chunks. It does not certify every other CSV in the repository, all historical source material, search volume, SERP demand, semantic uniqueness, or the official programme tally. The last fully reconciled programme baseline remains **6,599**; the 6,695 working gross / 6,688 provisional arithmetic must not be promoted to a final programme total until the canonical programme ledger and all source categories are reconciled.

## Changes and safeguards
- Working index created/updated for traceable source rows.
- This report is research documentation only.
- No original phrase CSV rows or IDs changed.
- No guide/product records changed.
- No 241-pair semantic review was repeated.
- No tests, CI, GitHub Actions, PR, merge, main/production edits, deployment, Cloudflare/DNS, indexing, or domain actions occurred.

## Next step
Reconcile the canonical programme ledger and any remaining non-batch phrase-source CSV categories against the 77-file source census, using source IDs and provenance rather than adding overlapping snapshots. Only then establish an authoritative UK/US count and update the official 10,000 target counter.
