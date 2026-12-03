# Human-review pair queue — category-first grouping

Date: 3 December 2026  
Source: BUYER_INTENT_SEMANTIC_REVIEW_PAIRS_2026-12-03.csv  
Status: routing aid only; no semantic decisions changed.

## Inventory

- 241 review-only / human-review pairs extracted from the existing 495-pair semantic review file.
- Grouped provisionally by phrase topic for a category-first review sequence.
- The categorisation is heuristic. Rows labelled Other / mixed need manual assignment; category assignment is not a merge recommendation.
- Existing disposition and rationale are carried through unchanged. Source records remain untouched.

## Category counts

| Provisional category | Pair count |
|---|---:|
| Portable air conditioners | 46 |
| Other / mixed — manual categorisation | 41 |
| Laundry appliances / installation | 32 |
| Refrigerators / fridge-freezers | 32 |
| Water heaters | 14 |
| Garden tools / shredders / hedge trimmers | 9 |
| Travel luggage / bags / packing | 9 |
| Sump pumps / backup pumps | 8 |
| Blenders / food processors / rice cookers | 6 |
| Portable power / expansion batteries | 5 |
| Home generators | 5 |
| Baby monitors | 5 |
| Computer peripherals / audio | 5 |
| Garden cleaning / pressure washers | 4 |
| Network switches / Wi-Fi | 4 |
| Air purifiers | 3 |
| Smart locks / access | 2 |
| Robot lawn mowers | 2 |
| Ergonomic furniture / seating | 2 |
| Home security / cameras / alarms | 2 |
| Water filtration | 1 |
| Pet GPS / trackers | 1 |
| Smart plugs / lighting | 1 |
| Heated clothes airers | 1 |
| Portable monitors | 1 |

## Review order recommendation

1. Start with high-volume, coherent groups: portable air conditioners, refrigeration, laundry, water heaters and sump pumps.
2. Within each group, inspect the differentiating qualifier first: dimensions/capacity, room or installation fit, model generation, connector, compatibility, subscription, or feature.
3. Only compare phrases with the same market and same underlying product class. Keep model-specific and numeric constraints separate until SERP and product evidence support consolidation.
4. Assign a final outcome per pair: CONSOLIDATE, KEEP_DISTINCT, or HUMAN_REVIEW. Do not change original source files.

## Files

- Full 241-row work queue: BUYER_INTENT_SEMANTIC_HUMAN_REVIEW_CATEGORY_QUEUE_2026-12-03.csv
- Original semantic source remains authoritative: BUYER_INTENT_SEMANTIC_REVIEW_PAIRS_2026-12-03.csv
