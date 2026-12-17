# UK Home EV Chargers — 89-phrase routing decision

**Date:** 17 December 2026  
**Source family:** `research/BUYER_INTENT_UK_HOME_EV_CHARGERS_BATCH_01.csv`  
**Baseline:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv`  
**Catalogue reviewed:** `src/data/products.json` on `launch/page-pipeline-parallel-20261209`  
**Status:** Routing proposal only — not content integration, QA, publication approval or verified coverage.

## Decision

The current catalogue has no dedicated UK home-EV-charger guide. The published USB-C GaN charger guide concerns consumer device charging and is not a valid destination for fixed EV chargepoints.

Recommend one substantial UK-first guide:

**Working title:** “Home EV Chargers UK: 7kW vs 22kW, Smart Charging, Solar and Installation Checks”  
**Conditional slug:** `home-ev-chargers-uk-buying-guide`

Route **UK-HC-001–076 and UK-HC-085–089 (81 phrases)** to sections of the proposed guide. Keep **UK-HC-077–084 (8 phrases)** in a separate exact-model accessories/replacement queue. Do not create thin cable, holster, RFID, CT-clamp or sensor pages until exact charger compatibility and safe supply channels are verified.

This category has a stronger potential hardware/affiliate fit than fixed solar-PV or home-battery systems, but many chargepoints are sold with installation packages and require an electrician. Do not treat an Amazon hardware listing as a complete installation service, and do not recommend DIY electrical installation.

## Phrase allocation — all 89 source IDs accounted for exactly once

| Source IDs | Count | Proposed section | Treatment |
|---|---:|---|---|
| UK-HC-001–020 | 20 | Charger type, rated power, property/parking fit, outdoor suitability, tethered vs untethered and Type 2 | Main guide. Explain real installation constraints for flats/shared parking and distinguish the charger unit from the installation service. |
| UK-HC-021–030 | 10 | Cable lengths, socket/locking options, RFID, app, Wi-Fi, 4G and Ethernet | Main guide. Verify exact model options; cable length and connectivity can vary by hardware revision and subscription/service terms. |
| UK-HC-031–040 | 10 | Dynamic load balancing, solar surplus, battery integration, solar diversion, off-peak tariffs, scheduling and energy monitoring | Main guide. Confirm exact compatibility between chargepoint, meter/CT sensor, inverter, battery, tariff provider and vehicle. |
| UK-HC-041–050 | 10 | Power sharing, dual vehicles/sockets, limited supply, single/three phase and 3.6/7/11/22kW ratings | Main guide. Do not imply a property can support 11/22kW without suitable three-phase supply and design; verify vehicle onboard AC charging limits. |
| UK-HC-051–060 | 10 | PHEV/long-range/daily use, cable formats, PEN/earthing protection, MID metering | Main guide. Safety protection and metering claims require exact model documentation and current standards; no DIY wiring advice. |
| UK-HC-061–074 | 14 | Tariff/battery/solar/heat-pump/smart-meter compatibility, parking, cable management, mounts, adjustable current, DC leakage and RCD | Main guide. Keep charger-specific compatibility and electrical protection evidence exact; do not infer certification from generic product marketing. |
| UK-HC-075–076 | 2 | Installation package vs supply-only purchase | Main guide procurement section. Compare what the installation quote includes; do not invent installers, prices or package availability. |
| UK-HC-077–084 | 8 | Replacement/charging cables, pedestal, wall mount, holster, weather cover, RFID card, CT clamp and load-balancing sensor | Hold in exact-model accessory queue. Cable, sensor, clamp, control and mount compatibility must be verified against the exact chargepoint model/generation. |
| UK-HC-085–088 | 4 | Tethered vs untethered, 7kW vs 22kW, single vs three phase, solar vs smart tariff | Main guide decision/comparison section. Explain trade-offs without universal “best” rankings. |
| UK-HC-089 | 1 | Installation cost comparison | Main guide procurement section. Use dated, itemised quotes only; separate hardware, installation, cable run, consumer-unit work, civils and any grant/tariff assumptions. |

**Reconciliation:** 81 phrases proposed for the main guide + 8 phrases held for accessories/replacements = **89**. IDs UK-HC-001 through UK-HC-089 are each accounted for once. The source contains 89 unique normalized phrases; the exact-source baseline has 89 rows, all currently `ROUTING_REQUIRED`.

## Editorial and safety gates

1. **Electrical safety:** no DIY installation, consumer-unit wiring, earthing, PEN-fault protection, RCD selection, cable sizing, CT-clamp wiring or DNO configuration instructions. Refer readers to qualified installers and current manufacturer instructions.
2. **Power and phase:** do not market 22kW as a normal domestic upgrade. Confirm property supply, phase, DNO limits and vehicle onboard AC capability; the charger rating alone does not determine charging speed.
3. **Vehicle compatibility:** verify Type 2 connector/cable details and charging limits for the exact vehicle. A PHEV may accept materially lower AC power than a full EV.
4. **Solar and battery:** verify exact integration between charger, inverter, battery, CT/meter and energy-management platform. “Solar compatible” does not guarantee surplus-only charging or battery-aware control.
5. **Tariffs:** recheck current tariff names, eligibility, smart-meter and vehicle/charger requirements before publication. Do not promise savings or claim every smart charger works with every tariff.
6. **Smart features:** app, RFID, 4G, Ethernet, MID, load balancing and power-sharing claims need exact model evidence; identify recurring subscriptions and cloud-service dependencies where relevant.
7. **Installation quotes:** compare itemised scope and site assumptions; do not publish fabricated average prices or installer rankings. Any grants or support must be rechecked against current official rules.
8. **Accessories:** keep replacement cables, CT clamps, sensors and control accessories held until exact model and part-number compatibility is proven. Do not turn generic phrases into product cards.
9. **Commercial fit:** selected chargepoint hardware and accessories may be purchasable through Amazon UK, but complete installation packages are service-led. Verify legitimate exact listings and clearly label hardware-only destinations.
10. **Editorial honesty:** no hands-on installation/testing claims, safety certification claims, or guaranteed charge times/cost reductions without evidence.

## Relationship to adjacent guides

Keep Home EV Chargers distinct from the Solar PV and Home Battery guide concepts. Their integration features can be discussed in each guide from the reader's perspective, but do not merge the source phrase families or duplicate entire sections. Cross-link only after each guide has evidence-backed content.

## Non-actions

No phrase coverage status/overlay, catalogue, page content, product record, slug, affiliate destination, publication state, image, template, research branch, `main`, Cloudflare, DNS, Search Console, build, QA, preview, deployment, PR or merge changed. This is routing only; all 89 phrases remain unverified for content coverage.

## Next action

Recheck the source-family register and select the next untouched UK-first family by size. Keep the US Home EV Charger family (if present) separate and do not repeat the Solar PV, Water Filtration, Water Softener, Home Battery, Heat Pump, Dehumidifier or Domestic Ventilation routing.
