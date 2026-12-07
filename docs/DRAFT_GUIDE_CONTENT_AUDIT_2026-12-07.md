# SmartPickHub — Draft Guide Internal Content Audit
**Date:** 7 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Scope:** Read-only editorial/schema review of the seven draft guides in `src/data/products.json` and their rendering contract in `src/pages/guides/[slug].astro`. No external source-page, retailer, Amazon live-result, airline-policy or SERP verification is claimed.

## Result
- Reviewed all **7 draft guides / 25 product records** directly in the repository.
- All seven have a title, summary, introduction and buying checklist.
- All 25 products have name, best-for description, UK and US marketplace search identifiers, pros, cons, verdict, HTTPS-shaped manufacturer/retailer source URL and a source note.
- The guide template reads the expected `uk_identifier`, `us_identifier`, `source`, `sourceNote`, `pros` and `cons` fields. The marketplace identifier fields are correctly named; no schema mismatch was found.
- This is an internal completeness and editorial-risk review only. It does **not** establish that URLs resolve, claims are current, exact retailer bundles match, Amazon search results show the exact SKU, or any product is available.
- No guide status, product record, identifier, price, rating, image, affiliate destination or production content was changed.

## Per-guide disposition

| Draft guide | Internal review | Remaining release gate |
|---|---|---|
| Sewing Machines UK (4 products) | Complete structure; sensible comparison between mechanical/computerised controls; model-specific workspace and accessory caveats included | Confirm exact UK model/bundle and included feet/table/cover; complete query-level SERP/cannibalisation review; final editorial approval |
| Garment Steamers UK (3) | Complete structure; correctly distinguishes handheld steamer from iron; warns about fabric suitability, water/descaling and model-dependent tank configuration | Confirm exact STH5030/20 tank/accessory SKU; retailer/Amazon model and bundle checks; final SERP/editorial review |
| Electric Shavers UK (4) | Complete structure; clearly separates foil/rotary and shaver-only vs cleaning-centre bundles; avoids guaranteed comfort/closeness claims | Verify replacement-head/cassette and cleaning-station compatibility by exact type number; verify X9000/30 bundle contents; retailer/Amazon and SERP checks |
| Car Battery Chargers UK (3) | Complete structure; chemistry/voltage safety cautions are present; distinguishes charge and maintenance capacity | Confirm MXS 5.0 POWER KIT item 40-698 manual, leads and battery-capacity limits; confirm each charger’s exact supported chemistry/capacity from its manual; safety/editorial sign-off |
| Portable Tyre Inflators UK (4) | Complete structure; differentiates cordless/12V products and states test conditions for inflation-time claims; electrical current/socket caution included | Verify manuals for duty cycle/cooling and exact supplied adapters/cables; verify Halfords SKU electrical/hose specifications where available; retailer/Amazon and SERP checks |
| Travel Backpacks UK (4) | Complete structure; distinguishes manufacturer dimensions from airline acceptance; includes dated airline allowance snapshot and clear recheck warning | Refresh official airline policies immediately before publication; finish overlap review against Cabin Luggage; verify exact model/retailer listings |
| Cabin Luggage UK (3) | Complete structure; separates free under-seat from paid/eligible overhead allowances; includes expanded vs unexpanded dimensions and empty weights | Refresh official airline policies immediately before publication; confirm dimensions include wheels/handles and exact SKU; retailer/Amazon and SERP checks |

## Cross-cutting editorial notes
1. The airline matrices in Travel Backpacks and Cabin Luggage are explicitly dated **1 December 2026**. They must be rechecked immediately before publication; do not present them as permanent rules.
2. Product source notes are evidence pointers, not a substitute for checking the cited page and the exact retailer SKU. Do not infer bundle contents from a product family.
3. Amazon fields remain search phrases. The page correctly labels them as marketplace search destinations; do not convert them to direct product links or claim a verified ASIN without evidence.
4. The content consistently avoids hands-on testing claims. Keep that distinction.
5. No current price, rating, review count or stock claim is needed for these guides. Do not add such data without current, attributable evidence.

## Release decision
**Internal content/schema review: complete for all 7 drafts. Publication readiness: not yet established.** Keep all seven as drafts until the listed model/bundle/manual, retailer/Amazon, airline and SERP gates are closed and the owner approves them. Do not re-run this same internal completeness scan unless the source data changes.

## Next efficient work
- Treat the internal audit above as closed.
- Close the specific evidence gaps listed per guide, starting with the high-consequence electrical/battery and airline-policy checks.
- Complete the missing public trust/legal pages using verified operator, contact and data-handling facts.
- Freeze one release candidate and run the consolidated QA once. Do not publish, merge or deploy without explicit owner approval.


## External evidence verification — Car Battery Chargers UK (7 December 2026)

**Scope:** official manufacturer/distributor pages and model manuals for the three listed products. This closes a substantial part of the model/specification gate only; it does not close retailer/Amazon relevance, SERP review or owner approval.

### CTEK MXS 5.0 POWER KIT UK — item 40-698
- CTEK's official product page identifies the UK kit as item **40-698**, names the MXS 5.0 charger, INDICATOR EYELET M8 and CONNECT CLAMP, and describes the included 5000mAh powerbank. It states lead-acid chemistry, 12V, 5A output, and technical battery capacity 1.2–160Ah while the product feature text separately says charge lead-acid batteries up to 110Ah. Preserve that distinction: do not turn the 160Ah technical capacity/maintenance range into a claim that it charges a 160Ah battery.
- The distributor's kit PDF also identifies item 40-698 and illustrates the bundle components, corroborating the powerbank and accessory kit. The exact UK kit manual was not separately located in this pass; keep the existing caution that the buyer should check the kit label/manual and the battery maker's guidance.
- Official source: https://ctek.com/products/mxs-5-0-power-kit-uk
- Kit PDF: https://saxon-brands.com/wp-content/uploads/2025/07/40-698_mxs_5.0_power_kit.pdf

### CTEK CT5 START/STOP UK — item 40-106
- The current official CTEK UK product page identifies item **40-106**, 12V, 3.8A, lead-acid chemistry, WET/MF/Ca-Ca/AGM/EFB/GEL support, IP65 and five-year warranty. It states 14–130Ah.
- The linked official UK manual independently confirms model number 1070, 3.8A maximum output, 12V lead-acid chemistry, AGM/EFB optimisation and **14–130Ah** capacity. The earlier 14–110Ah charging / 130Ah maintenance figure in an older product guide is not supported by this current manual; use the current manual's 14–130Ah wording for this product.
- Official product: https://ctek.com/en-uk/products/ct5-start-stop-uk
- Official manual: https://ctek.com/cdn/shop/files/CT5_START_STOP-manual-low-UK-EN.pdf?v=1309925958719765627

### Ring SMARTCHARGE 6 — RSC906
- Ring's official product page confirms 6V/12V operation, lead-acid and LiFePO4 compatibility, 6A output, nine-stage charging, IP65 and clamp/O-ring connection options.
- Ring's official RSC90x manual (revision **14.04.25**) specifies for RSC906: 12V car mode up to 6A and capacity up to **110Ah**; 6V motorcycle mode up to 3A and capacity up to **50Ah**. The manual's 160Ah figure belongs to the RSC908 8A model, not RSC906.
- **Correction applied to the research catalogue:** removed the unsupported “maintenance up to 160Ah” statement from RSC906, replaced it with the model-specific 110Ah (12V) / 50Ah (6V) limits, and changed its source URL to Ring's official product page. This is a factual correction on the research branch only; no publication state changed.
- Official product: https://www.ringautomotive.com/en/product/RSC906
- Official manual: https://www.ringautomotive.com/files/mydocs/UINS_RSC90__ALL.pdf

### Gate status after this pass
- Model identity / key electrical specifications / chemistry: verified against official product pages and/or manuals for all three listed charger models.
- CTEK 40-698 kit components: verified from official product page and distributor kit PDF; exact kit-specific manual remains to be checked.
- Ring RSC906 capacity claim: corrected in research catalogue from 160Ah to model-specific manual limits.
- Still open: live UK retailer/Amazon search relevance and bundle/SKU match for all three; final safety/editorial review; query-level SERP review; owner approval.
- No prices, ratings, stock claims, direct Amazon links or ASINs were added. No guide was promoted or published.


## Airline policy recheck — Travel Backpacks UK and Cabin Luggage UK (7 December 2026)

**Scope:** repeat check of the five carrier allowance summaries against current official airline policy pages. This refreshes the policy snapshot only; it does not verify the listed backpack/suitcase SKUs, live retailer/Amazon listings, or route/fare-specific ticket entitlements.

| Airline | Official policy rechecked | Confirmed published allowance |
|---|---|---|
| Ryanair | https://help.ryanair.com/hc/en-gb/articles/12888036565521-Ryanair-s-Bag-Policy | One small personal bag 40 × 30 × 20 cm included; 10kg overhead bag 55 × 40 × 20 cm with Priority & 2 Cabin Bags. |
| easyJet | https://www.easyjet.com/en/help/baggage/cabin-bags | One under-seat bag 45 × 36 × 20 cm included; large bag 56 × 45 × 25 cm subject to purchase/eligible fare or membership. Published sizes include handles and wheels. |
| British Airways | https://www.britishairways.com/content/en/information/baggage-essentials | Hand bag 40 × 30 × 15 cm and cabin bag 56 × 45 × 25 cm; cabin bag includes wheels and handles, must be lifted into overhead compartment unassisted and may be placed in the hold. Partner-airline rules may differ. |
| Jet2 | https://www.jet2.com/en/baggage/ | 10kg cabin bag 56 × 45 × 25 cm included, plus under-seat bag 40 × 30 × 20 cm. Main baggage page explicitly says cabin bag dimensions include wheels and handles; FAQ states baggage is subject to checks at check-in and boarding gates. |
| Wizz Air | https://wizzair.com/en-gb/information-and-services/booking-information-and-services/baggage | Free 10kg carry-on 40 × 30 × 20 cm under seat; 10kg trolley 55 × 40 × 23 cm requires WIZZ Priority. Confirm exact wheel/handle measurement interpretation on the booking/policy before relying on marginal fit. |

### Editorial changes applied
- Updated the policy snapshot date in both Travel Backpacks and Cabin Luggage from **1 December 2026** to **7 December 2026**.
- Clarified BA wording: the bag must be liftable unassisted, but BA also says it may need to go in the hold.
- Tightened Jet2 wording to match its published 10kg cabin allowance and its warning that baggage is subject to checks at check-in/boarding gates; removed the overly broad “may gate-check for operational reasons” wording.
- Kept all guides in Draft. No product dimensions, SKUs, prices, ratings, marketplace links, publication states or production content were changed.

### Remaining gates
- Airline allowance snapshots rechecked for all five carriers; route, fare, partner-carrier and booking-specific verification remains the traveller's responsibility.
- Exact product SKU/dimensions and current UK retailer/Amazon listing match still open for both guides.
- Query-level SERP overlap/cannibalisation review between Travel Backpacks and Cabin Luggage remains open.
- Owner approval remains required before any guide status change or publication.


## Manufacturer specification verification — Travel Backpacks UK and Cabin Luggage UK (7 December 2026)

**Scope:** checked the seven catalogue candidates against current manufacturer product pages or official product documentation. This confirms manufacturer-stated identity/specifications only. It does not prove that a particular retailer/Amazon search result, colourway, bundle or live stock listing is the same item. No product record required a factual correction in this pass.

### Travel Backpacks UK

- **CabinZero Classic Backpack 36L:** current CabinZero product page confirms 36L, 45 × 31 × 20 cm, 700g, device fit up to 15.6 inches, suspended laptop sleeve, clamshell opening, side compression straps, water-resistant fabric and lockable sliders with lock sold separately. Manufacturer source: https://www.cabinzero.com/products/classic-cabin-backpack-36l . The source page currently markets airline compatibility, but the guide correctly avoids treating this as a guarantee for every fare/route.
- **Osprey Farpoint 40 S26:** Osprey UK page confirms 40L, 55 × 35 × 23 cm and 1.48kg. It documents AirScape backpanel, stowaway harness and hipbelt, adjustable sternum strap and load range 7–16kg. Manufacturer source: https://www.osprey.com/gb/farpoint-40-s26 . Current source supports the dimensions/weight in the catalogue; confirm the exact retail SKU/colour listing before attaching a retailer/Amazon destination.
- **Thule Landmark 40L:** Thule UK page confirms 40L, 25 × 33 × 55 cm and 1.4kg. Manufacturer page: https://www.thule.com/en-gb/products/-_-3205310 . The Thule US product record for item 3205311 identifies model TLPM240 and the same nominal dimensions/weight; colour/item codes vary (UK page surfaced 3205310, US page 3205311). Do not treat 3205311 as a universal colour-independent SKU. Retain the model-level candidate but resolve exact UK colour/item code against the eventual retailer result. US product record: https://www-prod.thule.com/en-us/backpacks/backpacking-travel-backpacks/thule-landmark-40l-_-3205311 .
- **Patagonia Black Hole Mini MLC 30L, style 49266:** Patagonia UK confirms 30L, 51 × 31 × 18 cm and 1,290g. The page describes stowable shoulder straps and a padded stowable hip belt that doubles as a shoulder strap; product details support the convertible carry description. Manufacturer source: https://eu.patagonia.com/gb/en/product/black-hole-mini-mlc-convertible-carry-on-backpack-30-liters/49266.html . Retain weather-resistant, not waterproof, wording.

### Cabin Luggage UK

- **Samsonite C-Lite Spinner 55cm, SKU 159481-1041:** Samsonite UK confirms the exact SKU and 55 × 40 × 20 cm dimensions on the live product page. Manufacturer source: https://www.samsonite.co.uk/c-lite-spinner-55cm-black/159481-1041.html . The current search extract did not expose every listed field in one view; dimensions and model identity are directly confirmed, while the existing 36L/1.9kg/material/warranty details should remain tied to the same exact SKU page and not be generalized to other C-Lite sizes.
- **Samsonite Proxis Spinner expandable 55cm Slim, SKU 159484-1041:** Samsonite UK confirms 55 × 35 × 23 cm unexpanded, 55 × 35 × 26 cm expanded, 38/44L, 2.2kg, ROXKIN polypropylene, TSA lock, four wheels and 10-year limited global warranty. Manufacturer source: https://www.samsonite.co.uk/proxis-spinner--4-wheels--55cm-slim-black/159484-1041.html . The catalogue's specifications match.
- **American Tourister SoundBox 55cm, SKU 88472-1027:** American Tourister UK confirms 55 × 40 × 20 cm unexpanded, 55 × 40 × 23 cm expanded, 35.5/41L, 2.6kg, polypropylene shell, four double wheels, fixed TSA combination lock and three-year limited global warranty. Manufacturer source: https://www.americantourister.co.uk/soundbox-spinner-4-wheels-55cm-bass-black/88472-1027.html . The catalogue's specifications match.

### Gate status and follow-up

- Manufacturer model identity and key dimensions/capacity/weight: confirmed for all seven candidates at the level stated above.
- Thule colour/item number needs exact UK retailer variant resolution: UK page surfaced 3205310 while the US product record surfaced 3205311 for TLPM240; do not conflate colour-specific item numbers.
- Samsonite C-Lite identity/dimensions are confirmed; re-open the exact SKU page for any detailed material, capacity, weight or warranty claim before final editorial sign-off if those fields are retained in the finished copy.
- Exact retailer/Amazon result relevance, colour/SKU/bundle match, availability and any direct product URL/ASIN remain unverified. Current manufacturer page prices/ratings/stock are not copied into the guide.
- Query-level SERP overlap between Travel Backpacks and Cabin Luggage remains open. Both guides remain Draft; no publication status, marketplace identifier, price, rating, image, affiliate destination or production file changed. No build/tests/CI were run.


## UK retailer identity checks — Travel Backpacks and Cabin Luggage (7 December 2026)

**Scope:** exact model/SKU retailer search. Search-engine results are treated as evidence of listing identity only where the model or product code is explicit. They are not a durable guarantee of stock or price; no marketplace direct link/ASIN was added.

### Confirmed exact or strong retailer matches

- **CabinZero Classic 36L:** Tesco Marketplace listing explicitly identifies CabinZero Classic Cabin Backpack 36L, states 45 × 31 × 20cm, 700g and 36L, and says sold and sent by CABINZERO. Listing: https://www.tesco.com/shop/en-GB/products/326208971 . This is a strong exact model match. It is a marketplace seller listing, not proof of Amazon availability.
- **Patagonia Black Hole Mini MLC 30L, style 49266:** Consortium listing identifies product code 49266-BOB and describes the 30L Mini MLC; Flatspot independently identifies product code 49266-BOB and UK shipping. Listings: https://www.consortium.co.uk/patagonia-black-hole-mini-mlc-black-w-black-49266-bob.html and https://www.flatspot.com/products/patagonia-black-hole-mini-mlc-bag-black-black . Strong model/colour match, but retailer page dimensions/weight should be checked against the manufacturer before reusing those details.
- **American Tourister SoundBox 55cm, SKU 88472-1027:** Wardow UK listing explicitly identifies manufacturer model 88472-1027, 55 × 40 × 20cm, 2.6kg, polypropylene and TSA lock. Its displayed capacity is rounded to 35L, while manufacturer lists 35.5L (and 41L expanded); retain the manufacturer's precise figure and do not treat rounded retailer capacity as a discrepancy. Retailer listing: https://uk.wardow.com/products/american-tourister-soundbox-spinner-4-wheels-88472-1027 . Exact model match supported.
- **Samsonite C-Lite 55cm, SKU 159481-1041:** Samsonite UK official retail page exposes exact SKU, 55 × 40 × 20cm, 36L, 1.9kg, Curv woven polypropylene and limited 10-year global warranty. https://www.samsonite.co.uk/c-lite-spinner-55cm-black/159481-1041.html . Exact official listing match.
- **Thule Landmark 40L, TLPM240:** Thule UK pages confirm the three colour-specific item numbers: 3205309 Darkest blue, 3205310 Deep khaki and 3205311 Hazy green; all share 40L, 25 × 33 × 55cm and 1.4kg. Official UK pages: https://www.thule.com/en-gb/products-_-3205309 , https://www.thule.com/en-gb/products-_-3205310 , https://www.thule.com/en-gb/products-_-3205311 . This resolves the earlier apparent US/UK ambiguity: 3205311 is also a valid UK item number for Hazy green, not a US-only code.

### Not yet closed / variant mismatch

- **Osprey Farpoint 40 S26:** Osprey UK page confirms current product specs (40L, 55 × 35 × 23cm, 1.48kg) but the page currently displays the colour/size as out of stock. Manufacturer page: https://www.osprey.com/gb/farpoint-40-s26 . Do not claim current availability. No independently verified live UK retailer/Amazon exact-S26 listing was established in this search pass.
- **Samsonite Proxis 55cm Slim, SKU 159484-1041:** exact manufacturer page remains the source of the 35cm-wide Slim variant. John Lewis search results show a Proxis 55cm listing at 40cm wide and 40/46L, which is a different variant from the catalogue's 35cm-wide, 38/44L model. Do not use that retailer listing as a match. John Lewis category evidence: https://www.johnlewis.com/brand/samsonite/suitcases/expandable/_/N-1z13xfxZ1z136gqZlr2i . Exact UK retailer/Amazon match for 159484-1041 remains open.
- **Amazon UK:** this pass did not establish an exact, verifiable Amazon UK product listing/ASIN for any of the seven candidates. Keep all Amazon identifiers as search phrases and existing Amazon links as search destinations; do not invent ASINs or convert search URLs to product links.

### Gate disposition

- Strong/exact UK retailer identity evidence: CabinZero Classic 36L, Patagonia 49266-BOB, American Tourister 88472-1027, Samsonite C-Lite 159481-1041; Thule TLPM240 item numbers resolved across UK colours.
- Still open: exact current Osprey S26 retailer listing/availability; exact Samsonite Proxis Slim SKU 159484-1041 retailer match; Amazon UK exact listing/ASIN for all seven; final query-level SERP overlap/cannibalisation review.
- No price, rating, stock assertion, ASIN, direct Amazon URL or product-data modification was made. Both guides remain Draft. No build/tests/CI, publication, merge or deployment.


## UK product evidence — Garment Steamers (7 December 2026)

**Scope:** manufacturer identity/specification verification and exact UK retailer/Amazon listing discovery for the three existing draft products. Product data was changed only where the official model page resolved a concrete ambiguity. Search snippets are used to locate sources; no current price, rating or stock claim is copied into the guide.

### Philips 5000 Series Handheld Steamer STH5030/20

- Philips UK product page identifies the exact model **STH5030/20** and lists 1400W, 24g/min continuous steam, 35-second heat-up, 220–240V, two steam settings, tilting head and 800g product weight. It lists **two exchangeable detachable tanks: 120ml and 200ml**, plus StyleMat and a 2-in-1 glove/pouch. Official page: https://home-appliances.philips/gb/en/p/STH5030_20
- The previous research catalogue wording treated 120ml/200ml as configuration-dependent and asked the buyer to verify which one was supplied. This is too cautious for the exact STH5030/20 model: Philips lists both tank sizes as part of the product configuration. The catalogue entry was corrected to state both exchangeable tanks and the accessories. The 800g figure is the appliance's listed product weight; do not imply it includes water or accessories.
- Exact Amazon UK product listing found: Philips 5000 Series handheld garment steamer, model STH5030/20, title identifies both 120ml and 200ml tanks, GlovePouch and StyleMat. Listing: https://www.amazon.co.uk/Philips-5000-Handheld-Steamer-Accessories/dp/B0D4ZJQ3W8 . **ASIN B0D4ZJQ3W8** is directly present in the listing URL. This closes the exact model/listing identity gate for this product only; it does not establish live stock, price, rating or affiliate-link approval.
- UK independent retailer search also surfaced Stuart Westmoreland with exact model STH5030/20: https://stuartwestmoreland.co.uk/products/philips-5000-series-handheld-steamer-purple-sth5030_20 . Treat this as supporting listing identity, not a substitute for Philips' specifications.
- Note the wattage conflict in third-party/support search extracts (1300W versus 1400W). Retain Philips UK's current official product-page value, 1400W, and do not copy the conflicting third-party figure.

### Tefal AeroSteam Handheld Steamer DT9814G0

- Tefal UK Shop exact model listing identifies **DT9814G0**, Sage Green, and describes patented OptiFlow suction with steam, a heated mono-temperature soleplate at 140°C, three operating modes and 30-second readiness. Official UK shop product page: https://shop.tefal.co.uk/aerosteam-dt9814-handheld-clothes-steamer-sage-green
- Tefal's UK product/support information states a removable 100ml tank, approximately six minutes' autonomy and 2.60m cord; the exact model support record is identified as DT9814G0. Manufacturer product/support source: https://www.tefal.co.uk/consumer-services/instructions-for-use/csp/1830009473 (support route may redirect; the UK Shop product page above is the direct exact model listing).
- Exact UK retailer listing found at Argos: Tefal AeroSteam DT9814G0 Handheld Garment Steamer, catalogue/product 829/5893. Listing: https://www.argos.co.uk/product/8295893 . Argos search result explicitly identifies the exact model; direct page fetch was bot-blocked in this pass, so do not infer details beyond the search result.
- Tefal UK Shop and Argos establish exact product identity. The previously recorded approximately 1.55kg full-weight figure remains a manufacturer/support claim to re-open against the model manual at final copy sign-off; do not present it as independently weighed.

### Morphy Richards VIBE Handheld Garment Steamer 361002

- Morphy Richards UK exact product page identifies SKU **361002** and lists 70ml detachable tank, 30-second heat-up, 0.7kg product weight, 1.2kW, 1.95m cord, 12–20g/min steam rate, approximately 3–4 minutes' use, storage bag and detachable lint brush. Official manufacturer page: https://www.morphyrichards.co.uk/products/vibe-travel-garment-steamer
- Exact UK retailer listing found at Currys: MORPHY RICHARDS 361002 VIBE Handheld Clothes Steamer, product code 10304591. Listing: https://www.currys.co.uk/products/morphy-richards-361002-vibe-handheld-clothes-steamer-green-and-black-10304591.html . Search extract confirms 70ml tank, 30-second heat-up and vertical steam; direct page fetch was bot-blocked in this pass.
- A second exact-model retailer result surfaced at Robert Dyas: https://robertdyas.co.uk/morphy-richards-vibe-travel-garment-steamer-1 . The search snippet identifies model 361002 and included storage bag/lint brush, but its displayed weight conflicts with Morphy Richards' official 0.7kg; retain the manufacturer's weight and do not copy the retailer's inconsistent value.
- Currys search snippet displays 20g/min while Morphy Richards' official page gives a range of 12–20g/min. Keep the manufacturer's range in the guide and do not simplify it to a fixed 20g/min without model/manual confirmation.

### Gate disposition

- Exact UK model identity and manufacturer specifications: confirmed for all three products at the level described above.
- Exact UK retailer identity: Philips (Stuart Westmoreland), Tefal (Argos), and Morphy Richards (Currys; Robert Dyas additional result) located. Direct fetch restrictions affected Argos and Currys, so those matches are search-result identity evidence only.
- Exact Amazon UK listing/ASIN: confirmed for Philips STH5030/20 only (**B0D4ZJQ3W8**). No exact Amazon listing/ASIN established for Tefal DT9814G0 or Morphy Richards 361002 in this pass.
- Philips STH5030/20 catalogue wording corrected to reflect both included exchangeable tanks and listed accessories. No other product record changed.
- All three guides/products remain research-only; Garment Steamers remains Draft. No prices, ratings, live availability claims, affiliate destinations, or new product URLs were added to catalogue fields. No build/tests/CI, publication, merge, production, Cloudflare, DNS or indexing action was performed.


## UK product evidence — Electric Shavers (7 December 2026)

**Scope:** exact UK model/SKU identity, manufacturer specification confirmation, retailer listing checks and Amazon UK exact-variant checks for the four existing candidates. Bundle contents are treated as SKU-specific; search matches for adjacent suffixes are not accepted as exact. No current price, stock or review claim is copied into the guide.

### Braun Series 5 Electric Shaver 52-N1200s

- Braun UK exact model page: https://uk.braun.com/en-gb/male-grooming/shavers-for-men/series-5/series-5-52-n1200s . It identifies 3 Flex blades, two shave modes (Turbo and Gentle), wet/dry 100% waterproof use, up to 50 minutes' battery runtime and 5-minute quick charge. The displayed bundle includes precision trimmer attachment, Smart Plug, cleaning brush and travel case.
- Exact UK retailer listing found at House of Fraser: https://www.houseoffraser.co.uk/brand/braun/braun-series-5-electric-shaver-52-n1200s-black-387043 . Listing title identifies 52-N1200S and its search extract confirms up to 50-minute runtime and 5-minute quick charge.
- Exact Amazon UK model listing found: https://www.amazon.co.uk/Braun-Electric-Precision-Waterproof-52-N1200S/dp/B0FNRG4YDD . Listing title explicitly identifies 52-N1200S, black, wet/dry and up to 50 minutes. ASIN **B0FNRG4YDD** is directly present in the URL. Exact listing identity only; no price/stock assertion.
- Braun UK is the source for specifications and bundle contents. Retain the existing source claims; no product record change required.

### Braun Series 7 Electric Shaver 72-G7200cc

- Braun UK exact model page: https://uk.braun.com/en-gb/male-grooming/shavers-for-men/series-7/series-7-72-g7200cc . It confirms 360° SkinFlex head, 3 Flex blades, three modes (Turbo, Gentle, Standard), wet/dry waterproof use, up to 60-minute runtime and 5-minute quick charge. Exact 72-G7200cc bundle includes the 4-in-1 SmartCare Center, precision trimmer attachment, Smart Plug, cleaning brush and travel case.
- Exact UK retail listings found: Braun Shop https://braunshop.co.uk/p/electric-shavers/series-7-electric-shaver/series-7-72-g7200cc-smartcare-center/16741524 ; Currys https://www.currys.co.uk/products/braun-series-7-72g7200cc-wet-and-dry-foil-shaver-and-4in1-smartcare-centre-grey-10286552.html ; Argos https://www.argos.co.uk/product/7673760 ; Robert Dyas https://robertdyas.co.uk/braun-series-7-electric-shaver-smartcare-center-1-attachment-72-g7200cc-grey . Model suffix and cleaning-centre bundle are explicitly identified by Braun Shop and Currys.
- Amazon UK search did not establish an exact 72-G7200cc listing. Results for 71-S7200cc, 72-N7200SI, 72-C7650cc and older 70-series models are different variants and must not be substituted. Keep Amazon destination as a search phrase for this SKU.

### Braun Series 9 PRO+ Electric Shaver 9610s

- Braun UK exact model page: https://uk.braun.com/en-gb/male-grooming/shavers-for-men/series-9/series-9-pro-plus-9610s . It confirms 5+1 shaving elements, Pro SensoAdapt, integrated ProTrimmer, 40° adaptive head, wet/dry waterproof use and up to 60-minute runtime. The exact **9610s** bundle includes the shaver, travel case, cleaning brush, charging stand and plug. It is a charging-stand bundle, **not** a SmartCare cleaning-centre/cc bundle.
- Exact UK retailer listing found at Robert Dyas: https://www.robertdyas.co.uk/braun-series-9-pro-electric-shaver-pro-sensoadapt-charging-stand-9610s-black . It identifies 9610S / BRA9610S and the charging-stand configuration. Currys search result also identifies 9610s and the charging stand: https://business.currys.co.uk/catalogue/domestic-appliances/health-wellbeing/shavers/braun-series-9-pro-9610s-wet-dry-electric-shaver-black/N745583W .
- Amazon UK results for 9610SI, 9677CCE, 9690CCE and other Series 9 PRO+ bundles are not the exact 9610s SKU. No exact Amazon UK listing/ASIN verified for 9610s in this pass. Do not map a nearby cc/si suffix to the catalogue model.

### Philips i9000 Wet & Dry Electric Shaver X9000/30

- Philips UK exact model page: https://www.philips.co.uk/c-p/X9000_30/i9000-wet-dry-electric-shaver-with-skiniq . It confirms model X9000/30, Triple Action Lift & Cut, Dual SteelPrecision blades, 360° precision flexing head, Power Adapt Sensor and SH91 replacement-head family. The exact product listing identifies the X9000/30 model; do not infer a Quick Clean Pod or other accessory as included unless the exact SKU's box contents/manual confirms it.
- Exact UK retailer listings found: Argos https://www.argos.co.uk/product/7564783 (search result explicitly states model X9000/30 and EAN 8720689036498); Very https://www.very.co.uk/philips-shaver-i9000-x900030-wet-amp-dry-electric-shaver-with-skin-iq-technology-triple-lift-amp-cut-system-360-rotating-dual-steel-precision-razor-blades/1601150610.prd (title identifies X9000/30).
- No exact Amazon UK X9000/30 listing was verified. Search surfaced X9001/30 (a different model/colour variant), X9000/10 and X9002/30; these are not interchangeable with X9000/30. Do not attach their ASINs to this candidate.
- The guide's existing instruction to verify runtime, Quick Clean Pod and included accessories against the exact retailer SKU remains correct. SH91 is a compatible replacement-head family, not necessarily a box-included spare head.

### Gate disposition

- Manufacturer model/specification evidence: confirmed for all four candidates from exact manufacturer model pages.
- Strong/exact UK retailer identity: Braun Series 5 52-N1200s (House of Fraser); Braun Series 7 72-G7200cc (Braun Shop, Currys, Argos, Robert Dyas); Braun Series 9 PRO+ 9610s (Robert Dyas, Currys); Philips X9000/30 (Argos, Very).
- Exact Amazon UK listing/ASIN: verified only for Braun Series 5 52-N1200s (**B0FNRG4YDD**). No exact Amazon listing established for Braun 72-G7200cc, Braun 9610s or Philips X9000/30. Nearby suffix variants were explicitly rejected.
- No product catalogue change was needed. The current product notes already distinguish the 9610s charging-stand bundle from SmartCare-centre bundles and already mark Philips accessories/runtime as needing exact SKU confirmation.
- Electric Shavers remains Draft. No publication state, affiliate destination, price, rating, image, ASIN field or product record changed. No build/tests/CI, merge, production, Cloudflare, DNS or indexing action was performed.


## UK retailer and Amazon identity verification — Sewing Machines UK (7 December 2026)

**Scope:** targeted exact-model search for the four existing draft candidates. Manufacturer specifications were already covered by the internal/source review; this pass focused on UK retail identity and Amazon UK evidence. Search-result snippets and comparison pages are treated as leads, not as durable proof of price, stock or bundle contents. No ASIN was added because Amazon product pages could not be independently verified in this pass.

### Singer M2105 Mechanical Sewing Machine
- Exact UK model identity found at Singer Store UK, which labels the listing **Singer M2105 Sewing Machine** and describes it as UK-spec; the Singer UK product record cited in the draft identifies SKU **230213551**. Singer Store UK listing: https://singerstore.co.uk/products/singer-m2105-sewing-machine?variant=55786285531481 . Specialist Crafts also lists the exact Singer M2105: https://www.specialistcrafts.co.uk/singer-m2105 .
- Price-comparison results identify an Amazon UK listing named “Singer M2105 Sewing Machine, White”, but do not expose a verified ASIN. Other UK marketplace/retailer results include Very and OnBuy; OnBuy is a third-party marketplace and should not be presented as an authorised Singer dealer without further evidence.
- **Amazon UK:** exact model result surfaced, ASIN not verified. Do not add a direct Amazon URL or ASIN.
- **Bundle caveat:** accessory lists differ between listings. Keep the guide's instruction to check the exact retailer box contents; do not promise a fixed set of feet/covers based on a family-level page.

### Brother Innov-is A16 Computerised Sewing Machine
- Brother's official UK/EU product page and A-Series brochure support the A16 model identity and core features. Official brochure: https://sewingcraft.brother.eu/-/media/product-downloads/bsme/uk/a-series-en-2023-web.pdf .
- UK retail evidence: BrotherSewingshop listing surfaced through Shop Smarty under the exact “Brother innov-is NV A16” name; Shop Smarty also reports an Amazon offer, but the underlying Amazon product page was not independently opened. Evidence page: https://www.shop-smarty.co.uk/product/brother-innov-is-nv-a16-computerised-sewing-machine-3-year-warranty .
- An external specialist review reports **B07H7RK64B**, EAN **4977766789370**, part number **A16VM1** as the same A16 product across Amazon UK and other European Amazon stores. However, Amazon.co.uk direct verification was inaccessible in this pass; treat this as a lead only, not an approved ASIN.
- **Amazon UK:** candidate ASIN reported by a secondary source, not independently verified. Keep the existing search phrase.
- **Bundle caveat:** the Brother A-Series brochure lists the A16 soft cover; extension table is not standard according to the existing guide. Check exact dealer bundle and warranty before making a retailer-specific inclusion claim.

### Janome Sewist 725S Mechanical Sewing Machine
- Janome UK official product page identifies the exact **Sewist 725S**, 25 stitches, one-step buttonhole and hard cover: https://www.janome.co.uk/sewist-725 .
- Exact UK retailer listings found at Fabric Mouse (listing indicates pre-order/supplier timing): https://fabricmouse.co.uk/products/janome-sewist-725s-sewing-machine ; William Gee: https://www.williamgee.co.uk/shop/janome-sewist-725s-sewing-machine/ ; Direct Sewing Machines: https://www.direct-sewingmachines.co.uk/product-page/sewist-725s-janome-sewing-machine ; and Sewing Machine World: https://www.sewingmachineworld.co.uk/collections/janome-sewing-machines . These pages identify the 725S; included feet/accessories vary in how they are described, so use the manufacturer/manual and the exact seller's box list rather than generalising.
- **Amazon UK:** a secondary sewing-machine review reports ASIN **B07BV12833**, but the Amazon UK page could not be independently opened. Do not add this ASIN until direct Amazon listing identity is confirmed. An Amazon.com identifier reported by the same source is not relevant to the UK field.

### Brother Innov-is A65 Computerised Sewing Machine
- Brother's official A65 product page confirms the model and 60 stitches / six one-step buttonholes: https://sewingcraft.brother.eu/en/products/machines/sewing-machines/beginner-sewing-machines/innov-is-a65 .
- Exact UK retail identity found at Sewing Machine World (SKU **A65ZU1**): https://www.sewingmachineworld.co.uk/product/brother-innov-is-a65-sewing-machine/ ; Sewing Direct: https://sewingdirect.co.uk/product/brother-innov-is-a65-sewing-machine/ ; Yandles (SKU **BROA65ZU1**, with a dealer bundle promotion): https://www.yandles.co.uk/brother/brother-innov-is-a65-sewing-machine/ ; and Sewing Machine Sales (SKU **A65ZU1**): https://www.sewingmachinesales.co.uk/sewing-machine/brother/brother-innovis-a65.html . The retailer bundle promotion is seller-specific and must not be treated as standard manufacturer contents.
- **Amazon UK:** no exact Amazon product page/ASIN was verified in this pass. Keep the search phrase.

### Evidence disposition
| Product | Exact UK retailer identity | Amazon UK exact listing / ASIN | Action |
|---|---|---|---|
| Singer M2105 | Confirmed at Singer Store UK and Specialist Crafts | Search result only; ASIN unverified | Keep search phrase; preserve bundle caveat |
| Brother Innov-is A16 | Confirmed via BrotherSewingshop listing surfaced in comparison results | Secondary-source ASIN B07H7RK64B only; direct verification unavailable | Do not add ASIN; keep search phrase |
| Janome Sewist 725S | Confirmed at multiple UK sewing-machine retailers and Janome UK | Secondary-source ASIN B07BV12833 only; direct verification unavailable | Do not add ASIN; keep search phrase |
| Brother Innov-is A65 | Confirmed at multiple UK specialist retailers | No exact ASIN verified | Keep search phrase |

### Gate status
- UK retailer identity: **substantially closed for all four model names**; final seller-specific bundle/box contents remain to be checked if any retailer is named in copy.
- Amazon UK: **no ASIN approved in this pass**. Search-result evidence is not sufficient to create a direct product link; two ASIN candidates remain unverified and are intentionally excluded.
- Manufacturer spec review was not repeated. No product record or guide copy changed. Sewing Machines UK remains Draft.
- Query-level SERP overlap/cannibalisation review and final editorial/owner approval remain open.
- No prices, ratings, stock claims, direct Amazon links or ASINs were added. No build/tests/CI, PR/merge, production deployment, DNS, Cloudflare, preview or indexing action was performed.


## UK retailer and Amazon identity verification — Car Battery Chargers UK (7 December 2026)

**Scope:** exact model/item retail identity for the three existing candidates. Manufacturer product/manual evidence already recorded above was not repeated. Search-result listings are not treated as proof of Amazon ASIN, seller authorisation, durable stock or suitability for an individual vehicle battery.

### CTEK MXS 5.0 POWER KIT UK — item 40-698
- Exact UK kit listing found at Batteries on the Web; title and product code identify **40-698 CTEK MXS 5.0 POWER KIT UK**, with the kit components described consistently with the manufacturer kit evidence: https://batteriesontheweb.co.uk/product/40-698-ctek-mxs-5-0-power-kit-uk-charger/ .
- Smarter Chargers also lists the exact MXS 5.0 Power Kit UK item 40-698: https://www.smarterchargers.co.uk/ . FIXRA catalogue result also identifies the Power Kit UK and item 40-698: https://www.fixra.com/collections/vendors?q=CTEK .
- Amazon UK results surfaced the bare MXS 5.0 charger, not a verified exact 40-698 Power Kit bundle. Do not substitute the bare charger listing for the UK Power Kit.
- **Amazon UK:** exact 40-698 bundle/ASIN not verified. Keep the marketplace search phrase.

### CTEK CT5 START/STOP UK — item 40-106
- Exact retailer identity found at B&Q: title identifies **40-106 CTEK CT5 START/STOP UK Charger**; the listing states sold and shipped by Batteries on the Web and is online-only: https://www.diy.com/departments/40-106-ctek-ct5-start-stop-uk-charger-5-years-warranty/7340103401063_BQ.prd .
- CTEK's current UK site lists CT5 START/STOP UK as a dedicated UK product: https://ctek.com/en-uk .
- Amazon-related catalogue results identify CTEK **40-106** CT5 Start/Stop, but the underlying Amazon UK product page and ASIN were not independently verified. Do not create a direct link from a generic Amazon result.
- **Amazon UK:** model-level listing lead only; ASIN not verified. Keep the search phrase.

### Ring SMARTCHARGE 6 RSC906
- Exact RSC906 model listing found at Screwfix; the page states model no. RSC906, 6A, 6V/12V, UK 3-pin plug, IP65, lead length and supported use: https://www.screwfix.com/p/ring-rsc906-6a-smart-charger-lithium-compatible-12v/371av .
- Ring's own UK shop also lists SMARTCHARGE 6/RSC906 and identifies 6V/12V operation, 6A, LiFePO4/lead-acid-family compatibility and the included clamp/O-ring arrangement: https://shop.ringautomotive.com/rsc906-6a-smart-battery-charger-maintainer.html .
- **Amazon UK:** no exact RSC906 Amazon listing/ASIN verified in this pass. Keep the search phrase.

### Important Ring RSC906 capacity reconciliation
- The current official Ring Shop product page explicitly separates **maximum battery size for charging: 110Ah** and **maximum battery size for maintenance: 160Ah** (both appear in its Product Details table and again in the detailed specification): https://shop.ringautomotive.com/rsc906-6a-smart-battery-charger-maintainer.html .
- The official RSC90x manual gives the RSC906 operating-mode figures: 12V car mode up to 6A; 6V motorcycle mode up to 3A; battery-capacity table lists up to 110Ah at 12V and 50Ah at 6V. The manual does not state a 160Ah maintenance limit: https://shop.ringautomotive.com/media/catalog/product/file/900_Series_User_Guide.pdf .
- These sources are not to be collapsed into one generic capacity figure. **160Ah is the official Ring Shop maintenance limit, not a 160Ah charging claim.** The research catalogue sourceNote was updated to preserve both sources and the distinction. This supersedes the earlier provisional audit note that had removed the 160Ah maintenance statement because it was absent from the manual.

### Evidence disposition
| Product | Exact UK retailer identity | Amazon UK exact listing / ASIN | Action |
|---|---|---|---|
| CTEK MXS 5.0 POWER KIT UK 40-698 | Confirmed at Batteries on the Web, Smarter Chargers and FIXRA | Bare MXS 5.0 results are not proof of the 40-698 kit; no ASIN | Keep search phrase; do not substitute bare charger |
| CTEK CT5 START/STOP UK 40-106 | Confirmed at B&Q (seller: Batteries on the Web) and CTEK UK | 40-106 model lead only; no ASIN | Keep search phrase |
| Ring SMARTCHARGE 6 RSC906 | Confirmed at Screwfix and Ring Shop | No exact ASIN verified | Keep search phrase; retain 110Ah charge / 160Ah maintain distinction |

### Gate status
- Exact UK retailer model/item identity: **confirmed for all three candidates**.
- Amazon UK exact ASIN: **none approved in this pass**; keep marketplace identifiers as search phrases.
- Ring RSC906 product record source note was corrected on the research branch only to reflect the current official 110Ah charge / 160Ah maintenance distinction alongside the manual's 12V/6V mode limits. No other product record or guide copy changed.
- CTEK 40-698 kit-specific manual remains an open evidence item from the earlier manufacturer pass. Exact seller-specific box contents and final safety/editorial review remain open.
- No prices, ratings, stock claims, direct Amazon links or ASINs were added. No guide was promoted or published. No build/tests/CI, PR/merge, production deployment, DNS, Cloudflare, preview or indexing action was performed.


## UK retailer and Amazon identity verification — Portable Tyre Inflators UK (7 December 2026)

**Scope:** exact model/SKU retailer identity and Amazon UK result relevance for the four existing candidates. Manufacturer specifications were already recorded in the draft and were not rechecked. Do not infer product identity from a family name alone where the manufacturer uses multiple generations/model codes.

### Ring TYREinflate GO 10 — RTC1600
- Exact model-code retailer result found at Screwfix: product URL includes **RTC1600** and the page identifies Ring TYREinflate GO 10 / compact rechargeable tyre inflator: https://www.screwfix.com/p/ring-rtc1600-rechargeable-compact-tyre-inflator-5v/494le .
- Ring's current shop category also lists a TYREINFLATE GO 10, but its displayed family label does not expose RTC1600 in the snippet: https://shop.ringautomotive.com/tyre-care/tyre-inflators.html .
- Amazon UK results surfaced a Ring TYREINFLATE GO 10 listing, but the snippet did not expose RTC1600, so exact model-code identity is not proven. Do not map the Amazon result to RTC1600 without confirming the seller's product code.
- **Amazon UK:** model-family lead only; no ASIN approved.

### Ring RTC4000 Cordless Digital Tyre Inflator
- Exact model listing found at Ring Shop: https://shop.ringautomotive.com/rtc4000-cordless-rechargeable-tyre-inflator.html .
- Specialist retailer Driven2 Automotive lists the exact RTC4000 and describes cordless/rechargeable operation, auto-stop, 12V fallback and USB-C charging: https://www.driven2automotive.com/shop/ring-automotive-rtc4000-cordless-digital-tyre-inflator/ .
- Amazon UK results surfaced “RING TYREINFLATE GO 4” cordless inflator, but the result did not expose RTC4000. Do not assume GO 4 is the same item without an exact product-code match.
- **Amazon UK:** no exact RTC4000 ASIN/model-code match verified.

### Ring ULTRAINFLATE 30 — RTI130
- Ring's official product page remains the manufacturer identity source: https://www.ringautomotive.com/en/product/RTI130 .
- Retailer evidence: BHL lists “RING Ultra Inflate 30” with manufacturer part number **RTI130T** and EAN **5055175260983**: https://bhl.co.uk/products/ultra-inflate-30-rti130t . This is a strong family/model match, but the T suffix should be reconciled with the candidate's RTI130 code before any direct retailer destination is attached.
- Bigshopper also identifies MPN **RTI130** and EAN **5055175260952** for ULTRAINFLATE 30, but its offer is an aggregation page and does not establish the exact seller bundle: https://bigshopper.co.uk/product/ring-automotive-ultrainflate-30-rapid-digital-tyre-inflator-display-with-quick-set-auto-stop-progress-meter-1883440475.htm .
- Amazon UK result pages surfaced the product family but did not expose an exact RTI130 model code/ASIN. Do not attach a generic Amazon listing.
- **Amazon UK:** exact model/ASIN not verified.

### Halfords Rapid Digital Tyre Inflator — SKU 514374
- Exact Halfords retailer page confirms the product name and SKU **514374**, with 12V inflator features including digital display, auto cut-off, LED, wind-up cable storage and hose storage: https://www.halfords.com/tools/garage-equipment/tyre-inflators-and-pressure-gauges/halfords-rapid-digital-tyre-inflator-514374.html .
- The live product page does not expose a full current draw, hose length or pressure range table; retain the guide's caution that these details are not fully disclosed in the retailer page.
- No exact Amazon product listing/ASIN for Halfords SKU 514374 was found. Keep the Amazon field as a search phrase only; do not substitute generic 12V inflators.

### Evidence disposition
| Product | UK retailer identity | Amazon UK exact listing / ASIN | Action |
|---|---|---|---|
| Ring RTC1600 / TYREinflate GO 10 | Exact model code surfaced at Screwfix | GO 10 family result only; RTC1600 not exposed | Keep search phrase; don't map family result to RTC1600 |
| Ring RTC4000 | Exact at Ring Shop and Driven2 Automotive | GO 4 family result only; RTC4000 not exposed | Keep search phrase; no ASIN |
| Ring RTI130 | Strong match at BHL with RTI130T; aggregator lists RTI130 | No exact model-code/ASIN match | Resolve T suffix before direct retailer use; keep search phrase |
| Halfords SKU 514374 | Exact at Halfords | No exact listing/ASIN | Keep search phrase |

### Gate status
- UK retailer identity: confirmed for RTC1600 and RTC4000; strong but suffix-sensitive for RTI130; exact Halfords SKU confirmed.
- Amazon UK: no exact ASIN approved. GO 10 / GO 4 family search results do not independently establish the RTC1600 / RTC4000 model code.
- No product record or guide copy changed. Existing manufacturer specifications were not repeated.
- Exact RTI130 vs RTI130T item mapping, Amazon model identity, and final duty-cycle/manual review remain open. Guide remains Draft; no publication state changed.
- No prices, ratings, stock claims, direct Amazon links or ASINs were added. No build/tests/CI, PR/merge, production deployment, DNS, Cloudflare, preview or indexing action was performed.


## UK retailer and Amazon identity verification — Garment Steamers UK (7 December 2026)

**Scope:** retailer and Amazon model identity for the three existing handheld-steamer candidates. Manufacturer feature/specification review was already recorded in the guide and was not repeated. Prices below are search-result observations only and are intentionally not written into product records because they are volatile.

### Philips 5000 Series Handheld Steamer — STH5030/20
- Exact manufacturer UK page confirms STH5030/20 and its UK retail listing: https://www.home-appliances.philips/gb/en/p/STH5030_20 .
- Exact model-code UK retailer result found at NetworkDistri (SKU/part number STH5030/20; EAN 8720389050091): https://www.networkdistri.co.uk/product/sth503020-b674 . Currys also surfaced as a retailer in UK comparison results, but the exact model code should be checked on the live Currys product page before attaching it as a direct retailer destination.
- An Amazon UK catalogue/comparison record identifies the exact title/model STH5030/20 and ASIN **B0D4ZJQ3W8**, with an Amazon UK store action: https://uk.thepricemonkey.com/product/philips-handheld-garment-steamer-5000-series-24-gmin-no-burns-guaranteed-b0d4zjq3w8 . This is strong model-level Amazon evidence, but the underlying Amazon product page was not independently opened in this pass. Treat as a **candidate ASIN pending direct Amazon page check**, not a fully approved direct link.
- Important bundle detail: Philips UK specifies two detachable tanks (120 ml and 200 ml), StyleMat and 2-in-1 glove/pouch for STH5030/20. Keep the exact suffix; do not merge with STH5030/80 or other 5000-series regional variants.

### Tefal AeroSteam Handheld Steamer — DT9814G0
- Exact manufacturer support/manual page identifies reference **DT9814G0**: https://www.tefal.co.uk/instructions-for-use/csp/1830009473 .
- Exact UK retailer listings surfaced at Costco (item 981490, EAN 3121040094730; page currently showed out-of-stock status in its retrieved content): https://www.costco.co.uk/Home-Kitchen/Sewing-Garment-Care/Irons-Garment-Care/Tefal-DT9814G0-AeroSteam-Garment-Steamer-in-Sage-Green/p/981490 ; AO: https://ao.com/l/small_appliances-tefal-2126-in_stock/1-6-20-270/55/ ; Currys Business (DT9814G0 / internal code N661092W): https://business.currys.co.uk/catalogue/domestic-appliances/ironing/steam-generation-irons ; plus Argos, Very and Boots Kitchen Appliances surfaced in retailer comparison results. Verify exact colour/variant and live availability on seller page before using a direct product destination.
- Amazon UK search did not produce a reliable exact DT9814G0 Amazon product page or ASIN. Do not use an AeroSteam family result or another colour/model as a substitute.
- **Amazon UK:** no ASIN approved; retain the search phrase.

### Morphy Richards VIBE Handheld Garment Steamer — 361002
- Exact UK manufacturer page identifies SKU **361002**, with its current product details and UK purchase route: https://www.morphyrichards.co.uk/products/vibe-travel-garment-steamer .
- Exact Currys listing identifies MORPHY RICHARDS 361002 VIBE, Currys product code **445247**, and matching key details: https://www.currys.co.uk/products/morphy-richards-361002-vibe-handheld-clothes-steamer-green-and-black-10304591.html .
- The manufacturer product record also exposes EAN **5056765402677** and SKU 361002. These are useful identifiers for distinguishing the exact VIBE model from other Morphy Richards steamers.
- Amazon UK exact 361002 listing/ASIN was not found. Do not substitute unrelated Morphy Richards handheld or travel steamer models.
- **Amazon UK:** no ASIN approved; retain the search phrase.

### Evidence disposition
| Product | UK retailer identity | Amazon UK exact listing / ASIN | Action |
|---|---|---|---|
| Philips STH5030/20 | Confirmed on Philips UK and NetworkDistri; exact model catalogue result also links Currys offer | B0D4ZJQ3W8 surfaced in Amazon UK comparison catalogue, direct Amazon page not independently verified | Candidate ASIN only; hold direct link pending direct page check |
| Tefal DT9814G0 | Confirmed at Costco, AO, Currys Business; comparison results list Argos, Very and Boots | No exact ASIN verified | Keep search phrase |
| Morphy Richards VIBE 361002 | Confirmed at Morphy Richards UK and Currys | No exact ASIN verified | Keep search phrase |

### Gate status
- UK retailer model identity: **confirmed for all three candidates** using exact model/SKU evidence.
- Amazon UK: Philips ASIN B0D4ZJQ3W8 is a strong secondary catalogue match to the exact STH5030/20 listing but awaits direct Amazon page verification. No Tefal or Morphy Richards ASIN approved.
- No product records, guide copy, prices, ratings or direct Amazon links changed. Manufacturer specification review was not repeated.
- Guide remains Draft. Exact seller-specific box contents, final query-level SERP overlap/editorial review and owner approval remain open. Do not treat a temporary stock/price observation as evergreen content.
- No build/tests/CI, PR/merge, production deployment, DNS, Cloudflare, preview or indexing action was performed.


## UK retailer and Amazon identity verification — Travel Backpacks UK (7 December 2026)

**Scope:** exact model/variant retailer identity and Amazon UK product matching for the four existing draft candidates. Manufacturer dimensions/specifications and airline policy text were not re-reviewed in this pass. No prices or stock states are copied into product records.

### CabinZero Classic Cabin Backpack 36L
- CabinZero's own UK-facing shop page lists the Classic Backpack 36L, 36L capacity, 45 × 31 × 20 cm and 700g: https://www.cabinzero.com/collections/top-sellers/products/classic-cabin-backpack-36l?variant=57003677516163 . This is an exact manufacturer/retailer product identity.
- Amazon UK search did not surface a dependable exact Classic Cabin 36L product page or ASIN. Do not use the newer Classic Tech 36L as a substitute for the Classic Cabin 36L.
- **Amazon UK:** no ASIN approved; retain the search phrase.

### Osprey Farpoint 40 Travel Backpack
- Osprey's UK page identifies the current Farpoint 40 S26 product and is the manufacturer-direct UK retail route: https://www.osprey.com/gb/farpoint-40-s26 .
- UK retailer/comparison evidence surfaced Bags.co.uk, Nevisport, Millets, Go Outdoors, Ellis Brigham and Tiso listings for Farpoint 40. Shop Smarty result also lists several retailers, but its current lowest offer is Scandinavian Outdoor (not a UK retailer); use it as discovery evidence only: https://www.shop-smarty.co.uk/product/osprey-farpoint-40-travel-backpack-black-grey .
- A UK-focused review page mentions an Amazon UK offer but does not expose an ASIN or direct Amazon listing URL: https://www.go-pac.co.uk/blog/osprey-farpoint-40-review.html . Amazon exact S26/model ASIN not verified.
- **Amazon UK:** no ASIN approved; retain the search phrase. Ensure current S26 generation is not mixed with older Farpoint 40 revisions.

### Thule Landmark 40L — model TLPM240
- Thule's official UK page confirms the model name **TLPM240**, item/model number **3205309**, dimensions 25 × 33 × 55 cm and 1.4kg: https://www.thule.com/en-gb/backpacks/backpacking-travel-backpacks/thule-landmark-40l-_-3205309 .
- **Important catalogue discrepancy:** the existing draft source URL ends in item **3205311**, whereas the current official page returned for the TLPM240 is item **3205309**. The model code is consistent, but the source item number/colour variant differs. Do not silently overwrite; exact 3205311-to-3205309 variant equivalence must be resolved before approval.
- Amazon UK exact TLPM240/3205309 product page and ASIN were not verified. Do not attach another Landmark capacity or model variant.
- **Amazon UK:** no ASIN approved; retain the search phrase.

### Patagonia Black Hole Mini MLC Pack 30L — style 49266
- Patagonia UK page identifies style **49266**, Mini MLC 30L, and manufacturer-direct UK purchase route: https://eu.patagonia.com/gb/en/product/black-hole-mini-mlc-convertible-carry-on-backpack-30-liters/49266.html .
- Exact UK retailer SKU listings surfaced at Shore: black SKU PAT49266BOBMLC (https://www.shore.co.uk/patagonia-black-hole-mini-mlc-bag-black-1.html) and Smolder Blue SKU PA49266SMFOMLC (https://www.shore.co.uk/patagonia-black-hole-mini-mlc-bag-smolder-blue-1.html); Balsa Surf lists SKU 49266BOB (https://balsasurf.co.uk/collections/patagonia-clothing-uk/products/patagonia-black-hole-mini-mlc-black); Working Class Heroes lists code 49266-BLK-ALL (https://www.workingclassheroes.co.uk/accessories/bags/patagonia-black-hole-mini-mlc-30l-bag-black__239094?chosenAttribute=49266-BLK-ALL&currency=GBP). Cotswold Outdoor and Snow+Rock surfaced in UK price comparison results, but exact colour/SKU should be checked on the retailer page before a direct destination is added.
- Amazon UK exact style 49266 ASIN not verified. Do not substitute the 45L Black Hole MLC or older Mini MLC variants.
- **Amazon UK:** no ASIN approved; retain the search phrase.

### Evidence disposition
| Product | UK retailer identity | Amazon UK exact listing / ASIN | Action |
|---|---|---|---|
| CabinZero Classic Cabin 36L | Confirmed on CabinZero official shop | No exact ASIN | Keep search phrase; avoid Classic Tech substitution |
| Osprey Farpoint 40 S26 | Confirmed on Osprey UK; several UK retailers surfaced | Amazon offer mentioned by secondary source, no ASIN/direct page | Keep search phrase; distinguish S26 from older versions |
| Thule Landmark 40L TLPM240 | Official Thule page confirms TLPM240 / item 3205309 | No exact ASIN | Resolve draft source item 3205311 discrepancy before approval |
| Patagonia Black Hole Mini MLC 30L 49266 | Confirmed on Patagonia UK and several UK retailers with colour-specific SKUs | No exact ASIN | Keep search phrase; avoid 45L and older variants |

### Gate status
- UK retailer model identity: confirmed for all four candidates at model/family level; exact Patagonia colour SKU varies by retailer and must be selected intentionally.
- Amazon UK: no exact ASIN approved for any candidate in this pass.
- Thule TLPM240 source item number discrepancy (3205311 in draft vs 3205309 on current official UK page) is a substantive open item. Do not update the product source URL until variant equivalence is checked.
- Manufacturer specs and airline-policy snapshot were not repeated. No product record, guide copy, prices, ratings or direct Amazon links changed.
- Travel Backpacks UK remains Draft. Exact Thule variant resolution, Amazon relevance, final query-level SERP/editorial review and owner approval remain open.
- No build/tests/CI, PR/merge, production deployment, DNS, Cloudflare, preview or indexing action was performed.


## Query-level SERP intent and cannibalisation review — Travel Backpacks vs Cabin Luggage (7 December 2026)

**Method and limitation:** sampled current UK-facing organic search results using three query families: (1) “UK travel backpack buying guide cabin luggage 40L backpack”, (2) “UK cabin luggage buying guide 55cm suitcase underseat bag airline size”, and (3) “best cabin backpack UK 40L travel backpack vs cabin suitcase”. This is a qualitative search-result sample, not a controlled Google Search Console query export or the project's controlled Google SERP capture. The controlled Google capture remains 0/19 pairs and 0/38 queries; do not mark that programme complete.

### Observed intent separation

- **Travel Backpacks UK** has a distinct product-form intent: backpack/rucksack choice for one-bag travel, typically 30–40L, harness/back-panel fit, stowaway straps, clamshell access, laptop protection, organisation, carry comfort and empty pack weight. Results surfaced dedicated travel-backpack comparisons and guides, including Good Housekeeping's “best travel backpacks” and Coast & Fell's one-bag/carry-on backpack comparison. Sources: https://www.goodhousekeeping.com/uk/product-reviews/house-garden/g70952043/best-travel-backpack/ ; https://coastandfell.co.uk/gear/backpacks/best-travel-backpacks-uk/ ; https://www.which.co.uk/reviews/outdoor-accessories/article/best-backpacks-ab9mW6b07Qg4
- **Cabin Luggage UK** has a distinct suitcase/allowance intent: 55cm wheeled cabin cases, hard-shell vs expandable construction, wheels, locks, usable litres, empty case weight, external dimensions including wheels/handles, and differences between free under-seat and paid/eligible overhead allowances. Results surfaced airline-size guides and cabin suitcase/brand comparisons, including Argos, Which? and Jekyll & Hide. Sources: https://www.argos.co.uk/features/luggage-size-guide ; https://www.which.co.uk/reviews/cabin-bags/article/which-cabin-bag-brands-to-buy-akAYq0D2sy4m ; https://www.jekyllandhide.co.uk/blogs/our-blog/cabin-bag-size-guide
- **Shared/overlap zone:** generic “cabin luggage”, “hand luggage”, “carry-on”, airline size rules and under-seat dimensions. Search results for travel backpacks also discuss airline limits; cabin-luggage results include backpacks as substitutes for very small personal-item allowances. Which? explicitly discusses both backpack and suitcase forms in its cabin-bag brand coverage. This overlap is real but does not make the two product-form intents identical.
- The “best cabin backpack” query family returns backpack-specific pages, reinforcing that “cabin backpack” belongs with Travel Backpacks; “55cm cabin suitcase” and “cabin luggage size guide” belong with Cabin Luggage. Avoid targeting the same generic head term with identical titles/H1s.

### Decision and editorial boundary

- **Keep both guides as separate drafts; no merge or deletion.** Their product sets and primary shopping decisions are materially different (backpack ergonomics/carry system vs wheeled suitcase construction/size).
- Travel Backpacks should own backpack/rucksack, travel pack, one-bag travel, 30L/36L/40L, backpack harness/fit, laptop compartment, clamshell and backpack carry-on comparisons. It may include a short airline-dimension caveat, but should not become a general airline-policy or suitcase-size guide.
- Cabin Luggage should own cabin suitcase, 55cm/56cm spinner, wheeled carry-on, hard-shell/expandable suitcase, suitcase wheels/locks/capacity, under-seat bag vs overhead case and airline allowance comparison. Keep its product shortlist focused on wheeled cases; do not add travel-backpack product cards.
- Use concise contextual cross-links: Travel Backpacks → Cabin Luggage when the reader prefers wheels/a rigid case; Cabin Luggage → Travel Backpacks when the reader prefers carrying the load on their back. Do not duplicate full airline-policy tables; link/briefly summarise the relevant allowance and retain the dated-policy warning.
- Suggested distinct title/H1 framing: “Best Travel Backpacks UK: 30L–40L Packs for One-Bag Trips” versus “Cabin Luggage UK: 55cm Suitcases, Underseat Bags and Airline Sizes”. These are editorial recommendations only, not edits to guide records.

### Remaining caveats / disposition

- This sample is useful for editorial intent separation but is not a full keyword-by-keyword overlap matrix: no GSC query data or controlled Google capture was available. Keep the formal 19-pair Google capture gate open.
- Do not infer search volume, ranking difficulty, traffic, or ranking positions from these result pages.
- Exact Osprey Farpoint 40 S26 current UK retailer/Amazon match and exact Samsonite Proxis Slim 159484-1041 retailer match remain open. Amazon UK exact listing/ASIN verification for the seven backpack/suitcase candidates remains open as documented above.
- Both guides remain Draft. No guide/product record, publication status, affiliate destination, price, rating, availability claim or product data was changed. No new candidate phrases were added. No build/tests/CI, merge, PR, deployment, preview, Cloudflare, DNS or indexing action was performed.


## Query-level SERP intent review — Sewing Machines UK (7 December 2026)

**Method and limitation:** sampled UK-facing organic results for “best sewing machine UK buying guide mechanical computerised beginner”, “Singer M2105 Brother Innov-is A16 Janome Sewist 725S Brother Innov-is A65 UK comparison”, and “UK sewing machine buying guide best sewing machine for beginners computerised mechanical”. This is a qualitative sample, not GSC query data or controlled Google capture.

### Findings
- The dominant intent is a **general-purpose domestic sewing machine buying guide**, with sub-intents around beginner suitability, mechanical vs computerised controls, stitch/buttonhole functions, ease of threading, fabric handling, dressmaking and quilting. Which? and John Lewis frame the category around selecting a machine by user skill and sewing task. Sources: https://www.which.co.uk/reviews/sewing-machines/article/best-sewing-machines-arU7h1o8t5Kr ; https://www.johnlewis.com/buying-guides/sewing-machines-buying-guide ; https://www.sewingmachineworld.co.uk/pages/buyers-guide
- Exact-model query results are aligned with the existing candidate set: The Independent surfaces Singer M2105 and Brother Innov-is A65 in its 2026 roundup; Good Housekeeping surfaces Brother Innov-is A65 and Janome Sewist 725S in its 2026 comparison. These are relevance signals only, not proof of the models' current stock, price or performance claims. Sources: https://www.independent.co.uk/extras/indybest/house-garden/household-appliances/best-sewing-machines-for-beginners-quilting-kids-curtains-leather-a9069201.html ; https://www.goodhousekeeping.com/uk/product-reviews/house-garden/g40917049/best-sewing-machines/
- Specialist retailer guides split sewing machines by mechanical/computerised, quilting, embroidery, overlocker and coverstitch. The current four candidates are conventional domestic sewing machines, not overlockers or embroidery-only machines; keep those specialist machine types as explanatory alternatives rather than adding them to this guide's product shortlist.
- No strong evidence in this sample that a separate “computerised sewing machines” guide is required: the broad “best sewing machines” results compare both mechanical and computerised products under one category. Preserve one guide unless GSC/controlled SERP data later shows a distinct, material cluster.

### Decision / editorial boundary
- Keep Sewing Machines UK as one broad domestic sewing-machine comparison. Organise comparison around mechanical vs computerised operation and the buyer's projects, rather than splitting by brand or control type.
- Explicitly label Singer M2105 and Janome Sewist 725S as mechanical candidates and Brother Innov-is A16/A65 as computerised candidates only where the exact model records support that distinction.
- Keep overlockers, coverstitch, embroidery-only and industrial machines outside the product table; explain briefly that these are specialist categories with different jobs.
- Use a balanced comparison table and avoid implying that stitch count alone predicts sewing quality. Do not claim hands-on testing; distinguish published specifications from independent editorial testing.
- This SERP sample supports the existing guide scope; it does not establish ranking opportunity, search volume or a final keyword cannibalisation verdict.

### Remaining caveats / disposition
- Formal controlled Google SERP capture remains 0/19 pairs and 0/38 queries; no GSC query export was available. Keep that gate open.
- Exact Amazon UK product pages/ASINs remain unverified for all four candidates as detailed in the retailer audit; do not add the secondary-source ASIN leads.
- Seller-specific bundle/box contents, accessory/feet/table/cover compatibility and final editorial/owner approval remain open. No product record, guide copy, publication status, price, rating, stock claim or affiliate destination was changed. No new candidate phrases; no build/tests/CI, PR/merge, deployment, preview, Cloudflare, DNS or indexing action.
