# SmartPickHub — UK/US Electric Kettles Batch 01

**Research date:** 9 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Status:** Research-only candidate inventory; no publication or product approval.

## 1. Confirmed cross-layer category gap

Scanned the complete pre-batch source working index (**7,270 rows**) and the separate canonical inventory (**1,000 phrases**) for electric-kettle concepts: electric kettle, cordless kettle, gooseneck kettle, pour-over kettle, variable-temperature kettle, temperature-control kettle and electric tea kettle.

- Relevant source-index category matches: **0**.
- Relevant canonical-inventory category matches: **0**.
- Exact-normalized collisions with this candidate batch: **0** in both layers.
- The isolated hot-water-dispenser record is a different product class and was not treated as electric-kettle coverage.

## 2. Candidate additions

- UK: **30** candidates, IDs `UK-EK-001..030`.
- US: **30** candidates, IDs `US-EK-001..030`.
- Total: **60** candidates in `research/BUYER_INTENT_UK_US_ELECTRIC_KETTLES_BATCH_01.csv`.

Buyer dimensions include standard cordless electric kettles, gooseneck/pour-over control, variable-temperature presets and precision adjustment, fast boiling, capacity and compact formats, energy/power considerations, quietness, hard-water/limescale filtration, removable filters, concealed elements, keep-warm, materials/insulation, easy filling/pouring, accessibility and replaceable elements.

This is an electric-kettle-only batch. It does not include stovetop kettles, hot-water urns, hot-water dispensers, tea-brewing machines or unrelated coffee makers.

## 3. Evidence reviewed

### UK
1. Good Housekeeping UK, **15 best kettles to buy in 2026, tested by experts**, updated 11 September 2026. Large-scale testing covers boiling speed, minimum/maximum fill, pouring comfort, level gauge, weight, noise, temperature control, one-cup use, accessibility and repairable/replaceable elements. https://www.goodhousekeeping.com/uk/product-reviews/electricals/g26060049/best-kettles/
2. Which?, **Best temperature control kettles for 2026: tried and tested**. Explains temperature presets and hold functions, control placement, display/indicator choices and tea-brewing use. https://www.which.co.uk/reviews/kettles/article/best-variable-temperature-kettles-aJcmi9c9hOYp
3. Hoppin Hopper, **The best temperature control kettle in the UK**, updated 3 October 2026. Compares variable-temperature jug kettles and gooseneck models by temperature range, increments, keep-warm and capacity; explicitly discloses when picks are spec-based rather than hands-on tested. https://hoppinhopper.co.uk/best-temperature-control-kettle/

### US
1. Bon Appétit, **The Best Electric Kettles for Pour-Over Coffee, Loose-Leaf Tea, and Just Boiling Water**, 6 October 2026. Reports testing/retesting 27 kettles and distinguishes standard-spout vs gooseneck, variable temperature, keep-warm, compact gooseneck and everyday boiling. https://www.bonappetit.com/story/best-electric-kettles
2. Tom's Guide, **The best electric kettles in 2026**. Comparison dimensions include boiling speed, temperature control, capacity, noise, heat retention, usability, safety and value. https://www.tomsguide.com/best-picks/the-best-electric-kettles
3. Food Network, **5 Best Electric Kettles and Tea Kettles 2026 Reviewed**, updated 5 February 2026. Covers cordless, gooseneck, variable-temperature, capacity, pour comfort, handle heat, cleaning and auto shut-off. https://www.foodnetwork.com/how-to/packages/shopping/product-reviews/best-kettles
4. The Counter Lab, **Best Electric Kettles in 2026: Picks Compared on Specs**. Distinguishes standard, variable-temperature and gooseneck designs and discusses capacity, keep-warm, safety, materials and precision pouring. https://thecounterlab.com/guides/best-electric-kettles/

These sources support current category relevance and the buyer decision dimensions only. They do not establish search volume, CPC, keyword difficulty or conversion performance. No product prices, ratings, ASINs or model identifiers were copied into candidate records.

## 4. Exact-normalized QA

Normalization: trim, lowercase and collapse repeated whitespace.

- Candidates: **60**.
- Within-batch unique: **60 / 60**.
- Collisions against prior source index: **0**.
- Collisions against canonical inventory: **0**.
- Within-batch duplicates: **0**.
- Relevant pre-existing electric-kettle phrase-family records in either inventory: **0**.

This is exact-text/category-gap screening only. It is not semantic-pair approval, measured-volume research, full SERP qualification, product/model/SKU/ASIN verification, page QA or publication approval. Closed 241/241 semantic-pair and 19/19 SERP-proxy reviews were not rerun.

## 5. Programme reconciliation

Before this batch:
- Source index: **7,270 rows**, **7,263 exact-normalized unique** (UK 3,228; US 4,035).
- Canonical inventory: **1,000 unique**.
- Source/canonical exact overlaps: **7**, all pre-existing UK overlaps.
- Combined inventory: **8,256 / 12,527 (65.91%)**; **4,271 remaining**.

After appending 60 collision-free phrases:
- Source index: **7,330 rows**.
- Source exact-normalized unique: **7,323** (UK **3,258**; US **4,065**); the seven historic duplicate rows remain unchanged.
- Canonical inventory remains **1,000 unique**; seven source/canonical overlaps remain unchanged.
- Combined: **7,323 + 1,000 - 7 = 8,316 / 12,527 (66.38%)**.
- Remaining: **4,211**.

## 6. Safeguards

No canonical inventory rows, historical duplicate decisions, old source records, guide/product catalogue, production/main, website pages, Cloudflare, DNS, indexing directives, Amazon links, CI, PRs, merges or deployments were changed.
