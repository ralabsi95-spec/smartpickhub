# Dehumidifiers UK — phrase-intent integration checkpoint
**Date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Guide:** `dehumidifiers-uk-buying-guide`

## Work completed

- Re-read the current Dehumidifiers UK draft, its five product records, official-source notes and the 140 matching phrase rows in the full-coverage overlay.
- Added two decision sections to the existing draft:
  1. **Match the dehumidifier to the room and moisture source** — bedrooms/flats, larger/open-plan rooms, garages, basements, conservatories, lofts, caravans/boats, cold rooms and indoor laundry; cautions against inferring model suitability from room labels alone.
  2. **Check controls, filters and replacement parts by exact model** — humidistat/display, auto mode, timer, app/Wi-Fi, auto restart, child lock, defrost, louvres, tank alarms/shut-off, filters, hoses, pumps, tanks and spare parts; exact model/type and manufacturer part-code checks; no unsupported compatibility or DIY electrical/refrigeration repair claims.
- Updated `updatedAt` to 16 December 2026.
- Preserved all five existing product records and their source references.
- Preserved `publicationStatus=draft` and the existing editorial Draft status.

## Phrase routing update

The row-level coverage overlay now routes **140 unique UK dehumidifier phrases** to the existing draft guide and its six decision sections:

| Draft section | Phrases |
|---|---:|
| Check controls, filters and replacement parts by exact model | 48 |
| Match the dehumidifier to the room and moisture source | 37 |
| Check tank, hose, filters and noise before ordering | 24 |
| Choose compressor or desiccant around room temperature | 13 |
| Compare capacity using matching test conditions | 12 |
| Calculate running cost from power and your tariff | 6 |
| **Total** | **140** |

The 140 phrases comprise 100 phrases from the UK Dehumidifiers source family and 40 from the provisional UK Dehumidifiers new-category cluster. All 140 IDs are unique in this overlay update.

## What this does and does not establish

- This is draft content integration, not editorial approval or publication.
- The guide's manufacturer specification claims remain limited to the sources already recorded in the product records and `docs/DEHUMIDIFIERS_UK_EVIDENCE_RECHECK_2026-12-16.md`.
- No model-specific replacement part, spare-part availability, current stock, price, ASIN, retailer bundle or compatibility claim has been added.
- The broader query topics now have a relevant decision section, but exact phrase-to-sentence adequacy, rendered output, Amazon destination checks, SERP differentiation and technical QA remain open.
- No build, tests, deployment or production changes occurred.

## Files changed

- `src/data/products.json` — added two `decisionSections` and updated the guide's `updatedAt`; guide remains Draft.
- `docs/BUYER_INTENT_FULL_COVERAGE_RECONCILIATION_OVERLAY_2026-12-16.csv` — 140 phrase rows routed to the draft sections with status `DRAFT_CONTENT_INTEGRATED_PENDING_QA`.

## Next

Complete the exact-model and marketplace checks for the remaining Dehumidifiers draft blockers, then perform a targeted content/technical check for this guide. Continue to the next draft with the strongest existing evidence; do not repeat the 13 December/16 December manufacturer research unless a specific gap is found.
