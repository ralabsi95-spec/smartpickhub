# UK/US Electric Toothbrush Buyer-Intent Candidates — Batch 01

**Date:** 8 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**New records:** 60 exact-normalized candidates  
**Markets:** UK 30; US 30  
**Status:** research candidates only; not approved pages, health advice or product records

## Files and coverage

| Market | Records | IDs | Source CSV |
|---|---:|---|---|
| UK | 30 | UK-ET-001–030 | `BUYER_INTENT_UK_ELECTRIC_TOOTHBRUSHES_BATCH_01.csv` |
| US | 30 | US-ET-001–030 | `BUYER_INTENT_US_ELECTRIC_TOOTHBRUSHES_BATCH_01.csv` |

The phrase set covers sonic and oscillating/rotating formats, rechargeable power, budget/premium selection, pressure feedback, timers/pacing, travel and charging, children/teens, braces/retainers, replacement-head costs and comparisons. These are commercial research angles, not assertions that a feature produces a clinical outcome.

## Evidence and market rationale

The active source census (**6,880 rows**) and separate canonical inventory (**1,000 phrases**) contained no electric-toothbrush, sonic-toothbrush or water-flosser phrase family. A full cross-layer reconciliation found **7 pre-existing exact overlaps** between the source census and canonical inventory, all in older UK sewing-machine/microwave records; none belong to this new toothbrush batch. This category is distinct from the existing electric-shaver inventory.

**UK sources**
- The Independent, *8 best electric toothbrushes for a deeper clean, tried and tested*, 19 August 2026; discusses sonic and oscillating formats, sensitive-teeth picks, budget choices and expert input. https://www.independent.co.uk/extras/indybest/gadgets-tech/best-electric-toothbrush-uk-b3034965.html
- Expert Reviews, *Best electric toothbrushes 2026*, updated 19 November 2026; reports testing of sonic and rotary models, battery life, cleaning performance and smart-feature usefulness. https://www.expertreviews.co.uk/beauty-wellness/dental-care/best-electric-toothbrush
- Good Housekeeping UK, *The best electric toothbrushes 2026*; compares brush action, pressure sensors, timers, cleaning modes, battery and included accessories. https://www.goodhousekeeping.com/uk/product-reviews/fashion-and-beauty/g29032571/top-electric-toothbrushes/

**US sources**
- Consumer Reports, *7 Best Electric Toothbrushes of 2026, Lab-Tested and Reviewed*, updated 15 September 2026; testing includes cleaning performance, ease of use, battery/charging, noise, timer and pressure sensor. https://www.consumerreports.org/health/toothbrushes/best-electric-toothbrushes-of-the-year-a1997780829/
- Good Housekeeping, *11 Best Electric Toothbrushes for a Deeper, Brighter Clean*, updated 30 October 2026; compares rechargeable and battery-powered devices, timers, pressure sensors, connectivity and cleaning modes. https://www.goodhousekeeping.com/what-to-buy/g28818208/best-electric-toothbrush/
- WIRED, *5 Best Electric Toothbrushes (2026)*, updated August 2026; covers sonic and oscillating brushes, budget choices, pressure feedback, travel and extended use testing. https://www.wired.com/story/the-best-electric-toothbrush-for-healthier-teeth-and-gums/

Sources are used to identify product-choice dimensions and market vocabulary only. No source is treated as proof of search volume, CPC, keyword difficulty, current pricing, Amazon availability or guaranteed health benefit.

## Exact-normalized screening

Normalization: Unicode NFKC, lowercase, curly-apostrophe normalization, ampersand expansion to “and”, punctuation removal and whitespace collapse.

- Prior source census before this batch: **6,820 rows**; updated census: **6,880 rows**.
- Separate canonical inventory: **1,000 phrases**.
- Proposed candidates: **60** (UK 30; US 30).
- Exact collisions with prior source census: **0**.
- Exact collisions between this new batch and canonical inventory: **0**. (Seven unrelated, pre-existing UK overlaps elsewhere in the full source census were discovered during reconciliation.)
- Within-batch duplicates: **0**.
- Accepted additions: **60**.

Exact-text uniqueness does not establish semantic uniqueness or page-level intent separation.

## Candidate-only safeguards and next qualification

All records remain candidates. Do not create one page per phrase. The next stage must compare SERPs and cluster only when buyer tasks and ranking-result intent overlap. Distinguish sonic from oscillating/rotating only where SERPs support separate intent; separate children's products from adult devices if results differ. Validate brush-head compatibility, genuine replacement-head costs, charger type and market availability against manufacturer sources before product mapping. Avoid medical/dental treatment claims or promises of plaque/gum outcomes; any health statements require authoritative clinical support and careful editorial review.

No existing source record was deleted or rewritten. No product/ASIN, price, review score, Amazon link, guide, page, production setting, Cloudflare, DNS, indexing directive, deployment, CI, Actions, PR or merge state was changed.

## Reconciled inventory after this batch

- Source index: **6,880 rows** across **116 source CSV paths**.
- Exact-normalized source unique: **6,873** (UK **3,048**, US **3,825**); seven known excess US duplicate rows remain excluded by the existing duplicate-decision ledger.
- Separate canonical inventory: **1,000** unique phrases, zero exact overlap.
- Combined programme candidate inventory: **7,873 / 12,527 (62.88%)**; **4,654 remaining**.
- Net new additions: **60** (UK 30; US 30).

## Next action

Select another uncovered or underrepresented product family from the live census. Continue to keep candidate inventory separate from SERP-qualified clusters, verified product records, page readiness and publication approval.


## Cross-layer reconciliation correction (8 December 2026)

A full exact-normalized join of the complete source census against the canonical inventory found **7 pre-existing overlaps**, all in older UK sewing-machine/microwave entries. These were not introduced by this batch and are not present in either toothbrush CSV. The canonical inventory has 1,000 unique phrases; the combined unique programme total is therefore 6,873 source uniques + 1,000 canonical uniques - 7 overlaps = **7,866**, not 7,873. The seven records remain preserved in both historical layers; they are counted once for programme target progress. No data was deleted.
