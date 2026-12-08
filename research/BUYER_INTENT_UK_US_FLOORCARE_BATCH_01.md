# UK/US Floorcare Buyer-Intent Candidates — Batch 01

**Date:** 8 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**New records:** 120 exact-normalized candidates  
**Markets:** UK 60; US 60  
**Status:** research candidates only; not approved pages or product records

## Scope and files

| Market | Family | Records | IDs | Source CSV |
|---|---|---:|---|---|
| UK | Robot vacuum cleaners | 30 | UK-RV-001–030 | `BUYER_INTENT_UK_ROBOT_VACUUMS_BATCH_01.csv` |
| UK | Carpet and spot cleaners | 15 | UK-CC-001–015 | `BUYER_INTENT_UK_CARPET_CLEANERS_BATCH_01.csv` |
| UK | Hard-floor washers | 15 | UK-HF-001–015 | `BUYER_INTENT_UK_HARD_FLOOR_WASHERS_BATCH_01.csv` |
| US | Robot vacuums | 30 | US-RV-001–030 | `BUYER_INTENT_US_ROBOT_VACUUMS_BATCH_01.csv` |
| US | Carpet and upholstery cleaners | 15 | US-CC-001–015 | `BUYER_INTENT_US_CARPET_CLEANERS_BATCH_01.csv` |
| US | Hard-floor washers | 15 | US-HF-001–015 | `BUYER_INTENT_US_HARD_FLOOR_WASHERS_BATCH_01.csv` |

## Gap rationale

A focused scan of the active source census found no existing robot-vacuum, carpet-cleaner, floor-washer or wet/dry floor-cleaner buyer-intent clusters in the 6,640-row index. The prior ventilation and appliance additions were preserved; this batch addresses an absent floorcare category rather than repeating the completed ventilation work.

## Coverage design

- Robot vacuums: pet hair, floor types, apartment/large home, mapping, obstacle avoidance, mop docks, self-emptying, low clearance, carpet detection, smart-home compatibility and replacement consumables.
- Carpet/spot cleaners: pets, stairs, upholstery, vehicle interiors, stain and odour tasks, wool/synthetic carpets, portability, tank design and maintainability.
- Hard-floor washers: hardwood, tile, laminate, LVT/vinyl, cordless operation, edge cleaning, self-cleaning rollers, solution dosing and replacement parts.

## Evidence reviewed

**United Kingdom**
- Which?, *Best robot vacuum cleaners 2026*, updated 19 November 2026; its test coverage includes suction, pet hair, obstacle handling, floor coverage, corners, noise and mopping. https://www.which.co.uk/reviews/robot-vacuum-cleaners/article/how-to-buy-the-best-robot-vacuum-cleaner-aD8i64c224SY
- Good Housekeeping UK, *12 best robot vacuum cleaners for spotless floors, tested by experts*, updated 1 December 2026; testing discusses carpet/hard-floor pickup, pet hair, navigation, mopping, apps and controls. https://www.goodhousekeeping.com/uk/product-reviews/electricals/g685181/best-robot-vacuum-cleaners/
- Homes & Gardens, *The 8 Best Robot Vacuums for Carpets, Hard Floors, Mopping and Pet Hair*, updated 23 November 2026 with further December testing updates; evaluates navigation, cleaning, reliability and maintenance. https://www.homesandgardens.com/buying-guides/best-robot-vacuums

**United States**
- Consumer Reports, *Buying Guide 2026 — Vacuums*, published 2025/2026 edition; compares robotic, upright and canister vacuums and describes carpet, bare-floor, pet-hair, navigation, reliability and usability considerations. https://scplva-media.s3.amazonaws.com/20251230141812/Consumer_Reports_Buying_Guide_2026.pdf
- Vacuum Wars, *Best Robot Vacuum of 2026*, updated 2 December 2026; its comparative test dimensions include carpet deep-cleaning, hard floors, pet hair, hair tangles, navigation, obstacle avoidance and mopping. https://vacuumwars.com/vacuum-wars-best-robot-vacuums/

## Exact-normalized screening

Normalization: Unicode NFKC, lowercase, curly-apostrophe normalization, ampersand expansion to “and”, punctuation removal and whitespace collapse.

- Prior working source index: 6,640 rows.
- Separate canonical inventory: 1,000 phrases.
- New candidates: 120.
- Collisions against prior source index: **0**.
- Collisions against canonical inventory: **0**.
- Within-batch duplicates: **0**.

Exact deduplication does not prove semantic uniqueness, search demand, CPC, difficulty, SERP separation, product availability, or page suitability.

## Candidate status and safeguards

All 120 records remain candidates only. Do not create one page per phrase. Later qualification must cluster by distinct buyer task, compare country-specific SERPs, verify product availability and identifiers, and decide whether each cluster belongs in a guide, guide section, filter or separate page. Do not make claims of hands-on product testing based on this keyword research.

No existing source row or ID was deleted or rewritten. The prior UK domestic ventilation batch, 241/241 semantic-pair review and 19/19 SERP-proxy review remain closed. No guides, products, production files, deployment, Cloudflare, DNS, indexing, CI, Actions, PR or merge state was changed.

## Reconciled inventory after this batch

- Source index: **6,760 rows** across **112 source CSV paths**.
- Exact-normalized source unique: **6,753** (UK **2,988**, US **3,765**); seven known duplicate excess rows remain governed by the existing decision ledger.
- Separate canonical inventory: **1,000** unique UK-context phrases, zero exact overlap.
- Combined programme candidate inventory: **7,753 / 12,527 (61.89%)**; **4,774 remaining**.

## Next action

Continue from actual uncovered buyer-task clusters in the source census, not just broad product labels. Prioritize categories absent in one market, then complete country-specific SERP and semantic qualification. Keep candidate totals separate from validated clusters and publication approvals.
