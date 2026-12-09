# SmartPickHub — US Leaf Vacuums Batch 01

**Research date:** 9 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Status:** Research-only candidate inventory; no publication or product approval.

## 1. Confirmed cross-layer gap

Reviewed the complete source working index (7,180 rows) and the separate canonical inventory (1,000 phrases), using normalized phrase matching for leaf vacuum, garden vacuum, leaf vac, yard vacuum, blower-vac, vacuum mulcher and vacuum shredder concepts.

- Source index matching phrases: **0**.
- Canonical inventory matching phrases: **2**, both UK umbrella phrases: `best leaf blower vacuum shredder UK` and `best 3 in 1 garden blower vacuum UK`.
- Existing canonical coverage is UK-only. No US leaf-vacuum buyer-task phrase was found in either layer.
- This batch is therefore **US-only**. It does not add more UK variants around the two existing canonical phrases.

## 2. Candidate scope

30 US candidates, IDs `US-LV-001..030`, in `research/BUYER_INTENT_US_LEAF_VACUUMS_BATCH_01.csv`.

Distinct purchase dimensions represented: dedicated vacuum vs blower-vac-mulcher, corded vs battery vs gas, 40V/60V battery classes, walk-behind/wheeled/backpack/handheld formats, yard size, wet/dry leaves, acorns/twigs/pine needles, impeller, mulching ratio, collection-bag capacity, weight/noise, speed control, battery platform and property-maintenance use.

The phrases are candidate-level expressions, not measured-volume keywords. Exact uniqueness does not establish semantic uniqueness or publication readiness.

## 3. Evidence reviewed

### US
1. Good Housekeeping, *5 Best Leaf Vacuums of 2026, Tested by Home Experts*, 25 September 2026. Evaluates more than 20 models; distinguishes corded, battery, dedicated vacuum and blower/vac/mulcher combinations; considers suction, handling, noise and durability. https://www.goodhousekeeping.com/what-to-buy/home-products/g73868801/best-vacuum-for-leaves/
2. Bob Vila, *The Best Leaf Vacuums for Clearing Fall Leaves*, 24 November 2026. Hands-on review of 14 models; includes dedicated cordless vacuum, corded blower-vac-mulcher and walk-behind equipment, with airflow, battery, bag, debris and mulching distinctions. https://www.bobvila.com/reviews/best-leaf-vacuums/
3. Popular Mechanics, *The 6 Best Leaf Vacuums for Leaf Collection, Mulching, and Bagging*, updated 18 November 2026. Compares corded, cordless, gas, small/large-yard and walk-behind choices. https://www.popularmechanics.com/home/lawn-garden/g3133/best-leaf-vacuum/

These references substantiate category and buyer-decision dimensions, not search volume, CPC, keyword difficulty or commercial performance. No current price, rating, SKU or ASIN was copied.

## 4. Exact-normalized QA

Normalization: trim, lowercase, collapse repeated whitespace.
- Candidate phrases: 30.
- Within-batch unique: 30 / 30.
- Collisions against the pre-existing source index: 0.
- Collisions against the canonical inventory: 0.
- Within-batch duplicates: 0.
- Market: US only.
- Source index append: 30 rows.

No semantic-pair review, SERP qualification, product availability check, product/ASIN verification, page QA or publication approval is claimed. The closed 241/241 and 19/19 reviews remain closed and were not rerun.

## 5. Programme count reconciliation

Before this batch: source 7,180 rows / 7,173 exact-normalized unique; canonical inventory 1,000 unique; source/canonical overlaps 7; combined **8,166 / 12,527**.

After this batch: source 7,210 rows; the 30 additions are all new exact-normalized phrases, so source unique becomes 7,203; UK remains 3,198 and US increases from 3,975 to 4,005. Canonical inventory remains 1,000; source/canonical overlaps remain 7. Combined inventory becomes **8,196 / 12,527 (65.43%)**, with **4,331 remaining**.

## 6. Safeguards

No canonical inventory rows, historical duplicate decisions, old source records, guide/product catalogue, production/main, website pages, Cloudflare, DNS, indexing directives, Amazon links, CI, PRs, merges or deployments were changed.
