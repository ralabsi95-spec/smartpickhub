# Buyer-intent discovery-proxy review — three additional pairs (6 December 2026)

**Branch:** `research/buyer-intent-1000-batch-01`  
**Scope:** research-only discovery proxy; not controlled Google SERP capture.  
**Queue:** 241 semantic human-review pairs.  
**Duplicate check:** all eight existing `SERP_PROXY*.csv` ledgers were inspected for the exact pair combinations before adding these records; none of the three pairs was present.

## Summary

| Market | Pair | Discovery-proxy disposition | Confidence |
|---|---|---|---|
| UK | LK-005 / LK-006 — keypad vs fingerprint smart lock | One broad smart-lock guide; separate access-method filters/sections | High |
| US | US-WH-112 / US-WH-113 — heat-pump water heater for 4 vs 6 people | One sizing guide; household scenarios in a sizing matrix | High |
| UK | PW-003 / PW-024 — car pressure washer vs battery car pressure washer | One car-cleaning guide; distinguish mains high-pressure from cordless low/medium-pressure classes | High |

## 1. UK smart locks — LK-005 / LK-006

**Exact phrases**
- A: “best smart lock with keypad UK”
- B: “best smart lock with fingerprint keypad UK”

**Evidence**
- FMB's UK smart-lock buying guide compares multiple entry mechanisms in one broad category, including fingerprint and keypad-code options.
- Nuki's UK product pages distinguish its code-only Keypad from Keypad 2, which supports fingerprint and code entry.
- Yale UK lists both a Smart Keypad and a Smart Fingerprint Keypad as accessories for its smart-lock ecosystem.

**Interpretation:** fingerprint is a meaningful access-method qualifier and affects compatible accessories and user experience, but it does not establish a separate URL target by itself.

**Recommended treatment:** one broad smart-lock guide with keypad-code and fingerprint sections/filters. Compare exact lock compatibility, code/fingerprint capacity, outdoor rating, power and guest-access controls. Keep both source intents as separate records.

**Limitations:** web discovery only; no paired Google top-10 URLs, overlap@10 or Jaccard score captured.

Sources:
- FMB UK: https://www.fmb.org.uk/homepicks/home-security/best-smart-locks/
- Nuki Keypad 2 UK: https://nuki.io/en-gb/products/keypad-2
- Nuki access-method comparison: https://nuki.io/en-gb/solutions/for-your-home/fingerprint-access
- Yale UK accessories: https://yalehome.co.uk/smart-locks/smart-lock-accessories/

## 2. US heat-pump water heaters — US-WH-112 / US-WH-113

**Exact phrases**
- A: “best heat pump water heater for four person household USA”
- B: “best heat pump water heater for six person household USA”

**Evidence**
- ENERGY STAR says tank sizing should follow local code first-hour-rating requirements and manufacturer recommendations; it also recommends considering higher-demand periods and upsizing where appropriate.
- PNNL Building America explains that first-hour rating measures delivered hot water over an hour and is more useful for selection than tank volume alone.
- NEEA's installation guidance highlights that heat-pump water-heater delivery can require additional sizing considerations.

**Interpretation:** four- versus six-person households represent different demand scenarios within one appliance category. Occupant count alone is not a reliable sizing rule; peak-hour use, bedrooms/bathrooms, first-hour rating, recovery and manufacturer guidance matter.

**Recommended treatment:** one US sizing guide with a household-scenario matrix, grounded in first-hour rating and actual peak demand. Keep both phrases distinct in the source inventory, but do not create separate household-count URLs from this proxy evidence.

**Limitations:** web discovery only; no paired Google top-10 URLs, overlap@10 or Jaccard score captured. Do not present the illustrative sizing tables as a universal code or product recommendation.

Sources:
- ENERGY STAR design and tank sizing: https://www.energystar.gov/partner-resources/residential_new/educational_resources/sup_program_guidance/heat_pump_water_heater_guide/design_considerations
- PNNL Building America: https://basc.pnnl.gov/resource-guides/heat-pump-water-heaters-single-family-homes
- NEEA installation tool: https://neea.org/wp-content/uploads/2025/03/Heat-Pump-Water-Heater-Installation-Tool-Product-Council.pdf

## 3. UK car pressure washers — PW-003 / PW-024

**Exact phrases**
- A: “best pressure washer for cars UK”
- B: “best battery pressure washer for cars UK”

**Evidence**
- Kärcher UK describes cordless/mobile cleaners as low- or medium-pressure devices and identifies vehicle cleaning among the applications for selected models.
- The Kärcher OC 6-18 is a concrete example of a battery-powered medium-pressure cleaner: 18 V platform, maximum 24 bar, up to 200 l/h and a stated runtime that varies by battery capacity.
- UK product comparison results list multiple battery-powered cleaners with vehicle-use classifications, alongside conventional pressure washers.

**Interpretation:** battery power is a meaningful portability and power-source filter, but battery-operated mobile cleaners may have materially different pressure and flow characteristics from conventional mains-powered pressure washers. They should not be compared as though all are equivalent high-pressure machines.

**Recommended treatment:** one car-cleaning guide with separate mains-powered high-pressure and cordless/mobile low- or medium-pressure sections. Compare pressure class, flow, battery runtime/platform, water source, nozzle and car-safe accessories. Keep both source intents distinct.

**Limitations:** web discovery only; no paired Google top-10 URLs, overlap@10 or Jaccard score captured. Product suitability must be checked against each model's manual and approved use; do not imply every cordless cleaner is suitable for every car-cleaning task.

Sources:
- Kärcher UK cordless pressure washers: https://www.karcher.com/gb/en/home-and-garden/products/cordless-pressure-washers-c6146
- Kärcher OC 6-18 UK product: https://www.karcher.com/gb/en/home-and-garden/products/oc-6-18-premium-cordless-medium-pressure-washer-p13285220
- Kärcher OC 6-18 technical sheet: https://s1.kaercher-media.com/documents/datasheets/machines/en_INT/1.328-520.0_PI_en_INT.pdf
- PriceSpy UK battery-powered category: https://pricespy.co.uk/c/pressure-washers?4665=34626

## Counter and status rules

- Unique discovery-proxy queue-pair coverage: **35/241 (14.5%)**, if the preceding 32/241 count and the three duplicate checks are retained.
- Pair-specific review-artifact coverage remains **241/241**; this is not a new count and does not imply SERP validation.
- Controlled Google Top 10 captures remain **0/241**.
- The separate owner-approved planning set remains **0/19 groups (0/38 exact-query pages)** captured.
- No Google overlap@10, Jaccard score, final URL map, merge approval or owner disposition is claimed.
- This work does not modify source phrases, the canonical inventory, semantic queue, products, guides, affiliate links, route map, `main` or production.
- No tests, GitHub Actions, PR, merge, deployment or paid/metered browser session was run.
