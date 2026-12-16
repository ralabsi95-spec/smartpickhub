# Amazon UK Destination Audit — 16 December 2026

## Scope and method
- Branch: `launch/page-pipeline-parallel-20261209`.
- Baseline at start: 25 approved guides / 100 products; 12 additional guides remain Draft and excluded.
- This pass searched the remaining products after the previous representative first-product sample. Queries were exact-model/phrase searches scoped to Amazon UK where possible.
- This is a discovery and relevance audit only. It is not a complete 100-item manual product-page audit, seller/stock/price audit, checkout test, or authorization to convert search links to direct links.
- Do not infer an ASIN from a third-party page, search snippet, related accessory, bundle, or product family. A direct link requires exact product identity, UK model/variant, and the Amazon UK detail page to agree.

## Exact or strongly matched Amazon UK pages surfaced
| Catalogue product / phrase | Amazon UK result | Finding / limitation |
|---|---|---|
| Ring Battery Doorbell 2K Plus | ASIN B0F6436L5P — https://www.amazon.co.uk/ring-battery-video-doorbell-plus/dp/B0F6436L5P | Amazon page identifies Ring Battery Video Doorbell 2K Plus newest gen; configuration selector includes doorbell-only and bundles. Must select exact intended bundle/variant before direct linking. |
| Amazon eero Pro 7 | ASIN B0CS4HXNDW — https://www.amazon.co.uk/eero-pro-7/dp/B0CS4HXNDW | Page is 3-pack with selector showing 1-unit and 2-pack options. The catalogue phrase does not specify pack size; not a universal direct-link target. |
| UGREEN Nexode 100W 4-Port, SKU 40749 | ASIN B091N7FVDL — https://www.amazon.co.uk/UGREEN-MacBook-Compatible-Pixelbook-ThinkPad-Grey/dp/B091N7FVDL | Item details list model/manufacturer part number 40749, but listing's Model Name metadata is inconsistent/generic. Keep search link pending manual page/variant reconciliation. |
| Crucial X10 Pro Portable SSD 2TB | ASIN B0CCYKY4T4 — https://www.amazon.co.uk/Crucial-USB-C-Gen2-Portable-SSD/dp/B0CCYKY4T4 | Page explicitly identifies X10 Pro and 2TB; strong candidate, but no catalogue mutation made. |
| Shark Stratos Cordless Vacuum, UK IZ400 variant | ASIN B0B42KZTH2 — https://www.amazon.co.uk/Shark-Anti-Odour-Technology-Attachments-IZ400UK/dp/B0B42KZTH2 | Amazon page title identifies IZ400UK and details list model IZ400UKT. Candidate for the UK IZ400UKT catalogue phrase; verify included accessories/colour if guide text depends on bundle. |
| Roborock Qrevo Curv 2 Pro | ASIN B0FFGQ7L2T — https://www.amazon.co.uk/roborock-Function-HyperForce-Anti-Tangle-Detection/dp/B0FFGQ7L2T | Page explicitly identifies Qrevo Curv 2 Pro. Catalogue's US entry is Qrevo CurvX; do not treat CurvX and Curv 2 Pro as one universal SKU without model/region evidence. |

## Misleading, incomplete, or ambiguous results
- Insta360 Link 2 search surfaced a webcam floor stand compatible with the camera, not the webcam itself.
- Ring Battery Doorbell results included bundles containing Doorbell + Indoor Camera; distinguish from doorbell-only.
- eero Pro 7 result returned a 3-pack page with selectable pack sizes; catalogue phrase needs an intended pack size.
- The earlier sample also found eufy SoloCam S340 2-camera/HomeBase kit instead of standalone camera, Deco BE63 wall-mount accessory instead of router, and WF-1000XM6 protective case instead of earbuds.
- No sufficiently reliable exact Amazon product-detail pages surfaced in the available result set for many queried model families, including several DeWalt UK drills, Sage espresso machines, Levoit purifier variants, Brother printers, ASUS/NETGEAR routers, Belkin/UGREEN 200W chargers, SanDisk Extreme PRO / Kingston XS2000, newer iPad configurations, Garmin dash cams and Epson/XGIMI projectors. This is not proof that no listing exists.
- Some Amazon search responses were irrelevant or unrelated; they are excluded from positive evidence.

## Regional identity / editorial risks to preserve
- Air fryers: UK AF400UK vs US DZ550; Philips NA555/09 vs NA555/00; Instant DAF8132BK vs 140-3090-01; COSORI UK 6L 220–240V vs US 6-quart 120V. Keep UK and US destinations separate.
- Cordless vacuums: Shark IZ400UKT vs IZ862H; Samsung VS28C9784QK/EU vs VS28C9762UK/AA; Miele UK material 11819170 vs US 11827000. Do not merge regional SKU identity.
- Drills: catalogue deliberately maps US DEWALT models to UK 18V/12V XR equivalents. Treat each UK code as a distinct product/variant, not as a direct ASIN synonym for the US model.
- Espresso: Sage UK SES codes and Breville US BES codes are regional equivalents; keep marketplace searches region-specific.
- Printers: Brother UK MFC-L8390CDW/MFC-L3740CDW/HL-L3240CDW/DCP-L2660DW differ from US MFC-L8395CDW/MFC-L3780CDW/HL-L3280CDW/DCP-L2640DW. Never reuse US ASINs for UK equivalents.
- Roborock Qrevo CurvX (US catalogue name) vs Qrevo Curv 2 Pro (UK search phrase) requires explicit evidence before treating as the same model.
- Levoit UK model names omit US suffixes in the catalogue; confirm voltage, filter and exact UK model before direct linking.

## Decisions
- No ASINs were added to `src/data/products.json`.
- No product links, prices, ratings, stock statements, guide copy, affiliate helper, publication state or production settings were changed.
- Keep all unverified product destinations as clearly labelled Amazon UK search links. The affiliate helper and UK tracking tag remain unchanged.
- Exact candidate pages above are evidence for a later manual review only, not automatic approvals.

## Next action
Continue exact page verification only for the high-risk region-specific/bundle models and reconcile the catalogue's product identity with the UK page. Once all 100 UK destinations are reviewed, record per-product status and only then consider a reviewed batch of direct ASIN links.
