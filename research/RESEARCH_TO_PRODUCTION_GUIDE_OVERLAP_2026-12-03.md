# Research-to-production guide overlap review — 3 December 2026

## Production baseline
The authoritative production planning map `EXISTING_25_GUIDES_INTENT_MAP.md` on `main` identifies 25 canonical guides. The production inventory and approval audit confirm the 25-guide / 100-product baseline. This review is category-level routing guidance; it does not edit or publish any production guide.

## High-confidence existing-guide overlap — do not create another page for the same dominant intent
| Research topic/source family | Existing canonical guide | Recommended handling |
|---|---|---|
| UK/US air purifiers | `home-air-purifiers-us-uk` | Map relevant phrases to existing guide sections/FAQs; distinguish CADR, room sizing, filter replacement and market-specific SKUs |
| UK/US Wi-Fi 7 mesh systems | `wifi-7-home-mesh-routers-us-uk` | Existing exact category; use for refresh/intent-gap research only |
| Thunderbolt/USB-C docks and closely related docking-station terms | `thunderbolt-usb-c-docking-stations-us-uk` | Existing exact category; avoid duplicate guide; separate simple hubs from full docks only if distinct SERPs prove it |
| Portable SSDs | `portable-ssd-external-storage-us-uk` | Existing exact category; refresh/section mapping only |
| Espresso machines and espresso grinders | `espresso-coffee-machines-us-uk` | Map machine and grinder intents to the existing guide; add grinder-specific section only if product/task depth warrants it |
| UK/US dash cams | `dash-cams-us-uk` | Existing exact category; no duplicate guide |
| UK/US NAS systems | `home-nas-storage-us-uk` | Existing exact category; no duplicate guide |
| UK/US webcams | `webcams-video-calls-streaming-us-uk` | Existing exact category; no duplicate guide |
| Ergonomic chairs, mice, keyboards, monitor arms, standing desks and desk lamps | `home-office-ergonomics-us-uk` | Strong adjacent cluster; map by distinct task and product type; avoid one thin guide per accessory |
| Portable power stations and expansion batteries | `portable-power-travel-tech-us-uk` | Existing broad category; distinguish expansion-battery compatibility as a detailed section, not a separate page by default |
| Noise-cancelling headphones | `noise-cancelling-headphones-us-uk` | Existing exact category |
| Wireless earbuds | `wireless-earbuds-us-uk` | Existing exact category |
| Gaming mice | `gaming-mice-us-uk` | Existing exact category; do not duplicate with ergonomic-mouse content without separate SERP evidence |
| Smart doorbells, alarms and locks | `smart-home-security-cameras-us-uk` | Adjacent security ecosystem; keep distinct product tasks in one guide/section unless SERPs demonstrate materially separate intent |

## New category candidates with no exact canonical guide in the 25-guide map
These remain research candidates, not approved pages:
- Washing machines and washer-dryers (UK).
- Refrigerators, fridge-freezers and separate freezers (UK).
- Portable air conditioners (UK; distinct from air purifiers).
- Residential standby generators (US).
- Residential water heaters and tankless systems (US).
- Sump pumps and backup systems (US).
- Garage door openers/controllers (US).
- Bidet seats and toilet-seat fitment (US).
- Home EV chargers (US).
- Pool pumps (US).
- Electric snow blowers (US).
- Under-sink reverse-osmosis systems (US).
- Water-leak detection and automatic shutoff (US/UK).
- Travel adapters (US) — adjacent to travel tech, but may fit an existing travel section rather than justify a new guide.
- 2.5GbE switches (UK) — adjacent to home networking; review SERPs before deciding whether this is a dedicated guide or a section within networking.

## Editorial routing rules
1. Existing guide match takes precedence over creating a new URL.
2. Adjacent does not automatically mean cannibalisation; compare the dominant buyer task and actual SERPs before making a URL decision.
3. A product family can share one guide when the decision task is continuous (for example espresso machines + grinders), but exact fitment/compatibility may justify a dedicated page only when SERPs and product depth support it.
4. Do not infer search demand from phrase counts. All current phrase totals are candidate inventory counts; no new search volume/KD/CPC data was collected in this audit.
5. Keep UK and US variants separate where standards, products, voltage, fitment, warranties or marketplace availability differ.

## Next work
- Prioritise manual review of the 495 semantic candidate pairs, especially cross-source pairs that may indicate duplicate category expansion.
- Map all 25 guide intents against the 5,670 exact-normalized candidate phrases using phrase-level relevance and review high-confidence overlaps.
- Resolve the 150-row source census discrepancy.
- No changes to `main`, guide copy, product records, routes, metadata, sitemap, Cloudflare or deployment.
