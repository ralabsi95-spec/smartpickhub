# UK/US Domestic Ventilation and Cooker-Hood Buyer-Intent Candidates — Batch 01

**Date:** 8 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**New records:** 120 exact-normalized candidates  
**Markets:** UK 30; US 90  
**Status:** research candidates only; not approved pages or product records

## Scope and files

| Market | Family | Records | IDs | Source CSV |
|---|---|---:|---|---|
| UK | Cooker hoods / kitchen extractors | 30 | UK-CH-001–030 | `BUYER_INTENT_UK_COOKER_HOODS_BATCH_01.csv` |
| US | Range hoods | 30 | US-RH-001–030 | `BUYER_INTENT_US_RANGE_HOODS_BATCH_01.csv` |
| US | Whole-home ERV/HRV ventilation | 30 | US-WV-001–030 | `BUYER_INTENT_US_WHOLE_HOME_VENTILATION_BATCH_01.csv` |
| US | Spot exhaust fans | 30 | US-EF-001–030 | `BUYER_INTENT_US_EXHAUST_FANS_BATCH_01.csv` |

## Why these gaps were selected

The active 6,520-row source index already contained a 100-row UK domestic ventilation source batch (MVHR, PIV and MEV), but no US whole-home ventilation batch. A focused normalized scan found only six exact phrase matches for bathroom/kitchen extractor or exhaust-fan terms, all UK, and only three range-hood/downdraft matches, all US cooktop phrases. The new work therefore fills the US whole-home/spot-fan gap and adds market-specific cooker/range hood purchase tasks without recreating the existing UK MVHR/PIV/MEV batch.

## Coverage design

- UK cooker hoods: chimney, angled, integrated/canopy, visor, island/ceiling, downdraft, ducted versus recirculating, width/fit, noise, filters, motors and duct kits.
- US range hoods: under-cabinet, wall-mount, island, insert/liner, ducted/ductless, blower placement, CFM/noise, filters, makeup-air compatibility and replacement parts.
- US whole-home ventilation: ERV/HRV selection by climate and house type, balanced supply/exhaust, HVAC integration, controls, filters, replacement cores and duct silencers.
- US spot exhaust: bathroom, kitchen, utility/laundry, garage, basement and crawl-space exhaust fans; noise, controls, duct sizes and replacement parts.

## Evidence reviewed

**United States**
- U.S. Department of Energy, *Guide to Home Ventilation*: distinguishes spot ventilation (including range hoods and bathroom fans) from whole-house exhaust, supply and balanced strategies. https://www.energy.gov/sites/prod/files/guide_to_home_ventilation.pdf
- U.S. EPA, *Remodeling Your Home and Indoor Air Quality*: discusses range-hood capture/exhaust, sizing, quiet/remote fans and makeup-air considerations. https://www.epa.gov/indoor-air-quality-iaq/remodeling-your-home-and-indoor-air-quality
- Home Ventilating Institute (HVI), *Certified Products Directory*, December 2, 2026: current certified categories include bathroom exhaust fans, inline fans, kitchen exhaust fans, range hoods, ERVs and HRVs. https://www.hvi.org/hvi-certified-products-directory/
- ENERGY STAR, *Ventilation Fans Key Product Criteria*: current certification criteria include efficacy, sound, performance and range-hood configurations. https://www.energystar.gov/products/ventilation_fans/key_product_criteria
- PNNL Building America Solution Center, *Whole House Ventilation Strategies for Existing Homes*: describes exhaust-only, supply and balanced ERV/HRV systems, controls and selection considerations. https://basc.pnnl.gov/resource-guides/whole-house-ventilation-strategies-existing-homes

**United Kingdom**
- Which?, *Best cooker hoods 2026*: current buyer guidance and testing dimensions including grease extraction, steam extraction and ease of use. https://www.which.co.uk/reviews/cooker-hoods/article/how-to-buy-the-best-cooker-hood-aLcBZ7Y6xN6U
- Which?, *How we test cooker hoods*: describes the evaluation of extraction performance and test programme. https://www.which.co.uk/reviews/cooker-hoods/article/how-we-test-cooker-hoods-aXwG75k3XLuN
- Offer Finder, *Cooker Hood Buying Guide*, updated 19 October 2026: compares ducted/recirculating types, width, extraction rate, noise and common hood formats. https://www.offerfinder.co.uk/buying-guides/25/cooker-hood-buying-guide/

## Exact-normalized screening

Normalization: Unicode NFKC, lowercase, curly-apostrophe normalization, ampersand expansion to “and”, punctuation removal and whitespace collapse.

- Prior working source index: 6,520 rows.
- Separate canonical inventory: 1,000 phrases.
- New candidates: 120.
- Collisions against prior source index: **0**.
- Collisions against canonical inventory: **0**.
- Within-batch duplicates: **0**.

This is exact-text deduplication only. It does not prove semantic uniqueness, search demand, CPC, difficulty, SERP separation, product availability, or page suitability.

## Candidate status and safeguards

All 120 records remain candidates only. Do not create one page per phrase. Later qualification must cluster by distinct buyer task, compare country-specific SERPs, verify product availability and identifiers, and decide whether each cluster belongs in a guide, guide section, filter or separate page. Cooker/range hood and ventilation choices must respect product fit, ducting, noise, installation and applicable local requirements; this keyword dataset is not installation advice.

No existing source row or ID was deleted or rewritten. The prior UK domestic ventilation batch, 241/241 semantic-pair review and 19/19 SERP-proxy review remain closed. No guides, products, production files, deployment, Cloudflare, DNS, indexing, CI, Actions, PR or merge state was changed.

## Reconciled inventory after this batch

- Source index: **6,640 rows** across **106 source CSV paths**.
- Exact-normalized source unique: **6,633** (UK **2,928**, US **3,705**); seven known duplicate excess rows remain governed by the existing decision ledger.
- Separate canonical inventory: **1,000** unique UK-context phrases, zero exact overlap.
- Combined programme candidate inventory: **7,633 / 12,527 (60.93%)**; **4,894 remaining**.

## Next action

Continue to select absent or thinly represented families from the active source index, then proceed toward SERP and product qualification only after the candidate inventory reaches its target. Keep candidate totals separate from validated clusters and publication approvals.
