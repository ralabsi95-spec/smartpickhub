# Buyer-Intent Batch QA — Portable Fridges 01 and Label Printers 01

**Prepared:** 9 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Verified starting HEAD:** `f1a0f1698d2cd3b5ff5f9c6d00e6fc8e01004cd8`  
**Scope:** research-only semantic triage and selective SERP evidence. This is not full phrase-by-phrase SERP approval, measured demand validation, product verification, editorial approval, or page approval.

## 1. Inventory reconciliation

Re-read the complete live source census and canonical inventory and recalculated using the raw phrase fields on both layers with the documented common normalization (Unicode NFKC, lowercase, curly apostrophe normalization, ampersand expansion, punctuation-to-space, whitespace collapse).

- Source census: 7,890 rows / 7,883 exact-normalized unique (UK 3,538; US 4,345).
- Canonical inventory: 1,000 rows / 1,000 unique.
- Cross-layer exact overlap: 7, all UK:
  - best sewing machine for beginners UK
  - best sewing machine under £150 UK
  - best sewing machine under £300 UK
  - best sewing machine for dressmaking UK
  - best sewing machine with automatic thread cutter UK
  - best combination microwave oven UK
  - best microwave with sensor cooking UK
- Combined unique inventory: 8,876 / 12,527 (70.87%); remaining 3,651.
- Source duplicate excess rows remain a separate historical measure and are not removed.

Portable Fridges CSV: 200 rows, 100 UK / 100 US, 200 exact-normalized unique.  
Label Printers CSV: 60 rows, 30 UK / 30 US, 60 exact-normalized unique.

## 2. Portable Fridges 01 — semantic triage

### Evidence-backed product-class boundary

Current UK and US buying guides distinguish three materially different product classes:

1. Compressor portable refrigerators: hold a set temperature and can freeze; suitable for multi-day food storage when powered.
2. Thermoelectric electric coolers: cool relative to ambient temperature and generally do not provide equivalent refrigeration/freezing.
3. Passive insulated cool boxes: no powered refrigeration; ice/insulation-based use case.

Sources:
- UK Prepared Britain, updated 8 Dec 2026: https://www.preparedbritain.co.uk/kit/cool-boxes
- UK Coast & Fell, updated 8 Nov 2026: https://coastandfell.co.uk/gear/camping-gear/best-portable-camping-fridge-uk-2026/
- US Plateau Reserve, updated Oct 2026: https://plateaureserve.com/12v-car-fridge-buying-guide
- US RigWise Garage, updated 8 Nov 2026: https://rigwisegarage.com/cargo-travel/best-12v-portable-fridge-for-car-camping/
- US Car and Driver, updated Nov 2026: https://www.caranddriver.com/car-accessories/g43865056/best-electric-car-coolers/

### Provisional semantic clusters (UK/US parallel IDs)

| Candidate IDs | Cluster | Provisional disposition |
|---|---|---|
| UK/US-PF-001..020 | General portable, car, camping, van/RV, marine and travel use | Consolidate close vehicle/trip synonyms where the same SERP/page intent appears; retain only genuinely distinct marine/truck use cases if phrase SERPs support them. |
| UK/US-PF-021..030 | Single/dual zone, freezer capability, temperature and food/drink use | Merge redundant descriptions of dual-zone/separate compartments; retain single-zone vs dual-zone as a meaningful comparison dimension, not automatically separate pages. |
| UK/US-PF-031..042 | Capacity bands and compact/lightweight | Treat adjacent capacity terms as one capacity-selection cluster until SERPs show distinct intent. Do not infer a separate opportunity for every litre/quart increment. |
| UK/US-PF-043..050 | Wheels, battery, app/Bluetooth, display and internal light | Feature modifiers; group app/Bluetooth unless a SERP split is proven. Built-in/removable/replaceable battery are closely related but not identical product configurations. |
| UK/US-PF-051..056 | AC/DC, voltage, solar and off-grid power | Keep compressor power-source compatibility distinct from thermoelectric/passive cooling. 12V/24V and mains adapter variants likely belong to one power compatibility cluster. |
| UK/US-PF-057..080 | Camping, family, overlanding, vehicle fit, boat, events and catering | Several are use-case modifiers. Campervan weekend/camper conversion/van-life and road-trip/long-distance-driving terms are likely overlaps; mobile catering and market-stall use may have a distinct commercial use case. |
| UK/US-PF-081..086 | Brand and model-family queries | Keep as brand comparison modifiers only where the maker has a relevant portable product line and current regional availability. Do not imply brand alternatives are separate pages by default. |
| UK/US-PF-087..090 | Price tiers and premium segment | Price bands are comparison filters, not automatically independent page intents. Revalidate currency/market thresholds and result-page overlap. |
| UK/US-PF-091..095 | Warranty, battery replacement, dual input, reversible lid, battery display | Mostly feature/specification modifiers; consolidate with the corresponding feature cluster unless exact SERPs establish a separate task. |
| UK/US-PF-096..100 | Grocery transport, driving, campervan/caravan/RV trips and off-grid van | Strong overlap with general travel/use-case clusters; retain only if exact SERPs reveal a different result set. |

### Selective SERP observations

- UK results contain dedicated portable camping-fridge buying guides and distinguish proper compressor refrigeration from lower-cost electric coolers. The campervan SERP also includes built-in and drawer refrigerators, so portable-only phrases must be checked for product-form mismatch.
- US results contain dedicated 12V car-fridge comparison guides with compressor, capacity, dual-zone, battery and power-system segmentation.
- Manufacturer product pages confirm battery-equipped portable models and multi-input specifications exist; feature existence does not prove independent query demand.
- App control and Bluetooth control are often overlapping language for the same control task; Wi-Fi/remote connectivity may be a distinct technical capability on some models.
- Exact search results for every candidate have not been checked. No search-volume, CPC, keyword-difficulty or conversion figures were obtained.

Selected evidence URLs:
- https://vanpartpicker.co.uk/parts/fridges
- https://portablefridgeguide.com/posts/portable-fridge-app-controls-explained/
- https://uk.bougerv.com/products/12v-portable-battery-powered-fridge
- https://portablefridgeguide.com/posts/how-to-choose-a-portable-fridge/

### Initial QA disposition

- **Keep category open:** product-class gap is supported in both UK and US evidence.
- **Do not count 200 as 200 independent opportunities:** many are likely modifiers within a materially smaller set of intent clusters.
- **No phrase-level pass/reject decisions are final yet.** The table is a triage map for the next exact-SERP adjudication pass.
- **Explicit exclusions remain:** medication transport / insulin coolers are outside this general food-and-drink category; passive cool boxes are not compressor fridges and should not be merged with powered refrigerators.

## 3. Label Printers 01 — semantic triage

### Evidence-backed intent classes

- 4x6 direct-thermal parcel/shipping printers: one broad hardware intent across carriers; carrier names primarily express label/workflow compatibility, not necessarily distinct printer types.
- Barcode, inventory and asset labels: may split by direct thermal vs thermal transfer, durability, volume and industrial use.
- Home-office/address/continuous-roll printers: a separate office-label task, but exact phrase overlap must be tested.
- Product, price-tag and waterproof labels: use-case modifiers; some queries can resolve to label stock or printing services rather than printer hardware.
- Dedicated colour roll-label printers: a distinct hardware class from monochrome 4x6 thermal shipping printers.

### Selective SERP observations

- UK POS-hardware guidance identifies a 4-inch direct-thermal device as the standard hardware class for Royal Mail, DPD and Evri 4x6 shipping labels; courier-specific phrases should not be counted as separate printer opportunities without distinct result sets.
- UK ecommerce packing-station guidance groups Royal Mail, DPD, Evri and Parcelforce labels around a 4-inch direct-thermal printer.
- UPS US documentation says most thermal printers that print 4x6 labels are compatible with UPS shipping labels; carrier name alone does not establish a unique hardware class.
- US buying-guide results compare common 4x6 thermal printers across carrier labels and focus on connectivity, print width and warranty.
- Colour product-label guides distinguish dedicated inkjet roll printers (e.g. Epson ColorWorks / Primera) from monochrome direct-thermal shipping devices.

Selected evidence URLs:
- https://www.pos-hardware.co.uk/pages/choose-your-label-printer
- https://www.zenstores.com/blog/shipping-label-printers-scales-scanners-ecommerce
- https://www.ups.com/us/en/support/shipping-support/print-shipping-labels/thermal-printing-of-labels
- https://theprinterreview.com/buying-guides/best-shipping-label-printers
- https://theprinterreview.com/buying-guides/best-color-label-printers

### Initial QA disposition

- **Shipping carrier variants:** hold as one 4x6 shipping-printer cluster unless exact SERPs demonstrate materially different product/result sets. Do not create individual Royal Mail/Evri/DPD/DHL or USPS/UPS/FedEx page targets on phrase wording alone.
- **Barcode/inventory/asset:** keep as a separate cluster for deeper adjudication; distinguish short-life direct thermal shipping labels from durable thermal-transfer asset/product labels.
- **Colour product labels:** retain as a distinct class for deeper review; dedicated colour roll-label printers are not interchangeable with ordinary thermal shipping printers.
- **Office/address and portable Bluetooth:** unresolved pending exact phrase SERP review; may overlap with office label makers and handheld label makers.
- No phrase-level final pass/reject decisions, volume/CPC, ASIN, Amazon fit, or editorial approval are claimed.

## 4. Next exact actions

1. Complete exact-phrase or tightly grouped SERP adjudication for Portable Fridges, recording for every ID: observed result intent, cluster, keep/merge/reject, reason, and evidence URL/date.
2. Complete the same adjudication for Label Printers, prioritising carrier terms, address/office terms, and printer-vs-label-service ambiguity.
3. Do not rerun exact deduplication for either batch unless a specific defect is found.
4. Only after these dispositions are recorded, inspect both full inventory layers for the next genuine category gap and build the next 200-candidate batch (100 UK / 100 US).
5. Do not modify canonical inventory, product pages, production, `main`, Amazon records, site settings, deployment, CI or publication from this research task.

## 5. Change log and limits

- Read-only review of the full source census and canonical inventory completed.
- Read-only review of both candidate CSVs and Markdown evidence notes completed.
- No CSV rows, canonical records, page files or production files changed in this QA pass.
- This note records a provisional triage stage, not a completed final QA gate.
- GitHub-only review cannot establish the state of any separate local workstation working tree.


## 6. Additional targeted SERP checks — 9 December 2026

### Portable Fridges

- Reversible lid: confirmed as a real configuration on UK retailer/manufacturer pages, including MyCoolman models; this validates the feature wording, not a separate query/page. See https://mymilenco.co.uk/collections/mycoolman and https://shop.granthamcaravans.co.uk/product/mycoolman-53l-dual-zone/.
- Battery status display: evidence is mixed. Manuals show a battery-monitor/protection setting, but this is not equivalent to a clearly marketed battery-percentage display. Keep the candidate on hold and merge toward battery monitoring/protection unless product pages establish a distinct displayed state.
- Warranty: portable fridge models exist with varying warranty periods (including 2- and 5-year examples), but generic “3 year warranty” wording is a filter/modifier, not yet a distinct buying SERP. Merge into reliability/warranty comparison pending exact results.
- Mobile catering / market stall: targeted search did not surface a clear portable-car-fridge buying SERP. Likely commercial refrigeration or catering equipment intent; hold or reject from this portable consumer-fridge batch unless exact results show portable 12V chest fridges.
- Price tiers: UK product/category results show compressor models around £179.99–£199 and others above £200; the under-£200/under-£300 phrases may overlap heavily. Treat thresholds as price filters until separate SERPs are demonstrated.
- Capacity increments: 20L/25L/30L/35L/40L/45L/50L/60L/75L appear as model sizes in a shared comparison space; do not treat each increment as a separate content opportunity. Use size ranges as a comparison dimension.
- Campervan intent: results include both built-in and portable units, including drawer refrigerators. Preserve a portable-only product boundary; “camper conversion” can be broader than portable-fridge intent.

Additional evidence:
- https://mymilenco.co.uk/collections/mycoolman
- https://shop.granthamcaravans.co.uk/product/mycoolman-53l-dual-zone/
- https://vanpartpicker.co.uk/best/fridges
- https://uk.which.one/portable-fridge-freezer
- https://www.securefixdirect.com/portable-fridge-freezers-715-c.asp

### Label Printers

- UK marketplace results for carrier-specific queries return the same 4x6 thermal hardware listings tagged with combinations of Royal Mail, Evri and DPD. This supports merging courier-name modifiers into one shipping-printer cluster rather than counting them as separate hardware intents. Marketplace pages are corroborative only, not authoritative demand metrics.
- UK POS-Hardware and Zenstores explain that the common 4-inch direct-thermal format serves multiple courier labels; the US UPS support page similarly states broad 4x6 thermal-printer compatibility. These results support the same provisional merge decision.
- Colour roll-label printing remains distinct from monochrome 4x6 shipping: current buying guides compare dedicated Epson ColorWorks and Primera inkjet roll printers separately.
- Barcode/asset labels remain a separate potential class because durable thermal-transfer labels and short-life direct-thermal shipping labels have different media and permanence requirements.
- No carrier-specific candidate is finally rejected solely from one result sample; final per-ID keep/merge/reject remains open.

Additional evidence:
- https://www.ebay.co.uk/shop/address-label-printer?_nkw=address+label+printer
- https://www.pos-hardware.co.uk/pages/choose-your-label-printer
- https://www.zenstores.com/blog/shipping-label-printers-scales-scanners-ecommerce
- https://www.ups.com/us/en/support/shipping-support/print-shipping-labels/thermal-printing-of-labels
- https://theprinterreview.com/buying-guides/best-color-label-printers

## 7. Updated immediate QA priorities

1. Portable Fridges: resolve battery-status-display, mobile-catering/market-stall and warranty terms; then exact SERP checks for high-volume generic, dual-zone, brand and power-source clusters.
2. Label Printers: exact SERPs for address/office/continuous-roll and portable Bluetooth terms; then barcode/asset versus product-label distinctions.
3. Keep the provisional triage note separate from final phrase-level QA. No canonical promotion or page handoff until the per-ID disposition table is complete.


## 8. Continued phrase-ID adjudication — checkpoint 09 Dec 2026

This pass advances from general clustering to candidate-ID ranges. Decisions below are **provisional cluster dispositions**, not evidence of keyword volume. A range marked MERGE means those variants should be grouped for one SERP check and likely one page intent, not automatically deleted from the research ledger.

### Portable Fridges — UK-PF / US-PF IDs 001–030

| IDs (both markets) | Decision | Rationale / next treatment |
|---|---|---|
| 001–007 | KEEP class boundary; MERGE near-synonyms | Generic portable/camping/12V/compressor terms belong to the powered compressor-fridge comparison intent. 006 (“powered coolbox with compressor”) and 007 (“electric camping fridge”) need exact SERP check for UK terminology. |
| 008–016 | MERGE core vehicle/travel variants | Campervan, caravan/RV, car, trunk/boot and road-trip modifiers overlap strongly in the same portable vehicle-fridge task. Retain distinct only where SERP result sets materially split. |
| 017 | HOLD | Truck/semi-truck cab can imply a distinct commercial driver use case; exact SERP needed. |
| 018–020 | HOLD marine/fishing subcluster | Boat/marine and fishing trip terms are related but may split between fixed marine refrigeration and portable chest fridges. Keep portable-only product boundary. |
| 021 | KEEP as meaningful feature cluster | Dual-zone is a distinct configuration with separate fridge/freezer compartments. |
| 022 | MERGE into general/single-zone comparison | Single-zone is normally the baseline alternative, not necessarily a standalone query page. |
| 023–025 | MERGE with 021 dual-zone/freezer configuration | Three ways of describing separate freezer/fridge compartments and independent zones. |
| 026–027 | MERGE feature/specification modifiers | Rapid cooling and minimum temperature belong in performance/specification comparison unless SERPs split. |
| 028–030 | MERGE use-case modifiers | Frozen food, fresh food, and food/drinks are selection criteria, not separate product classes. |

Evidence basis: US 12V buying guide explicitly differentiates compressor from thermoelectric, single from dual zone, and 30–95L size bands; UK campervan guide distinguishes compressor, thermoelectric and passive, plus portable vs built-in. Overlanding guides focus on compressor, capacity and power setup. Sources are in sections 2 and 6 above and include Plateau Reserve, Campervan Guidebook, VanPartPicker and Portable Fridge Guide.

### Label Printers — UK-LP / US-LP IDs 001–030

| IDs (both markets) | Decision | Rationale / next treatment |
|---|---|---|
| UK-LP-001–005; US-LP-001–004 | MERGE | 4x6 direct-thermal shipping hardware; carrier names (Royal Mail/Evri/DPD/DHL; USPS/UPS/FedEx) are compatibility modifiers, not separate printer types absent distinct SERPs. |
| UK-LP-006–009; US-LP-005–008 | MERGE pending exact connectivity split | Wireless/Bluetooth/USB/Wi-Fi are connectivity filters within shipping/ecommerce printer comparison; exact SERPs may distinguish mobile Bluetooth vs desktop network models. |
| UK-LP-010; US-LP-009–010 | MERGE into ecommerce shipping-printer task | Etsy/eBay/Shopify platform modifiers primarily describe seller workflow, not separate printing technology. |
| UK-LP-011–012; US-LP-011–012 | KEEP separate cluster | Barcode and stock/inventory label printing; compare print method, media, scanning and operating volume. |
| UK-LP-013–015; US-LP-013–015 | KEEP separate durable asset/warehouse cluster | Thermal-transfer and durable asset labels differ materially from short-life direct-thermal shipping labels. |
| UK-LP-016–020; US-LP-016–020 | HOLD as office/address desktop label cluster | Address rolls, continuous rolls, wide format, Brother QL alternatives and two-colour office devices overlap but may split between desktop address printers and handheld tape label makers. |
| UK-LP-021 | HOLD | Portable Bluetooth product printer may mean compact handheld label maker or mobile thermal product-label device; exact product class and SERP required. |
| UK-LP-022–024; US-LP-022–024 | HOLD product/retail label cluster | Price tags, small-business product labels and waterproof labels overlap; distinguish thermal-transfer durable tags from full-colour product roll printing and label-stock queries. |
| UK-LP-025–028; US-LP-025–028 | KEEP colour product-label class | Dedicated colour inkjet roll-label printers (Epson ColorWorks/Primera) are distinct from monochrome 4x6 shipping devices. Food/bottle/packaging are likely application modifiers within this class, subject to SERP split. |
| UK-LP-029–030; US-LP-029–030 | KEEP industrial durable class | Industrial thermal-transfer and high-volume warehouse equipment is a separate industrial hardware task; check whether these two phrases share SERP. |

Evidence basis:
- Brother UK product guide describes QL desktop devices for address, shipping, barcodes, price tags and continuous rolls, including black/red two-colour printing.
- Printerland UK lists office/desktop label printers and label makers separately from shipping-printer buying.
- Epson/Primera specialist colour label guides compare dedicated colour roll devices by volume, media, ink and width.
- Pos-Hardware UK and Brother technical guidance distinguish direct-thermal short-life labels from thermal-transfer durable asset/product labels.
- US shipping-printer buying guide compares 4x6 devices across wireless/Bluetooth/USB and carrier-agnostic label compatibility.

Sources:
- https://www.brother.co.uk/-/media/product-downloads/uk/brother-supplies-guide.pdf
- https://www.printerland.co.uk/best-printers/best-label-printers/37346
- https://theprinterreview.com/buying-guides/best-label-makers
- https://www.theprinterreview.com/buying-guides/best-color-label-printers
- https://www.tecstore.co.uk/index.php/colour-label-printing-colour-label-printers-c-116_114
- https://www.primera.com/equipment/label-printers.html
- https://www.pos-hardware.co.uk/blogs/news/uk-barcode-label-printer-buying-guide
- https://www.brother.co.uk/-/media/pdf/buk/white-papers-and-infographics/brother_accurate_barcode_labelling_report.pdf

### Remaining IDs not adjudicated at this checkpoint

- Portable Fridges: UK-PF-031–100 and US-PF-031–100.
- Label Printers: none of the IDs 001–030 are final approved; all remaining LP IDs beyond 030 do not exist in this batch (30 per market). The 001–030 table above covers all 60 label-printer candidates.
- The Portable Fridges 031–100 range still requires the same ID-level treatment. In particular capacity increments, battery variants, controls, power inputs, vehicle fit, named brands, price thresholds, warranties and feature candidates need explicit decisions.
- No canonical promotion or page publication is authorized by this provisional pass.


## 9. Portable Fridges — remaining candidate-ID ranges 031–100

The following disposition map covers the remaining 140 IDs (UK-PF-031–100 and US-PF-031–100). It completes the initial semantic pass over all 200 candidate records. It does not substitute for exact phrase-level SERP verification where explicitly marked HOLD.

| IDs (UK and corresponding US) | Decision | Rationale / next treatment |
|---|---|---|
| 031–040 | MERGE capacity increments into size-selection cluster | 20/25/30/35/40/45/50/60/75L (US quart equivalents) and “large capacity” are comparison filters. Do not create one target per increment. Use practical size bands (compact, weekend, family/large) if result sets support. |
| 041–042 | MERGE into compact/lightweight comparison | Compact and lightweight are overlapping portability/fit modifiers; compare dimensions and weight within the main guide. |
| 043 | MERGE into portability/accessory comparison | Wheels are a real feature but not yet a distinct page intent. |
| 044–046; 092 | MERGE battery architecture variants | Removable, built-in, battery pack and replaceable battery describe battery-equipped models; preserve replaceable vs removable as spec distinctions, not separate pages without SERP split. |
| 047–048 | MERGE connectivity modifiers | App and Bluetooth controls commonly describe the same control path; keep app connectivity as a comparison spec unless independent SERPs emerge. |
| 049–050 | MERGE feature modifiers | Digital display and interior light are comparison features. |
| 051–054; 093 | MERGE power compatibility | 12V/24V, mains adapter, AC/DC and dual-input phrases are one power-source compatibility cluster. Keep market-specific mains voltage (UK 240V vs US 110V) accurate in regional content. |
| 055–056 | MERGE off-grid power cluster | Solar and off-grid camping are use-case/power-system modifiers; explain fridge plus power-station/battery sizing together. |
| 057–060; 071–076; 098–100 | MERGE outdoor/vehicle fit cluster | Wild/weekend/family camping, van life, overlanding, 4x4, camper conversion, touring caravan/RV, vehicle cargo fit, campervan weekend, caravan awning and off-grid van largely express context/fit. Retain only if SERPs split into distinct product forms or audiences. |
| 061–064 | MERGE energy protection/efficiency cluster | Low power, energy efficient, battery protection and low-voltage cutoff are related selection criteria. Protection/cutoff are technical features; efficiency is measured performance. |
| 065–066 | MERGE noise modifier | Quiet compressor/quiet camping fridge likely share one low-noise comparison intent. |
| 067–070 | MERGE physical design/accessory modifiers | Insulated lid, basket, drain plug and tie-down points belong in product feature comparisons. |
| 077 | HOLD marine cabin use | Could mean portable chest unit or built-in marine refrigerator; preserve only portable units and inspect exact SERP. |
| 078–080 | HOLD events/commercial use | Outdoor events/tailgating can overlap camping/portable food storage; market-stall/mobile catering may instead be commercial catering refrigeration. Do not merge commercial equipment blindly into consumer portable fridge page. |
| 081–086 | HOLD brand-specific cluster | Dometic, Alpicool, EcoFlow, Halfords, Outwell, BougeRV, ICECO and Anker are brand/model-family modifiers. Retain as comparison filters unless current regional listings and SERPs show a genuinely distinct brand comparison task. Check regional availability before any product shortlist. |
| 087–090 | MERGE price/premium tiers | Under £200/£300/£500 and premium are price filters across the same product class, not automatically separate pages. Validate actual price bands and market-specific currency before content. |
| 091 | MERGE warranty into reliability comparison | Warranty is a comparison dimension; no evidence of a standalone three-year-warranty SERP. |
| 094 | MERGE reversible lid into design features | Feature confirmed on some chest-style models, but not a separate intent cluster. |
| 095 | HOLD battery-status display | Battery protection/monitoring is not the same as a visible battery-percentage display. Keep unresolved until manufacturer specs and exact SERP confirm this feature is commercially represented. |
| 096–097 | MERGE grocery/long-distance driving | These are variants of car travel and food transport, already covered by the core vehicle/travel cluster. |

### Category-level conclusions after all 200 IDs

1. **Core product class remains valid:** portable compressor fridge/freezers are a distinct consumer product category, separate from thermoelectric coolers and passive cool boxes.
2. **Strongest potentially independent comparison dimensions:** compressor vs thermoelectric; dual-zone vs single-zone configuration; battery-equipped/off-grid models; portable vehicle/marine fit; industrial/commercial use only if it remains within portable consumer hardware.
3. **Not independent by default:** every capacity number, price ceiling, trip type, vehicle synonym, accessory feature, connectivity label, warranty period or brand modifier.
4. **Still unresolved and requiring exact SERP checks:** UK-PF/US-PF-017, 018–020, 077–080, 081–086 and 095; plus any core groups where Google returns mixed built-in/portable or thermoelectric/compressor results.
5. **No final phrase-level rejection list yet:** all 200 are mapped to a provisional cluster or hold state; do not claim all 200 are approved opportunities. Exact SERP evidence and a final Keep/Merge/Reject table remain the closure gate.

### Immediate next task

Perform exact SERP checks on the HOLD IDs and the highest-value core clusters, recording market, query, date, result-page composition, dominant product type, overlap with sibling queries, decision and evidence URL. Then prepare a final deduplicated cluster register for Portable Fridges. Label Printers' all-60 provisional map is already in section 8; its unresolved office/address, portable Bluetooth and product-label branches should receive the next exact SERP pass.


## 10. Targeted SERP follow-up — HOLD branch adjudication, 9 December 2026

### Portable Fridges

| Candidate branch | Targeted result | Disposition |
|---|---|---|
| UK-PF-017 / US-PF-017 truck cab / semi truck | US SERPs surface dedicated truck-driver 12V refrigerator guides and cab-fit recommendations. This is more specific than generic road-trip intent. | **KEEP as a distinct audience cluster for further review**, but verify UK demand separately; do not merge blindly into car/camping. |
| UK-PF-018–019 / US-PF-018–019 boat / marine | UK marine guide includes portable compressor chest units alongside built-in galley, drawer and fixed 12/24V models. | **KEEP marine portable as a possible distinct cluster**, with strict exclusion of fixed built-in/drawer units. Exact queries must establish portable-only SERPs. |
| UK-PF-020 / US-PF-020 fishing trips | Search evidence is not sufficiently clear whether this is a portable food/drink fridge, bait fridge, or general cooler intent. | **HOLD** pending exact query-level SERP. |
| UK-PF-078 / US-PF-078 outdoor events; UK-PF-079 / US-PF-079 market stall/tailgating | Outdoor events/tailgating overlaps portable event/camping cooler use; market-stall SERP evidence is weak and may imply commercial catering refrigeration. | **MERGE outdoor events/tailgating provisionally** with general portable use; **HOLD market-stall/mobile catering** until consumer portable product intent is clear. |
| UK-PF-080 / US-PF-080 mobile catering | No convincing consumer portable car-fridge SERP established in targeted review. | **HOLD / likely reject from consumer portable fridge batch** if exact SERPs remain commercial catering equipment. |
| UK-PF-081–086 / US-PF-081–086 brands | UK Coast & Fell and US portablefridgeguide show brand/model families (Alpicool, Dometic, EcoFlow, ICECO, Anker etc.) compared inside general portable-fridge guides. | **MERGE brand modifiers into product comparison** unless a current, regionally available brand-specific SERP consistently differs. Do not create brand pages from brand strings alone. |
| UK-PF-095 / US-PF-095 battery status display | Targeted sources support low-voltage protection and battery monitoring, but did not prove a distinct visible battery-percentage display as a common product attribute. | **HOLD; likely merge/reject wording** unless a model-specific display feature and exact SERP are verified. Do not confuse battery protection/cut-off with state-of-charge display. |

Evidence:
- UK boat fridge guide explicitly separates portable CFX5 units from built-in, top-loading and drawer marine fridges: https://www.cooltechleisure.co.uk/blog/boat-fridge
- US truck-driver portable fridge guides focus on 12V compressor units and sleeper-cab fit: https://www.minormania.com/best-portable-refrigerators-for-trucks/ and https://bunkledger.com/guides/best-12v-fridges-for-truckers/
- UK portable fridge guide compares Alpicool, Dometic and Igloo in a common buying task: https://coastandfell.co.uk/gear/camping-gear/best-portable-camping-fridge-uk-2026/
- US portable fridge comparison spans Dometic, Anker, BougeRV, ICECO, EcoFlow and other models in one comparison: https://portablefridgeguide.com/fridges/

### Label Printers

| Candidate branch | Targeted result | Disposition |
|---|---|---|
| UK-LP-016–020 / US-LP-016–020 address/office/continuous rolls/two-colour | UK results distinguish Brother QL / DYMO desktop thermal roll printers (addresses, file and shipping labels) from handheld P-touch/DYMO tape label makers (shelves, cables, bins). QL-800 two-colour is a feature variant within the desktop family. | **SPLIT into two product classes:** (A) desktop address/office roll-label printers; (B) handheld tape label makers. Keep continuous roll, wide address, Brother QL alternatives and two-colour as comparison modifiers within A unless exact SERPs split. |
| UK-LP-021 / US-LP-021 portable Bluetooth product printer | Search results include Bluetooth 4x6 shipping devices as well as small Bluetooth tape label makers. | **HOLD / disambiguate by media and width.** 4x6 Bluetooth shipping hardware merges with shipping printer; handheld tape device belongs to label-maker class; portable product-label roll printer may be separate only if its SERP and media type support it. |
| UK-LP-022–024 / US-LP-022–024 retail price tags, small business product labels, waterproof | Results span desktop roll printers, thermal-transfer industrial labels, colour inkjet product printers and sometimes label stock/services. | **SPLIT by print technology/use:** price tags can belong to office/retail desktop rolls or industrial; waterproof durable labels lean thermal-transfer/media; branded colour packaging belongs to colour roll printer class. Exact phrase SERPs still needed. |
| UK-LP-025–028 / US-LP-025–028 colour inkjet/Epson ColorWorks/colour bottle/food packaging | Dedicated Epson ColorWorks and Primera roll printers have distinct product pages and buying guides; colour bottle/food packaging are applications of this hardware class. | **KEEP colour product-label printer class**; merge bottle/food packaging as use-case modifiers unless SERP split. |
| UK-LP-011–015 / US-LP-011–015 barcode/inventory/thermal transfer/asset/warehouse | Technical sources distinguish direct thermal short-life shipping labels from durable thermal-transfer asset, product and industrial labels. | **KEEP durable barcode/asset/warehouse class**, but split high-volume industrial equipment only if SERP/product range shows a genuinely different buyer task. |

Evidence:
- UK office label maker guide distinguishes handheld tape makers, Bluetooth tape makers, desktop thermal rolls and sheet labels: https://officesps.com/guides/label-maker-guide/
- UK address printer guide compares Brother QL and DYMO desktop devices and explicitly distinguishes 4x6 shipping: https://everydayofficekit.co.uk/shipping-label-printers/best-address-label-printers-for-envelopes/
- Brother UK confirms QL devices for address labels and continuous rolls, with black/red on QL-800 series: https://www.brother.co.uk/-/media/product-downloads/uk/brother-supplies-guide.pdf
- Dedicated colour product-label printer comparison: https://theprinterreview.com/buying-guides/best-color-label-printers and https://www.primera.com/equipment/label-printers.html

### Updated next decision gate

- Portable Fridges: candidate map complete; the highest-priority unresolved groups are marine portable vs fixed, fishing-trip intent, commercial/mobile catering, battery-status display and brand modifiers. Truck-cab intent is supported as a distinct audience in US results; verify UK independently.
- Label Printers: semantic map complete; office/address roll printers and handheld tape label makers are now separate product classes. Bluetooth candidate UK/US-LP-021 must be assigned by media format and width. Product-label phrases need exact SERP split by durable thermal-transfer vs colour inkjet roll hardware.
- Do not create new pages or promote canonical records from this research note. Complete exact SERP overlap checks and final per-ID Keep/Merge/Reject table first.


## 11. Provisional per-phrase decision register — 9 December 2026

Created:
`research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_PROVISIONAL_DECISION_REGISTER_2026-12-09.csv`

- 260 rows, exactly one for every source ID in the two candidate CSVs.
- Market split: 130 UK / 130 US.
- Provisional decisions: 17 KEEP (cluster representatives), 218 MERGE (variants assigned to a broader cluster), 25 HOLD (intent/product class unresolved).
- Portable Fridges: 5 KEEP, 178 MERGE, 17 HOLD.
- Label Printers: 12 KEEP, 40 MERGE, 8 HOLD.
- The register preserves original phrase, market and source ID, plus cluster ID, provisional rationale, evidence status and an explicit pending final SERP field.
- A mapping correction was made for US-LP-005: “wireless shipping label printer” belongs to the connectivity/workflow cluster, not the carrier-name cluster.
- This is a **provisional decision ledger**, not a final phrase-level SERP pass. KEEP means a representative query for a proposed cluster, not an approved keyword or page. MERGE does not delete the source phrase. HOLD must not be promoted.

## 12. Further targeted evidence review

### Portable Fridges

- The current UK portable camping guide explicitly separates compressor fridges from thermoelectric chillers and passive cool boxes, and gives distinct use cases and power options. This supports keeping the product-class boundary, not treating all “electric camping fridge” queries as equivalent. https://coastandfell.co.uk/gear/camping-gear/best-portable-camping-fridge-uk-2026/
- The current Dometic UK catalogue lists portable CFX5 compressor coolboxes in several sizes, including single and dual-zone models. This confirms brand/model and capacity variants exist in one brand product family; it does not prove separate brand-query SERPs. https://www.dometic.com/en-gb/category/coolers/electric-coolboxes
- UK campervan guidance explicitly distinguishes portable CFX5 compressor coolboxes from built-in NRX and drawer units. This supports the portable-only boundary for boat/camper cabin candidates. https://www.cooltechleisure.co.uk/blog/campervan-fridge
- A current truck-driver guide specifically discusses cab-sized 12V compressor fridges, sleeper-cab fit and battery protection. This supports US truck-cab as a separate audience candidate; UK truck-cab demand is still unverified. https://portablefridgeguide.com/posts/portable-fridge-for-truck-drivers/
- UK mobile-catering guidance describes commercial cold-chain equipment such as reach-in fridges, chest units, generators and food-safety temperature logging. This is materially different from a consumer portable 12V camping fridge; keep mobile-catering and market-stall terms on hold/out-of-scope unless the exact SERP is clearly portable chest units. https://www.cravencooling.co.uk/mobile-catering-equipment-buying-guide/
- The exact fishing-trip query did not produce a sufficiently clear, consistent dedicated portable-fridge buying SERP in this targeted pass. Keep UK/US-PF-020 on HOLD; do not infer that bait coolers, fish boxes and food fridges are the same product intent.
- No reliable evidence in this pass confirms a general consumer portable fridge with a dedicated visible battery state-of-charge display. Battery protection/low-voltage cut-off remains a different specification; keep PF-095 on HOLD.

### Label Printers

- Brother’s official supplies guide distinguishes thermal transfer from direct thermal and maps durable/waterproof labels to suitable thermal-transfer media and resin ribbons. Waterproof is therefore a media/print-technology requirement, not necessarily a unique printer category. https://www.brother.co.uk/-/media/pdf/buk/updated-supplies-guide.pdf
- TecStore’s food-label systems guide distinguishes monochrome direct-thermal/thermal-transfer devices from colour inkjet label printers and notes ink formulation affects water/grease resilience. This supports separate durable monochrome and colour roll-printer clusters. https://www.tecstore.co.uk/index.php/food-labelling-systems-c-142
- Mobile direct-thermal devices exist in 3-inch and 4-inch formats, with Bluetooth, rechargeable batteries and media widths that differ from consumer handheld tape label makers. This supports keeping LP-021 on HOLD until its SERP is assigned to a clear media-width/workflow class. https://www.jarltech.co.uk/sites/default/files/documents/product/datasheet/en/BR_SPP-L3000_EN.pdf and https://www.brother.co.uk/-/media/pdf/buk/transport-and-logistics/warehouse_label_printing_by_brother.pdf
- UK label-printer buying guidance distinguishes direct thermal for short-life shipping labels from thermal transfer for durable asset/product/inventory labels. https://tekdirekt.uk/label-printer-buyers-guide
- The current exact phrase “portable Bluetooth product label printer” remains ambiguous: it can resolve to a mobile 3-inch/4-inch roll printer, a handheld tape label maker, or a small product-label workflow. Do not assign it to the shipping-printer cluster without SERP evidence.

## 13. Closure status and next work

- **Completed:** full exact-deduplication check from prior pass; semantic map for all 260 source IDs; provisional row-level decision register; selected targeted evidence checks.
- **Not completed:** exhaustive exact-SERP checks for all 260 phrases; final Keep/Merge/Reject; search-volume/CPC; Amazon ASIN/product fit; canonical promotion.
- Next highest-value task: run exact query/result comparisons for each HOLD row and cluster representatives, capturing query, market, check date, top organic result titles/domains, dominant product type, overlap with sibling query, final disposition and evidence URL.
- The next researcher must not treat 17 KEEP as 17 validated keyword opportunities. They are proposed cluster representatives only.
- No source candidate row was deleted; no canonical inventory record was added or changed; no site/page/production change was made.


## 14. Verification pass after owner concern — 9 December 2026

### Repository and continuity verification

- Re-read the branch's NEW_CHAT_CONTINUATION_PROMPT.md, AGENT_HANDOFF.md, the QA report, both original candidate batch CSVs, the provisional decision register, the source census index and the 1,000-row canonical inventory.
- Confirmed the 260-row register exactly matches the 260 source records by source_id, phrase and market; no missing IDs or phrase/market mismatches were found.
- Confirmed the active research branch still equals the last documented head 145075c2c9d14cc61d88f4961a067f70ce01803b at the start of this pass. Recent repository-wide commit search surfaced unrelated production/docs commits, but a direct compare against the research branch showed no new commits on this branch. Do not mistake default-branch history for research-branch progress.
- No exact deduplication was rerun; its prior closure remains the accepted baseline.
- A genuine weakness was identified in the prior register: it used provisional cluster-range assignments and generic evidence labels for every row. Phrase/source alignment is correct, but those provisional cluster decisions must not be represented as exact SERP-validated outcomes. This pass has added query-specific evidence for selected HOLD cases and corrected four rows below; remaining rows remain provisional.

### Selected row-level adjudications

1. **US-PF-020 — KEEP, provisional fishing-trip cluster.** The exact US query surfaced a dedicated fishing-fridge guide covering bait, catch, drinks, dual-zone selection, shore and boat use. The page expressly states that it has not tested the fridges on a boat, so it is evidence of a distinct search-intent page, not evidence of hands-on product testing. URL: https://portablefridgeguide.com/posts/portable-fridge-for-fishing-trips/
2. **UK-PF-020 — HOLD.** The US fishing-specific result does not establish UK SERP equivalence. Keep the UK phrase separate pending UK-specific comparison.
3. **UK-PF-095 and US-PF-095 — MERGE to PF-BATTERY-POWER.** Product manuals confirm that certain removable-battery portable fridges display battery level/charge status, including percentage/level indicators and voltage. This proves the feature exists, but not a standalone buying SERP. Treat it as a battery-powered fridge comparison feature, not a separate product class. Evidence: https://device.report/m/954f0f52a80a7a73eb01316374a56f76df4987b5e31f7d7b84c0264c1d0d12b7_optim.pdf#page=8 and https://manuals.plus/m/954f0f52a80a7a73eb01316374a56f76df4987b5e31f7d7b84c0264c1d0d12b7_optim.pdf#page=7
4. **US-LP-022 — KEEP, provisional retail price-tag cluster LP-RETAIL-PRICE-TAGS.** Exact US query surfaced an HPRT guide to a 3-inch mobile barcode/price-tag printer for shelf labels and retail price updates, clearly distinct from 4x6 shipping printers and small handheld tape makers. This is a category candidate, not page approval. URL: https://www.hprt.com/Product/Label-Printers/Best-Retail-Price-Tag-Printer.html
5. **UK-LP-022 remains HOLD.** UK result mix includes price guns, small Bluetooth label makers and desktop shipping/address printers; do not assume US SERP structure carries over.

### Remaining HOLDs — evidence and next decision

| IDs | Observed evidence in this pass | Current status / next check |
|---|---|---|
| UK-PF-007, US-PF-007 | UK results mix thermoelectric electric coolboxes and compressor car/camping fridges. A broad “electric/powered” phrase does not define a single product class. | HOLD both; compare exact result composition by market and decide whether separate electric-coolbox vs compressor pages are justified. |
| UK-PF-017 | US truck-cab query has a dedicated cab-size 12V compressor-fridge guide; no equivalent UK-specific result was established in this pass. | HOLD UK; US-PF-017 remains KEEP. UK exact-query comparison still required. |
| UK-PF-018, UK-PF-019, US-PF-018, US-PF-019 | Marine sources distinguish portable compressor coolboxes, thermoelectric coolboxes, passive iceboxes, top-loading portable units and fitted front-opening/drawer fridges. | HOLD; compare portable-only SERPs and exclude fixed/drawer appliances before any separate marine cluster. Evidence: https://www.pbo.co.uk/gear/how-to-keep-food-fresh-onboard-your-guide-to-the-marine-fridge-107794 and https://www.cooltechleisure.co.uk/blog/boat-fridge |
| UK-PF-077, US-PF-077 | Boat-cabin wording may resolve to fitted galley/drawer refrigeration; marine guides include both fitted and portable equipment. | HOLD both; confirm portable-only intent in exact market SERPs. |
| UK-PF-079 | A commercial supplier has a page explicitly about portable refrigeration for market stalls, but this is a vendor/solution page, not yet a robust consumer buying comparison. | HOLD; assess whether a suitable consumer product set and Amazon UK availability exist before treating as affiliate intent. Evidence: https://billionairetrd.com/portable-refrigerator-for-market-stalls/ |
| UK-PF-080, US-PF-080 | UK mobile-food-business guidance requires suitable refrigeration for high-risk food and distinguishes fridges from coolboxes; this is commercial food-safety equipment context, not evidence of consumer portable-fridge shopping intent. | HOLD / likely exclude from consumer affiliate scope unless exact market SERPs show portable consumer units. Evidence: https://www.bradford.gov.uk/environmental-health-and-pollution/food-safety/guidance-on-setting-up-a-mobile-food-business/ |
| US-PF-086 | Anker EverFrost is a battery-powered compressor cooler/fridge with removable battery and portable outdoor use; exact result set is branded/product-led. | HOLD; determine if this belongs to a battery-powered cooler category or is merely a brand/model modifier within portable compressor fridge comparisons. Evidence: https://fooshya.com/2026/11/10/5-of-the-best-anker-solix-gadgets-worth-buying/ |
| UK-LP-021, US-LP-021 | Results mix 2-inch handheld tape/mini label makers and mobile thermal roll printers; Bluetooth alone does not establish 4x6 shipping or a product-label printer. | HOLD both; exact media width, roll/tape type and intended workflow must determine class. US evidence: https://www.bestbuy.com/site/searchpage.jsp?id=pcat17071&st=printer+label+portable |
| UK-LP-023, US-LP-023 | US small-business product-label guide describes colour inkjet print-and-cut equipment for jar/product labels, distinct from monochrome shipping printers. | HOLD both until UK/US results and Amazon-compatible device classes are compared. Evidence: https://www.xtool.com/blogs/buyer-guide/best-label-printer-for-small-business-product-labels |
| UK-LP-024, US-LP-024 | Waterproof output can be achieved through different combinations of printer technology, ink/ribbon and media; a portable thermal tape printer and a colour inkjet product-label system both appear in results. | HOLD both; treat waterproof as a media/output requirement unless the SERP consistently selects one device class. Evidence: https://www.print-technology.com/best-portable-label-printers-for-businesses/ and https://www.xtool.com/blogs/buyer-guide/best-label-printer-for-small-business-product-labels |

### Register status after this pass

- Source alignment: 260/260 exact matches for ID, phrase and market.
- Provisional decisions now: 19 KEEP, 220 MERGE, 21 HOLD.
- Portable Fridges: 6 KEEP, 180 MERGE, 14 HOLD.
- Label Printers: 13 KEEP, 40 MERGE, 7 HOLD.
- The 19 KEEP rows are proposed cluster representatives, not 19 validated independent opportunities. The 220 MERGE rows remain preserved source phrases. The 21 HOLD rows are not eligible for canonical promotion.
- The register now includes targeted_serp_note and targeted_evidence_urls; rows without a targeted check explicitly say no new adjudication was performed.
- This pass is targeted research, not exhaustive final SERP QA. Search-volume/CPC, Amazon product availability/ASIN fit, and canonical promotion remain outstanding.

### Next work — continue without repeating

1. Finish the remaining 21 HOLDs market-by-market, prioritising UK portable truck/marine/fishing and label printer price-tag/waterproof/product-label queries.
2. Then compare exact SERP overlap for each proposed cluster's KEEP representative against its MERGE siblings; use identical market and locale settings, record result titles/domains, and avoid treating a single vendor page as proof of an independent editorial SERP.
3. Only after these comparisons, issue final Keep/Merge/Reject with explicit rationale and evidence. Do not rerun dedup or recreate the 260-row mapping.
4. Keep all work on research/buyer-intent-1000-batch-01. Do not modify canonical inventory, page-build work, production, main, Amazon, Cloudflare, DNS, indexing, CI, PRs, merges or deployments.


## 15. Targeted HOLD review — continuation pass (9 December 2026)

### Branch and continuity checkpoint
- Rechecked the research branch against the previously recorded head before this pass: exact match at `073fe4fecb7c85645998dedff0d41cebba13113f`; no ahead/behind changes. Work remained on `research/buyer-intent-1000-batch-01`.
- Re-read the current provisional register, QA report and handoff. The 260 source-aligned rows and 21 HOLD queue were already present; no deduplication or register reconstruction was repeated.
- This pass updates evidence for one row only. Other HOLD cases remain open unless explicitly adjudicated below.

### UK-PF-017 — provisional KEEP
- Exact query: `best portable fridge for truck cab UK`.
- Targeted result: BougeRV UK, “Best Mini Fridge for Truck Drivers” — https://uk.bougerv.com/blogs/news/best-mini-fridge-for-truck-drivers
- The UK-localised guide explicitly addresses truck drivers, cab/sleeper constraints, 12V power, battery protection and portable compressor-fridge models. This is a recognisable audience-specific shopping task rather than a generic vehicle modifier.
- Limitation: the result is a manufacturer/vendor guide, not independent editorial evidence; generic portable-fridge sibling SERP overlap has not yet been measured.
- Disposition: change UK-PF-017 from HOLD to provisional KEEP in cluster `PF-TRUCK`. This is a candidate cluster representative only, not canonical/page approval.

### Additional evidence observed — no forced disposition
- UK electric camping fridge: current result mix includes thermoelectric electric coolboxes and compressor portable fridges. Keep UK-PF-007 HOLD until the dominant device class and overlap with the generic electric/portable cooler terms are established.
- UK fishing trip: available UK result was a fishing-campsite article that mentions portable electric coolboxes as packing gear, not a dedicated fridge comparison. UK-PF-020 remains HOLD; do not transfer the US fishing KEEP decision to the UK.
- US boat refrigeration: West Marine's cooler guide distinguishes compressor and thermoelectric electric coolers for boaters, while marine retailers also list fitted/galley units. This supports a marine use case but not an independent portable-only SERP cluster. US-PF-018/019 and US-PF-077 remain HOLD pending direct query result-set overlap.
- US Anker EverFrost: current result describes EverFrost 2 as a battery-powered compressor electric cooler/fridge with removable battery. The query is strongly branded/model-led; evidence does not establish an independent generic product class. US-PF-086 remains HOLD pending comparison with battery-powered portable-fridge terms.
- UK retail price tags: returned marketplace/comparison results mix manual price guns, small Bluetooth label makers, 2-inch thermal sticker printers and shipping printers. UK-PF-022 remains HOLD; do not equate retail price guns with electronic product-label printers.
- UK waterproof product labels: prominent results include label-printing services and waterproof media suppliers, not a consistent printer hardware class. UK-PF-024 remains HOLD; likely service/media intent must be distinguished from printer purchase intent.
- UK portable Bluetooth product labels: results include 2-inch Bluetooth label makers and 4-inch shipping printers. Media width and workflow remain decisive; UK-LP-021 remains HOLD.
- UK small-business product labels: MUNBYN UK lists both thermal retail/product-label kits and Bluetooth printers, while specialist colour/roll printing and commercial label services also appear. UK-PF-023 remains HOLD pending an exact device-class comparison.

### Evidence URLs reviewed in this pass
- https://uk.bougerv.com/blogs/news/best-mini-fridge-for-truck-drivers
- https://ukcampingandleisure.co.uk/blogs/fishing/best-uk-fishing-campsites-with-on-site-lakes-and-rivers
- https://www.westmarine.com/west-advisor/Buyers-Guide-to-Coolers.html
- https://www.buyboatfridges.com/collections/portable-refrigerators
- https://fooshya.com/2026/11/10/5-of-the-best-anker-solix-gadgets-worth-buying/
- https://www.ebay.co.uk/shop/price-label-printer?_nkw=price+label+printer
- https://pricespy.co.uk/s/maker-labels/
- https://uk.munbyn.com/collections/retail-labels-barcode-printing
- https://www.bannerprints.co.uk/label-printing/

### Ledger after this pass
- 260 rows remain source-aligned; exact dedup remains closed and was not rerun.
- Provisional dispositions: 20 KEEP / 220 MERGE / 20 HOLD.
- Portable Fridges: 7 KEEP / 180 MERGE / 13 HOLD.
- Label Printers: 13 KEEP / 40 MERGE / 7 HOLD.
- Final SERP QA is still pending for every row; this targeted review does not complete phrase-level overlap or search-volume/Amazon-fit validation.
- Next: continue exact market-localised review of the remaining 20 HOLDs, then compare every KEEP representative against its MERGE siblings. Prioritise UK/US marine portable-only and cabin wording, UK fishing/electric camping, commercial catering scope, and label-printer media/workflow distinctions. Do not create a new batch or promote canonical records.


## 16. Label Printers batch 01 — 60-row semantic triage (9 December 2026)

- Re-read the stored `BUYER_INTENT_UK_US_LABEL_PRINTERS_BATCH_01.csv` and joined every source ID to the combined provisional ledger. **60/60 IDs align** exactly by ID and phrase: UK-LP-001..030 and US-LP-001..030. No row was re-added and exact deduplication was not rerun.
- Added the detailed companion report: `research/BUYER_INTENT_LABEL_PRINTERS_BATCH_01_SEMANTIC_QA_2026-12-09.md`. It records ID-level decisions for all 60 rows, market/product classes, representative SERP evidence, unresolved ambiguity and successor instructions.
- Label Printer batch first-pass decisions: **13 KEEP / 38 MERGE / 9 HOLD**. The held rows are UK-LP-020, 021, 022, 023, 024 and US-LP-019, 021, 023, 024. The 13 KEEP rows are provisional cluster representatives, not approved pages.
- Semantic boundaries used: 4×6 direct-thermal shipping; general barcode; durable thermal-transfer asset/inventory; office address rolls; portable/mobile Bluetooth by media width; retail price-tag devices; colour inkjet roll-label printers; industrial continuous-duty thermal-transfer printers.
- Carrier names (Royal Mail, Evri, DPD, DHL, USPS, UPS, FedEx), ecommerce platform names (Etsy, eBay, Shopify), wireless connectivity and USB are provisionally modifiers of the 4×6 shipping printer task, not separate printer classes. UK courier comparison evidence says Royal Mail, DPD and Evri generally use the standard 100×150mm/4×6 label size: https://labelslabels.co.uk/blog/uk-courier-label-requirements-compared
- Bluetooth is not a sufficient device definition: UK sources separate rugged 3–4-inch mobile label printers from handheld narrow-tape label makers; compare media width and workflow before grouping: https://www.printerbase.co.uk/news/what-are-mobile-label-printers/ and https://www.brother.co.uk/labelling-and-receipts/2-to-4-inch-mobile-printers
- Barcode is not equivalent to thermal transfer. The first can include short-life direct-thermal shipping/shelf labels; thermal transfer applies where longer label life and durable materials matter: https://theprinterreview.com/buying-guides/best-barcode-label-printers
- Colour roll-label printing is a distinct equipment class from monochrome shipping and address rolls; bottle and food packaging remain application modifiers: https://theprinterreview.com/buying-guides/best-color-label-printers
- Industrial label printers are a distinct continuous-duty equipment class, with wide media and higher throughput; warehouse wording is not automatically a separate class: https://www.labelzone.co.uk/collections/industrial-label-printers
- Updated combined ledger after this pass: **260 rows, 22 KEEP / 220 MERGE / 18 HOLD**. Category split: Portable Fridges **9 / 182 / 9**; Label Printers **13 / 38 / 9**.
- Portable Fridges targeted changes in this pass: UK-PF-007 -> provisional KEEP as `PF-ELECTRIC-COOLBOX`; US-PF-007 -> MERGE to `PF-CORE`; US-PF-018 -> provisional KEEP as `PF-BOAT-PORTABLE`; US-PF-019 -> MERGE to `PF-BOAT-PORTABLE`. These decisions rest on localized guides that compare UK electric coolboxes, US powered 12V compressor fridges, and portable-vs-built-in marine refrigerators. Remaining marine cabin/UK fishing/commercial catering cases stay unresolved.
- Examples of targeted evidence: UK electric coolbox category https://www.ranked10.co.uk/home/best-electric-cool-boxes and https://explorecampinggear.com/electric-cool-boxes-for-camping/ ; US powered camping refrigerator comparison https://rvoutdoorlife.com/best-12v-compressor-fridge/ ; US portable boat fridge guide https://portablefridgeguide.com/posts/portable-fridge-for-boats-guide/ ; UK bankside fridge field review https://www.freshfishing.co.uk/bougerv-22l-portable-fridge-review-24-hours-on-the-bank/
- **Critical limitation:** targeted category/representative SERP sampling is not exhaustive exact-query review. Every `final_serp_qa` value remains pending, and no volume/CPC or Amazon product availability/ASIN fit has been validated. The KEEP/MERGE/HOLD labels remain a navigation aid, not canonical approval.
- Next: finish the 18 HOLD rows with exact localized phrase queries, then compare all KEEP representatives against MERGE siblings using top-result titles/domains and product-class overlap. Do not rerun dedup, recreate the 60-row batch or touch page-building work.


## 17. HOLD closure update — second localized adjudication pass (9 December 2026)

### Decisions added in this pass
- UK-PF-018 `best portable fridge for boat UK` -> MERGE into `PF-CORE`. UK marine references discuss built-in, drawer, top-loading and portable formats, but the localized evidence sampled did not establish an independent portable-only editorial comparison separate from the core portable-fridge set.
- UK-PF-019 `best marine portable fridge UK` -> MERGE into `PF-CORE` for the same reason: marine is a use-case modifier within portable compressor-fridge selection on the current UK evidence.
- UK-PF-020 `best portable fridge for fishing trips UK` -> MERGE into `PF-CORE`. Fresh Fishing has a field review of one bankside compressor fridge, but this is not a multi-product buyer comparison; preserve fishing as a section/use case rather than a separate candidate page. Evidence: https://www.freshfishing.co.uk/bougerv-22l-portable-fridge-review-24-hours-on-the-bank/
- US-PF-086 `best Anker EverFrost electric cooler US` -> MERGE into `PF-BATTERY-POWER`. A dedicated battery-powered fridge guide compares Anker EverFrost with BougeRV, EcoFlow and ICECO; Anker is a brand/model inside that category, not a distinct product class. Evidence: https://portablefridgeguide.com/posts/best-battery-powered-portable-fridges/
- UK-LP-020 and US-LP-019 two-colour office label printer phrases -> MERGE into `LP-OFFICE-ADDRESS`. Two-colour black/red output is a desktop QL-family feature; no independent hardware class is established. Evidence: https://www.brother.co.uk/labelling-and-receipts/desktop-label-and-receipt-printers
- No phrases were removed. Their source records remain in the 260-row register with merge rationale and evidence URLs.

### Cases deliberately kept HOLD
- UK-PF-077 and US-PF-077 boat-cabin wording: could mean a fixed galley/drawer refrigerator or a portable unit placed in a cabin. Do not mix fixed refrigeration into the portable-fridge candidate class before exact SERP product-form classification.
- UK-PF-079 market-stall and UK-PF-080 / US-PF-080 mobile-catering refrigeration: results and official/vendor guidance indicate commercial cold-chain / reach-in / chest refrigeration rather than a settled consumer portable-fridge affiliate task. Keep unresolved pending explicit scope decision and consumer-device Amazon fit; do not force a consumer classification.
- UK-LP-021 / US-LP-021 portable Bluetooth product-label printer: media-width/workflow ambiguity remains (narrow handheld label maker, 2-inch mini product label printer, or 4-inch mobile shipping label printer).
- UK-LP-022 retail price-tag printer: localized UK results mix manual price guns, Bluetooth label makers and thermal printers; do not mistake manual price guns for electronic printers.
- UK-LP-023 / US-LP-023 small-business product-label printer: mixed thermal desktop, durable transfer, dedicated colour-roll and commercial print-service intent.
- UK-LP-024 / US-LP-024 waterproof product-label printer: waterproofness is a media/output property, with different underlying technologies and print services; no unique printer hardware class proven.

### Current authoritative ledger totals after this pass
- Combined 260 rows: **22 KEEP / 226 MERGE / 12 HOLD**.
- Portable Fridges: **9 KEEP / 186 MERGE / 5 HOLD**.
- Label Printers: **13 KEEP / 40 MERGE / 7 HOLD**.
- Remaining HOLD IDs: UK-PF-077, UK-PF-079, UK-PF-080, US-PF-077, US-PF-080, US-LP-021, US-LP-023, US-LP-024, UK-LP-021, UK-LP-022, UK-LP-023, UK-LP-024.
- `final_serp_qa` remains pending; this is still targeted semantic adjudication, not exhaustive exact-query SERP overlap. Search volume/CPC and Amazon product/ASIN suitability also remain unverified.
- Next: resolve the 12 remaining HOLDs (first fixed-vs-portable boat-cabin and commercial-scope questions), then compare each KEEP representative against its MERGE siblings. Do not rerun dedup, create another batch, or touch page-build/production files.


## 18. Boat-cabin phrase consolidation — final current counts for this pass

- UK-PF-077 `best portable fridge for boat cabin UK` -> MERGE into `PF-CORE`. The UK phrase explicitly says portable; marine sources distinguish carry-aboard coolboxes from fixed galley/drawer fridges. Cabin placement is a use-case modifier, and fitted appliances must remain excluded.
- US-PF-077 `best portable refrigerator for boat cabin US` -> MERGE into `PF-BOAT-PORTABLE`. US boat-fridge guidance distinguishes a portable box carried aboard from a fixed galley appliance; cabin placement is a modifier within the marine portable cluster.
- This does not authorize including fixed, built-in or drawer marine refrigerators in the portable-fridge page or candidate group.
- Current combined ledger: **260 rows — 22 KEEP / 228 MERGE / 10 HOLD**.
- Portable Fridges: **9 KEEP / 188 MERGE / 3 HOLD**.
- Label Printers: **13 KEEP / 40 MERGE / 7 HOLD**.
- Remaining HOLD IDs: UK-PF-079, UK-PF-080, US-PF-080; UK-LP-021, UK-LP-022, UK-LP-023, UK-LP-024; US-LP-021, US-LP-023, US-LP-024.
- The 3 refrigeration HOLDs are commercial-use phrases (market stall/mobile catering), not accepted consumer portable-fridge intent. Require evidence of an actual consumer portable-device set and Amazon product fit or reject from consumer affiliate scope.
- The 7 label-printer HOLDs remain unresolved by media width/workflow, retail price-gun vs electronic printer, small-business print technology, or waterproof-media/service ambiguity.
- Exact representative-to-sibling top-result overlap remains to be completed after these 10 HOLD cases. `final_serp_qa` remains pending; no canonical promotions or page approvals are implied.


## 19. Scope gate and final HOLD reductions — 9 December 2026

### Portable Fridges commercial-use exclusions
- UK-PF-079 `best portable fridge for market stall UK` -> REJECT / out of consumer scope. Current vendor result is a commercial refrigeration solution; it does not establish a consumer portable 12V/camping fridge shortlist.
- UK-PF-080 `best portable fridge for mobile catering UK` -> REJECT / out of consumer scope. UK mobile-catering guides describe commercial undercounter/reach-in refrigeration, van fit-outs and food-safety cold-chain equipment.
- US-PF-080 `best portable refrigerator for mobile catering US` -> REJECT / out of consumer scope. US result category is commercial food-service portable refrigeration rather than consumer car/camping use.
- Source rows remain in the provisional register with explicit REJECT disposition and supporting URLs; nothing was deleted from the source census.
- Evidence: https://www.cravencooling.co.uk/mobile-catering-equipment-buying-guide/ ; https://www.mobcater.co.uk/mobile-catering-equipment-guide.html ; https://www.bradford.gov.uk/environmental-health-and-pollution/food-safety/guidance-on-setting-up-a-mobile-food-business/ ; https://www.gofoodservice.com/c/portable-refrigerators

### Portable Bluetooth product label printers
- UK-LP-021 and US-LP-021 -> MERGE into `LP-BARCODE`, specifically the compact 2-inch product/barcode printer task, not 4-inch shipping.
- UK UniDoc's buyer guide places Phomemo M110 2-inch Bluetooth hardware in the barcode/price/product-label shortlist; US Shopify list distinguishes portable product/price printers from Rollo/Brother 4×6 parcel printers and industrial Zebra devices.
- This merge is conditional on the intended media width being 2-inch product labels; do not use this disposition to mix 4-inch mobile shipping printers or narrow cassette tape makers.
- Evidence: https://www.unidocsolutions.co.uk/guides/best-barcode-label-printer-uk/ ; https://www.shopify.com/blog/best-label-printers ; https://www.brother.co.uk/labelling-and-receipts/2-to-4-inch-mobile-printers

### Updated ledger
- Combined 260 rows: **22 KEEP / 230 MERGE / 5 HOLD / 3 REJECT**.
- Portable Fridges: **9 KEEP / 188 MERGE / 0 HOLD / 3 REJECT**.
- Label Printers: **13 KEEP / 42 MERGE / 5 HOLD / 0 REJECT**.
- Remaining HOLD: UK-LP-022, UK-LP-023, UK-LP-024, US-LP-023, US-LP-024.
- Current work remains a provisional semantic/SERP classification. The 3 REJECT rows remain in the source for auditability and are excluded from the consumer-affiliate candidate count; they are not deleted from GitHub.
- Next: resolve these five exact label-printer intents; then complete phrase-level result overlap and query-to-representative checks across the remaining KEEP/MERGE clusters. No canonical promotion or page creation is implied.


---

## 20. Representative SERP comparison and HOLD disposition closure — 9 December 2026

### Label Printer KEEP vs MERGE comparison
A representative-to-sibling review was recorded for the principal classes:
- **Shipping 4×6:** courier and platform variants align to 4×6 direct-thermal parcel-label hardware; provider, marketplace and connectivity names are modifiers. Evidence: https://labelslabels.co.uk/blog/uk-courier-label-requirements-compared ; https://theprinterreview.com/buying-guides/best-shipping-label-printers ; https://www.shopify.com/blog/best-thermal-label-printers
- **Barcode vs durable transfer:** general barcode/stockroom guides include a range of media widths and technologies; thermal-transfer ribbon is a real boundary for long-life asset labels vs short-turnover direct-thermal stock. Evidence: https://www.unidocsolutions.co.uk/guides/best-barcode-label-printer-uk/ ; https://theprinterreview.com/buying-guides/best-barcode-label-printers ; https://www.pos-hardware.co.uk/pages/choose-your-label-printer
- **Office address rolls:** Brother QL / DYMO LabelWriter desktop roll systems support address, office, file and some barcode tasks; handheld tape devices and 4×6 courier printers have different media/workflow. Wide/continuous roll and black/red are features, not new hardware classes. Evidence: https://www.brother.co.uk/labelling-and-receipts/desktop-label-and-receipt-printers ; https://www.dymo-express.co.uk/labelwriter.html ; https://www.theofficejournal.com/guide/best-address-label-printers ; https://www.dymo-express.co.uk/news/label-maker-vs-label-printer.html
- **Colour roll product labels:** dedicated CMYK pigment/dye inkjet roll devices (Epson ColorWorks / Primera and comparable) are distinct from monochrome 4×6 shipping/office printers. Brand, bottle, food and packaging applications generally modify this device class. Evidence: https://www.tecstore.co.uk/index.php/colour-label-printing-colour-label-printers-c-116_114 ; https://theprinterreview.com/buying-guides/best-color-label-printers
- **Industrial:** continuous-duty 4–6-inch wide industrial equipment is distinct from desktop printers; warehouse/high-volume is a task modifier inside that class. Evidence: https://www.labelzone.co.uk/collections/industrial-label-printers ; https://www.shopify.com/blog/best-label-printers
- **Retail tags:** UK retail print, ESL infrastructure and mechanical price guns are three different things; the current UK-LP-022 is conservatively MERGE with retail print/price-tag label class, but remains unsuitable for a consumer page until Amazon-compatible printer model and exact query SERP are confirmed. Evidence: https://www.brother.co.uk/business-solutions/retail ; https://pid-labelling.co.uk/label-printing-solutions-on-demand/ ; https://www.vkf-renzel.co.uk/electronic-price-labels-esl/ ; https://www.cashregistergroup.co.uk/blog/price-gun-prices-a-2026-uk-buyers-guide
- **Bluetooth portable product labels:** 2-inch mobile product/barcode units differ from 4-inch mobile shipping printers and narrow cassette tape makers. UK/US-LP-021 merged into compact barcode/product class, conditional on media width. Evidence: https://www.unidocsolutions.co.uk/guides/best-barcode-label-printer-uk/ ; https://www.shopify.com/blog/best-label-printers ; https://www.brother.co.uk/labelling-and-receipts/2-to-4-inch-mobile-printers
- **Small-business and waterproof product-label phrases:** the broad small-business query spans thermal shipping, product/barcode and colour roll printers; it is merged under product-label roll intent for now. Waterproof is an output/media property, not a unique device technology; ink, ribbon, substrate and service-vs-hardware intent need model-specific confirmation. Evidence: https://xtool.com/blogs/buyer-guide/best-label-printer-for-small-business-product-labels ; https://theprinterreview.com/buying-guides/best-color-label-printers ; https://www.avery.co.uk/blog/tips/waterproof-labels-questions-and-answers ; https://www.labelplanet.co.uk/labels-blog/product-information/waterproof-labels-inkjet-versus-laser-printing/

### HOLD closure: UK/US market-stall and mobile-catering
- UK-PF-079 (market stall), UK-PF-080 (mobile catering) and US-PF-080 (mobile catering) -> **REJECT from consumer portable-fridge scope**. These queries resolve to commercial catering/cold-chain refrigeration rather than normal consumer 12V/camping fridges. Rows remain in the register for auditability, not deleted. Evidence: https://www.cravencooling.co.uk/mobile-catering-equipment-buying-guide/ ; https://www.mobcater.co.uk/mobile-catering-equipment-guide.html ; https://www.bradford.gov.uk/environmental-health-and-pollution/food-safety/guidance-on-setting-up-a-mobile-food-business/ ; https://www.gofoodservice.com/c/portable-refrigerators
- All seven Label Printer HOLD cases were given a provisional semantic disposition; none is being called final phrase-level SERP QA. These were: UK-LP-021 / US-LP-021 -> MERGE compact 2-inch barcode/product label; UK-LP-022 -> MERGE retail paper-tag print class (but B2B / Amazon suitability unconfirmed); UK-LP-023 / US-LP-023 -> MERGE product-roll label class; UK-LP-024 / US-LP-024 -> MERGE product-roll class as waterproof/media modifier. These choices are provisional category routing, not permission to say all waterproof output is supported by any one printer.
- No rows removed from the 260-source ledger; three commercial refrigeration rows are explicitly REJECTed.

### Updated exact counts — re-read from the current CSV
- Combined: **260 rows = 22 KEEP / 235 MERGE / 0 HOLD / 3 REJECT**.
- Portable Fridges: **200 = 9 KEEP / 188 MERGE / 0 HOLD / 3 REJECT**.
- Label Printers: **60 = 13 KEEP / 47 MERGE / 0 HOLD / 0 REJECT**.

### Important quality gate still open
- The provisional ledger's `final_serp_qa` field is still `PENDING` for all 260 rows. This was checked from the live register.
- This pass completes broad semantic triage and representative cluster comparison for the main Label Printer categories, plus disposition of former HOLD items. It does **not** complete the literal exact-query top-result overlap matrix for all 260 phrases. Search-volume/CPC, current Amazon UK/US model fit, ASIN checks and canonical approval remain outstanding.
- Do not describe these candidates as approved or page-ready. Do not set `final_serp_qa` to final until exact query-level evidence is recorded.
- Next work: build exact-query result matrix for the remaining cluster siblings (prioritise UK/US LP small-business/product and waterproof; shipping carrier variants; PF core/marine/battery/electric coolbox). Record per query the top 5–10 organic titles, domains, product family, SERP overlap against cluster representative and final decision. Only then prepare a canonical-ready subset recommendation for owner review.
- Research branch only. No canonical or page changes; parallel page-building work remains separate.
