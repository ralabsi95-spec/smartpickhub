# Phrase-level routing checkpoint — 3 December 2026

## Scope and method
The nine existing audit chunks were reused without re-collecting or changing source rows. Every one of the 5,677 staged records has a routing row in the two market files:
- `BUYER_INTENT_PHRASE_GUIDE_ROUTING_UK_2026-12-03.csv` — 2,610 rows.
- `BUYER_INTENT_PHRASE_GUIDE_ROUTING_US_2026-12-03.csv` — 3,067 rows.

Each row preserves source file, source ID, original source-market field, resolved market, market-assignment basis, original phrase, proposed route type, route target and rationale. The 1,000 canonical-inventory rows carry source market `UNKNOWN`; for routing only, they are assigned to UK because the canonical inventory is UK-first (989 phrases explicitly contain UK; 11 are unsuffixed comparisons in that same UK source context). This is inferred metadata, not a source-declared market. Original chunks remain unchanged.

Routing is a first-pass phrase/source-aware classification, not a final editorial decision, SERP analysis, measured-demand result, or approval to create pages. Existing-guide routes should normally become section/FAQ/refresh candidates, not duplicate URLs. Adjacent and new-category labels are research queues only.

## Routing status
| Market | Records | Existing guide | Adjacent review | New-category candidate | Unmapped manual review |
|---|---:|---:|---:|---:|---:|
| UK | 2,610 | 873 | 169 | 1,157 | 411 |
| US | 3,067 | 990 | 423 | 1,387 | 267 |
| **Total** | **5,677** | **1,863** | **592** | **2,544** | **678** |

The 5,677 rows include the seven excess records in the seven exact-duplicate groups. The current exact-normalized candidate totals remain UK 2,610 and US 3,060 after subtracting those seven US excess rows. No proposed semantic merge has been applied.

## Main routing implications
- Existing guide coverage takes precedence for air purifiers, Wi-Fi 7 mesh, Thunderbolt/USB-C docks, portable SSDs, espresso/grinders, dash cams, NAS, webcams, home-office peripherals, portable power, headphones/earbuds, tablets, projectors, printers, and other exact catalogue matches.
- Adjacent review includes travel adapters, networking switches, smart lighting/energy controls, water-leak protection, garage access control, USB microphones, portable monitors and similar topics. These need SERP/task separation before URL decisions.
- New-category candidate groups include UK laundry/refrigeration/portable AC, dehumidifiers, heated airers, garden equipment, robotic lawn mowers, kitchen appliances, baby/pet products; and US standby generators, water heaters, sump pumps, EV chargers, water filtration, bidet seats, pool pumps, snow blowers, sewing machines, garment steamers and electric shavers. These are candidates only, not approved guide pages.
- 678 rows remain `UNMAPPED_REVIEW` (411 UK / 267 US). Do not force them into an unrelated existing guide. Resolve them using category/source review.

## Related semantic-pair review
All 27 cross-source pairs have a proposed disposition in `BUYER_INTENT_CROSS_SOURCE_PAIR_REVIEW_2026-12-03.csv`: 14 merge candidates, 7 human review, 6 keep distinct. No source records were altered. IDs may repeat across files; use `market + source_file + source_id` as the record key.

## Still open
1. Review the remaining 468 semantic candidate pairs (primarily within-source), prioritising high scores and model/size/compatibility qualifiers.
2. Resolve the 678 unmapped phrase routes.
3. Reconstruct the original census path list/snapshot to explain the one-file / 150-row discrepancy (prior census: 68 batch/source CSVs, 4,827 rows; current audited inventory: 67 batch/source CSVs, 4,677 rows, plus the separate 1,000-row canonical inventory).
4. Apply owner-approved keep/merge/review/exclude decisions, then calculate final publishable opportunity totals and target progress.

## Safeguards
No source phrase was deleted, merged, rewritten or excluded. No production/main guide, product, route, catalogue, affiliate setting, sitemap, deployment or Cloudflare configuration changed. No PR, merge, GitHub Actions run or test was triggered. Research branch only.
