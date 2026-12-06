# Technical compatibility discovery-proxy — three queue pairs (6 December 2026)

**Branch:** `research/buyer-intent-1000-batch-01`  
**Scope:** research-only, using manufacturer and technical documentation plus queue/review-ledger reconciliation. This is not a controlled Google SERP capture.

## Batch result

| Market | Pair | Disposition | Confidence |
|---|---|---|---|
| UK | UK-NS-008 / UK-NS-010 — 2.5GbE PoE vs PoE++ | Shared guide; preserve power-class distinction | High |
| US | US-EB-011 / US-EB-018 — DELTA 3 battery vs cable compatibility | Shared model guide; separate battery and cable/adapter checks | High |
| UK | UK-PA-167 / UK-PA-168 — Meaco vs EcoAir hose-free portable AC | Same underlying question; brand/model-specific accessory sections and correct the false hose-free premise | High |

## 1. UK — 2.5GbE PoE vs PoE++

**Exact phrases**
- A: “2.5GbE switch with PoE UK”
- B: “2.5GbE PoE++ switch UK”

Cisco's PoE configuration documentation distinguishes IEEE 802.3af PoE (15.4 W PSE), 802.3at PoE+ (30 W), 802.3bt Type 3 (60 W) and Type 4 (90 W). The power actually available at the powered device is lower after cable losses. Therefore PoE++ is a meaningful power-class qualifier, not interchangeable wording for generic PoE.

**Decision:** retain both phrase records, but treat them as facets in one 2.5GbE PoE switch guide. The guide must show each exact switch SKU's PoE standard, maximum per-port output and total power budget. Do not generalise from port speed or the word “PoE”.

Sources:
- Cisco PoE Configuration Guide: https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/infra/poe/poe-configuration-guide/g-poe/c-poe.html
- Cisco Industrial PoE standards and power availability: https://www.cisco.com/c/en/us/products/collateral/networking/industrial-switches/poe-ind-data-control-single-cable-so.html

## 2. US — EcoFlow DELTA 3 battery vs cable compatibility

**Exact phrases**
- A: “EcoFlow DELTA 3 extra battery compatibility USA”
- B: “EcoFlow DELTA 3 extra battery cable compatibility USA”

EcoFlow's official DELTA 3 cable listing says the cable connects the DELTA 3 series to DELTA 3, DELTA 2 and DELTA 2 Max Smart Extra Batteries. A DELTA Pro 3 Smart Extra Battery requires a separately sold Smart Generator Adapter. The official manual lists supported battery models.

**Decision:** one model-specific expansion guide, but keep battery model compatibility and cable/adapter compatibility as separate mandatory checks. Do not infer compatibility from connector appearance or a shared product-family name.

Sources:
- EcoFlow UK DELTA 3 Extra Battery Cable: https://uk.ecoflow.com/a/shop/products/delta-3-extra-battery-cable
- EcoFlow DELTA 3 manual and compatibility table: https://manuals.ecoflow.com/us/product/delta-3-portable-power-station?lang=en_US

## 3. UK — Meaco vs EcoAir “hose-free” portable air conditioner

**Exact phrases**
- A: “portable air conditioner without window hose for Meaco portable AC models UK”
- B: “portable air conditioner without window hose for EcoAir portable AC models UK”

The premise needs correction: conventional portable air conditioners must discharge warm air outside. Meaco's guidance specifies an exhaust duct and window kit; its MC-series manual states the supplied duct is 1.8 m and cannot be extended. EcoAir likewise says all its portable ACs require ventilation outside and provides model manuals identifying hose joints and window fittings.

**Decision:** a single explanatory guide can answer the shared “hose-free” question, but the Meaco and EcoAir accessory details must remain separate by exact model. Distinguish a window seal/cloth kit (which seals around an exhaust hose) from the exhaust hose itself. Do not suggest operating a conventional portable AC with hot exhaust released indoors.

Sources:
- Meaco air-conditioner help centre: https://www.meaco.com/pages/help-centre-air-conditioners
- Meaco MC Series manual: https://blog.meaco.com/wp-content/uploads/2023/11/English-MeacoCool-MC-Series-Portable-Air-Conditioner-12000-14000BTU-Instruction-Manual-2021.pdf
- EcoAir portable AC collection and ventilation guidance: https://ecoair.org/collections/portable-air-conditioning
- EcoAir model manuals: https://ecoair.org/pages/portable-air-conditioning-instruction-manuals

## Reconciliation and guardrails

- Checked the 241-pair reconciliation file and all nine existing SERP proxy CSV ledgers, plus the current smart-thermostat proxy ledger.
- No exact ID-pair collision was found in the current ID-based proxy ledgers; no exact phrase-pair collision was found in the older phrase-based ledgers.
- The three pairs already have semantic/review artifacts in the 241-pair reconciliation. This batch adds discovery-proxy evidence only; it does not repeat or overwrite their semantic classification.
- No Google Top 10 results were captured. No overlap@10 or Jaccard score is claimed.
- No canonical inventory rows, original phrases, product catalogue, ASINs, Amazon links, guides, public pages or production settings were changed.
- No tests, GitHub Actions, PR, merge, build or deployment were run.

## Next step

Continue with unreviewed, technically meaningful pairs from the 241-pair queue. Keep exact original phrase strings, use manufacturer-specific compatibility evidence, and report the controlled Google capture count separately from discovery-proxy coverage.
