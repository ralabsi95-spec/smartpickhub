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

### Meaco DD8L Pro — updated official low-temperature evidence
- Rechecked the current UK product page at https://www.meaco.com/collections/dehumidifiers/products/meaco-dd8l-pro. It lists the DD8L Pro, 2L tank, three fan speeds, 40 / 47 / 50dB, continuous drainage with hose not included, a three-year warranty, and an operating temperature of 1–35°C.
- The current official product page publishes extraction at both 20°C / 60% RH and 10°C / 60% RH:
  - 20°C / 60% RH: 2.12 / 5.40 / 7.97L/day at 231 / 437 / 623W across fan speeds 1–3.
  - 10°C / 60% RH: 2.30 / 5.23 / 6.89L/day at 232 / 443 / 630W across fan speeds 1–3.
- This **supersedes the earlier statement** that no official 10°C extraction table was available. The earlier review relied on the manual's specification table, which does not show the 10°C figures; the current product page does.
- The official manual separately says the unit runs normally down to 3°C in colder applications and describes altered behaviour below 0°C. To avoid overstating the temperature claim, retain both facts with clear attribution: product-page operating range 1–35°C; manual's normal-operation guidance down to 3°C.
- The manual says the heater runs for four hours, rests for 30 minutes and restarts while the fan continues; after manual switch-off, the fan runs for 15 minutes to cool the unit. It also specifies a standard garden hose with 12.5mm internal diameter for gravity drainage; the hose is not included and must run downhill without kinks.
- Sources: https://www.meaco.com/collections/dehumidifiers/products/meaco-dd8l-pro and the current official manual https://www.meaco.com/cdn/shop/files/DD8L_Pro_8L_Manual_ENEU02.pdf

### EcoAir DD1 Simple MK3
- Official EcoAir page confirms model DD1 Simple MK3, 220–240V / 50Hz, operating range 1–35°C, 300W low mode / 580W high mode, 7.5L/day at 20°C / 60% RH, 34 / 47dB(A), 2L tank, laundry mode and continuous-drain option.
- The manufacturer distinguishes this model from DD1 Classic MK6; retain the exact model suffix.
- Source: https://ecoair.org/products/dd1-simple

## Editorial / SERP assessment

A fresh 16 December search sample shows the broad UK dehumidifier SERP is crowded. Which? says it has tested 85 models; Expert Reviews publishes hands-on testing and updated its guide on 27 November 2026. Other current pages separately target cold-room/desiccant selection, laundry drying and broad buying advice. Examples include https://www.which.co.uk/reviews/dehumidifiers/article/how-to-buy-the-best-dehumidifier-ay5gu4q77WQN, https://www.expertreviews.co.uk/beauty-wellness/air-treatment/best-dehumidifiers, https://dehumidifierguide.co.uk/best-dehumidifiers/desiccant/, https://lovehg.co.uk/damp-and-air/dehumidifiers/dehumidifiers-for-drying-clothes/ and https://airconadviser.co.uk/guides/buying-guides/best-dehumidifiers-uk. SmartPickHub should not imitate hands-on rankings; it needs to differentiate through traceable manufacturer data, matched test conditions, regional/model accuracy and carefully bounded spare-part guidance.


A limited current UK search sample shows strong direct coverage:
- Dehumidifier Advice has a specification-led comparison that explicitly attaches temperature/RH conditions to extraction rates and compares wattage at matching conditions: https://dehumidifieradvice.co.uk/compare/
- Aircon Adviser has a current UK buying guide covering compressor vs desiccant, room temperature, extraction, noise and running costs, with hands-on testing claims: https://airconadviser.co.uk/guides/buying-guides/best-dehumidifiers-uk
- Ideal Home and other publishers also have broad buying guides and tested recommendations.

The current SmartPickHub draft's strongest useful elements are matching-condition comparisons, transparent manufacturer-source attribution, practical drainage/filter/noise checks and a clear warning that dehumidifiers do not repair underlying building defects. However, the broad "best dehumidifier UK" intent is already well served, and a five-model spec comparison alone may not provide enough distinct value.

**Decision:** keep this guide Draft. Do not approve it on the basis of this source recheck. Before release consideration, complete a query-specific UK SERP review and either establish a clearly differentiated buyer task or narrow/hold the page. No fabricated test claims, rankings, stock, prices, ratings or exact Amazon ASINs.

## Changes made in this session
- Corrected the DD8L Pro evidence in `src/data/products.json` and the guide draft after locating the current official product-page 10°C extraction table.
- Restored the official 10°C extraction values with speed-specific wattage; retained the manual's separate cold-operation, heater-cycle, cooldown and drainage-hose instructions.
- Added two buyer-intent decision sections and integrated 140 UK phrase intents into the draft.
- No product identifiers, Amazon destinations, prices, ratings, stock claims, images or publication statuses were added or changed.
- No build, CI, browser QA, publication, merge, deployment, Cloudflare, DNS, Search Console, Amazon Associates or domain action occurred.

## Remaining gates
1. Query-specific UK SERP and intent differentiation review.
2. Exact Amazon UK destination verification remains a separate task; marketplace search links must stay clearly identified as search links.
3. Recheck model identity, accessories and warranty immediately before publication.
4. Image provenance/rights and alt text.
5. Full release QA after content/source changes are frozen.


## 16 December 2026 — query-specific SERP and Amazon destination review

### Search-intent findings

A fresh query sample returned dedicated competing pages for:
- **2-bedroom homes/flats:** a dedicated room-size guide with manufacturer bedroom guidance, 10°C extraction and placement advice.
- **Flats:** a flat-specific guide covering size, noise, laundry mode and placement.
- **Cold garages:** a cold-garage comparison explicitly using 10°C manufacturer figures.
- **Continuous drainage:** a dedicated drainage guide with hose-in-box and pump considerations.
- **General sizing and laundry:** additional focused guides and broad roundups.

This confirms that the 140 phrase set spans several intents, not one undifferentiated "best dehumidifier" query. The current draft's six sections now address those subtopics, but the SERP is crowded and several subtopics have direct competitors. A five-product comparison alone is not a sufficient differentiation argument. Keep the guide Draft until the editorial proposition is narrowed and its source-led value is clear. Do not split into thin pages simply to target each phrase group.

Representative sources:
- https://dehumidifierguide.co.uk/best-dehumidifiers/2-bedroom-house/
- https://humidityhelper.co.uk/dehumidifiers/best-dehumidifier-for-flat/
- https://localacinstallers.co.uk/guides/garage-dehumidifier-uk/
- https://10deals.co.uk/posts/best-dehumidifier-with-continuous-drainage-uk-2026
- https://localacinstallers.co.uk/guides/what-size-dehumidifier-do-i-need-uk/

### Amazon UK destination logic

- `src/config/affiliate.ts` uses the correct UK tracking tag: `smartpickhubu-21`.
- Its helper treats only a 10-character uppercase alphanumeric value as an ASIN/direct `/dp/` destination. Any other value becomes an Amazon UK `/s?k=` search destination with the UK tag.
- All five current Dehumidifiers `uk_identifier` values are model-name search phrases, not ASINs. They therefore generate Amazon UK search links, not verified direct product links.
- This is consistent with the current content disclosure. No exact ASIN, direct product listing, current price, seller, bundle or stock state has been verified. Keep the links explicitly labelled as Amazon search links.

**Decision:** maintain Draft. Query-level competition and search-intent fragmentation require a distinct, supportable editorial angle before publication. Amazon search-link generation and tracking-tag logic are code-verified; live Amazon result matching is still unverified.
