# US Batch 04 — Home EV charger buyer-intent seeds

- **Market:** United States (US only)
- **Cluster:** US-04 — residential Level 2 EV charging equipment
- **File:** `research/BUYER_INTENT_US_BATCH_04.csv`
- **Count:** 50 candidate phrases (US-EV-001–US-EV-050)
- **Status:** research-only raw candidates; not validated keywords, page proposals, or product recommendations.

## Scope
Phrase coverage spans 240V Level 2 chargers; hardwired vs NEMA 6-50/14-50; amperage and circuit fit; J1772/NACS connector intent; vehicle fit; smart scheduling, utility rates, solar and load management; indoor/outdoor installation; cable length and accessories; two-vehicle power sharing; certification and value comparisons.

## Evidence reviewed
- US EPA, Getting Started with Home EV Charging: https://www.epa.gov/greenvehicles/getting-started-home-ev-charging
- US Department of Energy, Alternative Fuels Data Center — Charging Electric Vehicles at Home: https://afdc.energy.gov/fuels/electricity-charging-home
- ENERGY STAR, Electric Vehicle Chargers: https://www.energystar.gov/products/ev_chargers
- ChargePoint Home Flex product/configuration details: https://www.chargepoint.com/drivers/home
- ChargePoint Home Flex pre-purchase installation and outlet guidance: https://www.chargepoint.com/drivers/home/before-you-buy

These sources establish real decision dimensions, not keyword demand. The EPA distinguishes 120V Level 1 from 240V Level 2, identifies J1772 and J3400/NACS connector considerations, and recommends professional assessment for new circuits. DOE/ENERGY STAR similarly emphasize electrical capacity, certified equipment and qualified installation. ChargePoint documents product-specific amperage, plug and hardwire configurations; those specifications must not be generalized to other brands.

## Qualification and safety gates
1. Never advise DIY electrical installation or prescribe a breaker/circuit from a keyword phrase. Electrical service capacity, conductor, breaker, receptacle, GFCI, permits and local code require a qualified electrician and jurisdiction-specific review.
2. Treat NEMA 14-50 and 6-50 as distinct receptacle configurations; do not imply interchangeable plugs or that an existing outlet is correctly wired or suitable.
3. J1772 and J3400/NACS vehicle compatibility is model-year and adapter dependent. Verify the exact vehicle inlet, adapter approval and charger SKU.
4. Charging current is constrained by the EVSE setting, branch circuit, installation and vehicle onboard charger. Do not equate advertised maximum amperage with every home's usable charging rate.
5. Outdoor suitability, cable length, cold-weather claims, load management, solar integration, utility programmes and offline operation require exact-model/manual verification.
6. Certification must be checked against the exact model and recognised listing; never infer UL/ETL or ENERGY STAR status from brand-level claims.
7. This batch does not identify or approve products, ASINs, Amazon.com listings, prices, ratings, stock, incentives or installation costs.

## Deduplication and measurement limits
- The 50 phrases are distinct within this CSV by construction.
- Full exact and semantic deduplication against every historical UK/US CSV has not been completed; do not claim repository-wide uniqueness.
- Search volume, keyword difficulty, CPC, SERP composition and conversion data were not collected. Phrases remain candidates only.

## Work not performed
No guide draft, product record, ASIN, direct affiliate URL, price, rating, image, publication, production change, PR, merge, deployment, GitHub Actions or interim test was performed.

## Next
Continue with a different unworked market/category cluster, then run the consolidated exact/semantic deduplication and SERP qualification pass once the planned research batches are complete. Keep all work on the research branch.
