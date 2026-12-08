# Steam Irons & Ironing Systems — Cross-Market Gap Review

**Date:** 8 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Status:** provisional source-index gap; not an approved phrase batch, guide or product set

## 1. Scope checked

Re-fetched and parsed the active working source index:

`research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv`

At the time of review it contained 6,940 rows across 118 source CSV paths. The following exact-normalized phrase-family probes returned zero matches:

- steam iron
- steam generator iron
- ironing board
- ironing system
- clothes iron
- steam press
- rotary iron
- pressing station

The index contains 27 garment-steamer phrase hits. Garment steamers are an adjacent but distinct buyer task and must not be treated as steam irons or merged automatically.

## 2. Market evidence

### United Kingdom
- Good Housekeeping UK, “11 best steam irons to smooth creases fast, tried and tested”, updated 6 October 2026. Its comparison separates cordless, traditional, budget and lightweight steam irons, and evaluates tank capacity, steam output, limescale control, weight and usability: https://www.goodhousekeeping.com/uk/product-reviews/house-garden/g689767/best-steam-irons/
- Which?, “Best steam irons 2026: our expert picks for crease-free clothes”, dated 31 August 2026. It separately discusses regular steam irons, cordless irons and steam-generator irons, with performance, steam output, limescale resistance, soleplate durability and ease-of-use criteria: https://www.which.co.uk/reviews/steam-irons/article/how-to-buy-the-best-steam-iron-aNerF5q8l41F
- The Independent, “The best steam irons 2026, tested by an expert”, updated 2026. It compares standard, cordless and generator products and buyer trade-offs: https://www.independent.co.uk/extras/indybest/house-garden/household-appliances/best-steam-iron-b2088972.html

### United States
- Good Housekeeping, “The Best Irons for Clothes of 2026, According to Testing”, updated 27 May 2026. Its lab review compares conventional steam irons and cordless irons using wrinkle removal, steam output, heat-up time, weight, ease of use and safety: https://www.goodhousekeeping.com/what-to-buy/g1991/best-irons-0409/
- TechGearLab, “The Best Clothing Irons of 2026”, updated 23 March 2026. It reports tests of 14 clothing irons, including soleplate temperature, steam output and glide: https://www.techgearlab.com/topics/electronics/best-clothes-iron
- Consumer Reports maintains a steam-iron buying guide and ratings catalogue, although its page states that it is not currently testing steam irons: https://www.consumerreports.org/appliances/steam-irons/

These sources support that the category has active comparison/review coverage in both markets. They do not establish search volume, CPC, keyword difficulty, current stock, or any product's suitability.

## 3. Candidate intent boundaries for a future batch

If the canonical check confirms a genuine gap, potential intent dimensions to evaluate include:
- conventional corded steam irons;
- cordless steam irons;
- steam-generator irons / steam stations;
- travel irons only if their SERPs and buyer task are distinct;
- soleplate material, steam output, water-tank capacity, anti-calc/descaling, auto shut-off, heat-up time, weight, cord storage and fabric-setting comparisons.

Do not automatically create separate pages for each feature or product type. SERP overlap and the 241/241 closed semantic review must be respected; this is new candidate research, not a reason to reopen completed reviews.

## 4. Blocking verification gate

The path and format of the separate 1,000-phrase canonical inventory and its duplicate-decision ledger are not identified in the current handoff. Therefore the zero-match finding above applies **only to the 6,940-row source working index**. It is not proof of zero coverage across both inventory layers.

**Do not generate, import or append a steam-iron phrase batch until the canonical 1,000-phrase inventory and duplicate-decision ledger are located and checked using the established normalization.**

## 5. Non-actions

No candidate CSV, source-index row, canonical record, product, ASIN, price, rating, guide, page, publication state, production/main, Cloudflare, DNS, Amazon destination, indexing directive, PR, merge, CI run or deployment was changed by this review.
