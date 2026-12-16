# Heated Clothes Airers UK — phrase integration checkpoint
**Date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Guide:** `heated-clothes-airers-uk-buying-guide`

## Work completed

- Expanded the existing UK draft with two decision sections:
  1. **Match the rack layout to garments and load limits** — towels, bedding, school uniforms, sportswear, delicate fabrics, winged arms, adjustable shelves, independently folding tiers and total/per-tier load limits.
  2. **Check covers, wheels and replacement parts by exact model** — covers, castors, power cables, control units, model suffixes and bundle/part-code compatibility.
- Updated `updatedAt` to 16 December 2026; preserved the four existing product records and Draft status.
- Mirrored both sections in `content-drafts/heated-clothes-airers-uk-buying-guide.md`.

## Phrase routing

**40 unique UK phrases** have been routed into existing/new draft sections with `DRAFT_CONTENT_INTEGRATED_PENDING_QA`:

| Section | Phrases |
|---|---:|
| Choose between heated rails and an enclosed drying pod | 14 |
| Match the rack layout to garments and load limits | 9 |
| Check covers, wheels and replacement parts by exact model | 7 |
| Estimate electricity cost using your own tariff | 5 |
| Ventilation and safe operation matter | 3 |
| Match drying space and footprint to the room | 2 |
| **Total** | **40** |

## Boundaries

- The guide remains specification-led; no independent drying tests or personal use are claimed.
- Follow exact model load limits and manual restrictions; do not claim overnight/unattended use is safe merely because a timer exists.
- Replacement covers, wheels, cables and control units require exact model/part-code confirmation. Do not imply cross-model compatibility or recommend generic electrical parts.
- Running-cost estimates are wattage-based illustrations, not measured cost-per-load results.
- No products were re-imported or replaced; no ASINs, prices, ratings or stock claims were invented.

## Files changed

- `src/data/products.json` — two decision sections; four products preserved; Draft status retained.
- `content-drafts/heated-clothes-airers-uk-buying-guide.md` — mirrored content.
- `docs/BUYER_INTENT_FULL_COVERAGE_RECONCILIATION_OVERLAY_2026-12-16.csv` — 40 phrases mapped to the draft sections.

## Next

Complete exact UK retailer/Amazon destination checks for the four existing products and verify bundle/accessory compatibility, then targeted technical QA.
