# 241-pair review-artifact reconciliation — 5 December 2026

## Scope and matching method
- Branch: `research/buyer-intent-1000-batch-01` only.
- Queue source: `research/BUYER_INTENT_SEMANTIC_HUMAN_REVIEW_CATEGORY_QUEUE_2026-12-03.csv` (241 rows).
- Primary match: exact market + both pair IDs + both exact phrase strings after case/whitespace normalization; reversed A/B ordering was accepted.
- Where a review artifact supplied source-file paths, those paths were also checked against the queue. Some category review CSVs do not contain source-path columns, so exact market + pair IDs + phrase text was used rather than incorrectly excluding those records.
- Matching did not rely on pair IDs alone. The reconciliation CSV records every queue pair, its source paths and phrases, match state, artifact labels, and matching basis.
- The 495-row `BUYER_INTENT_SEMANTIC_REVIEW_PAIRS_2026-12-03.csv` matches all 241 queue pairs but its matched dispositions exactly repeat the existing queue classification (7 `HUMAN_REVIEW`, 234 `REVIEW_ONLY`). It is a classification mirror, not a new pair-review artifact, and is excluded from the 240 count.

## Reconciled results
- Queue pairs: **241**
- Unique pairs with at least one exact pair-review artifact match: **240 / 241 (99.6%)**
- Queue pairs without a matching pair-review artifact: **1 / 241 (0.4%)**
- Matched artifact-row associations: **263**, deduplicated to 240 unique queue pairs.
- Existing tracked discovery-proxy ledger: **30 / 241 (12.4%)**. Keep this narrower counter separate.
- Controlled paired Google Top 10 captures verified: **0 / 241**.

## The single unmatched pair
| Market | Pair IDs | Phrase A | Phrase B | Source |
|---|---|---|---|---|
| UK | `NW-024 / NW-025` | Wi-Fi 7 mesh compatible with Sky broadband UK | Wi-Fi 7 mesh compatible with BT broadband UK | `research/BUYER_INTENT_1000_CANONICAL_INVENTORY.csv` |

This is the only queue row without a matching pair-specific review artifact after matching the available pair review files. It should be reviewed next; no decision is implied by this reconciliation.

## Pair-specific review artifacts and exact queue matches
| Artifact | Matched rows |
|---|---:|
| `BUYER_INTENT_CROSS_SOURCE_PAIR_REVIEW_2026-12-03.csv` | 7 |
| `BUYER_INTENT_ECOFLOW_2_PAIR_REVIEW_2026-12-03.csv` | 2 |
| `BUYER_INTENT_ERGONOMIC_CHAIRS_6_PAIR_REVIEW_2026-12-03.csv` | 6 |
| `BUYER_INTENT_FINAL_26_PAIR_REVIEW_2026-12-03.csv` | 25 |
| `BUYER_INTENT_SERP_PROXY_COMPATIBILITY_5_PAIRS_2026-12-03.csv` | 5 |
| `BUYER_INTENT_SERP_PROXY_HIGH_PRIORITY_5_PAIRS_2026-12-03.csv` | 5 |
| `BUYER_INTENT_SERP_PROXY_UK_APPLIANCES_5_PAIRS_2026-12-03.csv` | 5 |
| `BUYER_INTENT_UK_25GBE_POE_POEPP_PAIR_REVIEW_2026-12-03.csv` | 1 |
| `BUYER_INTENT_UK_BABY_MONITORS_5_PAIR_REVIEW_2026-12-03.csv` | 5 |
| `BUYER_INTENT_UK_BLENDERS_FOOD_PROCESSORS_RICE_COOKERS_6_PAIR_REVIEW_2026-12-03.csv` | 6 |
| `BUYER_INTENT_UK_COMPUTER_PERIPHERALS_AUDIO_4_PAIR_REVIEW_2026-12-03.csv` | 4 |
| `BUYER_INTENT_UK_GARDEN_9_PAIR_REVIEW_2026-12-03.csv` | 9 |
| `BUYER_INTENT_UK_HOUSEHOLD_APPLIANCES_20_PAIR_REVIEW_2026-12-03.csv` | 20 |
| `BUYER_INTENT_UK_LAUNDRY_32_PAIR_REVIEW_2026-12-03.csv` | 32 |
| `BUYER_INTENT_UK_PORTABLE_AC_46_PAIR_REVIEW_2026-12-03.csv` | 46 |
| `BUYER_INTENT_UK_PRESSURE_WASHERS_4_PAIR_REVIEW_2026-12-03.csv` | 4 |
| `BUYER_INTENT_UK_REFRIGERATION_32_PAIR_REVIEW_2026-12-03.csv` | 32 |
| `BUYER_INTENT_UK_TRAVEL_9_PAIR_REVIEW_2026-12-03.csv` | 9 |
| `BUYER_INTENT_US_GARAGE_THERMOSTAT_RO_13_PAIR_REVIEW_2026-12-03.csv` | 13 |
| `BUYER_INTENT_US_HOME_STANDBY_GENERATORS_5_PAIR_REVIEW_2026-12-03.csv` | 5 |
| `BUYER_INTENT_US_SUMP_PUMP_8_PAIR_REVIEW_2026-12-03.csv` | 8 |
| `BUYER_INTENT_US_WATER_HEATERS_14_PAIR_REVIEW_2026-12-03.csv` | 14 |
| **Total artifact-row associations** | **263** |
| **Unique queue pairs after overlap removal** | **240** |

Other inspected review-like artifacts with no exact match in this queue include SERP overlap planning groups, initial SERP candidates, technical proxy nine, robot-mower quietness, and unmapped phrase routing. A zero match means no exact queue pair was found, not that the artifact is invalid.

## Interpretation and next steps
1. The **240/241** figure is pair-review-artifact coverage, not controlled SERP validation or owner approval.
2. Keep **30/241** as the specifically tracked discovery-proxy counter.
3. Review the single unmatched Wi-Fi 7 mesh compatibility pair (Sky vs BT broadband).
4. Separately retain owner disposition for the 19 merge candidates; they are not part of this 241-pair review-only queue.
5. Obtain controlled market-specific Google Top 10 URL sets and calculate organic URL overlap before URL consolidation or page creation.
6. Preserve all source phrase records until evidence and owner approval are recorded.

## Change control
Reconciliation is documentation-only. No source phrase data, semantic queue, products, guides, affiliate links, URL map, `main`, or production were changed. No tests, GitHub Actions, PR, merge, or deployment were run.
