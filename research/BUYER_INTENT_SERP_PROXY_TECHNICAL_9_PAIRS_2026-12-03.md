# Technical compatibility SERP-proxy review — 9 high-impact pairs
**Date:** 3 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Scope:** nine pairs selected from the completed semantic queue; evidence discovery and technical intent assessment only.

## Outcome summary
- 8 pairs support retaining distinct technical facets/tasks (model compatibility, treatment scope, door fit, Zigbee/hub protocol, GPS/RTK navigation, PoE power class, ISP setup context, and doorbell power-vs-networking).
- 1 pair (Windows portable monitor vs Windows laptop compatibility) is likely best represented as one broad guide with a detailed compatibility matrix, not automatically separate pages.
- These are **not** controlled Google top-10 captures. No organic URL overlap percentages are available, and no pair receives a final SERP-based URL decision.

## Pair findings
1. **EcoFlow DELTA 2 vs DELTA 2 Max (UK):** manufacturer documentation distinguishes the battery extension supported by each host. Keep exact-model compatibility entries separate; never infer compatibility from similar product names.
2. **Whole-house well-water filter vs sediment filter (US):** sediment/particulate filtration is narrower than whole-house well-water treatment. Test water and select treatment by contaminant; do not position a sediment filter as comprehensive treatment.
3. **Front-door smart lock vs metal-front-door smart lock (US):** door type/material and physical preparation (thickness, backset, bore, lock mechanism) are compatibility constraints. Retain as a fit/installation lookup, while dedicated URL remains unproven.
4. **Energy-monitoring smart plug vs Zigbee energy-monitoring plug (US):** Zigbee introduces a hub/coordinator and ecosystem requirement. Keep protocol as a technical facet; verify exact US plug, hub and energy reporting.
5. **General robot mower vs GPS robot mower (UK):** EPOS/RTK-GNSS is a distinct navigation and installation approach with sky visibility, connectivity and/or reference-station requirements. Do not assume every GPS-labelled mower shares the same implementation.
6. **PoE+ vs PoE++ network switch (UK):** IEEE 802.3at vs 802.3bt power classes differ materially. Compare per-port output and total power budget, not just labels.
7. **Sky vs BT mesh Wi-Fi (UK):** ISP hub/access technology and configuration differ; Sky setup includes Dynamic IP/VLAN and double-NAT/AP-mode considerations, while BT compatibility is hub/fibre specific. Preserve provider-specific notes.
8. **Portable monitor for Windows vs Windows laptop compatibility (US):** likely one guide/compatibility matrix. USB-C video may require DP Alt Mode; HDMI can require separate power and DisplayLink uses a driver path.
9. **Wireless vs battery video doorbell (UK):** separate dimensions: Wi-Fi networking and battery power. Some battery models can also be hardwired for trickle charging; hardwired-only models differ. Explain both dimensions explicitly.

## Source register
The companion CSV includes each source phrase and path+ID key, observations, provisional assessment, confidence, guardrails and exact source URLs. Key authoritative sources include EcoFlow UK FAQs/manuals; Texas A&M and Water Systems Council well-water guidance; Schlage installation documentation; OWON/Third Reality/Aqara smart-plug specifications; Husqvarna UK EPOS documentation; Cisco PoE standards; TP-Link Sky setup and BT hub guidance; ASUS portable monitor manuals/support; and Ring UK specifications/support.

## Evidence limitations and change control
- Search discovery results are not reproducible, paired Google top-10 organic captures. Do not calculate or imply SERP overlap from them.
- Some cited manufacturer pages are model-specific examples, not universal compatibility guarantees.
- No source phrases, canonical inventory, owner disposition register, queue, product records, page map, affiliate links, production site or `main` branch were modified.
- No tests, GitHub Actions, PR, merge or deployment were run.
- Only this report and CSV are added to the research branch.
- Next: continue the same validation approach for remaining pairs, prioritising the two UK robot-mower pairs and other unresolved compatibility/fit clusters; then schedule a reproducible Google SERP capture pass before page-map decisions.
