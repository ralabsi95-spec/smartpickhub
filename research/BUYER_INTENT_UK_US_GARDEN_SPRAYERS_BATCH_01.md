# SmartPickHub — UK/US Garden Sprayers Batch 01

**Research date:** 9 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Status:** Research-only candidate inventory. No products, guides, routes, affiliate destinations, images, production settings or deployments changed.

## 1. Gap confirmation and scope

A complete exact-normalized phrase scan was run against the current source working index (7,060 prior rows) and the separate 1,000-row canonical inventory. It found no garden-sprayer, pressure-sprayer, pump-sprayer, handheld-sprayer, knapsack-sprayer or battery-garden-sprayer category phrases in either layer. The few source-index substring hits for “spray/sprayer” referred to pressure-washer nozzles or air-compressor paint-sprayer applications and are not garden-sprayer buyer tasks.

The category is distinct from pressure washers, which clean surfaces with a high-pressure water jet, and from paint sprayers / compressor spray guns. This batch covers consumer lawn-and-garden liquid applicator equipment only:
- UK: handheld pressure/pump sprayers, common tank capacities, knapsack formats, battery/electric formats, nozzle/lance/pressure controls, and garden-use tasks.
- US: handheld pump sprayers, gallon-based capacities, backpack formats, battery/electric formats, nozzle/pressure/seal features, and lawn-and-garden tasks.

Chemical products, pesticide formulations, application rates, and treatment instructions are outside scope. Candidate phrases involving weed control, fertiliser or pest control describe equipment-shopping contexts only; buyers must follow product labels and applicable rules.

## 2. Candidate additions

- UK: 30 candidates, IDs `UK-GSP-001..030`, file `research/BUYER_INTENT_UK_GARDEN_SPRAYERS_BATCH_01.csv`.
- US: 30 candidates, IDs `US-GSP-001..030`, file `research/BUYER_INTENT_US_GARDEN_SPRAYERS_BATCH_01.csv`.
- Total: 60 candidate phrases.

## 3. Exact-normalized QA

Normalization: trim, lowercase, collapse repeated whitespace.
- Prior source-index rows checked: 7,060.
- Canonical inventory rows checked: 1,000.
- Within-batch unique phrases: 60 / 60.
- Collisions against prior source index: 0.
- Collisions against canonical inventory: 0.
- Within-batch duplicates: 0.
- Source working index append: 60 rows.

This establishes exact-text uniqueness only. It does not establish measured search volume, CPC, keyword difficulty, semantic uniqueness across all SERPs, conversion performance, product availability, model/ASIN validity, or publication readiness.

## 4. Evidence reviewed

### UK
1. Products Compared, **Pressure sprayer comparison 2026**, updated October 2026: compares 2 L handheld bottles, 5 L shoulder-strap units, 8 L battery units and 16 L backpack sprayers, with tank capacity, power, pressure release and task suitability. https://www.productscompared.co.uk/hub/garden-supplies/pressure-sprayer
2. DIY Garden, **5 Best Knapsack Sprayers of 2026**, updated 3 October 2026: covers 5 L, 7 L, 12 L and 16 L formats and compares design/use cases. https://diygarden.co.uk/pest-control/best-knapsack-sprayer
3. Shetland's Garden Tool Box, **UK's best garden sprayers**: consumer-oriented comparison of handheld and backpack sprayers for weed control, fence treatments and larger gardens. https://www.gardentoolbox.co.uk/garden-watering-spraying/garden-sprayers/
4. TreeMarker, **Knapsack and Handheld Sprayers: Buying & Calibration Guide**, 12 October 2026: explains handheld 1.5–8 L vs 15–18 L knapsack formats, pump types, weight and UK professional-use certification boundaries. https://www.treemarker.co.uk/article/knapsack-sprayer-selection-and-calibration

### US
1. Bob Vila, **The Best Pump Sprayers of 2026**, updated 22 April 2026: hands-on product testing across manual, battery-powered, handheld and backpack sprayers, including tank capacity, pressure and nozzle options. https://www.bobvila.com/articles/best-pump-sprayer/
2. OutsideModern, **Best Battery Powered Garden Sprayers: Backpack and Tank**, updated recently in the 2026 research window: compares battery tank and backpack formats using maker pages/manuals, battery platforms, capacity and charging details; it explicitly distinguishes spec research from hands-on testing. https://www.outsidemodern.com/best-battery-powered-garden-sprayer/
3. GardenReview, **The 10 Best Lawn and Garden Sprayers (2026 Guide)**: compares backpack and tow-behind formats, tank capacity, pressure, power source and included batteries. https://gardenreview.us/best-lawn-and-garden-sprayers/
4. Cornell Cooperative Extension, **Berry Production Guide — Sprayer Technology**: technical context on backpack capacity, pressure, nozzle selection, weight and battery-powered alternatives. https://cropandpestguides.cce.cornell.edu/Preview/2025/2025_Berry_Guide_Preview.pdf#page=12

These sources support category relevance and the buyer decision dimensions, not keyword-volume estimates. Third-party comparison prices/ratings were not copied into the candidate records.

## 5. Programme reconciliation after append

- Source index: 7,120 rows across 124 distinct source CSV paths.
- Exact-normalized source unique: 7,113 (UK 3,168; US 3,945); the seven previously dispositioned US excess rows remain unchanged.
- Canonical inventory: 1,000 unique phrases.
- Source/canonical exact overlaps: 7 pre-existing UK overlaps; this batch contributes zero.
- Combined exact-normalized candidate inventory: 7,113 + 1,000 - 7 = **8,106 / 12,527 (64.71%)**.
- Remaining to owner target: **4,421**.

## 6. Safeguards and next action

No canonical inventory rows, historical duplicate decisions, original source records, guide/product catalogue, production/main, Cloudflare, DNS, indexing directives, Amazon links, CI, PRs, merges or deployments were changed. The 241/241 semantic-pair review and 19/19 SERP-proxy review remain closed and were not rerun.

Next: continue with the next uncovered equipment/product family after a complete source-index and canonical-inventory scan. Do not treat these 60 candidates as approved pages or products.
