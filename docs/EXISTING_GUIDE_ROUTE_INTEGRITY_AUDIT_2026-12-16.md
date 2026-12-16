# Existing-guide route integrity audit — 1,937 phrase suggestions

**Date:** 16 December 2026  
**Source:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv`  
**Catalogue:** `src/data/products.json` on the page-launch branch

## Scope

Reviewed all **1,937** rows marked `ROUTED_EXISTING_GUIDE_NOT_CONTENT_VERIFIED` and compared route slugs with the actual guide titles, summaries, product sets and source-file families. Every suggested slug exists in the 37-guide catalogue, but that does not prove the target page contains the required buyer task.

## Route counts and findings

| Suggested guide | Rows | Initial integrity finding |
|---|---:|---|
| Home Office Ergonomics | 629 | Major over-routing: the page is explicitly keyboards and mice, while the routed source families include chairs, standing desks, speakers, desk lamps, monitor arms and portable air-conditioner-for-office queries. |
| Smart Home Security Cameras | 183 | Mixed family: 60 alarm-system phrases, 60 video-doorbell phrases and unrelated lighting/garage/UPS rows. Doorbells may be adjacent; alarms and lighting are not camera coverage. |
| Portable Power & Travel Tech | 183 | Most of the largest source groups are power-station/battery expansion or portable-power queries; inspect exact compatibility and model variants. Three residual rows need separate checks. |
| Espresso Coffee Machines | 179 | 60 UK/US coffee-grinder phrases are mixed with the espresso-machine route. Grinder intent may warrant a separate guide or clearly bounded section; verify the remaining 119 US rows against their source batch. |
| Home Air Purifiers | 153 | 100 rows come from dedicated UK/US air-purifier batches; the other 53 are mixed from broad batches and water/air-related families. Do not assume all are purifier intent. |
| Thunderbolt / USB-C Docks | 145 | 100 rows are USB-C hub batches, 41 from the earlier canonical inventory and four peripheral spillovers. Distinguish a simple hub from a Thunderbolt dock. |
| Home NAS Storage | 110 | 100 NAS rows are directly relevant; eight UPS rows and two switch rows are not NAS content by default. |
| Webcams | 102 | 100 webcam rows are directly relevant; two desk-lamp clearance phrases are accessory/adjacent rather than webcam product intent. |
| Dash Cams | 100 | All 100 are from UK/US dash-cam source batches; strongest apparent route integrity, still requires section-level content check. |
| Wi-Fi 7 Routers / Mesh | 91 | 90 Wi-Fi 7 mesh phrases are directly relevant; one 2.5GbE switch phrase is not router coverage. |
| Portable SSDs | 39 | All 39 come from the portable-SSD canonical batch; likely relevant, but verify capacity/interface/model variants in content. |
| 4K USB-C Monitors | 17 | Mixed: portable monitors, baby monitors and a water-leak phrase were routed here. Portable monitors need a separate intent decision; baby monitors and leak sensors are false routes. |
| Tablets | 3 | All three are accessory compatibility queries (USB microphones/travel adapter), not tablet buying intent. |
| Home Printers | 2 | Both are UPS/surge-outlet compatibility questions, not printer selection. |
| Air Fryers | 1 | The phrase is a microwave-with-air-fryer combination; distinct from ordinary air-fryer comparison and needs a specific section or separate route. |

Counts reconcile to **1,937**.

## Highest-priority route corrections

1. **Home Office (629):** split the source families into ergonomic chairs, standing desks, keyboards, mice, computer speakers, desk lighting, monitor arms and office cooling. The current page has four products (two mice and two keyboards); it cannot represent all those categories without substantial, evidence-backed expansion or separate pages.
2. **Security Cameras (183):** retain camera/video-doorbell intent where the guide actually covers it; split alarms, lighting, garage access and UPS spillovers into their own families.
3. **Espresso (179):** distinguish grinder selection from machine selection, and preserve UK Sage / US Breville model differences.
4. **Air Purifiers (153):** keep dedicated purifier phrases; route HVAC filters, water filters and other mixed rows separately.
5. **Docking Stations (145):** separate USB-C hubs from Thunderbolt docks where product capabilities and SERPs differ.
6. **NAS (110):** route UPS and Ethernet-switch queries to power-protection/network-switch families.
7. **Monitors (17), Tablets (3), Printers (2), Air Fryer (1):** correct the obvious product-category mismatches before any coverage is counted.

## Method and limitations

- Grouped by the existing route slug, source file and market; compared with the actual catalogue title, summary, buying checklist and named products.
- The review is source-level. It does not claim a browser-rendered content audit, live SERP validation, or proof that a phrase is present in a page section.
- Where the source file is broad or its phrase set is mixed, keep the row unresolved until the exact phrase is inspected.
- Do not mark any of the 1,937 rows content-covered solely because a prior route exists. Update the master register only after choosing a canonical guide and actual section/FAQ/comparison target.

## Non-actions

No master register status, guide content, product data, route, publication status, source code, main, research branch, Cloudflare, DNS, build, QA or deployment was changed. This is a routing-integrity audit only.
