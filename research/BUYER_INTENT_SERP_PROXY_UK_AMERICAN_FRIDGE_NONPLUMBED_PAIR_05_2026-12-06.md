# Pair 05 — UK American-style fridge freezer with non-plumbed water dispenser: discovery proxy review

**Date:** 6 December 2026  
**Query A:** `American style fridge freezer with non plumbed water dispenser UK`  
**Query B:** `American fridge freezer with water dispenser with non plumbed water dispenser UK`

## Status
Discovery-proxy only, not Google SERP capture. No Google organic Top 10, rank, validated location, overlap@10 or Jaccard is claimed. Pair remains `NOT_CAPTURED`.

## Proxy observations
Query A surfaced manufacturer/category evidence:
- LG UK model page for a non-plumbed water and ice dispenser: https://www.lg.com/uk/fridge-freezers/american-style-fridge-freezers/gs5163avmv/
- Beko UK product page for a non-plumbed dispenser model (marked discontinued): https://www.beko.co.uk/appliances/refrigerators/american-style-fridge-freezers/product/american-style-fridge-freezer-gnev220ap-silver
- Beko UK non-plumbed American fridge-freezer category: https://www.beko.co.uk/appliances/refrigerators/american-style-fridge-freezers/nonplumbed-water-dispenser
- BestPriced UK category: https://bestpriced.co.uk/c/appliances/fridges-freezers/fridge-freezers/american-fridge-freezers

Query B surfaced:
- The Handy Finds American fridge-freezer comparison, explicitly covering non-plumbed dispensers: https://thehandyfinds.co.uk/best-american-fridge-freezers-uk/
- Appliances Direct listing with a non-plumbed dispenser: https://www.appliancesdirect.co.uk/d/cyber-monday-sale-stainless-steel-american-fridge-freezers?pageNumber=1
- BestPriced UK category: https://bestpriced.co.uk/c/appliances/fridges-freezers/fridge-freezers/american-fridge-freezers
- BestPriced HYE non-plumbed dispenser listing: https://bestpriced.co.uk/hye-rf01amwd460ds03-444-litre-american-fridge-freezer-total-no-frost-water-dispenser-05056770303068

One distinct category URL (BestPriced) was visibly surfaced in both proxy result sets. This is not a Google SERP overlap measure.

## Interpretation and data-quality note
The two phrases clearly target American-style fridge freezers with a manually filled/non-mains-connected water dispenser. Query B contains an awkward repeated construction — “with water dispenser with non plumbed water dispenser”. Preserve it as the source phrase, but flag it as a likely wording defect; do not silently rewrite the source record. A cleaner candidate wording for future review is `American fridge freezer with non-plumbed water dispenser UK`.

Keep `LIKELY_SAME_INTENT` provisionally. Preserve the non-plumbed qualifier as a hard buying facet and distinguish water-only dispensers from non-plumbed water-and-ice systems. Manufacturer pages may be discontinued; validate current exact models before any product intake.

**Decision:** `LIKELY_SAME_INTENT` — provisional. No separate URL decision; genuine Google UK desktop signed-out captures remain required.
