# Food Dehydrators UK — SERP and marketplace gate
**Date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Guide:** `food-dehydrators-uk-buying-guide`  
**Decision:** HOLD broad standalone guide; preserve Draft state.

## Existing work reviewed
- Re-read `src/data/products.json` and `content-drafts/food-dehydrators-uk-buying-guide.md`.
- Four existing candidates retained: Klarstein Fruit Jerky Plus 6 (10031935); Cooks Professional K208 9 Tier; Andrew James Digital 6-tray; Excalibur 4926T (230V).
- Existing content already covers stackable vs shelf-style formats, tray area, airflow, temperature, timer, cleaning, electrical checks and careful food-safety caveats.
- Manufacturer and distributor specifications dated 15 December 2026 were not repeated. No catalogue/product data or publication state changed.

## UK SERP review — 16 December 2026
- Biersal's UK guide, published 7 December 2026, directly compares Klarstein Fruit Jerky Plus 6 and Excalibur 9-Tray 4926T, alongside other UK models. It uses the same rear-fan vs stackable framing and publishes manufacturer/distributor specification comparisons.
  - https://www.biersal.com/gb/stories/best-food-dehydrators-uk
- Danbury & Lovejoy's 2026 UK comparison includes Cooks Professional 9-Tray, Andrew James 6-Tray and Excalibur shelf-style units, with tray layout, drying consistency, timer and temperature discussion.
  - https://danburyandlovejoy.com/best-food-dehydrators-uk-2026-reviewed-for-even-drying-and-ease-of-use/
- Prepared Britain updated its dehydrator guide on 16 December 2026 and directly features Andrew James Digital 6-tray as its top pick, including current Amazon listing/stock claims.
  - https://www.preparedbritain.co.uk/kit/dehydrators-freeze-dryers
- Testix's 2026 comparison lists Cooks Professional 9-Tier and several competing models, with claimed review-based scoring.
  - https://testix.co.uk/test/best-food-dehydrators
- Picked Properly's current UK top-list also includes Andrew James 6-tray and other overlapping formats.
  - https://pickedproperly.com/best/food-dehydrators/
- This is now a crowded broad category with exact overlap against all four catalogue candidates, including recent spec-led pages and comparison pages. A generic stackable-vs-shelf-style buying guide does not provide a sufficiently distinct query/task advantage.

## Amazon UK exact-match review
- Exact Amazon UK searches were attempted for Klarstein 10031935, Cooks Professional K208, Andrew James Digital 6-tray and Excalibur 4926T 230V UK.
- Search results did not establish verified Amazon UK detail-page identity/ASINs for each exact model and regional package. Third-party references and competitor affiliate links are not sufficient proof of the exact Amazon product page.
- Keep existing identifiers as marketplace search phrases. Do not add ASINs, direct product URLs, prices, ratings, review counts or live stock claims.
- Do not infer a UK 3-pin plug from a European model-family name or use a US 120V listing as evidence for a UK 230V product.

## Safety and editorial caveats retained
- No food-safety certification or hands-on testing is claimed.
- A dehydrator's maximum temperature alone does not establish a safe process for meat, fish or poultry. Continue to direct readers to validated food-preservation guidance and avoid invented time/temperature recipes.
- Preserve model-specific uncertainties: K208 seller availability; Andrew James wattage not stated in the accessible product specifications; exact UK plug/package/warranty for Excalibur 4926T; and current retailer package/plug for Klarstein.

## Decision
**HOLD** the broad standalone guide from the current release candidate. Keep the guide and four product records in Draft; do not delete or rewrite them merely to force a launch count. Reopen only if a narrower underserved task is validated, such as exact UK electrical/plug and replacement-tray compatibility across named 230V models, or a validated food-specific process guide supported by authoritative food-safety sources. Do not imply a dehydrator setting guarantees food safety.

## Non-actions
No catalogue/product/content draft, publication status, production/main, research branch, build, CI, browser QA, deployment, Cloudflare, DNS, Search Console, Amazon Associates or domain setting changed.
