# Phrase-level routing checkpoint — 3 December 2026

## Scope and method
The nine existing audit chunks were reused without re-collecting or changing source rows. All 5,677 staged records are represented in the market routing files:
- `BUYER_INTENT_PHRASE_GUIDE_ROUTING_UK_2026-12-03.csv` — 2,610 rows.
- `BUYER_INTENT_PHRASE_GUIDE_ROUTING_US_2026-12-03.csv` — 3,067 rows.

Each row preserves source file, source ID, original source-market field, resolved market, market-assignment basis, original phrase, route type, route target and rationale. The 1,000 canonical-inventory records carry source market `UNKNOWN`; for routing only, they are assigned to UK because the canonical inventory is UK-first (989 phrases explicitly contain UK; 11 are unsuffixed comparisons in the same UK source context). This inferred metadata is recorded per row; original chunks remain unchanged.

Routing is a first-pass phrase/source-aware classification, not final editorial approval, SERP validation, measured-demand evidence or approval to create pages. Existing-guide matches should normally become section/FAQ/refresh candidates, not duplicate URLs. Adjacent and new-category labels are research candidates only.

## Completed phrase-level routing
The 678 previously unmapped records have now been classified and written back into the two complete market routing files. A separate queue remains as an audit trail:
`BUYER_INTENT_UNMAPPED_PHRASE_ROUTING_REVIEW_2026-12-03.csv`.
All 678 rows now have a proposed route and rationale; 133 required manual category/source interpretation during the work and none remain unclassified. Every route is marked pending editorial approval.

| Market | Records | Existing guide | Adjacent review | New-category candidate | Unclassified |
|---|---:|---:|---:|---:|---:|
| UK | 2,610 | 907 | 180 | 1,523 | 0 |
| US | 3,067 | 1,036 | 454 | 1,577 | 0 |
| **Total** | **5,677** | **1,943** | **634** | **3,100** | **0** |

The 5,677 rows include seven excess records across seven exact duplicate groups, all US. Exact-normalized candidate totals remain UK 2,610 and US 3,060 after removing those seven excess records. The route totals are row counts, not deduplicated phrase counts. No source phrase has been deleted or merged.

## Semantic review — all 495 candidate pairs dispositioned
The semantic-pair file now contains a disposition and rationale for every one of the 495 candidate comparisons:
| Disposition | Within-source pairs (468) | Cross-source pairs (27) | Total |
|---|---:|---:|---:|
| Merge candidate | 5 | 14 | 19 |
| Keep distinct | 229 | 6 | 235 |
| Review only / human review | 234 | 7 | 241 |
| **Total** | **468** | **27** | **495** |

The 27 cross-source pairs retain their more detailed rationales in `BUYER_INTENT_CROSS_SOURCE_PAIR_REVIEW_2026-12-03.csv`. The updated full pair file is `BUYER_INTENT_SEMANTIC_REVIEW_PAIRS_2026-12-03.csv`.

A merge candidate is only a proposal: source rows remain intact and no merge has been applied. Model families, capacity/size, port/connector type, standards, room/use case, installation, fitment and compatibility qualifiers are preserved as distinct or review-required rather than auto-merged. Token similarity is not treated as proof of identical intent.

## Main routing implications
- Existing guide coverage takes precedence for air purifiers, Wi-Fi 7 mesh, Thunderbolt/USB-C docks, portable SSDs, espresso/grinders, dash cams, NAS, webcams, home-office peripherals, portable power, headphones/earbuds, tablets, projectors, printers, smart locks and related exact catalogue matches.
- Adjacent review includes travel adapters, networking switches, smart lighting/energy controls, water-leak protection, garage access control, USB microphones, portable monitors and HVAC filters. These require SERP/task separation before URL decisions.
- New-category candidates include UK dehumidifiers, heated airers, laundry/refrigeration/portable AC, garden equipment, robotic lawn mowers, kitchen appliances, baby/pet products, travel accessories, automotive battery/tyre tools; and US standby generators, water heaters, sump systems, EV chargers, water filtration, bidet seats, pool pumps, snow blowers, sewing machines, garment steamers, electric shavers and related categories. These are candidates only, not approved guide pages.
- Some large candidate groups likely need splitting by distinct SERP/product task (for example pet feeding vs tracking; sump pumps vs alarms/basins; smart lighting vs energy monitoring; laundry integrated vs freestanding). Do not create a single broad page merely because items share a source category.

## Historical source census discrepancy — still open
Prior census: 68 batch/source CSVs and 4,827 rows. Current audited inventory: 67 batch/source CSVs and 4,677 rows, plus the separate 1,000-row canonical inventory. The one-file / 150-row difference remains unexplained. Do not invent, recreate or silently restore missing records. Reconstruct the earlier census path list and compare the exact Git tree/snapshots before certifying the final inventory count.

## Still open
1. Reconstruct and resolve the historical 150-row / one-file source census discrepancy.
2. Owner review of the 19 merge candidates and 241 review-required pairs; no owner approval has been applied.
3. SERP validation and grouping for the 3,100 new-category candidates and 634 adjacent-review rows; category labels alone do not approve a new URL.
4. Only after owner dispositions and evidence gates, calculate final deduplicated publishable opportunity totals and progress toward 2,500 per market.

## Safeguards
No source phrase was deleted, merged, rewritten or excluded. No production/main guide, product, route, catalogue, affiliate setting, sitemap, deployment or Cloudflare configuration changed. No PR, merge, GitHub Actions run or test was triggered. Research branch only.
