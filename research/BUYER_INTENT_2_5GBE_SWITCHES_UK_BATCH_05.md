# SmartPickHub — UK 2.5GbE Network Switches Candidate Batch

**Date:** 1 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Scope:** UK-only 30 phrase seeds; selected to narrow the UK/US inventory gap.  
**Taxonomy:** `home-networking` (existing cluster; no taxonomy schema change).  
**Status:** Research candidates only — not measured demand, not approved page assignments, and not product approvals.

## Buyer task and segmentation

The shared buyer task is choosing a multi-gigabit Ethernet switch for a UK home lab, NAS, Wi-Fi access point or small office. Candidate modifiers are deliberately grouped around materially different purchase constraints:

- Port count and installation: 5/8/16 ports, desktop/rack/wall mount.
- Management: unmanaged vs managed, VLANs, link aggregation.
- Power delivery: PoE/PoE+/PoE++, number of powered ports and total PoE budget.
- Uplinks: 10Gb SFP+ vs 10Gb RJ45; optics/DAC are separate components.
- Environment and ownership: fanless/noise, heat, power consumption.
- Compatibility: Cat5e/Cat6 cabling, NAS, Wi-Fi 7 AP, router and multi-gig broadband.
- Accessories: exact replacement PSU and model-specific mounting.

Do not treat 2.5GbE link rate as guaranteed application throughput. A switch only delivers a multi-gig path when the router/uplink, switch ports, endpoint NICs and cabling all support the required rate. Cat5e claims must be tied to the applicable standard, run length and installation quality; do not promise universal compatibility.

## Candidate inventory

See `BUYER_INTENT_2_5GBE_SWITCHES_UK_BATCH_05.csv` for stable IDs UK-NS-001..030, intent class and buyer task.

## Directional SERP review — 1 December 2026

The sample shows an emerging UK commercial niche but not a clear low-competition opening:

- Serverman has a UK home-lab comparison covering 2.5GbE, PoE, unmanaged and managed models, including TP-Link TL-SG105-M2 / TL-SG108-M2, TL-SG105PP-M2 and TRENDnet TEG-3102WS.
- Forge PC has a current UK “best 2.5GbE network switch” selection, updated in November 2026, covering 5- and 8-port fanless options.
- Esp32.co.uk and other specialist/home-lab publishers already cover 2.5GbE switches for NAS, smart-home and lab uses.
- UK retailer category pages (e.g. SCAN) provide live 2.5GbE/PoE product listings, useful for availability discovery but not editorial differentiation.
- Broader switch reviews and specialist global sources are also present, so a generic “best 2.5GbE switch UK” page would face direct overlap.

**Decision:** retain all 30 seeds as candidates, but **hold a standalone broad buying guide** pending a demonstrable SERP gap. Potentially distinct tasks to investigate later: 2.5GbE PoE for Wi-Fi 7 APs, managed 2.5GbE with 10Gb SFP+ for compact home labs, or a practical 5-vs-8-port sizing guide. Do not split these into pages unless query-level SERPs show different intent.

## Product/component evidence map (not product approvals)

Candidate model families surfaced in the sample include TP-Link TL-SG105-M2 / TL-SG108-M2 / TL-SG105PP-M2, NETGEAR MS305 / MS308E, Zyxel XMG1915 family, QNAP QSW family and TRENDnet TEG-3102WS / TEG-S380. Exact SKU, regional suffix, hardware revision, current manual, UK plug/PSU, warranty and availability must be verified from each manufacturer before any product record is created.

Required comparison fields if this task is reopened:
- copper port count and negotiated speeds;
- SFP+ / RJ45 uplink type and supported modules;
- PoE standard per port and total power budget;
- management features (VLAN, LACP, QoS, STP);
- fan/noise and operating temperature;
- power consumption and supplied PSU;
- dimensions, rack ears/wall mount and included accessories;
- hardware revision, firmware support and UK warranty.

Components/accessories: Cat5e/Cat6 patch leads, SFP+ DAC cable or compatible optics, replacement PSU, rack ears, wall-mount hardware. Confirm exact compatibility; do not assume generic accessories fit.

## Evidence and limitations

- This is a directional search-result sample, not a full top-10 audit or ranking-difficulty assessment.
- Search volume, KD, CPC, traffic and conversion remain **unknown / not collected**.
- No ASINs, direct Amazon links, prices, ratings, review counts, stock claims, images or product catalogue records added.
- No guide draft or page approved.
- No build, tests, consolidated QA, PR, merge or deployment run.
- Production `main`, preview/noindex and Cloudflare settings were not changed.

## Sources sampled

- Serverman, *Best Network Switch for a Home Lab (2.5GbE and PoE, UK 2026)*: https://www.serverman.co.uk/hardware/networking/best-network-switch-for-home-lab-uk/
- Forge PC, *Best 2.5GbE Network Switch 2026*: https://forgepc.co.uk/picks/best-2-5gbe-switch-2026
- Esp32.co.uk, *Best 2.5GbE Switches for a Smart Home and Home Lab*: https://esp32.co.uk/best-2-5gbe-switches-for-a-smart-home-and-home-lab/
- SCAN UK, 2.5GbE 8-port switches category: https://www.scan.co.uk/shop/computer-hardware/switches-firewalls/switches-25gbe-8-port
- TP-Link official DS105G-M2 datasheet: https://static.tp-link.com/upload/product-overview/2024/202401/20240119/DS105G-M2%28UN%291.0_datasheet.pdf
