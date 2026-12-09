# SmartPickHub — UK/US Food Dehydrators Batch 01

**Research date:** 9 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Status:** Research-only candidate inventory; no publication, product, or semantic approval.

## 1. Confirmed cross-layer category gap

Scanned the complete pre-batch source working index (**7,330 rows**) and the separate canonical inventory (**1,000 phrases**) for the dedicated food-dehydrator product family, including food dehydrator, food dryer, dehydrator machine, tray/cabinet/stackable dehydrator and use-case modifiers.

- Relevant dedicated food-dehydrator source-index phrase-family matches: **0**.
- Relevant canonical-inventory phrase-family matches: **0**.
- Exact-normalized collisions between the 60 proposed candidates and the complete source index plus canonical inventory: **0**.
- Within-batch exact-normalized duplicates: **0**.
- Adjacent terms such as oven/dehydration modes or food-preservation concepts are not being treated as dedicated food-dehydrator coverage unless the phrase clearly targets the appliance.

## 2. Candidate additions

- UK: **30** candidates, IDs `UK-FD-001..030`.
- US: **30** candidates, IDs `US-FD-001..030`.
- Total: **60** candidates in `research/BUYER_INTENT_UK_US_FOOD_DEHYDRATORS_BATCH_01.csv`.

Buyer dimensions include fruit, vegetables, herbs, mushrooms, beef jerky, fruit leather, home preservation and garden harvest; stainless-steel trays; rear-fan/horizontal airflow; digital and adjustable temperature; timers and automatic shutoff; tray count and capacity; compact, stackable and cabinet formats; noise, energy use, cleaning, overnight operation, pet treats and fruit-roll sheets.

This is an appliance-specific candidate batch. It excludes freeze dryers, ovens, air fryers with dehydrating modes, commercial-scale drying equipment and food-preservation advice that does not target purchase of a food dehydrator.

## 3. Evidence reviewed

### UK
1. Prepared Britain, **Best dehydrators & freeze dryers for preserving food (2026)**, updated 9 December 2026. Current UK-focused comparison of home hot-air dehydrators and freeze dryers, with a clear distinction between the product types and model format/capacity considerations. https://www.preparedbritain.co.uk/kit/dehydrators-freeze-dryers
2. Testix, **Best Food Dehydrator 2026: UK Models for Fruit, Jerky & More**, published/updated in 2026. Compares UK-market models and dimensions including tray capacity, temperature control, cleaning, noise and energy efficiency. https://testix.co.uk/test/best-food-dehydrators
3. Aosom UK, **How to Choose a Food Dehydrator: 2026 Buying Guide**, updated 17 August 2026. UK buying considerations include capacity, wattage, stainless-steel trays, temperature range, timers, noise, storage and safety features. https://www.aosom.co.uk/blog-how-to-choose-a-food-dehydrator.html
4. Kitchen Gear UK, **Best Food Dehydrators UK**, updated 24 November 2026. Compares stackable and cabinet formats, tray area, airflow, temperature range, timer and intended household use; explicitly states the guide is spec-based rather than hands-on testing. https://kitchengearuk.co.uk/best-food-dehydrators-uk/

### US
1. Food Network, **6 Best Food Dehydrators of 2026, Tested and Reviewed**, updated 3 February 2026. Describes testing fruit leather and jerky and compares current consumer models and use cases. https://www.foodnetwork.com/how-to/packages/shopping/product-reviews/best-food-dehydrators
2. Good Housekeeping, **The 5 Best Food Dehydrators of 2025, Tested and Reviewed**, updated 27 December 2025. Lab-tested models; buyer dimensions include tray count, temperature range, programmable timer, noise, footprint, materials and ease of use. https://www.goodhousekeeping.com/what-to-buy/g30200878/best-food-dehydrator/
3. WIRED, **The Best Food Dehydrators for Self-Sufficient Kitchens (2026)**. Hands-on comparison of dehydrators for jerky, produce and fruit leather, discussing tray space, airflow, temperature range, timer, noise, storage and cleaning. https://www.wired.com/story/best-food-dehydrators-for-stocking-a-smarter-pantry/
4. Consumer Reports, **Best Food Dehydrators**, published 28 March 2025. Independent testing context for fruit leather, beef jerky and herbs; used as supporting background rather than as the sole current-market evidence. https://www.consumerreports.org/appliances/best-food-dehydrators-a1130404522/

The sources support category relevance and the buyer decision dimensions only. They do not establish keyword search volume, CPC, ranking difficulty, product availability, current prices, ASINs, hands-on testing by SmartPickHub or publication readiness.

## 4. Exact-normalized QA and inventory effect

Normalization rule: lowercase, convert non-alphanumeric runs to a single space, trim, then compare exact normalized strings.

- Candidate rows: **60**.
- UK / US: **30 / 30**.
- Unique within batch: **60/60**.
- Exact collisions with pre-batch source index: **0**.
- Exact collisions with canonical inventory: **0**.
- Semantic approval / SERP qualification / demand metrics / product verification / page QA: **not performed**.

Post-addition accounting, assuming the append commit is confirmed:
- Source index rows: **7,390**.
- Source exact-normalized unique: **7,383** (UK **3,288**, US **4,095**).
- Canonical inventory: **1,000**, unchanged.
- Historical source/canonical exact overlaps: **7**, unchanged.
- Combined unique programme inventory: **8,376 / 12,527 (66.86%)**.
- Remaining to target: **4,151**.

The seven historical source/canonical overlaps and seven historical duplicate rows in the source are preserved; this batch introduces none.

## 5. Scope and protection

Research-only changes on `research/buyer-intent-1000-batch-01`. No changes to the canonical 1,000 inventory, historical duplicate decision ledger, closed QA reviews, production/main, live website, Cloudflare, DNS, Amazon Associates, CI configuration, pull requests, merges or deployments. Do not rerun closed 241/241 semantic-pair or 19/19 SERP-proxy reviews.

## 6. Next handoff

Continue gap discovery from the complete updated source index and canonical inventory. Do not repeat food dehydrators, electric kettles, vacuum sealers, leaf vacuums, garden sprayers or garden hose timers. Candidate categories must pass the same full cross-layer gap and exact-normalized collision gate before any new batch is created. Treat every phrase here as a research candidate, not a publishable or semantically approved keyword.
