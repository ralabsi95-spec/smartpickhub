# 241-pair review-artifact reconciliation — 5 December 2026

## Scope and method
- Branch: `research/buyer-intent-1000-batch-01` only.
- Queue source: `research/BUYER_INTENT_SEMANTIC_HUMAN_REVIEW_CATEGORY_QUEUE_2026-12-03.csv` (241 records).
- Matching key: exact market + pair IDs + both exact source-file paths; reversed A/B order was also accepted where applicable.
- The 495-row `BUYER_INTENT_SEMANTIC_REVIEW_PAIRS_2026-12-03.csv` was checked separately. It matches all 241 queue records, but its matched dispositions are exactly the queue's existing classification: 7 `HUMAN_REVIEW` and 234 `REVIEW_ONLY`. It is therefore a source/queue mirror, not a new pair-review artifact, and is excluded from the 127 count.
- The category-specific and pair-review artifacts below produced **127 unique exact queue-pair matches**. Their overlaps were deduplicated by the composite key. The remaining **114 queue pairs have no exact match in the inspected pair-review artifacts**.
- This measures existence of a pair-specific review record, not owner approval and not controlled Google SERP validation. Review files with `CATEGORY_SOURCES_REVIEWED_SERP_OVERLAP_NOT_FULLY_VERIFIED` explicitly retain that limitation.

## Results
- Queue pairs: **241**
- Unique pairs with an exact pair-review artifact match: **127 / 241 (52.7%)**
- Queue pairs without an exact pair-review artifact match: **114 / 241 (47.3%)**
- Baseline semantic queue mirror: **241 / 241**, excluded from pair-review coverage as it repeats the existing classification.
- Controlled paired Google Top 10 captures verified: **0 / 241**.
- Existing tracked discovery-proxy ledger remains **30 / 241 (12.4%)**. Do not replace that narrower proxy metric with the 127 pair-review-record metric.

## Matched artifacts (exact composite-key matches)
| Artifact | Exact queue-pair matches |
|---|---:|
| `BUYER_INTENT_CROSS_SOURCE_PAIR_REVIEW_2026-12-03.csv` | 7 |
| `BUYER_INTENT_ECOFLOW_2_PAIR_REVIEW_2026-12-03.csv` | 2 |
| `BUYER_INTENT_FINAL_26_PAIR_REVIEW_2026-12-03.csv` | 25 |
| `BUYER_INTENT_SERP_PROXY_COMPATIBILITY_5_PAIRS_2026-12-03.csv` | 5 |
| `BUYER_INTENT_SERP_PROXY_HIGH_PRIORITY_5_PAIRS_2026-12-03.csv` | 5 |
| `BUYER_INTENT_SERP_PROXY_UK_APPLIANCES_5_PAIRS_2026-12-03.csv` | 5 |
| `BUYER_INTENT_UK_25GBE_POE_POEPP_PAIR_REVIEW_2026-12-03.csv` | 1 |
| `BUYER_INTENT_UK_BABY_MONITORS_5_PAIR_REVIEW_2026-12-03.csv` | 5 |
| `BUYER_INTENT_UK_BLENDERS_FOOD_PROCESSORS_RICE_COOKERS_6_PAIR_REVIEW_2026-12-03.csv` | 6 |
| `BUYER_INTENT_UK_GARDEN_9_PAIR_REVIEW_2026-12-03.csv` | 9 |
| `BUYER_INTENT_UK_HOUSEHOLD_APPLIANCES_20_PAIR_REVIEW_2026-12-03.csv` | 20 |
| `BUYER_INTENT_UK_PRESSURE_WASHERS_4_PAIR_REVIEW_2026-12-03.csv` | 4 |
| `BUYER_INTENT_UK_TRAVEL_9_PAIR_REVIEW_2026-12-03.csv` | 9 |
| `BUYER_INTENT_US_GARAGE_THERMOSTAT_RO_13_PAIR_REVIEW_2026-12-03.csv` | 13 |
| `BUYER_INTENT_US_HOME_STANDBY_GENERATORS_5_PAIR_REVIEW_2026-12-03.csv` | 5 |
| `BUYER_INTENT_US_SUMP_PUMP_8_PAIR_REVIEW_2026-12-03.csv` | 8 |
| `BUYER_INTENT_US_WATER_HEATERS_14_PAIR_REVIEW_2026-12-03.csv` | 13 |
| **Unique queue pairs after overlap removal** | **127** |

Other review-like files were inspected but yielded no exact composite-key match in this queue: ergonomic chairs, SERP overlap planning groups, initial SERP candidates, technical proxy nine, robot-mower quietness, computer peripherals/audio, laundry, portable AC, refrigeration, unmapped phrase routing. A zero exact match does not mean the file is invalid; it means its records cannot be safely assigned to this 241-pair queue with the specified key.

## Interpretation and next action
1. Treat 127/241 as **pair-review artifact coverage**, not completed SERP validation.
2. Keep 30/241 as the narrower tracked discovery-proxy count until its own ledger is explicitly reconciled and redefined.
3. Work next on the 114 unmatched queue pairs, prioritising unresolved technical compatibility and high-impact purchase constraints. Separately obtain owner disposition for the 19 merge candidates; they are not part of this 241-pair review-only queue.
4. Before any URL consolidation or page creation, obtain controlled market-specific Google Top 10 URL sets and calculate overlap.
5. Preserve all original phrase rows and existing decisions; no owner disposition or page approval is implied.

## Change control
Reconciliation is documentation-only. No source phrase data, semantic queue, products, guides, affiliate links, URL map, `main`, or production were changed. No tests, GitHub Actions, PR, merge, or deployment were run.
