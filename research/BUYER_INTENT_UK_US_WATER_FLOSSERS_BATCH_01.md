# UK/US Water Flosser Buyer-Intent Candidates — Batch 01

**Date:** 8 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**New records:** 60 exact-normalized candidates  
**Markets:** UK 30; US 30  
**Status:** research candidates only; not approved pages, dental advice or product records

## Files and coverage

| Market | Records | IDs | Source CSV |
|---|---:|---|---|
| UK | 30 | UK-WF-001–030 | `BUYER_INTENT_UK_WATER_FLOSSERS_BATCH_01.csv` |
| US | 30 | US-WF-001–030 | `BUYER_INTENT_US_WATER_FLOSSERS_BATCH_01.csv` |

The set covers cordless versus countertop devices, travel, tank/reservoir capacity, pressure settings, nozzles/tips, charging, battery, family use and replacement parts. It treats water flossers as a distinct product class from electric toothbrushes; later SERP checks must verify that this is also how each market's results separate the intent.

## Evidence and gap rationale

The active source census and separate canonical inventory had no exact-normalized water-flosser/oral-irrigator phrase family when checked. The electric-toothbrush records are related oral-care devices but target a different buyer task and are not duplicates of water-flosser searches.

**UK sources**
- Which?, *Best water flossers 2026: tried and tested for healthier teeth*, 10 August 2026. Covers corded/countertop and cordless products, cleaning time, battery life, ease of control, reservoir capacity, tips and replacement heads. https://www.which.co.uk/reviews/electric-toothbrushes/article/best-water-flossers-and-waterpik-flossers-2023-agKuC6E0DJf1
- Electric Teeth, *Best water flosser 2026*, 8 April 2026. Covers countertop versus cordless, travel, tank size, pressure modes, nozzle rotation, grip, charge and run time. https://www.electricteeth.com/uk/best-water-flosser/
- The Independent, *Best water flossers 2026, tried and tested*. Includes cordless and countertop formats, tank capacity, pressure settings, charging and included tips. https://www.independent.co.uk/tech/best-water-flosser-b2962204.html

**US sources**
- Consumer Reports, *5 Best Water Flossers of 2026, Lab-Tested and Reviewed*, updated 1 January 2026. Its evaluation covers capacity, ease of use, noise, charging, refill convenience, cleaning modes and nozzle tips. https://www.consumerreports.org/health/water-flossers/best-water-flossers-a2024213010/
- Forbes Vetted, *The Best Water Flossers For A Deep Clean, Tested By Our Editors*, 30 November 2026. Covers cordless, travel and countertop designs with hands-on testing. https://www.forbes.com/sites/forbes-personal-shopper/article/best-water-flosser/
- Good Housekeeping, *8 Best Water Flossers, According to Our Beauty Lab Testing*. Reports laboratory evaluation of 12 devices and practical selection dimensions. https://www.goodhousekeeping.com/what-to-buy/g30689822/best-water-flossers/

These sources establish category and product-choice dimensions only. They do not provide keyword volume, CPC, difficulty, guaranteed dental outcomes or verified current retailer inventory.

## Exact-normalized screening

Normalization: Unicode NFKC, lowercase, curly-apostrophe normalization, ampersand expansion to “and”, punctuation removal and whitespace collapse.

- Prior source census: **6,880 rows**.
- Separate canonical inventory: **1,000 phrases**.
- Proposed candidates: **60** (UK 30; US 30).
- Exact collisions with prior source census: **0**.
- Exact collisions with canonical inventory: **0**.
- Within-batch duplicates: **0**.
- Accepted additions: **60**.

Exact-text uniqueness does not establish semantic uniqueness or separate page intent.

## Candidate-only safeguards and next qualification

All records remain candidates. Do not create one page per phrase. The next stage must compare UK and US SERPs and merge only where buyer task and ranking results align. Separate countertop and cordless devices only if SERPs show a meaningful split. Verify tank capacity, pressure ranges, charging connector, nozzle compatibility and replacement-tip availability against manufacturer sources before product mapping. Avoid claims that a device treats gum disease or replaces dental advice; Consumer Reports notes that comparative scientific evidence against traditional floss is not conclusive.

No existing source record was deleted or rewritten. No products/ASINs, prices, ratings, Amazon links, guides, pages, production settings, Cloudflare, DNS, indexing directives, deployment, CI, Actions, PR or merge state was changed.

## Reconciled inventory after this batch

- Source index: **6,940 rows**, **118 distinct source CSV paths**.
- Exact-normalized source unique: **6,933** (UK **3,078**, US **3,855**); seven known excess US duplicate rows remain excluded by the source duplicate-decision ledger.
- Canonical inventory: **1,000 unique phrases**, with **7 pre-existing exact overlaps** against source census (all UK, unrelated to this batch).
- Combined programme candidate inventory after cross-layer deduplication: **7,926 / 12,527 (63.27%)**; **4,601 remaining**.
- Net new additions: **60** (UK 30; US 30).

## Next action

Continue with another uncovered family confirmed against both source layers. Keep candidate inventory distinct from semantic/SERP-qualified clusters, verified product records, page readiness and publication approval.
