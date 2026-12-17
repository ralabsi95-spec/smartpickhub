# UK Residential Water Softeners — 90-phrase routing decision

**Date:** 17 December 2026  
**Source family:** `research/BUYER_INTENT_UK_US_WATER_SOFTENERS_BATCH_01.csv` (UK rows only)  
**Baseline:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv`  
**Catalogue reviewed:** `src/data/products.json` on `launch/page-pipeline-parallel-20261209`  
**Status:** Routing proposal only — not content integration, QA, publication approval or verified coverage.

## Decision

The current catalogue has no residential water-softener guide. The Home Air Purifiers, Water Flossers and proposed Domestic Water Filtration guides are not appropriate destinations.

Recommend one substantial UK-first guide:

**Working title:** “Water Softeners UK: System Types, Sizing, Salt, Installation and Running Costs”  
**Conditional slug:** `water-softeners-uk-buying-guide`

Route **UK-WS-001–070, UK-WS-081–087 and UK-WS-089–090 (79 phrases)** to the proposed guide. Keep **UK-WS-071–080 and UK-WS-088 (11 phrases)** in a separate model-specific parts/installation/maintenance queue. Do not create thin manufacturer parts pages before exact model compatibility and retailer relevance are established.

Keep Water Softeners distinct from Domestic Water Filtration. A softener is primarily intended to reduce hardness minerals and limescale; a drinking-water filter targets particular substances or taste/odour. They are not interchangeable, and the two guide concepts should cross-link only where useful.

## Phrase allocation — all 90 UK source IDs accounted for once

| Source IDs | Count | Proposed section | Treatment |
|---|---:|---|---|
| UK-WS-001–020 | 20 | System selection and household fit: property size, bathrooms, household size, flat/house constraints and compactness | Main guide. Do not size a unit from bedroom count alone; use measured hardness, household demand, peak flow and manufacturer sizing data. |
| UK-WS-021–030 | 10 | Capacity and supply: hardness, water use, flow rate, pressure and high-demand households | Main guide. Explain the difference between flow/pressure and softening capacity; avoid universal sizing recommendations. |
| UK-WS-031–040 | 10 | Plumbing and property compatibility: combi/system boilers, gravity-fed and unvented systems, pipe sizes, cabinet dimensions and siting | Main guide. Requires site-specific plumbing and manufacturer compatibility checks; no DIY installation instructions. |
| UK-WS-041–060 | 20 | Softener technologies and operation: non-electric, single/twin cylinder, metered/demand/time control, salt type, regeneration, monitoring, brining and bypass | Main guide. Compare actual operating mechanisms and stated performance; do not assume all twin-cylinder or non-electric units behave identically. |
| UK-WS-061–070 | 10 | Salt formats and replenishment: block/tablet salt, pack size, delivery and manufacturer-system compatibility | Main guide as ongoing consumables and operating-cost section. Brand compatibility and salt specification must be verified; salt is not universally interchangeable. |
| UK-WS-071–080 | 10 | Manufacturer-specific replacement parts, resin/brine tank, bypass valve, installation kit and drain hose | Hold in parts/compatibility queue. Require exact model/generation, part number, dimensions, connection and manufacturer confirmation. |
| UK-WS-081–087 | 7 | Brand/system comparisons, single vs twin tank, salt-format choice, electric vs non-electric, metered vs timer and running costs | Main guide. Comparisons need consistent criteria and current manufacturer evidence; no unsupported brand rankings. |
| UK-WS-088 | 1 | Maintenance kit | Hold in parts/maintenance queue pending exact unit compatibility and genuine retailer destination. |
| UK-WS-089–090 | 2 | WRAS approval and suitability for hard-water areas | Main guide evidence section. Verify the exact product/approval status and local water-hardness data; do not treat an approval mark as proof of every performance claim. |

**Reconciliation:** 79 phrases proposed for the main guide + 11 phrases held for model-specific parts/maintenance = **90**. IDs UK-WS-001 through UK-WS-090 are each accounted for once. The UK source contains 90 unique normalized phrases; the exact-source baseline has 90 rows, all currently `ROUTING_REQUIRED`.

## Editorial and technical boundaries

1. **Purpose:** explain hardness reduction and limescale management. Do not describe a softener as a general drinking-water purifier or claim it removes lead, nitrate, bacteria or other contaminants unless a separate, substantiated treatment capability is documented.
2. **Water chemistry:** explain the chosen softening process accurately. If discussing ion exchange, describe the process and sodium/potassium implications carefully; do not give medical advice or blanket drinking-water suitability claims.
3. **Sizing:** require local hardness, daily demand, peak flow, regeneration capacity and household usage. Bedroom/bathroom counts are rough context, not a sizing calculation.
4. **Plumbing:** boiler type, unvented cylinders, pipe diameter, pressure, drain route, bypass and drinking-water tap arrangements need manufacturer/installer verification. No DIY plumbing or modification instructions.
5. **Salt and consumables:** distinguish block salt from tablet salt and check exact manufacturer recommendations. Do not assume a generic salt pack is compatible with every unit.
6. **WRAS:** verify the exact model and scope in the current approval listing; do not infer approval from a brand or similar model.
7. **Brand comparisons:** Harvey, Kinetico, BWT, Monarch and Water2Buy phrases require current UK model, warranty, service and consumables evidence. Do not invent product comparisons or availability.
8. **Operating costs:** calculate salt and water/electricity use from stated regeneration assumptions and local prices; no universal annual-cost or savings claim.
9. **Commercial fit:** installed whole-house softeners are often installer-led, while salt and selected consumables may have Amazon UK relevance. Treat complete systems and service work separately from purchasable salt/parts; verify exact destinations before affiliate use.
10. **Editorial honesty:** no hands-on testing, installer audit, guaranteed limescale removal, universal “best” award or health benefit claim without evidence.

## Non-actions

No phrase status/coverage overlay, catalogue, page content, product record, slug, affiliate link, publication state, image, template, research branch, `main`, Cloudflare, DNS, Search Console, build, QA, preview, deployment, PR or merge changed. This is routing only; all 90 phrases remain unverified for content coverage.

## Next action

Recheck the source-family register and select the next untouched UK-first family by size. Keep Water Softeners, Domestic Water Filtration and Water Flossers as three distinct source families and never join their rows on reused IDs alone.
