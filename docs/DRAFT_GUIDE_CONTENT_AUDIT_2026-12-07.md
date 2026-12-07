# SmartPickHub — Draft Guide Internal Content Audit
**Date:** 7 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Scope:** Read-only editorial/schema review of the seven draft guides in `src/data/products.json` and their rendering contract in `src/pages/guides/[slug].astro`. No external source-page, retailer, Amazon live-result, airline-policy or SERP verification is claimed.

## Result
- Reviewed all **7 draft guides / 25 product records** directly in the repository.
- All seven have a title, summary, introduction and buying checklist.
- All 25 products have name, best-for description, UK and US marketplace search identifiers, pros, cons, verdict, HTTPS-shaped manufacturer/retailer source URL and a source note.
- The guide template reads the expected `uk_identifier`, `us_identifier`, `source`, `sourceNote`, `pros` and `cons` fields. The marketplace identifier fields are correctly named; no schema mismatch was found.
- This is an internal completeness and editorial-risk review only. It does **not** establish that URLs resolve, claims are current, exact retailer bundles match, Amazon search results show the exact SKU, or any product is available.
- No guide status, product record, identifier, price, rating, image, affiliate destination or production content was changed.

## Per-guide disposition

| Draft guide | Internal review | Remaining release gate |
|---|---|---|
| Sewing Machines UK (4 products) | Complete structure; sensible comparison between mechanical/computerised controls; model-specific workspace and accessory caveats included | Confirm exact UK model/bundle and included feet/table/cover; complete query-level SERP/cannibalisation review; final editorial approval |
| Garment Steamers UK (3) | Complete structure; correctly distinguishes handheld steamer from iron; warns about fabric suitability, water/descaling and model-dependent tank configuration | Confirm exact STH5030/20 tank/accessory SKU; retailer/Amazon model and bundle checks; final SERP/editorial review |
| Electric Shavers UK (4) | Complete structure; clearly separates foil/rotary and shaver-only vs cleaning-centre bundles; avoids guaranteed comfort/closeness claims | Verify replacement-head/cassette and cleaning-station compatibility by exact type number; verify X9000/30 bundle contents; retailer/Amazon and SERP checks |
| Car Battery Chargers UK (3) | Complete structure; chemistry/voltage safety cautions are present; distinguishes charge and maintenance capacity | Confirm MXS 5.0 POWER KIT item 40-698 manual, leads and battery-capacity limits; confirm each charger’s exact supported chemistry/capacity from its manual; safety/editorial sign-off |
| Portable Tyre Inflators UK (4) | Complete structure; differentiates cordless/12V products and states test conditions for inflation-time claims; electrical current/socket caution included | Verify manuals for duty cycle/cooling and exact supplied adapters/cables; verify Halfords SKU electrical/hose specifications where available; retailer/Amazon and SERP checks |
| Travel Backpacks UK (4) | Complete structure; distinguishes manufacturer dimensions from airline acceptance; includes dated airline allowance snapshot and clear recheck warning | Refresh official airline policies immediately before publication; finish overlap review against Cabin Luggage; verify exact model/retailer listings |
| Cabin Luggage UK (3) | Complete structure; separates free under-seat from paid/eligible overhead allowances; includes expanded vs unexpanded dimensions and empty weights | Refresh official airline policies immediately before publication; confirm dimensions include wheels/handles and exact SKU; retailer/Amazon and SERP checks |

## Cross-cutting editorial notes
1. The airline matrices in Travel Backpacks and Cabin Luggage are explicitly dated **1 December 2026**. They must be rechecked immediately before publication; do not present them as permanent rules.
2. Product source notes are evidence pointers, not a substitute for checking the cited page and the exact retailer SKU. Do not infer bundle contents from a product family.
3. Amazon fields remain search phrases. The page correctly labels them as marketplace search destinations; do not convert them to direct product links or claim a verified ASIN without evidence.
4. The content consistently avoids hands-on testing claims. Keep that distinction.
5. No current price, rating, review count or stock claim is needed for these guides. Do not add such data without current, attributable evidence.

## Release decision
**Internal content/schema review: complete for all 7 drafts. Publication readiness: not yet established.** Keep all seven as drafts until the listed model/bundle/manual, retailer/Amazon, airline and SERP gates are closed and the owner approves them. Do not re-run this same internal completeness scan unless the source data changes.

## Next efficient work
- Treat the internal audit above as closed.
- Close the specific evidence gaps listed per guide, starting with the high-consequence electrical/battery and airline-policy checks.
- Complete the missing public trust/legal pages using verified operator, contact and data-handling facts.
- Freeze one release candidate and run the consolidated QA once. Do not publish, merge or deploy without explicit owner approval.
