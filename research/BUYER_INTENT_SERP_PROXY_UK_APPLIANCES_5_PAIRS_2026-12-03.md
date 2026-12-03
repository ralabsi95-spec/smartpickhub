# SERP discovery-proxy review — five UK appliance pairs (3 December 2026)

Repository: ralabsi95-spec/smartpickhub
Branch: research/buyer-intent-1000-batch-01
Queue: research/BUYER_INTENT_SEMANTIC_HUMAN_REVIEW_CATEGORY_QUEUE_2026-12-03.csv

## Scope and outcomes

Reviewed five new pairs from the existing semantic queue, selected from UK portable-air-conditioner and laundry-appliance clusters.

- 3 likely-same-intent candidates: portable vs mobile AC for open-plan rooms; portable vs mobile AC at 3.0 kW; slim-depth vs shallow-depth washing machines.
- 2 keep-distinct semantic pairs: standard vs slim-depth washer-dryer; standard vs heat-pump washer-dryer.
- No source phrase was rewritten or removed. These findings do not approve separate URLs or final merges.

## Pair findings

1. **UK-PA-003 / UK-PA-012 — LIKELY_SAME_INTENT (high).** Portable and mobile are alternate labels for the same freestanding single-unit AC format, with the same open-plan room use case. Which? describes portable units as standalone/single-unit air conditioners; UK category sources use mobile for the same wheeled format. Consolidate as one intent.
2. **UK-PA-005 / UK-PA-014 — LIKELY_SAME_INTENT (high).** The 3.0 kW capacity and product task are identical; only portable/mobile wording changes. One comparison/filter is appropriate. Verify capacity methodology and avoid mixing rated cooling capacity with marketing BTU.
3. **UK-WM-054 / UK-WM-060 — LIKELY_SAME_INTENT (medium).** Slim depth and shallow depth both signal a reduced-depth machine for tight spaces. Use exact body depth, door projection and rear hose clearance as the true fit criteria; do not assume a universal definition of slimline.
4. **UK-WM-102 / UK-WM-121 — KEEP_DISTINCT (medium).** Slim depth narrows the eligible physical fit of washer-dryers. Retain as a filter/section within a broader washer-dryer guide; no separate URL approved.
5. **UK-WM-102 / UK-WM-127 — KEEP_DISTINCT (high).** Heat-pump drying is a technology-level qualifier, not a synonym for the standard washer-dryer category. Retain it as a technical facet and verify model-specific operation/capacity.

## Evidence reviewed

- Which? portable air-conditioner guide: https://www.which.co.uk/reviews/air-conditioners/article/how-to-buy-an-air-conditioner-a1Qpf0t4HdUi
- UK mobile/portable air-conditioner category usage: https://www.ventilationland.co.uk/en_GB/portable-air-conditioners/4329/
- Beko UK washing-machine size guide: https://www.beko.co.uk/support/buying-guides/washing-machine/size-guide
- Currys UK washing-machine buying guide and fit measurements: https://www.currys.co.uk/buying-guides/washing-machine-buying-guide.html
- Siemens UK washer/washer-dryer dimensions: https://www.siemens-home.bsh-group.com/uk/appliances/laundrycare/washingmachines/washing-machine-buying-guide
- Bosch UK dryer technology guide: https://www.bosch-home.co.uk/en/c/spotlight/blt316690ad48007a05/washers-dryers/tumble-dryer-buying-guide

## Updated proxy counter

Previous proxy notes: 19/241. This batch adds five new pairs, bringing discovery-proxy coverage to **24/241 (10.0%)**. Controlled paired Google top-10 captures remain **0/241 verified**. The semantic review queue remains complete at 241/241.

## Change control

- Added this Markdown report and companion CSV only.
- Original source phrases, canonical inventory, semantic queue and owner disposition records remain unchanged.
- No rows merged/deleted, no canonical URL map or page approvals.
- No products, guides, ASINs, prices, affiliate links, production/main changes, tests, Actions, PR, merge or deployment.
