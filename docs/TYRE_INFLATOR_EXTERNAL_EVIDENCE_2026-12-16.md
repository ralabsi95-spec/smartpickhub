# Portable Tyre Inflators UK — external evidence recheck
**Date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Scope:** official manufacturer/manual and UK retailer evidence recheck. No current price, stock, review score or product image was added.

## Verified official model evidence

### Ring RTC1600 — TYREinflate GO 10
- Ring's current product page identifies model RTC1600 and describes a cordless USB-C inflator, 20cm hose, auto-stop, three-piece adaptor kit, two 2000mAh lithium-ion cells, 120 × 83 × 49mm and 0.512kg.
- The official page's inflation-time claim is a manufacturer claim for its own stated test; do not generalise it to all tyre sizes or starting pressures.
- The current official page and spec sheet reviewed here do not state a continuous duty-cycle/cooling interval. Do not borrow RTC4000 or RTI130 instructions for RTC1600.
- Official source: https://www.ringautomotive.com/en/product/RTC1600

### Ring RTC4000 — Cordless Digital Tyre Inflator
- Ring's official product page confirms the model identity, rechargeable cordless format, USB-C charging, auto-stop, 4 stored pressure presets, 60cm hose, 3m 12V DC fallback cable, 2 × 2500mAh battery, 0.95kg and 120W.
- The official instruction manual includes an operating-cycle diagram showing alternating 15-minute ON and 15-minute OFF periods. Retain this as a model-specific operating limit; do not apply it to other inflators.
- The manual says the gauge is for guidance and pressure should be checked with a known accurate gauge.
- Official sources: https://www.ringautomotive.com/en/product/RTC4000 and https://www.ringautomotive.com/files/mydocs/RTC4000_instructions.pdf

### Ring RTI130 — ULTRAINFLATE 30
- Ring's official page identifies RTI130 and confirms 12V, 180W, 15A, 3.5m power cable, 70cm hose, 0–100 PSI measurement range, auto-stop and deflation valve.
- The official manual specifies a maximum operating period of 15 minutes and illustrates switching off and cooling for 15 minutes if overheating occurs. It also instructs users to fully unwind the power cable to avoid overheating and says the gauge is guidance only.
- This is not the same wording as RTC4000's alternating 15-minute ON/OFF cycle; keep the two model instructions distinct.
- Official sources: https://www.ringautomotive.com/en/product/RTI130 and https://www.ringautomotive.com/files/mydocs/UINS_RTI130_1.pdf

### Halfords Rapid Digital Tyre Inflator — SKU 514374
- Halfords' current UK product page identifies the exact product and SKU 514374, and describes a 12V digital inflator with automatic cut-off, backlit display, LED, wind-up cable storage, hose storage, deflation valve and carry bag.
- The retailer page reviewed does not expose current draw, hose length or a model-specific duty-cycle/cooling interval. Do not infer these specifications or copy a generic compressor limit.
- Halfords' “less than 2 minutes” statement is a retailer claim without fully specified tyre/start/target conditions on the reviewed page; do not present it as a universal comparison result.
- Source: https://www.halfords.com/tools/garage-equipment/tyre-inflators-and-pressure-gauges/halfords-rapid-digital-tyre-inflator-514374.html

## Catalogue/content correction applied
Updated the tyre-inflator guide introduction to distinguish:
- RTC4000: alternating 15-minute ON/OFF cycle shown in its manual.
- RTI130: maximum 15-minute operation; 15-minute cooling interval if overheating.
- RTC1600 and Halfords 514374: model-specific duty-cycle limit not established in reviewed sources.

Only the guide introduction in `src/data/products.json` changed in this pass. No model, product identifier, affiliate destination, price, rating, stock claim, publication state or product image changed.

## Amazon destination status
Searches did not establish direct Amazon UK product pages for all four exact model/SKU candidates. A third-party product index surfaced an ASIN lead for RTC1600, but it was not independently verified on Amazon's own product page in this pass. Do not add it as a direct Amazon link or ASIN. Keep the current marketplace search phrase until exact Amazon UK product identity is verified.

## Remaining gates
- Exact Amazon UK model/listing verification remains open for all four candidates.
- Query-specific SERP review and final editorial approval remain open.
- Halfords 514374 technical gaps (current draw, hose length and duty cycle) remain unknown; this is not a reason to invent values. Keep the caveat visible or replace the candidate only if a better-evidenced alternative is identified.
- The page remains Draft. This evidence recheck does not approve publication or close the full-site QA gate.


## UK SERP freshness check — 16 December 2026

### Newly observed competitors and overlap
- Which? remains a strong test-led result for the broad “best tyre inflators” intent. Its current review tests inflation speed and gauge accuracy, so SmartPickHub must not imply comparable hands-on results: https://www.which.co.uk/reviews/new-and-used-cars/article/best-tyre-inflators-asDyR0v04naE
- What Car? directly reviews Ring RTC4000 / TYREinflate GO 4 and awards it 5/5, with practical observations about hose reach, connector handling, size and noise: https://www.whatcar.com/news/best-tyre-inflators/n22925
- Trusted Products (updated 19 October 2026) already has a specification-led decision guide covering cordless vs 12V, RTC4000, pressure range, auto-stop, and a product recall distinction: https://trustedproducts.uk/tyre-pumps/
- Vauscher UK (updated October 2026) compares Ring RTC2000/RTC4000, Bosch EasyPump and Worx WX092.9 using manufacturer specifications and prices: https://vauscher-shop.com/blogs/vauschers-blogs/how-to-choose-a-cordless-tyre-inflator-uk
- A newly indexed page from Prepared Britain (indexed 15 December 2026) covers exact duty-cycle distinctions, RTC4000 12V fallback, and high-duty use cases: https://www.preparedbritain.co.uk/kit/tyre-inflators
- A recent cordless-specific guide also discusses gauge accuracy, battery capacity, duty cycle, hose/connector and noise: https://vwownersclub.co.uk/cordless-tyre-inflator/
- Halfords' live product page confirms SKU 514374 and feature claims, but still does not disclose a complete electrical/duty-cycle specification in the retrieved content: https://www.halfords.com/tools/garage-equipment/tyre-inflators-and-pressure-gauges/halfords-rapid-digital-tyre-inflator-514374.html

### Editorial decision
**HOLD the broad standalone guide for the current release candidate.** The broad query is dominated by current test-led coverage, while the proposed specification-led differentiation (cordless vs 12V/hybrid, auto-stop vs gauge accuracy, duty cycle, cable/hose reach and model-specific caveats) is now substantially overlapped by other current specification-led pages, including Prepared Britain and Trusted Products. The page is factually advanced, but the available evidence does not establish a sufficiently distinct underserved query to justify publishing a fourth/fifth generic comparison.

Do not delete the guide or rewrite its product records. Preserve its four exact products, ten checklist items, four decision sections and all existing model-specific cautions. Revisit only if a narrower user task is evidenced, such as a verified query cluster about 12V socket current/fuse compatibility for specific vehicles or multi-tyre duty-cycle planning where current SERPs show a meaningful gap.

### Marketplace gate
The 9 December exact-model review remains the current project record: no verified Amazon UK detail page/ASIN for all four exact candidates; search phrases only. This 16 December SERP freshness check did not verify or alter Amazon listings, ASINs, direct product URLs, prices, ratings or stock.

### Scope and non-actions
No catalogue/product content, publication state, affiliate destination, production/main branch, research inventory, build, test, deployment, Cloudflare, DNS, Search Console or Amazon Associates setting changed in this review.
