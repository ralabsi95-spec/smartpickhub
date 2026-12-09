# SmartPickHub — UK/US Garden Hose Timers Batch 01

**Research date:** 9 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Status:** Research-only candidate inventory. No guides, products, affiliate destinations, images, production settings or deployments changed.

## 1. Gap confirmation and scope

A full exact-normalized scan of the post-sprayer source working index (7,120 rows) and the separate 1,000-row canonical inventory found no garden hose timer, tap timer, hose-end water timer, sprinkler timer or automatic garden watering timer buyer-task phrases. Existing “hose reel” substring hits are pressure-washer equipment phrases, not garden watering timers. The current inventory also has no prior garden watering timer batch.

This batch is deliberately limited to consumer hose-end / outdoor-tap watering timers and closely related programmable controls. It does not combine hose reels, garden hoses, standalone sprinklers, or wired multi-zone irrigation controllers into the same candidate cluster. UK language includes “tap timer” and “tap computer”; US language includes “outdoor faucet timer”. Features cover single/dual outlets, zones, digital/mechanical/smart controls, Wi-Fi/Bluetooth, battery/solar power, schedules, rain delay, manual override, flow metering and use with drip/soaker hoses.

## 2. Candidate additions

- UK: 30 candidates, IDs `UK-GHT-001..030`, file `research/BUYER_INTENT_UK_GARDEN_HOSE_TIMERS_BATCH_01.csv`.
- US: 30 candidates, IDs `US-GHT-001..030`, file `research/BUYER_INTENT_US_GARDEN_HOSE_TIMERS_BATCH_01.csv`.
- Total: 60 candidate phrases.

## 3. Exact-normalized QA

Normalization: trim, lowercase, collapse repeated whitespace.
- Prior source-index rows checked: 7,120.
- Canonical inventory rows checked: 1,000.
- Within-batch unique phrases: 60 / 60.
- Collisions against prior source index: 0.
- Collisions against canonical inventory: 0.
- Within-batch duplicates: 0.
- Source working index append: 60 rows.

This is exact-text uniqueness only, not proof of measured search demand, CPC, difficulty, semantic uniqueness across SERPs, conversion performance, product availability or publication readiness.

## 4. Evidence reviewed

### UK
1. GardenScout, **The Best Automatic Watering Timers and Tap Computers**, updated 15 September 2026: compares battery, dual-outlet and connected tap timers, including Bluetooth, app control, solar power and multi-outlet use. https://gardenscout.uk/articles/the-best-automatic-watering-timers-and-tap-computers.html
2. Formby Gardener, **Best Sprinkler Timer UK (2026 Buyer's Guide)**: compares single-outlet, two-outlet and Wi-Fi sprinkler/tap timers for UK garden systems. https://www.formbygardener.co.uk/best-sprinkler-timer-uk/
3. SmartHomeUK, **Best Smart Sprinkler Controllers UK 2026**, updated 29 July 2026: distinguishes simple smart tap timers from wired multi-zone controllers and documents UK fitting/compatibility considerations. https://www.smarthomeuk.co.uk/best-smart-sprinkler-controllers-uk-2026/

### US
1. HGTV, **6 Best Hose Timers of 2026, Tested and Reviewed**, updated 12 March 2026: tested hose timers for lawn and garden watering, comparing single/multi-zone, digital, solar, smart and voice-control features. https://www.hgtv.com/shopping/product-reviews/best-garden-hose-timers
2. She Gardens, **Best Garden Hose Timers: 7 Dial, Digital and Smart Picks**, updated 2 December 2026: compares manual, dual-outlet, app-connected and multi-zone hose timers. https://shegardens.com/guides/best-garden-hose-timer/
3. Drip Depot, **Hose-End Irrigation Timer Buying Guide**, updated 17 March 2026: explains the difference between hose-end timers connected to an outdoor spigot and wired irrigation controllers connected to zone valves. https://help.dripdepot.com/support/solutions/articles/11000101489-hose-end-water-timer-buying-guide

These sources support category relevance and distinct equipment tasks, not keyword-volume estimates. Product prices, ratings and current availability were not copied into candidate records.

## 5. Programme reconciliation after append

- Source index: 7,180 rows across 126 distinct source CSV paths.
- Exact-normalized source unique: 7,173 (UK 3,198; US 3,975); the seven previously dispositioned US excess rows remain unchanged.
- Canonical inventory: 1,000 unique phrases.
- Source/canonical exact overlaps: 7 pre-existing UK overlaps; this batch contributes zero.
- Combined exact-normalized candidate inventory: 7,173 + 1,000 - 7 = **8,166 / 12,527 (65.22%)**.
- Remaining to owner target: **4,361**.

## 6. Safeguards and next action

No canonical inventory rows, historical duplicate decisions, original source records, guide/product catalogue, production/main, Cloudflare, DNS, indexing directives, Amazon links, CI, PRs, merges or deployments were changed. The 241/241 semantic-pair review and 19/19 SERP-proxy review remain closed and were not rerun.

Next: continue category-gap discovery against both complete inventories; keep hose-end timers distinct from wired irrigation controllers and do not treat these candidates as approved pages/products.
