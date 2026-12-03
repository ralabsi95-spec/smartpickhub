# Final 26-pair semantic review — 3 December 2026
**Repository:** `ralabsi95-spec/smartpickhub`  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Queue:** `research/BUYER_INTENT_SEMANTIC_HUMAN_REVIEW_CATEGORY_QUEUE_2026-12-03.csv`

## Scope and outcome
Completed the 26 pairs remaining after the previous verified 215/241 checkpoint. Together with the earlier 215, the semantic triage queue is now **241/241 (100%)**.

The review preserves source phrases and uses composite provenance (source path + record ID). One source ID collision was found: `US-AP-024` occurs in two source files with different phrases. Do not treat the ID alone as a globally unique key.

## Decisions at a glance
- **Likely same intent / consolidation candidates:** UK expansion-battery weight vs weight comparison; US large room vs large living room air purifier; US Alexa-compatible vs Wi-Fi Alexa-compatible air purifier; UK cat GPS tracker vs lightweight cat GPS tracker.
- **Keep distinct semantic records:** all remaining pairs, because model compatibility, component type, treatment target, access method, physical fit, protocol, power class, navigation, ISP configuration, coverage threshold or power/installation requirement changes the buyer constraint.
- `KEEP_DISTINCT` does **not** mean a separate URL is approved. Many modifiers should remain sections, filters or compatibility tables inside a broader guide.

## Detailed decisions

| # | Market / category | Pair | Decision | Key reason / page treatment |
|---:|---|---|---|---|
| 1 | UK portable power | UK-EB-022 / UK-EB-044 | LIKELY_SAME_INTENT | Same weight-comparison task; wording variation only. |
| 2 | UK portable power | UK-EB-001 / UK-EB-002 | KEEP_DISTINCT | DELTA 2 and DELTA 2 Max compatibility is model-specific. |
| 3 | US air purifiers | US-AP-002 / US-AP-001 | LIKELY_SAME_INTENT | Large living room is a use-case subset of large room; use one room-size guide. |
| 4 | US air purifiers | US-AP-024 / US-AP-024 | LIKELY_SAME_INTENT | Alexa-compatible goal is shared; Wi-Fi is an implementation qualifier. Source+ID disambiguation required. |
| 5 | US water filtration | US-WT-005 / US-WT-021 | KEEP_DISTINCT | Whole-house well-water treatment is broader than sediment-only filtration. |
| 6 | US portable power | US-EB-011 / US-EB-012 | KEEP_DISTINCT | DELTA 3 vs DELTA 3 Plus exact model compatibility. |
| 7 | US portable power | US-EB-011 / US-EB-018 | KEEP_DISTINCT | Extra-battery compatibility vs cable/part compatibility are different tasks. |
| 8 | US portable power | US-EB-013 / US-EB-014 | KEEP_DISTINCT | DELTA 2 vs DELTA 2 Max exact model compatibility. |
| 9 | UK smart locks | LK-005 / LK-006 | KEEP_DISTINCT | Fingerprint keypad is a biometric subtype; likely section/filter, not automatically a URL. |
| 10 | UK pet GPS | PT-022 / PT-026 | LIKELY_SAME_INTENT | Lightweight is a fit/comfort attribute within cat GPS trackers. |
| 11 | US smart locks | US-LK-001 / US-LK-009 | KEEP_DISTINCT | Metal door fit/installation compatibility is a substantive constraint. |
| 12 | US smart plugs | US-SP-002 / US-SP-008 | KEEP_DISTINCT | Zigbee adds protocol/hub compatibility; likely filter pending SERP. |
| 13 | UK heated airers | HA-001 / HA-004 | KEEP_DISTINCT | Winged frame is a physical form factor; likely section/filter. |
| 14 | UK robot mowers | RM-001 / RM-007 | KEEP_DISTINCT | GPS/satellite positioning changes navigation and installation requirements. |
| 15 | UK robot mowers | RM-001 / RM-018 | KEEP_DISTINCT | Quietness is a meaningful comparison attribute, usually a guide filter. |
| 16 | UK switches | UK-NS-008 / UK-NS-010 | KEEP_DISTINCT | PoE++ has a higher power class than PoE+; compare port standard and total budget. |
| 17 | UK ergonomic chairs | UK-EC-001 / UK-EC-003 | KEEP_DISTINCT | Mesh is a construction/material preference; likely material filter. |
| 18 | UK standing desks | UK-SD-001 / UK-SD-006 | KEEP_DISTINCT | Compact changes footprint/dimensions; likely size filter. |
| 19 | US ergonomic chairs | US-EC-001 / US-EC-003 | KEEP_DISTINCT | Mesh is a material preference; likely material filter. |
| 20 | US portable monitors | US-PM-002 / US-PM-019 | KEEP_DISTINCT | Windows narrows compatibility, but USB-C DP Alt Mode/HDMI/power are the real technical checks. |
| 21 | US standing desks | US-SD-001 / US-SD-006 | KEEP_DISTINCT | Compact changes footprint; likely size filter. |
| 22 | UK Wi-Fi mesh | NW-024 / NW-025 | KEEP_DISTINCT | Sky vs BT hub/setup/ISP compatibility differs; maintain separate provider notes. |
| 23 | US computer audio | US-CS-001 / US-CS-006 | KEEP_DISTINCT | Bluetooth is a connection subset of computer speakers; likely connection filter. |
| 24 | US air purifiers | US-AP-030 / US-AP-033 | KEEP_DISTINCT | Exactly 500 sq ft vs over 500 sq ft is a coverage threshold distinction. |
| 25 | UK video doorbells | UK-VD-001 / UK-VD-002 | KEEP_DISTINCT | Wireless/battery installation and charging differ; clarify wireless power vs wireless networking. |
| 26 | UK video doorbells | UK-VD-001 / UK-VD-003 | KEEP_DISTINCT | Wired power, transformer and installation requirements differ. |

## Evidence reviewed
- **EcoFlow:** compatibility matrix, DELTA 3 series UK product information and DELTA 3 Plus user manual. Model compatibility is not inferred from similar names. https://www.ecoflow.ie/faqs/ ; https://uk.ecoflow.com/collections/all-products-except-bkw-%E2%85%B2/products/delta-3-series-portable-power-station
- **Air purifier sizing:** ENERGY STAR CADR/room-area sizing guidance. https://www.energystar.gov/sites/default/files/2025-02/Air%20Cleaner%20Key%20Messaging_2025%20.pdf
- **Well-water filtration:** Texas A&M AgriLife Extension, *Well Owner's Guide to Water Supply*; sediment/particulate filters do not address every contaminant. https://twon.tamu.edu/wp-content/uploads/sites/3/2024/08/well-owners-guide-to-water-supply-updated.pdf
- **Smart locks:** August lock requirements and Schlage door thickness/backset specifications (examples only; exact product fit must be checked). https://august.com/products/august-wifi-smart-lock ; https://www.schlage.com/en/home/products/FE789CENFFFLAT.html
- **Pet GPS:** Tractive tracker weights and cat-size suitability. https://help.tractive.com/hc/en-us/articles/360001285329-Which-tracker-is-right-for-my-pet
- **Smart plugs:** Zigbee smart plug hub/protocol requirements and energy-monitoring capability. https://www.samotech.co.uk/products/zigbee-smart-plug/
- **Heated airers:** UK retailer product layouts and drying-space examples. https://www.lakeland.co.uk/21736/dry-soon-3-tier-heated-clothes-airer
- **Robot mowers:** Husqvarna UK on GPS-assisted navigation, RTK-GNSS EPOS, satellite signal, connectivity and sound levels. https://www.husqvarna.com/uk/learn-and-discover/how-tos-and-guides/robotic-mower-faq/ ; https://www.husqvarna.com/uk/learn-and-discover/products-and-innovations/husqvarna-epos/
- **PoE:** NETGEAR MS108EUP technical documentation distinguishes 2.5GbE, PoE++ 802.3bt and PoE+ 802.3at ports and power budget. https://www.downloads.netgear.com/files/GDC/MS108EUP/MS108EUP_HIG_EN.pdf
- **ISP mesh:** TP-Link Sky-specific router/Deco setup, including AP mode/double NAT caveats; BT hub guidance. https://www.tp-link.com/uk/support/faq/3900/ ; https://www.bt.com/help/broadband/manage-service/connect-all-your-devices-with-compatible-wi-fi
- **Portable monitors:** ASUS manuals require DP Alt Mode for USB-C video on applicable models and note HDMI/power requirements. https://dlcdnets.asus.com/pub/ASUS/LCD%20Monitors/MB16QHG/ASUS_MB16QHG_UM_English.pdf
- **Video doorbells:** Ring UK transformer requirements and wiring safety. https://ring.com/gb/en/support/articles/utvz2/Guidelines-for-Hardwiring-Your-Ring-Video-Doorbell

## Critical limitations
1. This completes **semantic triage only**. It is not paired Google top-10 overlap measurement, keyword volume, KD, CPC, conversion validation, product verification or final URL architecture.
2. No SERP-overlap percentages are claimed. The four likely-same-intent pairs are consolidation candidates for the later SERP pass, not automatic source-row deletion or canonical-inventory edits.
3. The queue has a category-label mismatch for ergonomic-chair pairs (some are displayed under “Network switches / Wi-Fi”). This report classifies them by their source records and actual phrases: ergonomic office chairs.
4. Product compatibility claims must be rechecked against exact regional SKU, model number and current manufacturer documentation before any page/product recommendation.
5. Do not publish or merge pages based on this triage alone.

## Change control
- Added this final 26-pair CSV and Markdown report only.
- Original phrase-source files, canonical inventory, owner disposition register and queue were not edited.
- No products, guides, ASINs, prices, affiliate URLs, images, pages, redirects or production settings were created/modified.
- No changes to `main`, no PR, merge, deployment, tests or GitHub Actions.
- All work remains on `research/buyer-intent-1000-batch-01`.
