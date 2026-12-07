# Discovery-proxy review — buyer-intent pairs 06–10

**Date:** 7 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Evidence class:** search-provider discovery proxy only. This is not Google SERP capture.

## Executive result

Five additional query pairs (10 exact queries) received a paired-topic review. Their existing provisional triage labels are retained; no pair is promoted to a final URL/cannibalisation decision.

| Pair | Market / topic | Provisional triage | Proxy finding | Google capture |
|---|---|---|---|---|
| 06 | UK — portable power-station expansion battery maximum count | LIKELY_SAME_INTENT | Near-identical wording; UK compatibility material treats supported pack count as a model-specific check | NOT_CAPTURED |
| 07 | US — EcoFlow DELTA 2 Max extra-battery compatibility | LIKELY_SAME_INTENT | Exact model/task match; EcoFlow's official compatibility page documents the DELTA 2 Max pack and a two-pack maximum | NOT_CAPTURED |
| 08 | US — expansion battery versus second power station | LIKELY_SAME_INTENT | Multiple comparison guides address the same buyer decision; key distinction is added Wh versus additional inverter/outlets | NOT_CAPTURED |
| 09 | US — standby generator with cold-weather kit | LIKELY_SAME_INTENT | Same generator/accessory task; Generac confirms accessory fit depends on exact model, year and configuration | NOT_CAPTURED |
| 10 | US — 40-gallon electric water heater | SAME_CAPACITY_VARIANT_PROVISIONAL | Retail/category results consistently present 40-gallon electric tank products; keep 40-gallon capacity explicit | NOT_CAPTURED |

## Pair-level observations

### 06 — UK portable power-station expansion battery maximum count

- Query A: `portable power station expansion battery maximum number UK`
- Query B: `portable power station expansion battery maximum number supported UK`
- The wording difference is only the addition of “supported”; both express the same compatibility/quantity question.
- A UK compatibility guide surfaced in the discovery proxy and emphasizes checking the exact host model, pack count, cable and port rather than assuming a universal battery connector: https://ferncharge.co.uk/guides/extra-battery-compatibility/
- Keep `LIKELY_SAME_INTENT` provisionally. The maximum number is not a universal category-wide answer; it must be reported by exact station model.
- No controlled Google top-10 capture or overlap metric.

### 07 — US EcoFlow DELTA 2 Max extra-battery compatibility

- Query A: `EcoFlow Delta 2 Max extra battery compatibility`
- Query B: `EcoFlow DELTA 2 Max extra battery compatibility USA`
- Same named host model and compatibility task; “USA” is a market qualifier, not a distinct intent.
- EcoFlow's official US compatibility page lists the DELTA 2 Max Extra Battery (2,048 Wh), identifies compatible DELTA-family hosts, and states that DELTA 2 Max supports up to two extra batteries: https://us.ecoflow.com/pages/smart-extra-batteries
- Retain `LIKELY_SAME_INTENT`. Any product content must follow the current official model compatibility table, not third-party cross-brand assumptions.
- No controlled Google top-10 capture or overlap metric.

### 08 — US expansion battery versus second power station

- Query A: `portable power station expansion battery vs second power station`
- Query B: `portable power station expansion battery vs second power station USA`
- Both queries ask the same comparative purchase question. Search-provider results include dedicated comparison material from WattHourLab and The Solar Lab; another US-focused comparison explains the trade-off between added storage and a separate power system.
- Useful proxy references:
  - https://watthourlab.com/guides/power-station-expansion-battery/
  - https://www.thesolarlab.com/how-tos/expansion-battery-vs-second-power-station
  - https://thehomebackup.com/solar-generators/extra-battery-vs-second-station/
- Core decision dimension: an expansion battery adds energy capacity/runtime but does not increase the host inverter's output; a second station brings a separate inverter and outlets. Exact compatibility, price and availability remain model- and date-specific.
- Retain `LIKELY_SAME_INTENT`; no separate URL based on a country suffix alone.
- No controlled Google top-10 capture or overlap metric.

### 09 — US standby generator with cold-weather kit

- Query A: `best standby generator with cold weather kit USA`
- Query B: `best standby generator cold weather kit USA`
- Both target selection of a home standby generator for cold-weather operation/accessory compatibility.
- Generac's official support material says accessory compatibility varies by generator model, production year, controller and accessory; it also distinguishes battery, oil-filter and breather warmers: https://support.generac.com/s/article/What-is-a-Generac-Cold-Weather-Kit
- Independent discovery results include a cold-weather standby-generator buying guide, but editorial roundup claims are not manufacturer compatibility evidence: https://www.bobvila.com/reviews/best-standby-generators/
- Retain `LIKELY_SAME_INTENT`. Keep kit fit and installation constraints model-specific; do not generalize one kit across the range.
- No controlled Google top-10 capture or overlap metric.

### 10 — US 40-gallon electric water heater

- Query A: `best 40 gallon electric water heater USA`
- Query B: `best 40 gallon electric tank water heater usa`
- The category modifier “tank” clarifies the product form but does not appear to change the underlying 40-gallon electric storage-heater buying task.
- Home Depot's category results for 40-gallon electric tank water heaters surface multiple residential 40-gallon models, including Rheem medium/tall variants: https://www.homedepot.com/b/Plumbing-Water-Heaters-Tank-Water-Heaters/40-gal/Electric/N-5yc1vZ2fkoqepZ1z1t3okZ1z20els
- A separate 40-gallon water-heater guide also treats the 40-gallon electric tank as one product class while distinguishing short/medium/tall form factors and first-hour performance: https://www.pickhvac.com/best-indirect-water-heater-40-gallon/
- Retain `SAME_CAPACITY_VARIANT_PROVISIONAL`; 40 gallons remains a hard capacity facet and must not be merged with 50-, 55- or 80-gallon groups.
- No controlled Google top-10 capture or overlap metric.

## Data-quality and counting rules

- These reviews do not add or subtract candidate phrases. The official exact-normalized candidate counter remains **6,720 / 10,000** (UK **3,470 / 5,000**; US **3,250 / 5,000**).
- No candidate source strings, source IDs or canonical inventory rows were changed.
- No Google organic top-10 URLs, rank positions, location validation, overlap@10 or Jaccard values were captured or calculated.
- The canonical 19-group Google capture template remains unchanged; pairs 01–10 remain `NOT_CAPTURED` until a genuine reproducible Google capture is made.
- The completed semantic review remains **241/241**; it was not repeated.
- No paid research credits, paid browser automation or metered service was used.

## Next action

Continue discovery-proxy triage with pairs 11–15 only if it materially advances routing decisions, while separately pursuing a genuinely reproducible free Google capture workflow. Do not relabel proxy evidence as Google data.
