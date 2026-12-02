# Wi-Fi 7 Mesh Systems — US Buyer-Intent Research (2 December 2026)

## Scope and disposition
- Market: United States only; 50 candidate phrases, IDs US-WM-001..050.
- This is a narrow query-discovery batch, not approval for a generic "best mesh Wi-Fi" page.
- Generic US mesh guide: **HOLD**. Current tested/updated guides already target broad purchase intent: Tom's Guide (24 Nov 2026), RTINGS (26 Oct 2026), WIRED (updated approximately October 2026) and PCMag (21 Sep 2026).
- Retain the new phrases as candidates for query-level SERP validation. Prioritise ISP gateway interoperability, multi-gig WAN/LAN limits, wired backhaul/MoCA, model-family node compatibility and MLO/legacy-client behaviour. Do not assign pages until independent SERPs and demand evidence are confirmed.

## Research observations
1. **General comparison is crowded.** Tom's Guide reports recent hands-on coverage across multi-storey homes and long-distance performance; RTINGS has a current mesh-system ranking based on standardized testing; WIRED and PCMag also maintain broad tested roundups. A new generic comparison would risk duplication and weak differentiation.
2. **Topology is not universal.** TP-Link's current US guidance distinguishes Router Mode from Access Point Mode when Deco is added behind an existing gateway. In Router Mode, multiple Deco units connected upstream can create a network loop; AP Mode changes DHCP ownership and removes some features. The exact model/firmware and topology must be checked.
3. **Wired backhaul requires topology-specific verification.** TP-Link documents different satellite wiring rules in Router and AP modes, allows mixed wired/wireless nodes, and notes that switch behaviour can affect stability. Do not generalise one vendor's wiring rules to every mesh platform.
4. **Mesh-family compatibility is not brand-wide.** TP-Link documents Deco, OneMesh, EasyMesh and Omada as distinct systems that cannot be combined into one seamless mesh. ASUS documents AiMesh Wi-Fi 7/MLO constraints, including mixed-generation limitations and model-specific MLO backhaul support. Always use exact model and firmware matrices.
5. **ISP names are query seeds, not compatibility claims.** Xfinity, AT&T Fiber, Verizon Fios, Spectrum, Google Fiber, Frontier and T-Mobile gateway/ONT arrangements differ. Confirm the exact gateway model, service dependencies, bridge/IP-passthrough support, PPPoE/VLAN/IPv6 requirements and whether voice/TV functions must remain before stating compatibility.
6. **Wi-Fi 7 headline speed is not end-to-end throughput.** Verify WAN/LAN port speeds, radio bands, channel width, client support, MLO mode, backhaul path, interference and node placement. Do not infer real-home coverage from vendor square-footage claims.

## Technical/editorial safeguards
- Distinguish router mode, access point mode, bridge mode and IP passthrough; these are not interchangeable.
- Avoid promising bridge mode on an ISP gateway without its exact model's current official documentation.
- Separate WAN port speed from LAN port speed and from aggregate wireless PHY rates.
- A 6GHz band or 320MHz channel does not guarantee range or client compatibility; verify regional channel/power rules and client support.
- Explain MoCA only where coax layout, splitters, adapters and Ethernet bridging are verified.
- For MLO, verify both router/node firmware and client-device support; do not claim all Wi-Fi 7 clients support every MLO mode.
- Verify outdoor node IP/temperature rating and approved placement before recommending outdoor installation.
- No hands-on testing, measured speeds, product prices, ratings, stock, Amazon ASINs or affiliate URLs are claimed or created.

## Sources reviewed
- [Tom's Guide — Best mesh Wi-Fi systems of 2026](https://www.tomsguide.com/computing/routers/the-best-mesh-wi-fi-systems) — published 24 November 2026.
- [RTINGS — The 4 Best Mesh Wi-Fi Systems of 2026](https://www.rtings.com/router/reviews/best/mesh-wifi-system) — updated 26 October 2026.
- [WIRED — Best Mesh Wi-Fi Systems](https://www.wired.com/story/best-mesh-wifi-routers/) — current 2026 comparison.
- [PCMag — Best Wi-Fi Mesh Network Systems](https://www.pcmag.com/picks/the-best-wi-fi-mesh-network-systems) — updated 21 September 2026.
- [TP-Link US — Deco Access Point Mode Setup](https://www.tp-link.com/us/support/faq/1842/) — updated 1 December 2026.
- [TP-Link US — Connect Deco to an Existing Router](https://www.tp-link.com/us/support/faq/3753/) — operation modes and topology.
- [TP-Link US — Deco Ethernet Backhaul](https://www.tp-link.com/us/support/faq/1794/) — wiring rules and switch behaviour.
- [TP-Link US — Deco/OneMesh/EasyMesh/Omada compatibility](https://www.tp-link.com/us/support/faq/3749/) — mesh-family boundaries.
- [ASUS US — AiMesh setup and Wi-Fi 7/MLO notes](https://www.asus.com/us/support/faq/1035087/) — mixed-generation and MLO constraints.

## Inventory and deduplication
- Previous confirmed candidate inventory: UK 1,860 / US 1,305 / total 3,165.
- New addition: US +50; UK unchanged.
- Updated inventory: UK **1,860** / US **1,355** / total **3,215**.
- Remaining to 2,500 per market: UK **640** / US **1,145** / combined **1,785**.
- Exact-match scan: 0 collisions against all 40 existing buyer-intent CSV files and the 1,000-row canonical inventory; 0 duplicates within this 50-row batch.
- Counts are candidate phrases only, not search volume, proven independent intents or approved page count. Volume/KD/CPC/traffic/conversion remain uncollected.

## Protection / status
- Research branch only. No products, product models promoted, ASINs, Amazon URLs, prices, ratings, images, guide drafts or product catalogue records created.
- No production/main, Cloudflare, sitemap, robots, affiliate settings, build, tests, QA, PR, merge or deployment changes.
- Preserve the agreed consolidated QA pass at the end of the research/content batch.

## Next action
Continue with another unused US-weighted category only after checking the latest branch inventory and exact phrase deduplication. Keep broad Wi-Fi 7 mesh guide on HOLD; only advance narrow queries if query-level SERPs show a defensible gap.
