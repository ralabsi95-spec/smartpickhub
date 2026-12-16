# Adjacent-intent routing audit — 634 phrases

**Date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Source:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv`

## Purpose and result

Audited all **634** rows currently marked `ADJACENT_INTENT_REVIEW`, grouping by source family rather than trusting the prior destination slug. The previous labels often used broad "smart-home" or "monitor" proximity, which is not enough to justify a page route.

The 634 rows split into the following practical subject families:

| Family | Market | Phrases | Provisional routing recommendation |
|---|---|---:|---|
| Garage door openers, controllers, remotes and fitment | US | 169 | Separate garage-door equipment family; split opener hardware, retrofit controllers and replacement/accessory intent into sections or separate guides only if SERPs/products justify |
| Water-leak sensors and automatic shut-off | UK + US | 124 | Distinct water-leak detection/protection guide family; do not route to camera pages |
| Smart lighting, smart bulbs, switches, plugs and home-energy monitoring | UK + US | 113 | Split into lighting and smart plugs/energy monitoring if the phrase groups/SERPs show distinct tasks |
| USB microphones | UK + US | 96 | Distinct microphone guide family; webcam pages may link to it but do not absorb the core buyer intent |
| Smart thermostat compatibility | US | 50 | Distinct thermostat / HVAC compatibility family |
| Travel adapters | US | 29 | Travel-accessory family; not a portable power-station product comparison |
| 2.5GbE network switches | UK | 27 | Network switching family; could be linked from router guide, but not treated as router coverage |
| Portable monitors | US | 19 | Portable display family; decide whether a dedicated guide is warranted versus a clearly separate section |
| HVAC / furnace air filters | US | 3 | Small compatibility subtopic; assess whether it belongs in a future HVAC/air-quality parent guide |
| Reverse-osmosis water-filter leak protection | US | 2 | Route to the water-filtration family; avoid confusing water-purification equipment with camera/security content |
| EV charger energy/vehicle compatibility | US | 2 | Route to US home EV charging family; retain connector/electrical-market distinctions |

Total: **634**.

## Source-family evidence and important splits

- Garage-door equipment: 119 phrases from `BUYER_INTENT_US_BATCH_08.csv` (117 opener/remote/accessory queries plus two keypad queries) and 50 from `BUYER_INTENT_US_SMART_GARAGE_DOOR_CONTROLLERS_BATCH_25.csv`. The existing security-camera slug is not an acceptable canonical route for all these tasks.
- Water-leak detection: 74 US phrases from `BUYER_INTENT_US_WATER_LEAK_DETECTION_BATCH_20.csv` and 50 UK phrases from `BUYER_INTENT_UK_WATER_LEAK_DETECTION_BATCH_27.csv`. Preserve market-specific product and alert/connectivity differences.
- Smart home electrical/lighting: 58 US phrases from `BUYER_INTENT_US_BATCH_02.csv` and 55 UK phrases from `BUYER_INTENT_1000_BATCH_03.md`. These include smart bulbs, Matter/Zigbee ecosystems, switches, smart plugs, power strips and energy monitoring. Do not assume all 113 belong on one page; the buyer tasks may split into at least lighting vs plugs/energy monitoring.
- USB microphones: 48 UK and 48 US phrases were routed to the webcam guide solely by proximity to video calls/streaming. Microphone pickup, polar patterns, XLR/USB, gain, monitoring and podcast use form a separate product decision set.
- Smart thermostat compatibility: 50 US phrases from `BUYER_INTENT_US_SMART_THERMOSTAT_COMPATIBILITY_BATCH_24.csv`; these need US HVAC wiring, C-wire, heat-pump/furnace and system compatibility evidence, not camera coverage.
- Travel adapters: 29 US phrases from `BUYER_INTENT_US_TRAVEL_ADAPTERS_BATCH_04.csv`; distinguish plug shape, voltage conversion, USB-C power delivery and destination-country requirements.
- Network switches: 27 UK phrases from `BUYER_INTENT_2_5GBE_SWITCHES_UK_BATCH_05.csv`; distinguish managed/unmanaged, PoE, port count and multi-gig switching from Wi-Fi router selection.
- Portable monitors: 19 US phrases from `BUYER_INTENT_US_PORTABLE_MONITORS_BATCH_03.csv`; the existing 4K USB-C desktop monitor guide is not automatically sufficient.
- The remaining small groups are HVAC filters (3), RO water-filter installation/leak protection (2) and EV charging (2). Their prior route labels should be corrected to their actual parent category.

## Recommended next routing decisions

1. Correct the 634 rows by source family and buyer task before any page-content work; do not retain the prior broad slug just because it was present in the export.
2. Create or reuse canonical page families for garage door equipment, leak detection, smart lighting/electrical controls, USB microphones, smart thermostats, travel adapters, network switches and portable monitors only after checking the 25 approved guides and all 12 drafts.
3. Keep accessories and compatibility phrases in their relevant parent guide where the buyer task is genuinely accessory/fitment-led; do not turn every accessory phrase into a separate page.
4. Preserve UK/US market boundaries, voltage, plug types, electrical code context, radio/ecosystem compatibility and product model differences.
5. Update the master phrase register only when a canonical route and section have been chosen; then verify the actual page text before changing any row to content-covered.

## Status and non-actions

This is a routing audit and recommendation, not editorial approval, SERP validation or completed content. No row is marked content-complete or QA-passed here. No site source, product catalogue, guide text, publication status, URL, production/main, research branch, Cloudflare, DNS, Search Console, build, CI or deployment was changed.
