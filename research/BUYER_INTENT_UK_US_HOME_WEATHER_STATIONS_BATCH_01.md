# UK/US Home Weather Stations — Batch 01

Date: 9 December 2026  
Branch: `research/buyer-intent-1000-batch-01`  
Pre-batch HEAD: `1b7715bc2c70f316084a00839240a8c697855e13`  
Status: research candidates only; not semantically approved or publishable.

## Category gap verification

The complete pre-batch source working index (7,510 data rows) and canonical inventory (1,000 rows) were parsed. The category search covered the principal naming families and adjacent purchase terminology, including home/personal/backyard weather station, wireless/Wi-Fi station, weather monitor, weather console, outdoor sensor array, rain gauge, anemometer, barometer, wind/rain sensors, solar/ultrasonic/no-moving-parts systems, local display/gateway/app, and model-family terms.

- Dedicated home/personal weather-station coverage: **0 source matches / 0 canonical matches**.
- Broader weather-related hits were reviewed individually; they concerned heat pumps, weatherproof EV chargers, solar panels, standby generators and outdoor products, not a home weather-station purchase.
- Thermometers and indoor thermo-hygrometers were not treated as full weather-station coverage.
- No new phrase was admitted based only on a zero-keyword scan; the category was corroborated by separate UK and US buyer guides below.

## Candidate batch and exact-normalized QA

- New candidates: **60** (UK 30, US 30).
- IDs: `UK-HWS-001..030`, `US-HWS-001..030`.
- Unique within batch: **60/60**.
- Collision with pre-batch source index: **0**.
- Collision with canonical inventory: **0**.
- Intra-batch duplicates: **0**.
- Rejected candidates: **0**; all 60 retained after the category-gap and buyer-intent screen.
- No existing records were modified or removed.

The phrase set covers consumer home/personal stations, wireless and Wi-Fi connectivity, display versus gateway/app setups, solar and ultrasonic sensor arrays, rain/wind measurement, garden/allotment use, smart-home/Home Assistant, local data, Weather Underground, expandable sensors, UK radio-band compatibility intent, budgets, premium systems, comparisons and replacement outdoor sensor arrays.

## Market evidence reviewed

### UK
- Products Compared, *Wi-Fi weather station buying guide: suite, radio, and plug*, updated October 2026: https://www.productscompared.co.uk/hub/climate-measuring/wifi-weather-station/sub/wifi-weather-station-buying-guide . It compares live UK listings and explicitly separates a true multi-sensor outdoor station from simple thermo-hygrometers and display-free gateways; it discusses 868/915 MHz compatibility and 2.4 GHz Wi-Fi. The publisher states there was no laboratory test.
- SmartHomeBuys, *Best Weather Station UK 2026: Ecowitt, Netatmo, Bresser*, updated 28 November 2026: https://smarthomebuys.co.uk/best-weather-station-uk/ . It covers Ecowitt, Netatmo and Bresser, UK 868 MHz variants, displays versus app-only gateways, Home Assistant and sensor bundles. It states its recommendations rely on manufacturer specifications and published reviews, not its own lab testing.

### US
- iTechGuides, *Best Home Weather Stations*, 2 October 2026: https://www.itechguides.com/best-home-weather-stations/ . It compares Tempest, Davis Vantage Vue/Pro2 and Ambient Weather models by sensors, data access, installation and expansion.
- Weather Station Advisor, *Best Home Weather Stations 2026: Tested & Reviewed*, updated 13 March 2026: https://weatherstationadvisor.com/ . It describes hands-on evaluation and compares Ambient Weather, Davis and AcuRite systems.
- Weather Underground, *Personal Weather Station Buying Guide*: https://www.wunderground.com/pws/buying-guide . It explains installation, accuracy, price bands, connectivity and beginner/enthusiast systems.

Evidence supports category existence and commercial comparison dimensions, not search volume, CPC, keyword difficulty, sales, current prices/stock or Amazon ASINs. UK and US radio variants are not interchangeable by assumption; any product-level research must verify exact regional model/bundle compatibility. No claim is made that we tested any product.

## Post-append inventory accounting

- Source index before batch: 7,510 rows / 7,503 exact-normalized unique (UK 3,348; US 4,155).
- Added: 60 unique (UK 30; US 30).
- Source index after batch: **7,570 rows / 7,563 unique** (UK **3,378**; US **4,185**).
- Canonical inventory: 1,000 unique, unchanged.
- Source/canonical overlap: **7**, unchanged; all seven are the previously documented UK sewing-machine and microwave phrases.
- Combined unique inventory: **7,563 + 1,000 - 7 = 8,556 / 12,527 (68.30%)**.
- Remaining: **3,971**.
- Seven source duplicate-excess rows, seven cross-layer overlaps and seven historical decision-ledger rows remain distinct and preserved.

## Limitations and non-actions

Candidates are not semantic approval, measured demand, full SERP qualification, product/ASIN verification, page QA or publication approval. The closed 241/241 semantic-pair and 19/19 SERP-proxy reviews were not rerun. No build, CI, PR, merge, deployment, production, website, Cloudflare, DNS, indexing or Amazon changes were made.
