# UK 2.5GbE PoE vs PoE++ — pair review
**Date:** 3 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Queue pair:** `UK-NS-008 / UK-NS-010`

## Phrases
- `UK-NS-008`: “2.5GbE switch with PoE UK”
- `UK-NS-010`: “2.5GbE PoE++ switch UK”

## Decision
**KEEP_DISTINCT — high confidence at the technical-intent level.**

PoE is an umbrella term. A generic PoE query can include IEEE 802.3af, 802.3at (PoE+) and 802.3bt (PoE++). PoE++ specifically requires support for the higher-power 802.3bt class and therefore narrows compatible switches and powered devices. The distinction affects the product shortlist and cannot be discarded as wording variation.

## Page treatment
Retain PoE++ as a distinct technical filter/section in a UK 2.5GbE PoE switch guide. The comparison must expose:
- IEEE PoE standard by port (af / at / bt)
- Maximum power delivered per port and powered-device class
- Total switch PoE budget and power-priority behaviour
- Which ports are actually PoE++ versus PoE+
- 2.5GbE port count/speed, management features and uplinks
- Exact endpoint power requirement and compatibility

Do not create a separate PoE++ URL until paired UK Google top-10 URL sets show material overlap/divergence and the product set supports a separate page.

## Manufacturer evidence
- NETGEAR MS108EUP official documentation: ports 1–4 support IEEE 802.3bt PoE++ up to 60W at the port; ports 5–8 support IEEE 802.3at PoE+ up to 30W; shared total budget is 230W. The same switch therefore demonstrates why the label “PoE” alone is insufficient for model-level comparison.
- TP-Link UK TL-SG105PP-M2: five 2.5G ports, four PoE++ ports, IEEE 802.3af/at/bt Type 3 powered-device compatibility, up to 60W per PoE++ port and 123W total PoE budget.

Sources:
- https://kb.netgear.com/12902/Power-over-Ethernet-PoE-standards-and-compatibility
- https://www.downloads.netgear.com/files/GDC/MS108EUP/MS108EUP_HIG_EN.pdf
- https://www.tp-link.com/uk/business-networking/unmanaged-switch/tl-sg105pp-m2/
- https://static.tp-link.com/upload/product-overview/2026/202609/20260924/TL-SG105PP-M2%28UN%292.0_Datasheet.pdf

## Evidence boundary
This is manufacturer-backed technical-intent triage only. It is **not** a paired Google top-10 capture, does not establish organic URL overlap, and contains no search-volume/KD/CPC data. The existing 2.5GbE category-level SERP screen remains a separate market-level review; it does not substitute for this pair-level technical distinction.

## Protection
Original phrase records and the semantic queue remain unchanged. No source CSV, canonical inventory, duplicate register, owner disposition, product/page map, `main`, production, tests, GitHub Actions, PR, merge or deployment was modified/run.
