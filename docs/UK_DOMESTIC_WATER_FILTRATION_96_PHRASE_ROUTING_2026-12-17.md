# UK Domestic Water Filtration — 96-phrase routing decision

**Date:** 17 December 2026  
**Source family:** `research/BUYER_INTENT_UK_DOMESTIC_WATER_FILTRATION_BATCH_01.csv`  
**Baseline:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv`  
**Catalogue reviewed:** `src/data/products.json` on `launch/page-pipeline-parallel-20261209`  
**Status:** Routing proposal only — no content integration, QA, publication approval or verified coverage.

## Decision

The current catalogue has no domestic drinking-water filtration or whole-house water-treatment guide. The published Home Air Purifiers guide is not a valid destination: air purification is not water filtration. The Water Flossers draft is also unrelated and must not receive any of these phrases.

Recommend one substantial UK-first guide concept with clearly separated system-type sections:

**Working title:** “Water Filter Systems UK: Under-Sink, Countertop, Reverse Osmosis and Whole-House Options”  
**Conditional slug:** `water-filter-systems-uk-buying-guide`

Route **UK-WF-001–062, UK-WF-070–074, UK-WF-078–079 and UK-WF-093–096 (73 phrases)** to the proposed guide. Keep **UK-WF-063–069, UK-WF-075–077 and UK-WF-080–092 (23 phrases)** in a separate replacement-cartridge, spare-parts and maintenance queue. Do not create thin replacement-part pages until exact model compatibility and product fit are established.

This is a product category with a potentially stronger Amazon UK fit than installed solar PV or fixed home batteries, particularly for under-sink/countertop systems and compatible replacement filters. That is only a commercial hypothesis: exact product models, certification claims, retailer destinations and affiliate relevance still require evidence.

## Critical source-ID collision warning

The Water Flossers family also uses IDs `UK-WF-001` through `UK-WF-096`. **Never join or update these families by phrase ID alone.** For every future overlay operation, match `source_file + market + phrase_id` and verify the exact phrase text. The source file for this decision is exactly `research/BUYER_INTENT_UK_DOMESTIC_WATER_FILTRATION_BATCH_01.csv`. Do not alter the Water Flossers routing or its 30 UK / 30 US split.

## Phrase allocation — all 96 source IDs accounted for exactly once

| Source IDs | Count | Proposed section | Treatment |
|---|---:|---|---|
| UK-WF-001–012 | 12 | Under-sink systems: dedicated tap vs existing tap, stages, rental/space constraints, flow and pressure | Main guide. Explain installation and tap/plumbing differences; do not imply every system is renter-friendly or compatible with every tap. |
| UK-WF-013–024 | 12 | Countertop filtration: non-plumbed units, housings, cartridge replacement, countertop RO and portable/caravan use | Main guide. Distinguish gravity, pressurised and reverse-osmosis designs; check electrical, water-tank and waste-water requirements where applicable. |
| UK-WF-025–038 | 14 | Whole-house filtration: sediment/carbon, mains/private supply, housing sizes, pressure gauge, bypass, pipe sizes and space | Main guide. Separate point-of-entry treatment from drinking-water point-of-use filtration; require plumbing and flow/pressure suitability. |
| UK-WF-039–050 | 12 | Filter media and staged systems: activated carbon, ceramic, sediment micron ratings and multi-stage configurations | Main guide. Explain what each stage is intended to reduce; micron size alone does not prove contaminant removal or drinking-water safety. |
| UK-WF-051–054 | 4 | Contaminant-specific and private-supply needs: chlorine taste/odour, lead, nitrate and borehole water | Main guide with strict evidence caveats. Do not promise contaminant reduction without exact independently substantiated certification/performance for the model and contaminant. Private supplies require appropriate water testing and specialist advice. |
| UK-WF-055–062 | 8 | Reverse-osmosis systems: under-sink, stage count, tank/tankless, permeate/booster pumps and low pressure | Main guide. Compare waste-water ratio, operating pressure, storage, flow and maintenance using comparable manufacturer data. |
| UK-WF-063–069 | 7 | RO replacement membranes, model-specific filter sets, remineralisation/post-carbon cartridges, drain/tubing kits | Hold for parts/compatibility queue. Do not recommend generic replacement parts without exact system/model fit. |
| UK-WF-070–074 | 5 | RO waste-water ratio and leak detection; UV treatment systems and pre-filtration | Main guide. Keep UV as a distinct specialist section for private-supply treatment; do not imply UV alone removes chemical contaminants or particles. |
| UK-WF-075–077 | 3 | UV lamp, quartz sleeve and ballast replacements | Hold for parts/compatibility queue. Require exact UV unit model, lamp specification and safe replacement requirements. |
| UK-WF-078–079 | 2 | UV flow-rate sizing and alarm/monitoring features | Main guide. Verify flow and UV dose claims from exact manufacturer documentation; explain that suitability depends on water quality and system design. |
| UK-WF-080–090 | 11 | Standard filter housings/cartridges, 10/20-inch formats, model/part-number compatibility, fridge/tap filters and tubing/fittings | Hold for parts/compatibility queue. Nominal dimensions or visual similarity do not establish compatibility, sealing, flow or contaminant performance. |
| UK-WF-091–092 | 2 | Cartridge replacement intervals and annual maintenance costs | Hold for aftercare/maintenance review. Could become a maintenance section only after model-specific evidence and query/SERP review. |
| UK-WF-093–096 | 4 | NSF/ANSI 42 and 53 certification, flow-rate and pressure-drop comparison | Main guide evidence/specification section. Verify the exact tested model, standard edition, certification body, contaminant claims and stated test conditions; do not treat a generic “NSF tested” badge as proof of every claim. |

**Reconciliation:** 73 phrases proposed for the main guide + 23 phrases held for parts/maintenance = **96**. IDs UK-WF-001 through UK-WF-096 are each accounted for once in this source family. The source contains 96 unique normalized phrases, and the exact-source baseline contains 96 rows, all currently `ROUTING_REQUIRED`.

## Page architecture and overlap controls

The proposed main guide should compare system types rather than present one universal ranking:
1. Under-sink point-of-use filters.
2. Countertop filters and countertop RO.
3. Whole-house point-of-entry filtration.
4. Carbon, ceramic and sediment media/stages.
5. Reverse-osmosis systems.
6. UV treatment for suitable private supplies.
7. Contaminant claims, certification and performance specifications.
8. Flow, pressure, installation and ownership considerations.

Do not create separate under-sink, countertop, RO, whole-house and UV guides yet. Query-level SERP review may later justify separate pages, particularly for whole-house/private-supply systems versus drinking-water point-of-use products. Do not route domestic water softeners into this guide by default: softening (hardness/mineral scale) is a different treatment purpose from filtration. Keep the water-softener family separate unless a phrase explicitly shows a genuine filtration comparison intent.

## Editorial, safety and commercial gates

1. **Contaminant claims:** do not state that a filter makes water safe, removes lead/nitrate/PFAS/pathogens, or is suitable for a private supply unless the exact model's substantiated test/certification covers that contaminant and conditions. Avoid medical or disease-prevention claims.
2. **Private supplies:** borehole/private-water users may need accredited water testing and specialist treatment design. A household filter is not a substitute for required testing or remediation.
3. **NSF/ANSI:** verify exact certification, standard, model and contaminant reduction claim. Do not confuse component certification, material compliance, testing, and whole-system certification.
4. **RO:** disclose waste-water production, pressure/pump needs, storage/flow limitations, filter replacement and maintenance. Do not describe remineralisation as a proven health benefit.
5. **UV:** explain its role and limitations; verify lamp output, flow rate, UV dose, pre-filtration, alarm and replacement requirements for the exact unit. Do not imply UV removes dissolved chemicals or sediment.
6. **Installation:** no DIY plumbing/electrical instructions or unsafe modifications. Clarify when a tap, drain connection, power supply or professional installation is required.
7. **Product fit:** prioritise genuine UK-market products with exact model numbers, filter replacements and reliable manufacturer documentation. Do not invent ASINs, prices, ratings, stock or direct links.
8. **Affiliate fit:** Amazon UK may be relevant for selected countertop/under-sink products and replacement cartridges, but only after exact destination and compatibility checks. Do not assume a generic search result proves the replacement fits.
9. **Editorial honesty:** no hands-on testing claims, universal “best” ranking or guaranteed water-quality outcome without evidence.

## Non-actions

No phrase coverage status, overlay, catalogue, guide page, product record, slug, publication state, affiliate link, image, template, research branch, `main`, Cloudflare, DNS, Search Console, build, QA, preview, deployment, PR or merge changed. This document is not content coverage; all 96 phrases remain pending actual integration and verification.

## Next action

Recheck the source-family register and select the next untouched UK-first family by size. Keep Water Softeners distinct from Water Filtration and preserve the source-file key in every overlay join.
