# UK Wi-Fi 7 mesh: Sky vs BT broadband compatibility pair review

**Date:** 5 December 2026  
**Queue pair:** `NW-024 / NW-025`  
**Decision:** `KEEP_DISTINCT`  
**Confidence:** High for technical-intent distinction; Google SERP overlap remains unverified.

## Phrases
- A — `Wi-Fi 7 mesh compatible with Sky broadband UK`
- B — `Wi-Fi 7 mesh compatible with BT broadband UK`

## Finding
The intents overlap at the broad use case—adding a mesh Wi-Fi system to an ISP broadband service—but ISP-specific setup is not interchangeable when the mesh replaces the supplied hub.

- **Behind the ISP hub:** TP-Link documents connecting Deco to the Sky or BT hub by Ethernet. Dynamic IP is selected; AP mode can avoid double NAT, with some gateway features unavailable. This is a common deployment path for both providers.
- **Sky direct replacement:** TP-Link's Sky UK guide documents MER (IPoE/Dynamic IP), CHAP credentials and VLAN ID 101 for FTTC DSL modem-router replacement. For Sky FTTP, the documented Deco setup is behind the Sky hub using Dynamic IP; the guide does not describe a generic direct FTTP replacement path for Deco.
- **BT direct replacement:** TP-Link's BT UK guide documents PPPoE credentials and VLAN settings when replacing the BT hub on FTTP; for FTTC/VDSL it also documents PPPoE credentials and VLAN settings for supported DSL modem-router models.

Therefore the user's ISP changes the authentication and connection setup, and FTTP/FTTC plus behind-hub/replacement topology further changes compatibility. Treating Sky and BT as synonyms would conceal real purchase and setup constraints.

## Decision and page treatment
**KEEP_DISTINCT** at the buyer-intent/technical compatibility level.

Initially keep both intents as separate ISP-specific sections or filters inside one comprehensive Wi-Fi 7 mesh buying guide. For each mesh model, state:
1. Works behind the ISP hub by Ethernet or not.
2. Supported operating mode (router/AP) and any feature loss in AP mode.
3. Whether direct hub replacement is supported.
4. FTTP versus FTTC/VDSL requirements and ISP authentication settings.

Do not create separate URLs based on technical evidence alone. Require controlled paired Google Top 10 captures and meaningful organic URL-set divergence before making a separate-page decision.

## Evidence
1. TP-Link UK, [How to set up Deco/Router with Sky broadband](https://www.tp-link.com/uk/support/faq/3900/): Sky FTTP/FTTC topologies, Ethernet-to-hub setup, AP mode, and Sky MER/CHAP/VLAN 101 for FTTC direct replacement.
2. TP-Link UK, [How to set up Deco/Router with BT](https://www.tp-link.com/uk/support/faq/3855/): BT FTTP/FTTC topologies, Ethernet-to-hub setup, AP mode, and PPPoE/VLAN requirements for direct replacement.
3. TP-Link UK, [Deco with Existing Router: Router Mode and Access Point Mode](https://www.tp-link.com/uk/support/faq/1432/): main Deco requires a physical Ethernet connection to the existing router; router/AP mode affects network topology and feature availability.

## Limits
- This is a manufacturer-specific setup comparison, not proof that every Wi-Fi 7 mesh model supports every Sky or BT service.
- Exact credentials and VLAN settings can vary by service/account; users should confirm current ISP settings and device model support.
- **Google Top 10 overlap: not captured.** Do not infer SERP convergence or divergence from these support documents.
- No owner URL/page approval is implied.
