# SmartPickHub — UK/US Robotic Window Cleaners Batch 01

**Research date:** 9 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Status:** Research-only candidates. No semantic approval, product verification, page QA, or publication approval.

## 1. Cross-layer gap

The complete pre-batch source working index (7,390 rows) and separate canonical inventory (1,000 unique phrases) were searched for dedicated robotic-window-cleaner concepts: window cleaning robot(s), robot window cleaner(s), robotic window cleaner(s), glass-cleaning robot(s), automatic window cleaner(s), and WINBOT.

- Dedicated family hits in source index: **0**.
- Dedicated family hits in canonical inventory: **0**.
- Manual window vacuums and general glass-cleaning tools are distinct products and are not counted as coverage.
- Proposed candidate collisions against the source index: **0**; against canonical: **0**; within batch: **0**.

## 2. Batch

- UK: 30 candidates (`UK-WCR-001..030`).
- US: 30 candidates (`US-WCR-001..030`).
- Total: **60** in `BUYER_INTENT_UK_US_WINDOW_CLEANING_ROBOTS_BATCH_01.csv`.

Coverage dimensions: large/difficult-to-reach glass, conservatories and sunrooms, patio/sliding doors, upstairs/exterior panes, framed vs frameless panes, minimum glass dimensions, edge/corner cleaning, suction and backup battery, safety tether/rope, spray systems, app/remote control, cordless stations, replacement pads/nozzles/cables, and model comparisons.

## 3. Evidence

### UK
1. What Robot?, *Best window-cleaning robots in the UK (2026)*, checked 6 Dec 2026. Product classes and UK models, pane-size and power considerations. https://whatrobot.uk/home/window-cleaning-robots.html
2. Buyer Council, *Best Window Cleaning Robot UK 2026*, updated November 2026. Safety rope, backup hold, pane size, edge performance and limitations. https://www.buyercouncil.com/comparisons/best-window-cleaning-robot.html
3. Test Council, *Best Window Cleaning Robot UK 2026: 9 Tested in a Real House*, updated 29 Sep 2026. Tests on indoor/outdoor and upstairs panes, streaks, tether and pads. https://testcouncil.net/comparisons/best-window-cleaning-robot

### US
1. BestReviews, *Best Robotic Window Cleaners*, updated October 2026. Models and consumer decision features including suction/magnetic attachment, navigation, pads, safety and controls. https://bestreviews.com/home/windows/best-robotic-window-cleaners
2. Robots For That, *Best Window Cleaning Robots 2026*, updated 8 Dec 2026. US-oriented model tracking and purchase factors. https://robotsforthat.com/for/window/
3. Good Housekeeping, *2026 Cleaning Awards*, 17 Feb 2026. Broad current cleaning-appliance context only; not treated as dedicated window-robot testing. https://www.goodhousekeeping.com/what-to-buy/cleaning-products/a69976853/cleaning-awards-2026/

Evidence supports category relevance and decision factors, not volume/CPC/difficulty, full SERP qualification, current prices/stock, ASIN identity, SmartPickHub hands-on testing or publication approval. US-specific evidence is thinner; qualify US candidates separately before promotion.

## 4. Inventory arithmetic and safeguards

Normalization: lowercase; replace non-alphanumeric runs with a single space; trim; exact compare.

- Pre-batch source: 7,390 rows; 7,383 exact-normalized unique (UK 3,288 / US 4,095).
- Canonical inventory: 1,000 unique.
- Live source/canonical exact overlap: **5** (corrected from older snapshots that stated 7).
- Historical source duplicate excess rows: **7**, preserved.
- Before batch programme total: 7,383 + 1,000 - 5 = **8,378**.
- Added 60 unique candidates; after append source 7,450 rows / 7,443 unique (UK 3,318 / US 4,125).
- After batch programme total: 7,443 + 1,000 - 5 = **8,438 / 12,527 (67.37%)**; **4,089 remaining**.
- Semantic review, measured demand, CPC, full SERP validation, model/ASIN verification, page QA and publication approval: **not performed**.

No canonical inventory, historical duplicate decision ledger, production/main, live site, Cloudflare, DNS, indexing, Amazon Associates, CI, PR, merge or deployment modifications. Closed 241/241 semantic-pair and 19/19 SERP-proxy reviews were not rerun.
