# Discovery-proxy review — buyer-intent pairs 16–19

**Date:** 7 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Evidence class:** search-provider discovery proxy only; not Google SERP capture.

## Executive result

The final four query pairs in the 19-group work queue received a paired-topic review. Existing provisional labels are retained, with product-specific caveats.

| Pair | Market / topic | Provisional triage | Proxy finding | Google capture |
|---|---|---|---|---|
| 16 | UK — BLUETTI AC200L expansion-battery compatibility | LIKELY_SAME_INTENT | Same named host and compatibility task; official BLUETTI UK pages show several battery families and model-specific limits/cables | NOT_CAPTURED |
| 17 | US — standby generator for 200A home service | LIKELY_SAME_INTENT | Same load-sizing task; service rating is not the generator's required kW output | NOT_CAPTURED |
| 18 | US — air purifier with low replacement-filter cost | LIKELY_SAME_INTENT | Same total-cost-of-ownership task; annual cost depends on genuine filter price and replacement interval | NOT_CAPTURED |
| 19 | US — short electric water heater for low ceiling/clearance | LIKELY_SAME_INTENT | Same constrained-height water-heater task; distinguish short and lowboy formats and actual rated capacity | NOT_CAPTURED |

## Pair-level observations

### 16 — UK BLUETTI AC200L expansion-battery compatibility

- Query A: `BLUETTI AC200L expansion battery UK`
- Query B: `BLUETTI AC200L compatible expansion battery UK`
- Same named host and compatibility decision; “compatible” does not change the buyer task.
- BLUETTI UK pages list compatible battery families, including B210/B230/B300K and newer B500K offerings. The AC200L product page describes supported combinations and capacity ceilings, while the B210 page states an extra cable is required and up to two B210 units are supported:
  - https://www.bluettipower.co.uk/products/ac200l-power-station
  - https://www.bluettipower.co.uk/products/b210-expansion-battery
  - https://www.bluettipower.co.uk/products/b500k-expansion-battery
- Retain `LIKELY_SAME_INTENT`. The manufacturer page and supporting material do not always present the same combinations identically; verify the current manual, exact battery SKU, cable and permitted pack count before any product claim.
- No controlled Google top-10 capture or overlap metric.

### 17 — US standby generator for a 200A electrical service

- Query A: `best standby generator for home with 200 amp service USA`
- Query B: `best home standby generator for 200 amp electrical service USA`
- Both ask how to choose a home standby generator for a house with a 200A service.
- Discovery material consistently warns that service amperage is not the same as generator kW demand: calculate actual simultaneous loads and motor starts; the transfer switch must match the service and load management may be needed.
- References:
  - https://www.portlandiaelectric.supply/pages/standby-generator-sizing
  - https://blog.norwall.com/standby-generators/what-size-generator-for-a-200-amp-service/
  - https://www.generac.com/residential-products/standby-generator-transfer-switches/automatic/rxguw200a3/
- Retain `LIKELY_SAME_INTENT`. Treat the 200A service as a system-design qualifier, not a promise that a 48 kW generator is required. Any final technical guidance must use current manufacturer documentation, applicable electrical code and qualified installation advice.
- No controlled Google top-10 capture or overlap metric.

### 18 — US air purifier with low replacement-filter cost

- Query A: `best air purifier with low cost replacement filters USA`
- Query B: `best air purifier with low filter replacement cost USA`
- Both express the same lifecycle-cost comparison: choose a purifier whose genuine replacement filters are affordable over time.
- Proxy references include model-by-model annual filter-cost reporting and a filter replacement guide:
  - https://www.pureairscout.com/guides/air-purifier-filter-cost-report
  - https://indoorbreathing.com/air-purifier-filter-replacement-cost-guide/
  - https://www.consumerreports.org/air-purifiers/air-purifiers-and-the-cost-of-clean-air-a6152505326/
- Retain `LIKELY_SAME_INTENT`. A fair comparison needs exact purifier/filter model, genuine filter price, published replacement interval, and a common annual or multi-year calculation. Do not treat filter cost as evidence of purification performance.
- No controlled Google top-10 capture or overlap metric.

### 19 — US short electric water heater for low ceiling/clearance

- Query A: `best short electric water heater for low ceiling USA`
- Query B: `best short electric water heater for low clearance usa`
- Both target a height-constrained electric storage water heater. “Low ceiling” and “low clearance” are near-equivalent constraints in this task.
- Manufacturer documentation distinguishes tall, short and lowboy tanks and shows that a lowboy marketed as a 40/50-gallon class can have a lower actual rated storage volume (for example 38/46.5 gallons in one manufacturer cut sheet). Exact dimensions and rated capacity must be checked:
  - https://www.americanwaterheater.com/media/41425/lpe50.pdf
  - https://www.midea.com/content/dam/midea-aem/us/water-heaters/electric-tank/mewh28l82s1/cut-sheet/MEWH28L82S1-Cut-Sheet.pdf
- Retain `LIKELY_SAME_INTENT`. Do not assume nominal gallon class, actual rated storage, tank height and first-hour rating are interchangeable.
- No controlled Google top-10 capture or overlap metric.

## Closure of the 19-group proxy review queue

- All **19/19 pairs** now have discovery-proxy notes (pairs 01–05 were already documented; 06–10 and 11–15 were added earlier in this session; this report closes 16–19).
- This closes the proxy-review queue only. It does **not** close the canonical Google capture queue.
- The canonical 19-group capture template remains 0/19 pairs captured; all 38 exact-query rows remain `NOT_CAPTURED`.
- No Google organic Top 10, ranking, location validation, overlap@10 or Jaccard has been claimed or calculated.
- Official candidate counter remains **6,720 / 10,000** (UK 3,470; US 3,250). No phrase inventory rows or IDs changed.
- Semantic review remains 241/241 complete and was not repeated.
- No paid research or metered browser automation was used.

## Next action

Stop adding more proxy-only reviews to this 19-pair queue. Focus on a reproducible, free Google desktop/signed-out capture workflow; if that cannot be established without paid credits or account-specific access, keep the Google capture status honestly at 0/19 and move to the next useful project task.
