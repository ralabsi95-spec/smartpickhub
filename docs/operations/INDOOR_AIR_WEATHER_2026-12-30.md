# Indoor air and home weather · 30 December 2026

Branch editorial/indoor-air-weather based on a23e5a0a9c169297a409bc1985f996ea096185b0. Two mixed-market guides and eight records bring the candidate to 57 guides and 233 records. All 55 earlier guide objects including 225 products compare equal. Standard generated covers. Reciprocal links to indoor hygrometers from both guides and to purifiers from indoor air. Tracker pending release.

## Primary inventory

[ID-level mapping](primary-air-weather-2026-12-30.csv) retains the original five columns from research/buyer-intent-1000-batch-01. Source blobs 63b40eb5e7776d3b0481364da2114e883081838d (IAQM) and 374d90607b7f3a55eac032e705e96d7f10c74745 (HWS). All 120 IDs and phrases match overlay b252ad8f8c63c1cf6ee605ea1c23e0fade60ae07. Counts represent routes for existing source rows, including shared answers across markets. Zero new inventory, no new acceptance or published coverage claim. Candidate raw inventory remains 13,726.

- Indoor air: 54 candidate mappings, six held (four budgets and two nursery claims). Local access distinguishes device display from local automation. The US named comparisons are limited to documented sensor and integration differences. No commercial recommendation for unverified regional variants.
- Weather: 44 candidate mappings, 14 held, two personal/home aliases. Single-brand scope. No independent accuracy rankings, unsupported comparison pairs, professional performance, price ceilings, unattended allotment connectivity, onboard storage or simultaneous multiple-array guarantee.

## Indoor evidence

- [HSE](https://www.hse.gov.uk/ventilation/using-co2-monitors.htm) covers workplace ventilation indicators and placement. [EPA](https://www.epa.gov/indoor-air-quality-iaq/low-cost-air-pollution-monitors-and-indoor-air-quality) covers consumer sensor limits and alarm distinctions. [Sensirion](https://sensirion.com/en/media/documents/9152AD80/616538A9/Sensirion_Gas_Sensors_Datasheet_SVM30.pdf#page=11) illustrates calculated CO2 equivalent. No diagnosis or safe-air guarantee.
- [Aranet HOME global TDSPC0H3 datasheet](https://assets.aranet.com/documents/Aranet_Datasheet_TDSPC0H3_Aranet4_HOME_1.pdf) and [FAQ](https://help.aranet.com/aranet4/aranet4-home/faq) support direct CO2 sensing, battery display, buzzer and calibration. Use global HOME code rather than distributor suffixes.
- [SwitchBot UK](https://uk.switch-bot.com/products/switchbot-meter-pro-co2-monitor) and [US](https://us.switch-bot.com/products/switchbot-meter-pro-co2-monitor) support storage and hub-dependent alerts. Update figures vary, so no fixed interval promised. [Airthings UK](https://www.airthings.com/en-gb/view-plus) and [US](https://www.airthings.com/view-plus) cover radon, PM2.5, CO2, VOCs and hub power conditions.
- IKEA [UK 506.041.87](https://www.ikea.com/gb/en/p/alpstuga-air-quality-sensor-smart-50604187/) and [US 706.093.96](https://www.ikea.com/us/en/p/alpstuga-air-quality-sensor-smart-70609396/) document Matter over Thread and power accessories. [AirGradient ONE](https://www.airgradient.com/indoor/) and [Qingping Air Monitor 2](https://shop.qingping.co/products/qingping-air-monitor) are feature comparisons only.

## Weather evidence

- [WS2910](https://shop.ecowitt.com/products/ws2910) and [HP2553H](https://shop.ecowitt.com/products/hp2553h) explicitly distinguish UK 868 MHz and North America 915 MHz. [GW1201](https://shop.ecowitt.com/products/gw1101-gw1201) and [GW2001](https://shop.ecowitt.com/products/wittboy-gw2001) use the corresponding Europe and North America choices. Check the receiver label and each transmitter. No stock or plug assumption.
- [Home Assistant integration](https://www.home-assistant.io/integrations/ecowitt/) lists GW1200 and GW2000. [NWS exposure guidance](https://www.weather.gov/abq/coop_siting) informs siting only. No official station certification. All retail links are tagged model searches. No seller, exact listing, inventory or price verification.

## Local checks and release

Production build, distribution and smoke passed for 66 HTML pages. Astro check returned zero errors or warnings and one hint. Chromium followed homepage → guide directory → both guides at 320 and 1280 CSS pixels. Verified five rendered decision headings, four FAQ questions, eight model rows, five reference destinations, manufacturer anchors, hygrometer links, and both positions for every exact US and UK query and tag (32 buttons per viewport). No page overflow or selected axe WCAG A/AA violations. Full conformance and external marketplace results were not assessed. Manager to integrate after scale release, check CI, preview, production marker, routes and guarded IndexNow. Recovery by focused revert PR.
