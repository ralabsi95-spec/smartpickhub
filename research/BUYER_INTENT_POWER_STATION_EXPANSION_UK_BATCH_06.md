# SmartPickHub — UK Portable Power Station Expansion Batteries (Candidate Batch 06)

**Date:** 1 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Taxonomy:** existing `portable-power` cluster  
**Scope:** 30 UK phrase seeds, IDs UK-EB-001..030.  
**Status:** research candidates only; not measured demand, product approvals or page assignments.

## Buyer task

Help a UK owner choose or buy the correct add-on battery for an existing portable power station, or decide whether to buy an expandable host, a second station or no expansion at all.

The phrases are grouped around distinct purchase constraints:
- Exact host/pack compatibility by manufacturer, model and generation.
- Required connection cable, native expansion port versus Power Bank Mode.
- Maximum pack count and total rated Wh.
- Cost per added kWh versus buying a second station.
- Weight/portability for home backup and campervan use.
- Separate warranty, cycle and storage requirements.
- Legacy/discontinued battery availability.

The CSV contains the 30 stable candidate IDs and exact seed phrases.

## Important editorial and technical rules

- Compatibility is **model- and generation-specific**, not brand-wide. Similar names or matching connectors do not establish compatibility.
- Adding an expansion pack increases stored energy (Wh); it does not automatically increase the host inverter's continuous AC output (W).
- Distinguish native expansion from “Power Bank Mode” or charging a station through its input; conversion losses and operating behaviour differ.
- Record the exact connection cable, pack count, firmware/region notes and what is included in the box.
- Separate pack warranty/cycle claims from the host station warranty.
- Never calculate usable AC runtime by treating rated Wh as fully deliverable; account for inverter/conversion losses and load.
- Do not imply a battery pack is a standalone power station unless the manufacturer documents independent outputs.

## Directional UK SERP review — 1 December 2026

The niche has identifiable commercial intent but is **not an open SERP**:
- BatteryRank has a dedicated exact-model compatibility guide with manufacturer-source references and model pairings.
- Power Station Index compares whether expansion is worthwhile versus buying a larger or second station.
- PowerStationPilot maintains a model-led expansion path comparison.
- UK retailers CEN and VoltReady have dedicated expansion-battery category pages and compatibility explanations.
- Manufacturer material exists for at least some current UK pairings; EcoFlow UK's DELTA 3 Series page explicitly lists compatible extra-battery families and an expansion ceiling.

**Decision: HOLD a standalone SmartPickHub guide.** The SERP already contains direct compatibility resources. Retain these 30 seeds as a possible support cluster for a broader portable power station buying guide or a model-specific compatibility resource only if a full UK top-10 audit finds a clear accuracy/coverage gap. Do not draft a generic guide merely to increase page count.

## Candidate model families surfaced (not approvals)

- EcoFlow DELTA 3 / DELTA 3 Plus with DELTA 3 Series Smart Extra Battery; official UK product page lists supported battery families. Verify exact model, connection method and pack limits in the current UK manual before publishing.
- Anker SOLIX C2000 Gen 2 / BP2000 Gen 2 and F3000 / BP-series expansion options surfaced in UK specialist/retailer sources. Require exact official UK model compatibility and cable documentation.
- BLUETTI AC200L / B300K surfaced as a pairing candidate. Require exact UK manual, supported cable and regional SKU confirmation.
- Jackery Explorer 1000 Plus / Battery Pack 1000 Plus surfaced as a pairing candidate. Verify current UK support and whether the pack remains sold.

No product records are created. These are candidate families for future primary-source verification only.

## Component and accessory map

- Exact manufacturer expansion battery / smart extra battery.
- Model-specific battery connection cable (including cable sold separately).
- Protective covers or storage accessories only where manufacturer lists them.
- Charging accessories are not automatically expansion accessories; keep solar/AC/alternator chargers as separate product tasks.

## Evidence limitations

- Directional search-result sample, not a complete top-10 audit.
- Search volume, KD, CPC, traffic and conversion are unknown/not collected.
- No ASINs, direct Amazon links, prices, ratings, reviews, stock claims or images added.
- No hands-on testing claimed.
- No guide draft, product catalogue record, affiliate destination or publication action approved.
- No build/tests/consolidated QA, PR, merge, production or Cloudflare changes.
