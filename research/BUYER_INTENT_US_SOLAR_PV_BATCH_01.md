# US residential solar PV candidate batch 01 — 6 December 2026

## Delivery
- CSV: `research/BUYER_INTENT_US_SOLAR_PV_BATCH_01.csv`
- Records: 100 exact-normalized candidate phrases.
- IDs: `US-SPV-001` through `US-SPV-100`.
- Market: United States.
- Research-only; no product, guide, editorial or publication approval is implied.

## Coverage
1. Residential rooftop panel/system selection by property and roof type.
2. Panel technology, wattage classes, efficiency, shading and climate suitability.
3. System sizing for common US home sizes and electricity usage.
4. String, hybrid and microinverters, monitoring, optimisers and rapid shutdown.
5. Rooftop mounting/racking and accessories for common roof materials.
6. Installer selection, NABCEP credentials, warranties and maintenance.
7. Installed costs, financing, loan/lease/PPA comparison and ownership transfer.
8. Existing battery/inverter integration, EV and heat-pump household scenarios.
9. Utility net-metering/export compensation and state/utility variation.
10. Community solar comparison and homeowner suitability.

## Evidence reviewed
- US Department of Energy, Homeowner's Guide to Solar: https://www.energy.gov/cmei/systems/homeowners-guide-solar
- US Department of Energy, Consumer Guide to Buying a House with Solar Panels: https://www.energy.gov/cmei/systems/consumers-guide-buying-house-solar-panels
- US Department of Energy, Walk Me Through It: A Step-By-Step Guide for Consumers Going Solar: https://www.energy.gov/cmei/systems/articles/walk-me-through-it-step-step-guide-consumers-going-solar
- ENERGY STAR, Rooftop Solar: https://www.energystar.gov/products/rooftop_solar
- Federal Trade Commission, Solar Power for Your Home: https://consumer.ftc.gov/articles/solar-power-your-home
- Solar Energy Industries Association, Residential Consumer Guide to Solar Power: https://seia.org/wp-content/uploads/2025/01/Resi-Guide-to-Solar-Power-v8.0.pdf

The sources support roof suitability, shading, orientation, system sizing, inverters, installation proposals, installer credentials, warranties, net metering, financing models, ownership/lease/PPA distinctions, community solar and local incentive variation. They do not validate search volume or the SERP intent of every phrase.

## Exact-normalized collision screening
- First screen: all 9 existing audit chunks plus the 11 historical US batch CSVs (20 files total).
- Rows read: 7,159; distinct normalized phrases: 5,670.
- New candidates: 100; accepted in first screen: 100; exact collisions: 0.
- Supplementary screen: the four subsequent UK candidate batches (EV chargers, home battery storage, air-source heat pumps and solar PV) plus the combined UK/US water-softener batch.
- Supplementary rows read: 629; distinct normalized phrases: 629; collisions: 0.
- Total screening coverage: 25 source CSV files across 7,788 source rows (5,670 + 629 distinct normalized source phrases, with overlap between the historical staged rows and subsequent batch data not inferred beyond exact checks).
- Normalization: Unicode NFKC, lowercase, curly apostrophe normalization, ampersand to "and", punctuation removal and whitespace collapse.
- Exact-text screening does not prove semantic uniqueness.

## Candidate programme impact
- Previous snapshot: UK 3,149 / 5,000; US 3,150 / 5,000; total 6,299 / 10,000 (62.99%).
- Added: US +100; UK +0.
- New snapshot: UK 3,149 / 5,000; US 3,250 / 5,000; total 6,399 / 10,000 (63.99%).
- Remaining: UK 1,851; US 1,750; total 3,601.

## Boundaries and next steps
- These are candidate phrases, not measured search demand, SERP-qualified intent clusters, product records, guide assignments or approved pages.
- State and utility rules for interconnection, net metering/export compensation, permits and incentives vary and can change; verify locally and at publication time. Do not publish generic national eligibility claims as universal facts.
- Do not repeat the completed 241/241 semantic review.
- No tests, CI, GitHub Actions, main/production, PR, merge, deployment, Cloudflare, DNS or domain changes were made for this batch.
