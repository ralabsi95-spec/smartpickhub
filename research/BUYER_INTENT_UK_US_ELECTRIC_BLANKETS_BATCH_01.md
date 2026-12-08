# UK/US Electric Blankets and Heated Throws — Buyer-Intent Batch 01

**Date:** 8 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**New records:** 60 exact-normalized candidates  
**Markets:** UK 30; US 30  
**Status:** research candidates only; not approved pages or product records

## Scope and files

| Market | Family | Records | IDs | Source CSV |
|---|---|---:|---|---|
| UK | Electric blankets, underblankets and heated throws | 30 | UK-EB-001–030 | `BUYER_INTENT_UK_ELECTRIC_BLANKETS_BATCH_01.csv` |
| US | Heated blankets, throws and heated mattress pads | 30 | US-HB-001–030 | `BUYER_INTENT_US_HEATED_BLANKETS_BATCH_01.csv` |

## Coverage-gap rationale

The active source index (**6,760 rows**) and separate canonical inventory (**1,000 phrases**) contained no electric-blanket, heated-throw or heated-mattress-pad phrase family. The category is therefore a genuine uncovered consumer-appliance/bedding purchase family in both markets, not a phrase expansion of existing dehumidifier, portable-heating or air-quality records.

The phrase design preserves regional vocabulary: UK underblanket, heated mattress protector and heated duvet terminology; US heated blanket, heated throw and heated mattress pad terminology.

## Evidence reviewed

**United Kingdom**
- Good Housekeeping UK, *The best electric blankets and heated throws to keep you warm for less, tested by experts*, updated 6 October 2026. It distinguishes underblankets from throws and evaluates heat distribution, temperature stability, energy use, dual controls, washability and timers. https://www.goodhousekeeping.com/uk/product-reviews/house-garden/g37999803/best-electric-blankets/
- Ideal Home, *The 6 best electric blankets and heated throws I've tested*, updated 4 September 2026. Covers underblankets, mattress protectors, heated throws, dual controls and comfort/use-case differences. https://www.idealhome.co.uk/buying-guide-reviews/best-electric-blankets-195197
- Which?, *Best heated throws 2027*, published 30 November 2026. Describes test dimensions including heating speed/evenness, running cost, comfort, power-cord length and electrical safety. https://www.which.co.uk/reviews/mattresses/article/best-heated-throws-aMEGw3P8aGCe

**United States**
- Good Housekeeping, *3 Best Heated Blankets, Tested by Bedding Experts*, published 29 October 2026. Covers heating performance, heat distribution, washability, sizes, timer settings and dual controls. https://www.goodhousekeeping.com/what-to-buy/mattresses-sleep-products/g74233477/best-heated-blanket/
- Consumer Reports, *5 Best Heated Mattress Pads of 2026, Lab-Tested and Reviewed*, published 1 December 2026. Covers mattress fit/pocket depth, temperature settings, dual-zone controls, preheating, timers and safety. https://www.consumerreports.org/home-garden/heated-mattress-pads/best-heated-mattress-pads-a2623506298/
- Sleep Foundation, *Best Electric Blankets of 2026*, updated 1 December 2026. Reviews blanket types, sizes, controller options and auto shut-off features. https://www.sleepfoundation.org/best-bedding/best-electric-blanket

## Exact-normalized screening

Normalization: Unicode NFKC, lowercase, curly-apostrophe normalization, ampersand expansion to “and”, punctuation removal and whitespace collapse.

- Prior source index: **6,760 rows**.
- Separate canonical inventory: **1,000 phrases**.
- Proposed new records: **60** (UK 30; US 30).
- Collisions against prior source index: **0**.
- Collisions against canonical inventory: **0**.
- Within-batch duplicates: **0**.
- Accepted additions: **60**.

Exact-text uniqueness does not establish semantic uniqueness, search demand, CPC, difficulty, SERP separation, current product availability or page suitability.

## Candidate status and safeguards

All 60 records remain candidates only. Do not create one page per phrase. Later qualification must separate underblankets/mattress protectors from sofa throws and distinguish UK/US naming, bed sizing, electrical specifications, control systems and market availability. Avoid unsupported claims about medical benefits, energy savings or safety; verify manufacturer instructions and certifications before making product-level claims.

No existing phrase, source ID or prior CSV was deleted or rewritten. No products, guides, pages, affiliate links, ASINs, production files, Cloudflare settings, deployment, DNS, indexing, CI, Actions, PR or merge state was changed.

## Reconciled inventory after this batch

- Source index: **6,820 rows** across **114 source CSV paths**.
- Exact-normalized source unique: **6,813** (UK **3,018**, US **3,795**); seven known excess US duplicate rows remain governed by the existing duplicate-decision ledger.
- Separate canonical inventory: **1,000** unique UK-context phrases, zero exact overlap.
- Combined programme candidate inventory: **7,813 / 12,527 (62.40%)**; **4,714 remaining**.
- Net new additions in this batch: **60** (UK 30; US 30).

## Next action

Continue with another genuinely uncovered family confirmed against both source layers. Preserve the separation between candidate inventory, semantic/SERP-qualified intent clusters, verified product records, page readiness and publication approval.
