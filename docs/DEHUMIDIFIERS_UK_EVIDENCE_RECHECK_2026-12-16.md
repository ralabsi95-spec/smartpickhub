# Dehumidifiers UK — evidence and editorial recheck
**Review date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Guide slug:** `dehumidifiers-uk-buying-guide`  
**Status:** Draft; not approved for publication.

## Scope
Rechecked the existing five-model shortlist against current official UK manufacturer pages and the current Meaco DD8L Pro instruction manual. Also sampled current UK search results for the broad dehumidifier buying-guide intent. This is a source and editorial recheck, not final page QA or publication approval.

## Product evidence

### MeacoDry Arete Two 12L
- Official UK Meaco page confirms the extraction table: 5.40L/day at 20°C / 60% RH (136W) and 1.97L/day at 10°C / 60% RH (111W).
- Official page confirms 2.5L tank, 5–35°C operating range, 3 fan speeds, app compatibility, continuous drainage with hose not included, and noise from 35dB.
- Source: https://www.meaco.com/collections/quiet-mark-award-winning/products/meacodry-arete-two-12l-dual-dehumidifier-hepa-air-purifier

### MeacoDry Arete Two 20L
- Official Meaco page confirms 8.50L/day at 20°C / 60% RH and 207W under those conditions, 4.8L tank, 5–35°C operating range, three fan speeds, app control, laundry mode, and continuous drainage with hose not included.
- Official page's currently displayed noise levels are 38 / 40 / 50dB(A).
- Source: https://www.meaco.com/products/meacodry-arete-two-20l-dual-dehumidifier-hepa-air-purifier

### MeacoDry Arete Two 25L
- Official Meaco page confirms 10.85L/day at 20°C / 60% RH and 250W under those conditions, 4.8L tank, 5–35°C operating range, and 40 / 42 / 50dB(A) noise levels.
- Source: https://www.meaco.com/products/meacodry-arete-two-25l-dual-dehumidifier-hepa-air-purifier

### Meaco DD8L Pro — material source correction
- Current official Meaco product page confirms SKU DD8LPro, 2L tank, three fan speeds, 40 / 47 / 50dB, up to 7.97L/day at 20°C / 60% RH, continuous drainage with hose not included, and a three-year warranty. Its current page indicates back-order status; do not turn this into a general stock claim.
- The official instruction manual confirms extraction at 20°C / 60% RH: 2.12 / 5.40 / 7.97L/day and power: 231 / 437 / 623W across speeds 1–3.
- The manual states the unit runs normally down to 3°C. It does **not** publish a 10°C extraction table. The previous draft's 10°C extraction figures (2.30 / 5.23 / 6.89L/day) were not supported by the current official sources reviewed and have been removed from the catalogue and draft content.
- The manual also says the heater runs for four hours, rests for 30 minutes and restarts while the fan continues; after manual switch-off, the fan runs for 15 minutes to cool the unit. Do not describe this as a simple 15-minute off duty cycle.
- Sources: https://meaco.co.uk/product/dd8l-pro/ and https://meaco.co.uk/wp-content/uploads/2026/05/DD8L-Pro.pdf

### EcoAir DD1 Simple MK3
- Official EcoAir page confirms model DD1 Simple MK3, 220–240V / 50Hz, operating range 1–35°C, 300W low mode / 580W high mode, 7.5L/day at 20°C / 60% RH, 34 / 47dB(A), 2L tank, laundry mode and continuous-drain option.
- The manufacturer distinguishes this model from DD1 Classic MK6; retain the exact model suffix.
- Source: https://ecoair.org/products/dd1-simple

## Editorial / SERP assessment
A limited current UK search sample shows strong direct coverage:
- Dehumidifier Advice has a specification-led comparison that explicitly attaches temperature/RH conditions to extraction rates and compares wattage at matching conditions: https://dehumidifieradvice.co.uk/compare/
- Aircon Adviser has a current UK buying guide covering compressor vs desiccant, room temperature, extraction, noise and running costs, with hands-on testing claims: https://airconadviser.co.uk/guides/buying-guides/best-dehumidifiers-uk
- Ideal Home and other publishers also have broad buying guides and tested recommendations.

The current SmartPickHub draft's strongest useful elements are matching-condition comparisons, transparent manufacturer-source attribution, practical drainage/filter/noise checks and a clear warning that dehumidifiers do not repair underlying building defects. However, the broad "best dehumidifier UK" intent is already well served, and a five-model spec comparison alone may not provide enough distinct value.

**Decision:** keep this guide Draft. Do not approve it on the basis of this source recheck. Before release consideration, complete a query-specific UK SERP review and either establish a clearly differentiated buyer task or narrow/hold the page. No fabricated test claims, rankings, stock, prices, ratings or exact Amazon ASINs.

## Changes made in this session
- Corrected the DD8L Pro evidence in `src/data/products.json` and `content-drafts/dehumidifiers-uk-buying-guide.md`.
- Removed unsupported 10°C extraction values for DD8L Pro.
- Added the manual-backed 3°C normal operating note and the heater/cooldown behaviour.
- No product identifiers, Amazon destinations, prices, ratings, stock claims, images or publication statuses were added or changed.
- No build, CI, browser QA, publication, merge, deployment, Cloudflare, DNS, Search Console, Amazon Associates or domain action occurred.

## Remaining gates
1. Query-specific UK SERP and intent differentiation review.
2. Exact Amazon UK destination verification remains a separate task; marketplace search links must stay clearly identified as search links.
3. Recheck model identity, accessories and warranty immediately before publication.
4. Image provenance/rights and alt text.
5. Full release QA after content/source changes are frozen.
