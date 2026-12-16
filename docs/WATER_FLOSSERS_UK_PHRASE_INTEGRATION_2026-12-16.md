# Water Flossers UK — phrase integration checkpoint
**Date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Guide:** `water-flossers-uk-buying-guide`

## Work completed

- Expanded the existing UK draft with two decision sections:
  1. **Choose tips and pressure for the intended use** — orthodontic, periodontal, plaque-seeker and tongue-cleaner tips; exact replacement-tip families; pressure caution; referral to dental professionals for implants, braces, sensitive/bleeding gums and periodontal concerns.
  2. **Check replacement tanks, travel and charging compatibility** — exact reservoir/part codes, USB-C/USB-A/magnetic/induction charging, adapter inclusion, charger input-voltage and travel checks, water-resistance/manual boundaries and separate nozzles for family users.
- Updated `updatedAt` to 16 December 2026; preserved four product records and Draft status.
- Mirrored the new sections in `content-drafts/water-flossers-uk-buying-guide.md`.

## Phrase routing

The source files contain **30 unique UK phrases** and **30 unique US phrases** (not 29 each):

- All **30 UK phrases** are routed to the existing UK draft and its decision sections with `DRAFT_CONTENT_INTEGRATED_PENDING_QA`.
- All **30 US phrases** remain `US_MARKET_GUIDE_REVIEW_REQUIRED`. Do not reuse UK models, plug/charger assumptions, warranty or retailer destinations for US coverage.

The phrase IDs overlap with the separate Water Filtration research family (e.g. both source files use `UK-WF-001`). The overlay update was therefore joined by the exact source-file path, not by phrase ID alone. The 96 UK water-filtration phrases were preserved in their original `UK_DOMESTIC_WATER_FILTRATION` family; none was routed into the water-flosser guide.

## Safety and compliance boundaries

- No dental treatment, diagnosis or clinical outcome claims.
- Higher pressure is not automatically better; follow the exact manual and ask a dental professional about suitability for implants, braces, gum sensitivity, periodontal concerns or recent dental work.
- Nozzles, replacement reservoirs, charging accessories and travel adapters require exact model/part compatibility.
- Do not assume IPX7 or another rating makes every model suitable for shower use; follow the manual.
- No products were re-imported or replaced; no ASINs, prices, ratings or stock claims were invented.

## Files changed

- `src/data/products.json` — two decision sections; four products preserved; Draft status retained.
- `content-drafts/water-flossers-uk-buying-guide.md` — mirrored content.
- `docs/BUYER_INTENT_FULL_COVERAGE_RECONCILIATION_OVERLAY_2026-12-16.csv` — 30 UK draft integrations and 30 US market reviews; Water Filtration rows preserved.

## Next

Complete exact UK model/bundle, nozzle and replacement-reservoir checks, verify UK retailer/Amazon destinations, then targeted QA. Keep the US phrases separate until a US research pass exists.
