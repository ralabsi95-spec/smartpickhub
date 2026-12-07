# Discovery-proxy review — buyer-intent pairs 11–15

**Date:** 7 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Evidence class:** search-provider discovery proxy only; not Google SERP capture.

## Executive result

Five more query pairs (10 exact queries) received a paired-topic review. Existing provisional triage labels are retained, with important capacity and compatibility caveats.

| Pair | Market / topic | Provisional triage | Proxy finding | Google capture |
|---|---|---|---|---|
| 11 | US — 50-gallon electric water heater | SAME_CAPACITY_VARIANT_PROVISIONAL | Same 50-gallon electric storage-heater task; retailer/review pages cover this capacity | NOT_CAPTURED |
| 12 | US — 55-gallon electric water heater | SAME_CAPACITY_VARIANT_PROVISIONAL | Search results frequently substitute 50-gallon closest matches; exact 55-gallon residential availability needs validation | NOT_CAPTURED |
| 13 | US — 80-gallon electric water heater | SAME_CAPACITY_VARIANT_PROVISIONAL | 80-gallon results exist but mix heat-pump, conventional/resistance, and commercial models; exact type must be retained | NOT_CAPTURED |
| 14 | UK — USB-C dock for Lenovo ThinkPad | LIKELY_SAME_INTENT | Same ThinkPad dock-selection task; Lenovo's official UK 40AY page and compatibility notes make host-port/generation checks essential | NOT_CAPTURED |
| 15 | UK — smart home alarm system | LIKELY_SAME_INTENT | UK smart-alarm/home-security buying guides cover both phrasings; monitoring and subscription model may create sub-intents | NOT_CAPTURED |

## Pair-level observations

### 11 — US 50-gallon electric water heater

- Query A: `best 50 gallon electric water heater USA`
- Query B: `best 50 gallon electric tank water heater usa`
- “Tank” clarifies the storage form; both target the same nominal capacity and electric heating type.
- Proxy results include dedicated 50-gallon electric-water-heater guides:
  - https://thewaternerd.com/best-50-gallon-electric-water-heater/
  - https://sweethomeadvisor.com/best-50-gallon-water-heater-review/
- Keep `SAME_CAPACITY_VARIANT_PROVISIONAL`. Separate resistance-electric, heat-pump hybrid, gas and tankless products in any future content; verify voltage, first-hour rating, installation and exact model.
- No controlled Google top-10 capture or overlap metric.

### 12 — US 55-gallon electric water heater

- Query A: `best 55 gallon electric water heater USA`
- Query B: `best 55 gallon electric tank water heater usa`
- The phrasing is equivalent, but proxy evidence raises a product-availability/data-quality warning: a dedicated 55-gallon guide reports that the closest current household electric models it found are 50-gallon alternatives, not exact 55-gallon units.
- Reference: https://www.pickhvac.com/best-55-gallon-electric-water-heater/
- Keep the existing provisional same-capacity label for the query pair, but do **not** assume there are suitable 55-gallon products. Verify the actual nominal/rated capacity and market availability before drafting or adding products. Do not silently replace 55 with 50.
- No controlled Google top-10 capture or overlap metric.

### 13 — US 80-gallon electric water heater

- Query A: `best 80 gallon electric water heater USA`
- Query B: `best 80 gallon electric tank water heater usa`
- Both target the same 80-gallon electric storage category, but results mix heat-pump and resistance-electric designs, residential and commercial products, and exact 80-gallon versus smaller alternatives.
- Proxy references:
  - https://www.pickhvac.com/best-80-gallon-electric-water-heater/
  - https://www.hotwater.com/commercial/water-heaters/commercial-electric-tank-2/
  - https://www.lennox.com/residential/products/water-heaters/electric/80-gallon-electric-water-heater
- Keep `SAME_CAPACITY_VARIANT_PROVISIONAL`, while treating system type (heat-pump vs resistance), residential/commercial use, voltage and physical dimensions as hard facets. Do not imply every result is a like-for-like household replacement.
- No controlled Google top-10 capture or overlap metric.

### 14 — UK USB-C dock for Lenovo ThinkPad

- Query A: `USB-C dock for Lenovo ThinkPad UK`
- Query B: `best USB-C dock for Lenovo ThinkPad UK`
- Both express a ThinkPad-specific dock selection task; “best” adds recommendation framing but not a different core purchase task.
- Lenovo's official UK listing identifies the ThinkPad Universal USB-C Dock 40AY0090UK. Lenovo notes that USB-C/Thunderbolt docks require compatible host USB-C Alt Mode or Thunderbolt protocols and that some advanced functions differ across systems:
  - https://www.lenovo.com/gb/en/p/accessories-and-software/docking/docking-usb-docks/40ay0090uk
  - https://support.lenovo.com/gb/en/solutions/pd500519-thinkpad-universal-usb-c-dock-overview-and-service-parts
- Retain `LIKELY_SAME_INTENT`. Future comparisons must verify exact ThinkPad generation, host port/protocol, display output, power delivery and UK SKU. A USB-C-shaped connector alone does not guarantee all dock features.
- No controlled Google top-10 capture or overlap metric.

### 15 — UK smart home alarm system

- Query A: `best smart home alarm system UK`
- Query B: `best smart alarm system UK`
- UK buying guides and comparison pages cover both smart alarms and home security systems:
  - https://www.fmb.org.uk/homepicks/home-security/the-best-home-security-systems/
  - https://www.warmzilla.co.uk/blog/best-smart-alarm-systems
  - https://www.smarttechstuff.co.uk/smart-security/best-smart-alarm-system.html
- Retain `LIKELY_SAME_INTENT` provisionally. Before any URL decision, separate DIY/self-monitoring kits from professionally monitored/contract-based systems if Google results or buyer tasks materially diverge. Subscription costs, cellular backup, monitoring response, smart-home integrations and regional service availability are key facets.
- No controlled Google top-10 capture or overlap metric.

## Data-quality and counting rules

- No candidate phrases were added or removed. Official exact-normalized counter remains **6,720 / 10,000** (UK **3,470**; US **3,250**).
- Capacity groups 40, 50, 55 and 80 gallons remain distinct. Do not consolidate them merely because a retailer offers nearest-size substitutes.
- This remains discovery-proxy research. No Google organic Top 10, rank, location validation, overlap@10 or Jaccard was captured/calculated.
- Canonical Google template remains unchanged; pairs 01–15 remain `NOT_CAPTURED`.
- The completed semantic review remains **241/241** and was not repeated.
- No paid research or metered browser service used.

## Next action

Continue with pairs 16–19, then return to the unresolved capture-method problem. Any future URL/page decisions require controlled Google evidence or a clearly labelled provisional editorial rationale.
