# Portable Air Conditioners UK — phrase integration checkpoint
**Date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Guide:** `portable-air-conditioners-uk-buying-guide`

## Work completed

- Expanded the existing UK draft with four decision sections:
  1. **Fit the window kit to the actual UK opening** — casement, inward-opening, tilt-and-turn, sash, sliding/patio-door openings, panel dimensions, hose diameter, rented-property constraints and exact manufacturer-supported kits.
  2. **Plan condensate drainage and check maintenance parts by model** — self-evaporation vs tank/drain, mode-specific drainage, drain outlet, hose, filters, remotes, castors, connectors and storage covers.
  3. **Check controls, sleep modes and electrical requirements** — inverter, Wi-Fi/app, remote temperature sensor, sleep, child lock, timer, auto-restart, UK voltage/frequency and safe clearances.
  4. **Understand single-hose, dual-hose and portable split designs** — explains the architecture difference and explicitly states that the current shortlist does not establish a recommendation for dual-hose or portable split models.
- Updated guide `updatedAt` to 16 December 2026; preserved four product records and Draft state.
- Mirrored all added sections in `content-drafts/portable-air-conditioners-uk-buying-guide.md`.

## Phrase routing

The current registers contain 200 UK and 50 US portable-air-conditioner phrases.

### UK — 200 phrases

**185 UK phrases** now route into the current guide with `DRAFT_CONTENT_INTEGRATED_PENDING_QA`:

| Section | Phrases |
|---|---:|
| Fit the window kit to the actual UK opening | 57 |
| Choose capacity around the room, not the biggest BTU label | 51 |
| Plan condensate drainage and check maintenance parts by model | 43 |
| Noise, inverter operation and running costs | 21 |
| Check controls, sleep modes and electrical requirements | 13 |
| **Integrated into draft** | **185** |

**15 UK phrases** are kept separate as `SEPARATE_PRODUCT_TYPE_REVIEW_REQUIRED`: dual-hose, portable-split and hose-free cooling intents. The four current product records are monoblock portable units using an exhaust route; do not claim they cover architectures absent from the shortlist. Single-hose intent is covered by the existing installation section.

### US — 50 phrases

All **50 US phrases** are `US_MARKET_GUIDE_REVIEW_REQUIRED`. Do not reuse UK 220–240V / 50Hz models, window kits or marketplace assumptions. A US guide requires separate 115V / 60Hz product research, SACC/ASHRAE capacity interpretation, window-architecture coverage, certification checks, US marketplace destinations and US SERP review.

## Quality and compliance boundaries

- No hands-on testing, guaranteed cooling results, universal BTU-to-room-size formula, or guaranteed energy-bill claims.
- Window kits, hoses, filters, remotes, castors and storage covers require exact model/SKU compatibility checks.
- A hose-free evaporative cooler is not equivalent to a compressor portable air conditioner.
- Dual-hose and portable split systems remain distinct product architectures until supported by model evidence.
- Four existing product records remain unchanged; no new products were imported, and no direct ASINs, prices, ratings or stock claims were invented.

## Files changed

- `src/data/products.json` — four decision sections added across the two commits; guide remains Draft.
- `content-drafts/portable-air-conditioners-uk-buying-guide.md` — mirrored editorial content.
- `docs/BUYER_INTENT_FULL_COVERAGE_RECONCILIATION_OVERLAY_2026-12-16.csv` — 185 UK draft integrations, 15 UK architecture reviews and 50 US market reviews.

## Next

Complete exact UK SKU/variant/window-kit and retailer/Amazon destination checks for the four existing products, then targeted QA. Keep the 15 architecture-specific UK phrases and 50 US phrases separate until their own product/market research is complete.
