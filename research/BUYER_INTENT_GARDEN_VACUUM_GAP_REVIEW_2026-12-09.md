# SmartPickHub — Garden Vacuum / Leaf Vacuum Gap Review

**Research date:** 9 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Status:** Gap review only. No candidate phrases, catalogue records, pages, products, production settings or deployments changed.

## 1. Inventories inspected

- Source census: `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv` — 7,180 rows; 7,173 exact-normalized unique phrases; source market split recorded in the handoff (UK 3,198 / US 3,975). The index's market-level parsed counts must be taken from its market column, not inferred from phrase suffixes.
- Canonical inventory: `research/BUYER_INTENT_1000_CANONICAL_INVENTORY.csv` — 1,000 rows / 1,000 exact-normalized unique phrases.
- Historical decisions: `research/BUYER_INTENT_HISTORICAL_DUPLICATE_CANONICAL_DECISIONS_2026-12-06.csv` — 7 decisions.
- Exact duplicate audit: `research/BUYER_INTENT_EXACT_DUPLICATES_2026-12-03.csv` — 14 rows representing the seven known duplicate pairs.
- Existing garden batch files reviewed in the tree: sprayers, hose timers, tillers and lawn mowers. Existing garden shredders and lawn scarifiers are already represented in the programme and must not be repeated.

## 2. Findings

A term-family scan of both exact-normalized phrase inventories found:
- Source index: no phrase matching garden vacuum / garden vac / leaf vacuum / blower vacuum / vacuum mulcher / vacuum shredder.
- Canonical inventory: two phrases: `best leaf blower vacuum shredder uk` and `best 3 in 1 garden blower vacuum uk`.
- Therefore, the whole category is **not** absent. The only defensible candidate gap is US regional coverage and UK sub-intents beyond the two existing UK umbrella phrases; no UK batch should be added until semantic overlap with those two phrases is resolved and any incremental buyer task is clearly distinguished.
- The research tree has no standalone leaf-vacuum/garden-vacuum batch files. This is not proof of semantic absence; use the full indexes, not filename searches alone.

## 3. External evidence reviewed

### UK
- Products Compared, *Leaf vacuum buying guide*, updated October 2026: corded and 40V cordless options; bag capacity, cable, watts and mulch ratio. https://www.productscompared.co.uk/hub/lawn-and-garden-equipment/leaf-vacuum/sub/leaf-vacuum-buying-guide
- DIY Garden, *5 Best Garden Vacuums of 2026*, updated 16 November 2026: garden-vacuum, blower and mulcher combinations, corded/electric, weight, shred capability. https://www.diygarden.co.uk/garden-vacuums/best-garden-vacuums
- The Standard, *Best garden vacuums 2026*, 2026: corded/battery options, collection bag, shredding ratio, noise, weight and wet/dry debris. https://www.standard.co.uk/shopping/esbest/home-garden/household-appliances/best-garden-vacuums-cordless-corded-petrol-b1099174.html

### US
- Good Housekeeping, *5 Best Leaf Vacuums of 2026*, published 25 September 2026: tested leaf-vacuum tools across blow/vacuum modes, mulching, handling, noise and durability. https://www.goodhousekeeping.com/what-to-buy/home-products/g73868801/best-vacuum-for-leaves/
- Popular Mechanics, *The 6 Best Leaf Vacuums of 2026*: corded/cordless, conversion design, CFM, mulching ratio, bag size and runtime. https://www.popularmechanics.com/home/lawn-garden/g3133/best-leaf-vacuum/
- Bob Vila, *The Best Leaf Vacuums, Tested on Leaves, Twigs, and More*, updated in the 2026 research window: dedicated leaf vacuums, blower-vac-mulchers, walk-behind units and use-case distinctions. https://www.bobvila.com/reviews/best-leaf-vacuums/

These sources support category relevance and buyer-decision dimensions, not search-volume or CPC estimates. No product prices, ratings or SKU/ASIN data were copied.

## 4. Scope boundary

Keep leaf/garden vacuums distinct from:
- ordinary leaf blowers that do not vacuum;
- standalone leaf shredders/mulchers;
- garden shredders/chippers for branches;
- household wet/dry shop vacuums;
- robot vacuums.

Potential buyer-task dimensions for a future **US-only** batch: dedicated leaf vacuum vs 3-in-1 blower-vac-mulcher; corded vs cordless; CFM/air speed; mulching ratio; bag capacity; shoulder/backpack/handheld or walk-behind formats; wet leaves and twigs; battery platform/runtime; weight/noise. Only retain phrases that are genuinely distinct after semantic screening.

## 5. Decision and next action

**Do not add a batch in this checkpoint.** The existing canonical inventory already contains two UK phrases, and the current gate requires a semantic incremental-intent assessment before adding near-neighbours. A new US batch may be justified after a phrase-level audit confirms zero US coverage and separates dedicated vacuum tasks from blower/shredder intent.

Candidate inventory counts remain unchanged: **8,166 / 12,527 (65.22%)**, **4,361 remaining**, as recorded in the latest owner handoff. This review does not alter that count.
