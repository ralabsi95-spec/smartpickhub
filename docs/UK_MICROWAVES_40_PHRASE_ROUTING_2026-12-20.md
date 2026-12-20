# UK Microwaves — 40-phrase routing proposal
**Date:** 20 December 2026  
**Work branch:** `launch/page-pipeline-parallel-20261209`  
**Source:** `research/BUYER_INTENT_UK_MICROWAVES_BATCH_01.csv` (40 rows; blob SHA `45113b995370da0907e086383a9a5f463395b4be`).  
**Coverage baseline:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv` (40 exact-source records, all `ROUTING_REQUIRED`).  
**Catalogue reviewed:** `src/data/products.json` (37 guides / 146 product records; no dedicated microwave guide or microwave product records).

## Decision
Recommend one substantial UK microwave buying guide, with distinct sections for solo, combination, grill, flatbed and inverter formats; capacity and household fit; cooking functions; controls and safety; built-in installation; and budget/warranty. No existing guide is an appropriate canonical destination. The current catalogue's Air Fryers guide is adjacent but does not cover microwave selection; do not route microwave/air-fryer combination queries wholesale into it. Likewise, the Built-in Ovens guide candidate is not a substitute for microwave cavity and installation fit.

All 40 source phrases are unique and allocated exactly once below. This is a routing proposal only: it does not mark phrases as content-covered, QA-passed, approved or published, and does not create a guide automatically.

## Allocation summary
| Section | IDs | Count |
|---|---|---:|
| A — Type, capacity and core format | UK-MW-001–004 | 4 |
| B — Household fit, footprint and usable internal space | UK-MW-010–012, UK-MW-037 | 4 |
| C — Cooking technology and specialist functions | UK-MW-005–009, UK-MW-020–029, UK-MW-036 | 16 |
| D — Power, controls, convenience, safety and noise | UK-MW-013–019 | 7 |
| E — Built-in/integrated installation and door configuration | UK-MW-030–035 | 6 |
| F — Budget, premium positioning and warranty | UK-MW-038–040 | 3 |
| **Total** | **UK-MW-001–040** | **40** |

## Phrase-by-phrase ledger
| Source ID | Exact source phrase | Proposed section |
| UK-MW-001 | best solo microwave for small kitchen UK | A — Type, capacity and core format |
| UK-MW-002 | best 20 litre solo microwave UK | A — Type, capacity and core format |
| UK-MW-003 | best 25 litre microwave for family UK | A — Type, capacity and core format |
| UK-MW-004 | best 30 litre large capacity microwave UK | A — Type, capacity and core format |
| UK-MW-005 | best combination microwave oven UK | C — Cooking technology and specialist functions |
| UK-MW-006 | best combination microwave with convection oven UK | C — Cooking technology and specialist functions |
| UK-MW-007 | best microwave with grill for crispy food UK | C — Cooking technology and specialist functions |
| UK-MW-008 | best flatbed microwave with no turntable UK | C — Cooking technology and specialist functions |
| UK-MW-009 | best inverter microwave for even heating UK | C — Cooking technology and specialist functions |
| UK-MW-010 | best compact microwave for student accommodation UK | B — Household fit, footprint and usable internal space |
| UK-MW-011 | best microwave for a small flat UK | B — Household fit, footprint and usable internal space |
| UK-MW-012 | best microwave for large dinner plates UK | B — Household fit, footprint and usable internal space |
| UK-MW-013 | best microwave with 1000 watt power UK | D — Power, controls, convenience, safety and noise |
| UK-MW-014 | best low wattage microwave for caravan UK | D — Power, controls, convenience, safety and noise |
| UK-MW-015 | best microwave with easy clean ceramic interior UK | D — Power, controls, convenience, safety and noise |
| UK-MW-016 | best microwave with stainless steel interior UK | D — Power, controls, convenience, safety and noise |
| UK-MW-017 | best microwave with child safety lock UK | D — Power, controls, convenience, safety and noise |
| UK-MW-018 | best microwave with quiet operation UK | D — Power, controls, convenience, safety and noise |
| UK-MW-019 | best microwave with mute button UK | D — Power, controls, convenience, safety and noise |
| UK-MW-020 | best microwave with sensor cooking UK | C — Cooking technology and specialist functions |
| UK-MW-021 | best microwave with automatic defrost by weight UK | C — Cooking technology and specialist functions |
| UK-MW-022 | best microwave with steam cooking function UK | C — Cooking technology and specialist functions |
| UK-MW-023 | best microwave with keep warm function UK | C — Cooking technology and specialist functions |
| UK-MW-024 | best microwave with deodorising function UK | C — Cooking technology and specialist functions |
| UK-MW-025 | best microwave for reheating leftovers evenly UK | C — Cooking technology and specialist functions |
| UK-MW-026 | best microwave for cooking jacket potatoes UK | C — Cooking technology and specialist functions |
| UK-MW-027 | best microwave for defrosting meat evenly UK | C — Cooking technology and specialist functions |
| UK-MW-028 | best microwave for baking cakes combination UK | C — Cooking technology and specialist functions |
| UK-MW-029 | best microwave air fryer combination oven UK | C — Cooking technology and specialist functions |
| UK-MW-030 | best built in microwave for kitchen cabinet UK | E — Built-in/integrated installation and door configuration |
| UK-MW-031 | best integrated combination microwave UK | E — Built-in/integrated installation and door configuration |
| UK-MW-032 | best 45cm built in microwave UK | E — Built-in/integrated installation and door configuration |
| UK-MW-033 | best 60cm built in microwave UK | E — Built-in/integrated installation and door configuration |
| UK-MW-034 | best microwave with drop down door UK | E — Built-in/integrated installation and door configuration |
| UK-MW-035 | best microwave with side opening door UK | E — Built-in/integrated installation and door configuration |
| UK-MW-036 | best microwave with flat ceramic base UK | C — Cooking technology and specialist functions |
| UK-MW-037 | best microwave with large internal capacity and compact exterior UK | B — Household fit, footprint and usable internal space |
| UK-MW-038 | best microwave under 100 pounds UK | F — Budget, premium positioning and warranty |
| UK-MW-039 | best premium combination microwave over 300 pounds UK | F — Budget, premium positioning and warranty |
| UK-MW-040 | best microwave with long manufacturer warranty UK | F — Budget, premium positioning and warranty |

## Editorial and product evidence boundaries
- Keep solo, grill, convection/combination, flatbed and inverter technologies distinct; explain what each feature does without implying every combination unit has the same capabilities.
- Treat litre capacity, usable turntable/flatbed dimensions, door swing, plate diameter and external footprint as separate fit checks. A large stated capacity does not guarantee a large usable plate area.
- Built-in 45cm/60cm labels are not enough to establish fit. Verify the exact appliance model, niche dimensions, ventilation clearances, trim/furniture requirements, door opening and installation instructions. Do not advise cabinet modification or electrical work.
- Microwave output wattage is not the same as electrical input demand. Caravan/low-wattage queries need supply/inverter compatibility and manufacturer-rated input evidence; do not infer suitability from the cooking-output number.
- Sensor cooking, automatic defrost, steam, keep-warm, deodorising, mute and child-lock features vary by exact model and region. Verify manuals/spec sheets before product comparisons.
- Air-fryer combination is a distinct feature set; avoid duplicating or claiming equivalence with standalone air fryers.
- Price bands in phrases are query intent, not current prices. Do not state current price, warranty length, availability, ratings or best-in-class claims without dated retailer/manufacturer evidence.
- Product records may be added only after exact UK model/variant and reliable official/manufacturer/retailer evidence are checked. No ASIN, Amazon destination, price, rating, stock or affiliate link was created by this routing work.

## Status
- Source integrity: 40 rows, 40 unique IDs, 40 unique normalized phrases; UK market only.
- Allocation: all 40 IDs assigned once; no omissions or duplicates.
- Existing guide match: none; Air Fryers is adjacent, not a substitute.
- Coverage: all 40 remain unverified for content coverage and QA.
- Change scope: documentation only. No catalogue, page content, slug, product, phrase-status/coverage register, images, affiliate links, publication state, build, QA, preview, deployment, Cloudflare, DNS, Search Console, production, `main` or research branch changed.

## Next
Recheck branch HEAD and latest handoff before selecting the next untouched UK-first family. Do not repeat this microwave routing. Continue preparing substantive page content and release readiness in parallel with phrase routing; do not treat routing documents as completed pages.
