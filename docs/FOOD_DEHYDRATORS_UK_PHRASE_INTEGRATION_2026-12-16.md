# Food Dehydrators UK — phrase integration checkpoint
**Date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Guide:** `food-dehydrators-uk-buying-guide`

## Work completed

- Reused the existing UK guide and its four product records; no new products were imported.
- Added two decision sections:
  1. **Match tray layout and accessories to the foods you prepare** — fruit, vegetables, herbs, mushrooms, fruit leather, jerky, accessory compatibility and separate caution for pet treats.
  2. **Compare noise, wattage and overnight use without assuming performance** — no unsupported quietest/energy-efficiency claims; check published dB(A), rated wattage, actual cycle duration, timer/shut-off and manual instructions.
- Updated the guide's `updatedAt` to 16 December 2026.
- Preserved `publicationStatus=draft` and the existing editorial Draft status.
- Mirrored the added sections and safety caveats in `content-drafts/food-dehydrators-uk-buying-guide.md`.

## Phrase routing

The overlay now treats UK and US market phrases separately:

### UK — integrated into the existing draft

**30 unique UK phrases** routed to the current UK guide and its actual sections:

| Section | Phrases |
|---|---:|
| Match tray layout and accessories to the foods you prepare | 11 |
| Stackable or shelf-style? | 10 |
| Temperature and timer controls | 4 |
| Noise, energy and overnight use | 3 |
| Cleaning, capacity and storage | 1 |
| What to check before buying | 1 |
| **Total** | **30** |

All 30 carry `DRAFT_CONTENT_INTEGRATED_PENDING_QA`. They are not QA-passed or published.

### US — separate market decision

**30 US phrases** remain `US_MARKET_GUIDE_REVIEW_REQUIRED`. The UK guide's 220–240V models, plug assumptions, supplier links and product records must not be reused for the US. A US guide requires separate 120V / 60Hz product and plug research, relevant certification checks, US marketplace destinations and US SERP review.

## Quality and compliance boundaries

- Meat, fish and jerky require validated food-safety processes; a dehydrator temperature setting alone does not establish safe preservation.
- Pet treats are a separate use case; human-food guidance must not be applied automatically.
- Do not claim a model is quiet or energy-efficient without comparable manufacturer noise or energy-per-batch evidence.
- Product records and their source evidence were not re-imported or replaced.
- No direct Amazon ASINs, prices, ratings, stock claims or exact retailer matches were invented.

## Files changed

- `src/data/products.json` — two decision sections and `updatedAt=2026-12-16`; four product records preserved; guide remains Draft.
- `content-drafts/food-dehydrators-uk-buying-guide.md` — mirrored editorial content.
- `docs/BUYER_INTENT_FULL_COVERAGE_RECONCILIATION_OVERLAY_2026-12-16.csv` — 30 UK draft integrations and 30 separate US market decisions.

## Next

Complete exact UK SKU/plug and retailer/Amazon destination checks for the four records, then targeted technical QA. Keep the US phrases separate until a US product and SERP research pass is completed.
