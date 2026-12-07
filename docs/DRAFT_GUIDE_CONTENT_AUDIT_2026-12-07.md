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


## External evidence verification — Car Battery Chargers UK (7 December 2026)

**Scope:** official manufacturer/distributor pages and model manuals for the three listed products. This closes a substantial part of the model/specification gate only; it does not close retailer/Amazon relevance, SERP review or owner approval.

### CTEK MXS 5.0 POWER KIT UK — item 40-698
- CTEK's official product page identifies the UK kit as item **40-698**, names the MXS 5.0 charger, INDICATOR EYELET M8 and CONNECT CLAMP, and describes the included 5000mAh powerbank. It states lead-acid chemistry, 12V, 5A output, and technical battery capacity 1.2–160Ah while the product feature text separately says charge lead-acid batteries up to 110Ah. Preserve that distinction: do not turn the 160Ah technical capacity/maintenance range into a claim that it charges a 160Ah battery.
- The distributor's kit PDF also identifies item 40-698 and illustrates the bundle components, corroborating the powerbank and accessory kit. The exact UK kit manual was not separately located in this pass; keep the existing caution that the buyer should check the kit label/manual and the battery maker's guidance.
- Official source: https://ctek.com/products/mxs-5-0-power-kit-uk
- Kit PDF: https://saxon-brands.com/wp-content/uploads/2025/07/40-698_mxs_5.0_power_kit.pdf

### CTEK CT5 START/STOP UK — item 40-106
- The current official CTEK UK product page identifies item **40-106**, 12V, 3.8A, lead-acid chemistry, WET/MF/Ca-Ca/AGM/EFB/GEL support, IP65 and five-year warranty. It states 14–130Ah.
- The linked official UK manual independently confirms model number 1070, 3.8A maximum output, 12V lead-acid chemistry, AGM/EFB optimisation and **14–130Ah** capacity. The earlier 14–110Ah charging / 130Ah maintenance figure in an older product guide is not supported by this current manual; use the current manual's 14–130Ah wording for this product.
- Official product: https://ctek.com/en-uk/products/ct5-start-stop-uk
- Official manual: https://ctek.com/cdn/shop/files/CT5_START_STOP-manual-low-UK-EN.pdf?v=1309925958719765627

### Ring SMARTCHARGE 6 — RSC906
- Ring's official product page confirms 6V/12V operation, lead-acid and LiFePO4 compatibility, 6A output, nine-stage charging, IP65 and clamp/O-ring connection options.
- Ring's official RSC90x manual (revision **14.04.25**) specifies for RSC906: 12V car mode up to 6A and capacity up to **110Ah**; 6V motorcycle mode up to 3A and capacity up to **50Ah**. The manual's 160Ah figure belongs to the RSC908 8A model, not RSC906.
- **Correction applied to the research catalogue:** removed the unsupported “maintenance up to 160Ah” statement from RSC906, replaced it with the model-specific 110Ah (12V) / 50Ah (6V) limits, and changed its source URL to Ring's official product page. This is a factual correction on the research branch only; no publication state changed.
- Official product: https://www.ringautomotive.com/en/product/RSC906
- Official manual: https://www.ringautomotive.com/files/mydocs/UINS_RSC90__ALL.pdf

### Gate status after this pass
- Model identity / key electrical specifications / chemistry: verified against official product pages and/or manuals for all three listed charger models.
- CTEK 40-698 kit components: verified from official product page and distributor kit PDF; exact kit-specific manual remains to be checked.
- Ring RSC906 capacity claim: corrected in research catalogue from 160Ah to model-specific manual limits.
- Still open: live UK retailer/Amazon search relevance and bundle/SKU match for all three; final safety/editorial review; query-level SERP review; owner approval.
- No prices, ratings, stock claims, direct Amazon links or ASINs were added. No guide was promoted or published.
