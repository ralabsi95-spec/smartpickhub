# UK Steam Irons — 30-phrase routing proposal
**Date:** 20 December 2026  
**Work branch:** `launch/page-pipeline-parallel-20261209`  
**Source:** `research/BUYER_INTENT_UK_STEAM_IRONS_BATCH_01.csv` (30 rows; source blob SHA `ba9966d2bc3c42312e37f9706356f41c18237676`).  
**Coverage baseline:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv` (30 exact-source rows; all `ROUTING_REQUIRED`).  
**Catalogue reviewed:** `src/data/products.json` (37 guides / 146 product records).

## Decision
Recommend one substantive UK Steam Irons buying guide for the 29 appliance-selection and comparison phrases. Keep this category strictly separate from the existing Handheld Garment Steamers draft: irons use a heated soleplate and pressing technique, while garment steamers refresh garments using steam without being equivalent to an iron. The handoff already records this category boundary. Do not route these phrases into the garment-steamer draft or heated-clothes-airer guide.

Hold UK-SI-030 (replacement anti-scale cartridge) outside the main buying guide until the exact compatible steam-generator model families and manufacturer part references are established. It is a replacement-part intent, not a general iron-selection phrase. The phrase remains assigned to a service/parts disposition rather than being marked covered.

## Allocation summary
| Destination | IDs | Count |
|---|---|---:|
| A — Iron type, garment/workload and use case | UK-SI-001–008 | 8 |
| B — Tank, soleplate, steam output, heat-up and safety features | UK-SI-009–015 | 7 |
| C — Corded, cordless, steam-generator and steam-station comparison | UK-SI-016–018 | 3 |
| D — Water tank, precision, compact/travel and fabric suitability | UK-SI-019–024 | 6 |
| E — Maintenance, refill, anti-drip, glide, cable and storage | UK-SI-025–029 | 5 |
| F — Replacement parts/service hold | UK-SI-030 | 1 |
| **Total** | **UK-SI-001–030** | **30** |

## Phrase-by-phrase ledger
| Source ID | Exact source phrase | Proposed destination |
| UK-SI-001 | best steam iron UK | A — Iron type, garment/workload and use case |
| UK-SI-002 | best steam generator iron UK | A — Iron type, garment/workload and use case |
| UK-SI-003 | best cordless steam iron UK | A — Iron type, garment/workload and use case |
| UK-SI-004 | best lightweight steam iron UK | A — Iron type, garment/workload and use case |
| UK-SI-005 | best steam iron for heavy cotton UK | A — Iron type, garment/workload and use case |
| UK-SI-006 | best steam iron for linen UK | A — Iron type, garment/workload and use case |
| UK-SI-007 | best steam iron for quilting UK | A — Iron type, garment/workload and use case |
| UK-SI-008 | best steam iron for sewing room UK | A — Iron type, garment/workload and use case |
| UK-SI-009 | best steam iron with large water tank UK | B — Tank, soleplate, steam output, heat-up and safety features |
| UK-SI-010 | best steam iron with anti calc system UK | B — Tank, soleplate, steam output, heat-up and safety features |
| UK-SI-011 | best steam iron with auto shut off UK | B — Tank, soleplate, steam output, heat-up and safety features |
| UK-SI-012 | best steam iron with ceramic soleplate UK | B — Tank, soleplate, steam output, heat-up and safety features |
| UK-SI-013 | best steam iron with stainless steel soleplate UK | B — Tank, soleplate, steam output, heat-up and safety features |
| UK-SI-014 | best high steam output iron UK | B — Tank, soleplate, steam output, heat-up and safety features |
| UK-SI-015 | best fast heat up steam iron UK | B — Tank, soleplate, steam output, heat-up and safety features |
| UK-SI-016 | steam iron vs steam generator iron UK | C — Choosing between corded, cordless, steam-generator and steam-station formats |
| UK-SI-017 | cordless steam iron vs corded UK | C — Choosing between corded, cordless, steam-generator and steam-station formats |
| UK-SI-018 | steam generator iron vs steam station UK | C — Choosing between corded, cordless, steam-generator and steam-station formats |
| UK-SI-019 | steam iron with removable water tank UK | D — Water tank, precision, compact/travel and fabric suitability |
| UK-SI-020 | steam iron with precision tip for shirts UK | D — Water tank, precision, compact/travel and fabric suitability |
| UK-SI-021 | best compact steam iron for small home UK | D — Water tank, precision, compact/travel and fabric suitability |
| UK-SI-022 | best travel steam iron with dual voltage UK | D — Water tank, precision, compact/travel and fabric suitability |
| UK-SI-023 | best steam iron for delicate fabrics UK | D — Water tank, precision, compact/travel and fabric suitability |
| UK-SI-024 | best steam iron for large laundry loads UK | D — Water tank, precision, compact/travel and fabric suitability |
| UK-SI-025 | steam iron limescale maintenance comparison UK | E — Maintenance, refill, anti-drip, glide, cable and storage |
| UK-SI-026 | steam generator iron continuous refill comparison UK | E — Maintenance, refill, anti-drip, glide, cable and storage |
| UK-SI-027 | steam iron anti drip feature comparison UK | E — Maintenance, refill, anti-drip, glide, cable and storage |
| UK-SI-028 | steam iron soleplate glide comparison UK | E — Maintenance, refill, anti-drip, glide, cable and storage |
| UK-SI-029 | steam iron cable length and storage comparison UK | E — Maintenance, refill, anti-drip, glide, cable and storage |
| UK-SI-030 | steam generator iron replacement anti scale cartridge UK | F — Spare parts and service: hold for exact model/part evidence |

## Editorial and product evidence boundaries
- Explain conventional steam irons, cordless irons, steam-generator irons and steam stations as distinct designs. Check whether the water tank is integrated, detachable or separate and how refilling is performed.
- Soleplate material/coating labels (ceramic, stainless steel and others) are not sufficient by themselves to claim superior glide, durability or scratch resistance. Use manufacturer documentation and avoid universal rankings.
- Steam output figures must be labelled accurately (continuous vs boost/shot output); do not infer crease-removal performance from a single number.
- Compare weight with and without water, tank capacity, cable length, heat-up claims, anti-drip/anti-scale systems and auto shut-off using exact model specifications.
- Fabric suitability must follow garment-care labels and the appliance manual. Do not recommend high heat/steam on delicate fabrics without explicit maker guidance.
- Travel dual-voltage intent requires explicit input-voltage range on the exact model. A UK plug or compact form does not mean dual-voltage; never imply a travel iron can be used abroad without checking voltage and plug requirements.
- Cordless runtime and base/reheat behaviour must be verified for the exact model. Do not compare cordless and corded models on headline wattage alone.
- UK-SI-030 must remain held until exact cartridge part numbers and compatible steam-generator models are verified from the manufacturer. Never infer compatibility from appearance or brand alone.
- Prices, current availability, warranty and retailer stock require dated evidence. No current prices, ratings, ASINs, Amazon destinations, stock claims, affiliate links or product records were added.

## Status
- Source integrity: 30 rows, 30 unique IDs UK-SI-001–030, 30 unique normalized phrases, UK only.
- Baseline: 30 matching exact-source rows; all remain `ROUTING_REQUIRED`.
- Category overlap: existing Garment Steamers draft is a separate product category; existing handoff explicitly records the boundary. No steam-iron guide/product records found.
- Allocation: all 30 IDs assigned exactly once; 29 proposed for one substantive guide and 1 held for model-specific replacement-part verification.
- Coverage: all 30 remain unverified for content coverage and QA.
- Change scope: documentation only. No catalogue, page content, slug, product, image, affiliate links, phrase status/coverage register, publication state, build, QA, preview, deployment, Cloudflare, DNS, Search Console, production, `main` or research branch changed.

## Next
Recheck branch HEAD and latest handoff before selecting another family. Keep page content preparation and launch readiness in parallel with routing; do not treat this document as a completed guide.
