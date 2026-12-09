# Car Battery Chargers UK — Draft Page Audit
Date: 9 December 2026
Branch: `launch/page-pipeline-parallel-20261209`
Status: Draft / not approved / not publication-ready

## Scope and baseline
- Existing guide: `car-battery-chargers-uk-buying-guide`
- No new guide record, keyword research, or keyword inventory changes.
- Three existing product records retained.
- Updated dated availability notes for all three exact SKUs.
- Added four decision sections; preserved eight existing checklist items.
- Updated `updatedAt` to 2026-12-09.
- No publication, merge, production, deployment, Research-branch or Cloudflare changes.

## Exact model evidence and availability

### CTEK MXS 5.0 POWER KIT UK — item 40-698
- Batteries on the Web listed the exact UK Power Kit item 40-698 as in stock and advertised next-working-day mainland UK delivery at the time checked.
- Its listing describes the MXS 5.0 charger, selected connection accessories, Indicator Eyelet M8 and a 5000mAh power bank; it states charging lead-acid batteries up to 110Ah. Treat this as the UK kit's retailer/datasheet statement and do not silently substitute the bare MXS 5.0 manual's limits.
- This kit is distinct from MXS 5.0 UK and MXS 5.0 T UK variants. Confirm exact box contents and UK plug.
- Sources:
  - https://batteriesontheweb.co.uk/product/40-698-ctek-mxs-5-0-power-kit-uk-charger/
  - https://saxon-brands.com/wp-content/uploads/2025/07/40-698_mxs_5.0_power_kit.pdf

### CTEK CT5 START/STOP UK — item 40-106
- Nomadic Leisure's exact item 40-106 listing showed pickup available at its shop and UK delivery options. PriceSpy showed seller offers.
- CTEK's own UK page displayed a "Notify me" selector for this model at the time checked; manufacturer-direct availability is therefore uncertain, despite third-party listings.
- Current CTEK UK technical page specifies 12V lead-acid types WET, MF, Ca/Ca, AGM, EFB and GEL; 3.8A, 14–130Ah, IP65 and five-year warranty. Do not describe it as lithium compatible.
- CTEK support says it can also charge standard 12V lead-acid batteries and AGM in non-start-stop vehicles; don't overstate "start-stop vehicles only".
- Sources:
  - https://nomadicleisure.co.uk/products/ctek-ct5-start-stop-battery-charger
  - https://ctek.com/en-uk/products/ct5-start-stop-uk
  - https://help.ctek.com/en/ct5-start-stop/Can-I-use-the-CT5-STARTSTOP-charger-on-vehicles-without-a-start-stop-system-645
  - https://www.pricespy.co.uk/product.php?p=4709702

### Ring SMARTCHARGE 6 — RSC906
- Ring's official UK shop listed the exact SMARTCHARGE 6 as in stock.
- Official page: 6V/12V, up to 6A, compatible with lead-acid, gel, calcium, EFB, AGM and LiFePO4; maximum battery size 110Ah for charging and 160Ah for maintenance.
- The official RSC906 manual specifies mode-specific limits: 12V up to 6A and 110Ah; 6V up to 3A and 50Ah. The 160Ah value is a maintenance maximum, not a charging capacity claim.
- Lithium compatibility is specifically LiFePO4/LFP; do not generalise to every lithium-ion chemistry.
- Confirm exact RSC906/T variant, UK plug and accessories.
- Sources:
  - https://shop.ringautomotive.com/rsc906-6a-smart-battery-charger-maintainer.html
  - https://shop.ringautomotive.com/media/catalog/product/file/900_Series_User_Guide.pdf
  - https://www.ringautomotive.com/en/product/RSC906

## UK SERP review — 9 December 2026
- Auto Express page titled "Best car battery chargers 2026" is dated 24 Nov 2025. It says six products were tested using three 12V batteries: a 68Ah battery discharged to 10.5V and timed to 80%, a heavily discharged 95Ah battery for peak charging, and a 5Ah battery at about 2V. The test also considered instructions, cable length, waterproofing, safety and value.
  - https://www.autoexpress.co.uk/product-group-tests/36236/best-battery-chargers
- Auto Express has another older "Best battery chargers" page with product test results and Ring/Draper/CTEK coverage:
  - https://www.autoexpress.co.uk/product-group-tests/351865/best-battery-chargers
- BatteryScout's UK guide was published 5 March 2025 and updated 29 Oct 2026. It targets smart/trickle chargers, AGM/EFB and named models such as CTEK MXS 5.0, CS ONE and NOCO Genius 5; its content is affiliate/commercially oriented and includes broad claims that should not be copied without manufacturer evidence.
  - https://www.batteryscout.co.uk/guides/best-car-battery-chargers-uk-2025
- Search intent spans at least three needs: selecting a charger for a battery chemistry, choosing current/capacity for a battery size, and maintaining a vehicle during storage. A generic "best charger" ranking is competitive and dominated by test-led or commercial affiliate pages.
- SmartPickHub's defensible angle is exact model/variant compatibility, separating charge capacity from maintenance capacity, identifying LiFePO4 as a specific supported chemistry, and explaining charger vs maintainer vs workshop support unit.
- Do not claim charge-speed, recovery, battery-health restoration or comparative test outcomes. Do not imply all AGM/EFB devices support lithium.

## Editorial changes
- Added availability notes to all 3 products with retailer evidence, date, exact item codes and checkout/stock caveats.
- Added 4 decision sections:
  1. battery voltage and chemistry;
  2. charging current and Ah limits;
  3. charger vs maintainer vs support-unit roles;
  4. connection, safety and vehicle-specific instructions.
- Preserved the original 8 checklist items, product IDs, source URLs, pros/cons and verdicts.
- No prices, ratings, ASINs or direct Amazon product URLs added.
- Guide remains Draft.

## QA status

### Completed
- Reviewed the existing three product records and their existing manufacturer documentation.
- Checked current CTEK UK technical data for CT5 START/STOP.
- Checked Ring official shop data and RSC906 manual to separate charging and maintenance limits.
- Checked exact UK retailer listing for CTEK 40-698 Power Kit.
- Captured UK SERP evidence and test-led competitor positioning.
- Added/read back 3 availability notes and 4 decision sections.

### Not completed
- Full target-query-by-query first-page SERP and intent-gap review.
- Exact 40-698 kit manual/label verification for all package contents and charging limits.
- Amazon UK/US search relevance review for existing search phrases.
- Astro check/build, generated HTML inspection, smoke, accessibility, responsive browser, sitemap/robots/canonical/distribution QA.
- Owner approval.

## Decision
Keep `car-battery-chargers-uk-buying-guide` as Draft. Do not publish, merge or mark QA passed. Continue with exact kit manual and retailer bundle verification, query-specific SERP review, Amazon relevance review and isolated technical QA as documented in the Page Launch handoff.
