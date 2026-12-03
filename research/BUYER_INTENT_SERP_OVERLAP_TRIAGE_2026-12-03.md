# SERP overlap triage — 19 owner-approved planning pairs

Date: 3 December 2026  
Branch: research/buyer-intent-1000-batch-01  
Scope: preliminary web evidence triage only; not a completed top-10 SERP overlap audit.

## Result

- 19/19 owner-approved pairs reviewed for preliminary intent alignment.
- Most are provisionally aligned as same-intent wording variants; groups 10–13 are only same-capacity wording variants and remain distinct across 40/50/55/80-gallon capacities.
- **0/19 have verified top-10 URL overlap.** Search snippets and topical pages are triage evidence, not paired rank-result datasets.
- No source records were changed or removed. No redirects, page creation, catalogue updates, publication, PR, merge, CI run or production change occurred.

## Group triage

| Group | Market | Preliminary classification | Rationale / caution |
|---|---|---| 
| 01 | UK | LIKELY_SAME_INTENT | Lenovo UK guide explicitly treats small computer speakers as a desk-space purchase; supports shared topic, but paired top-10 sets were not captured. |
| 02 | US | LIKELY_SAME_INTENT | Wording differs only by article/preposition; no paired US top-10 evidence captured. |
| 03 | US | LIKELY_SAME_INTENT | Same core product and desk-space qualifier; UK contextual evidence exists but US paired results were not captured. |
| 04 | UK | LIKELY_SAME_INTENT | Both specify the same 3.0 kW capacity; no paired UK result sets captured. |
| 05 | UK | LIKELY_SAME_INTENT | UK category results group American-style and non-plumbed water-dispenser models; common task, not definitive SERP overlap. |
| 06 | UK | LIKELY_SAME_INTENT | Near-identical wording; explanatory guide treats supported expansion count as a compatibility question. UK paired top-10 absent. |
| 07 | US | LIKELY_SAME_INTENT | Exact model and compatibility task are identical; EcoFlow official page lists DELTA 2 Max extra battery configuration. |
| 08 | US | LIKELY_SAME_INTENT | Identical core query apart from market suffix; two current guides address the same purchase comparison. |
| 09 | US | LIKELY_SAME_INTENT | Same generator plus cold-weather-kit intent; manufacturer accessory documentation confirms model-specific compatibility. No paired top-10 captured. |
| 10 | US | SAME_CAPACITY_VARIANT_PROVISIONAL | Both target 40-gallon electric tank heaters; 'tank' is added but no paired top-10 captured. |
| 11 | US | SAME_CAPACITY_VARIANT_PROVISIONAL | Both target 50-gallon electric tank heaters; dedicated 50-gallon guides exist, but paired query overlap is untested. |
| 12 | US | SAME_CAPACITY_VARIANT_PROVISIONAL | Both target 55-gallon electric tank heaters; no paired top-10 evidence captured. |
| 13 | US | SAME_CAPACITY_VARIANT_PROVISIONAL | Both target 80-gallon electric tank heaters; manufacturer document confirms product class but not SERP overlap. |
| 14 | UK | LIKELY_SAME_INTENT | Both are ThinkPad-specific USB-C dock selection queries; comparison content and Lenovo listings target this task. Paired top-10 absent. |
| 15 | UK | LIKELY_SAME_INTENT | UK guides use both phrases for smart alarm kit selection; topical overlap exists but exact top-10 URL intersection is unmeasured. |
| 16 | UK | LIKELY_SAME_INTENT | Same model-specific compatibility question; BLUETTI manual confirms compatible battery models and supported quantities. |
| 17 | US | LIKELY_SAME_INTENT | Both specify a home standby generator for a 200A service; close paraphrase, but no paired top-10 captured. |
| 18 | US | LIKELY_SAME_INTENT | Both express total-cost intent centred on replacement-filter cost; no paired top-10 captured. |
| 19 | US | LIKELY_SAME_INTENT | Both describe short/low-clearance electric water heaters; no paired top-10 captured. Height, diameter and capacity remain explicit. |

## Evidence sources

- Group 01: [source](https://www.lenovo.com/gb/en/knowledgebase/how-to-choose-the-best-small-computer-speakers-for-2026/)
- Group 03: [source](https://www.lenovo.com/gb/en/knowledgebase/how-to-choose-the-best-small-computer-speakers-for-2026/)
- Group 05: [source](https://www.idealo.co.uk/list/124045109/non-plumbed-american-fridge-freezers.html); [source](https://www.basilknipe.com/collections/american-style-fridge-freezers-basil-knipe-electrics/non-plumbed)
- Group 06: [source](https://bestportablepowerstation.org/learn/expansion-battery-options/)
- Group 07: [source](https://us.ecoflow.com/pages/smart-extra-batteries)
- Group 08: [source](https://watthourlab.com/guides/power-station-expansion-battery/); [source](https://www.thesolarlab.com/how-tos/expansion-battery-vs-second-power-station)
- Group 09: [source](https://pdf.lowes.com/productdocuments/d876500b-a8af-4226-ba71-ae457d12aafc/01357528.pdf)
- Group 11: [source](https://thewaternerd.com/best-50-gallon-electric-water-heater/); [source](https://sweethomeadvisor.com/best-electric-water-heaters-50-gallon/)
- Group 13: [source](https://americanstandardwaterheaters.com/wp-content/uploads/2023/05/ASWH_Product-Sheet_Commercial_Electric-Light-Duty-80-Gal_2.7.25-1.pdf)
- Group 14: [source](https://computercompatibility.com/best-docking-stations-dual-monitors-2026/); [source](https://www.shop-smarty.co.uk/docking-stations/brands/lenovo)
- Group 15: [source](https://www.warmzilla.co.uk/blog/best-smart-alarm-systems); [source](https://www.goodhousekeeping.com/uk/product-reviews/tech/g32912843/best-smart-alarm-systems/); [source](https://www.smarttechstuff.co.uk/smart-security/best-smart-alarm-system.html)
- Group 16: [source](https://s4.bluettipower.com/bluetti_lgf/support/2025/05/cca63f10-4c44-4b89-9e33-d235f2c19f93.pdf)

## Decision gate

Do not mark any row SERP_OVERLAP_CONFIRMED until both exact queries have comparable first-page result sets recorded: query, market, capture date, top-10 URLs, page types, common URLs and interpretation. Wording similarity or a generic article is insufficient. For groups 10–13, preserve gallon-capacity distinctions unless a broader size-comparison hub is independently supported by SERP evidence and editorial value.

## Next work

1. Capture exact paired top-10 result sets for all 19 query pairs in market-specific context.
2. Record URL intersection and page-type overlap; decide CONSOLIDATE, KEEP_SEPARATE or HUMAN_REVIEW per group.
3. Then revise the owner disposition register and route phrases to guide architecture.
4. Continue the 241 human-review pairs by category after this gate. Do not create or publish pages yet.
