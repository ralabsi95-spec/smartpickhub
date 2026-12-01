# US Smart-Home Priority Research — Initial Evidence Pass

**Date:** 1 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Scope:** Initial focused follow-up from US Batch 02: smart plugs, smart lighting, and smart-lock fit.  
**Status:** Directional evidence pass, not a complete top-10 SERP audit, keyword-metric study, product approval, or publication decision.

## 1. Smart plugs — narrow compatibility/energy intent only

### SERP signal
The current sample already contains several dedicated Matter smart-plug and energy-monitoring guides, including pages updated in September and November 2026. Broad intents such as “best Matter smart plugs” and “best smart plugs with energy monitoring” are therefore not an obvious low-competition opening. Results distinguish Wi-Fi vs Thread, indoor vs outdoor, energy monitoring, multi-pack value and controller requirements.

### Primary-source facts checked
- **TP-Link Tapo P125M (US):** manufacturer lists Matter certification, 2.4GHz Wi-Fi, Bluetooth for setup, 100–125V AC, and maximum 15A / 1,800W at 120V. This is a Wi-Fi plug; do not label it Thread. Source: https://www.tp-link.com/us/home-networking/smart-plug/tapo-p125m/
- **TP-Link Kasa KP125M (US):** manufacturer describes Matter certification and real-time/historical energy monitoring. Its 3 Aug 2026 firmware notes say Matter 1.3 energy data can be exposed to Matter-enabled apps, but not all apps have fully implemented the feature; the support note specifically identifies SmartThings and Home Assistant as verified at that time. This is an important app/firmware caveat, not a universal energy-monitoring guarantee. Sources: https://www.tp-link.com/us/home-networking/smart-plug/kp125m/ and https://www.tp-link.com/us/support/download/kp125m/
- **Eve Energy (US):** manufacturer lists Thread connectivity, a required hub with both Matter Controller and Thread Border Router functionality, and US/Canada 120V, 15A / 1,800W maximum. It can act as a Thread router node while powered. Sources: https://www.evehome.com/en-us/eve-energy and https://www.csa-iot.org/csa_product/eve-energy-5/
- The Thread Group's certified-products directory provides product/device-type filtering, including smart plugs, bulbs, door locks and border routers: https://threadgroup.org/Certified-Products

### Decision
Do not create a generic best-smart-plugs page. Keep one candidate for a **US smart-plug compatibility and load-selection guide** only if a full SERP review shows a distinct gap around rated load, motor/inrush limitations, Wi-Fi vs Thread, controller prerequisites and energy-data support by app. No model ranking or electrical suitability claim without exact manufacturer documentation.

## 2. Smart lighting — potentially distinct setup/fit guide, not generic “best bulbs”

### Primary-source facts checked
- TP-Link's US smart-bulb category lists Matter-capable Tapo L535E variants in both A60/E27 and A19/E26 formats. The exact variant and voltage must be tied to the specific US SKU; do not infer that every regional package shares the same fitting or voltage. Source: https://www.tp-link.com/us/home-networking/smart-bulb/
- TP-Link's US TL135E product page lists A19/E26, 120V/60Hz, 1,100 lumens and 2.4GHz Wi-Fi, with Bluetooth used for setup; verify exact hardware revision and Matter support for the specific SKU before including it. Source: https://www.tp-link.com/us/home-networking/smart-bulb/tl135e/
- TP-Link's US Matter setup guide explains the supported app/platform setup paths and notes that a Matter hub is required for many third-party app setups. Source: https://www.tp-link.com/us/support/faq/3520/
- The CSA product record for a TP-Link smart multicolor bulb identifies a Matter certificate, Wi-Fi and Bluetooth transport, and a specific hardware version. This illustrates why certification must be checked against the exact model/hardware family, not inferred from a brand/category label. Source: https://csa-iot.org/csa_product/smart-multicolor-bulb/

### Decision
Do not create a broad “best smart bulbs” guide yet. Retain a possible **Matter smart-lighting setup and compatibility guide** if the SERP sample supports a genuine gap. The useful buyer task is to check socket/base (A19/E26 vs other formats), voltage, Wi-Fi band, controller/app prerequisites, dimmer compatibility and which functions remain available through Matter versus the manufacturer's own app. Bulbs and light strips should remain separate only if their SERPs and installation tasks are demonstrably different.

## 3. Smart locks — fit-first angle is useful but not yet a proven gap

### SERP signal
The initial US search sample surfaces dedicated smart-lock buying and door-measurement pages. Fit, retrofit vs full replacement, backset, door thickness, bore sizes and backup access are already represented. A fit-only page may still be useful if it provides a model-by-model manufacturer-source matrix rather than repeating generic measurements.

### Buyer constraints to capture
- Door thickness and material.
- Backset (commonly 2-3/8 or 2-3/4 inches in US deadbolt installations, but never assume every door/model uses these).
- Face bore and edge bore dimensions.
- Existing mechanism: single-cylinder deadbolt, mortise, integrated handle/lock, double-cylinder or non-standard cutout.
- Retrofit vs complete deadbolt replacement; handing, strike alignment and door condition.
- Exact model manual, supported door range, included adapter/thick-door kit, backup key/power and installation limitations.

### Decision
Keep the narrow **smart-lock door-fit compatibility** task in the research queue, but do not create a guide or recommend models until the top-10 SERP is compared and exact manufacturer installation manuals are captured. Third-party measurement tables are leads only, not final product evidence.

## 4. Candidate priority after this pass

| Rank | Research task | Current status | Why |
|---|---|---|---|
| 1 | Smart-lock door-fit compatibility | Further SERP + manual research required | A distinct model-fit decision is valuable, but similar pages already exist; differentiate with a sourced exact-model matrix |
| 2 | Smart-plug load / Matter / energy-data compatibility | Further SERP research required | Clear technical distinctions, but multiple recent dedicated buying guides already compete |
| 3 | Smart-lighting Matter setup / fixture fit | Further SERP research required | Useful compatibility task; exact US socket/voltage and app feature parity are easy to misstate |

## 5. Evidence limitations and safeguards

- Search results are a directional sample, not a full top-10 audit for each seed phrase.
- No search volume, KD, CPC, traffic or conversion estimates were obtained.
- No product was selected, added to the catalogue, or approved for an Amazon.com link.
- No ASIN, direct Amazon link, current price, rating, review count or stock claim was added.
- The US electrical market is distinct: never carry over UK 230V / Type G / E27/B22 specifications to US 120V / Type A/B / E26 products.
- Matter certification does not guarantee that every advanced feature is exposed in every platform app; record exact firmware, controller, app and model dependencies.
- No changes to production, main, Cloudflare, sitemap, robots, affiliate settings or live pages. Comprehensive QA remains deferred.

## Source register
- Thread Group certified products directory: https://threadgroup.org/Certified-Products
- TP-Link Tapo P125M US: https://www.tp-link.com/us/home-networking/smart-plug/tapo-p125m/
- TP-Link Kasa KP125M US: https://www.tp-link.com/us/home-networking/smart-plug/kp125m/
- TP-Link KP125M firmware history: https://www.tp-link.com/us/support/download/kp125m/
- Eve Energy US: https://www.evehome.com/en-us/eve-energy
- CSA Eve Energy certificate record: https://www.csa-iot.org/csa_product/eve-energy-5/
- TP-Link US smart-bulb category: https://www.tp-link.com/us/home-networking/smart-bulb/
- TP-Link TL135E US: https://www.tp-link.com/us/home-networking/smart-bulb/tl135e/
- TP-Link Matter setup guide: https://www.tp-link.com/us/support/faq/3520/
- CSA TP-Link smart multicolor bulb record: https://csa-iot.org/csa_product/smart-multicolor-bulb/
- Directional SERP sample: smart-plug Matter/energy guides, smart-lock buying/door-fit guides returned 1 December 2026; not a complete SERP audit.


## 6. Smart-lock manufacturer fit evidence — expanded pass (1 December 2026)

### Exact-model comparison matrix (US manufacturer evidence)

| Model / family | Door / lock type | Door thickness | Face bore / cross bore | Edge bore | Backset | Evidence and caveats |
|---|---|---:|---:|---:|---:|---|
| Yale Assure Lock 2 (YRD410/420/430/450 family) | Full replacement deadbolt | 1-3/8 to 2-1/4 in | 2-1/8 in | 1 in | 2-3/8 or 2-3/4 in | Yale compatibility checker lists these measurements. Confirm exact SKU and whether special trim/variant changes included hardware. Official: https://support.shopyalehome.com/is-my-lock-compatible-Sk_Ow7pY4 |
| Aqara Smart Lock U100 (SDL-D01) | Replaces single-cylinder deadbolt; wooden door specified | 1-3/8 to 2-11/64 in (35–55 mm) | 2-1/8 in (54 mm) | Not separately stated on cited product page | 2-3/8 or 2-3/4 in (60/70 mm) | Manufacturer warns modifications may be needed outside dimensions. Specs list American-standard deadbolt, 4 AA batteries and USB-C emergency power. Official: https://www.aqara.com/us/product/smart-lock-u100 and https://www.aqara.com/en/product/smart-lock-u100/specs/ |
| Schlage Encode BE489 | Full replacement smart deadbolt | 1-3/8 to 1-3/4 in standard; thick-door kit supports 1-7/8 to 2-1/4 in | 2-1/8 in; installation sheet indicates 1-in edge bore | 1 in | 2-3/8 or 2-3/4 in | Door-prep sheet states lock will not fit if existing holes are larger than specified; thick-door kit availability is via Product Support. Official: https://www.schlage.com/content/dam/sch-us/documents/pdf/installation-manuals/schlage-encode-door-prep-with-holes.pdf |
| August Wi-Fi Smart Lock | Retrofit: fits over existing single-cylinder deadbolt; keeps existing exterior key hardware | Depends on existing deadbolt; no universal thickness range stated on current product page | Existing deadbolt preparation | Existing deadbolt preparation | Existing deadbolt preparation | Do not compare as if it were a full replacement. Manufacturer asks buyers to check exact deadbolt compatibility. Official: https://august.com/products/august-wifi-smart-lock |
| Kwikset Halo / Aura family | Full replacement keypad/touchscreen smart deadbolt | 1-3/8 to 2 in; optional kit supports 2 to 2-1/4 in | 1-1/2 or 2-1/8 in for Halo Keypad/Touchscreen and Aura; Halo Touch fingerprint requires 2-1/8 in | 1 in (standard door preparation) | Verify per exact Halo SKU and installation manual before product approval | Kwikset troubleshooting guide gives thickness and bore ranges; this is a family-level support PDF, not a substitute for the selected SKU manual. Official: https://images.kwikset.com/is/content/Kwikset/Support/Tech%20Docs/SmartLocks_Troubleshooting_Guide.pdf |

### Buyer-relevant distinctions

1. **Retrofit vs full replacement is a primary decision, not a feature checkbox.** August's Wi-Fi Smart Lock mounts to an existing compatible single-cylinder deadbolt and retains the exterior key hardware. Yale Assure Lock 2, Aqara U100 and Schlage Encode are replacement deadbolt products. A comparison must not rank these as identical installation types.
2. **The face bore is not the edge bore.** A buyer must measure the large hole through the door face and the smaller hole in the door edge separately. The common 2-1/8-in face bore and 1-in edge bore are not universal across every lock.
3. **Thickness kits are model-specific.** Schlage's Encode thick-door kit is not automatically interchangeable with kits for other Schlage families or other brands.
4. **Aqara's U100 page specifies a wooden door and a particular single-cylinder deadbolt installation.** Do not generalise that fit to metal doors, mortise locks, interconnected locksets or non-standard preparations.
5. **Yale's compatibility checker explicitly excludes mortise-prepped doors for the listed Assure deadbolt path and identifies interconnected locksets as requiring replacement of the deadbolt and matching handle/lever/knob.** This is an important early disqualification question.
6. **Handing is not necessarily a blocker.** Yale's Assure Lock FAQ says its listed Assure locks auto-detect left/right handing during setup; still verify the exact model's manual rather than generalising across the whole category.

### SERP overlap and opportunity decision

The expanded sample returned multiple pages specifically targeting the same “will a smart lock fit my door?” task, including current 2026 guides with model comparison tables. Yale also provides its own compatibility checker and Schlage provides an official door-preparation sheet. The narrow fit-only page therefore has substantial direct overlap and little defensible differentiation if it merely restates standard US dimensions.

**Decision: do not create a standalone smart-lock door-fit guide at this stage.** Preserve the compatibility matrix as a high-value section within a future broader US smart-lock buying guide only if the broader guide survives a separate SERP review and can add value through verified model variants, installation type, exact fit, connectivity and backup-access comparison. Do not create a new guide or catalogue entry from this research pass.

### Sources captured (manufacturer / official support)

- Yale compatibility checker: https://support.shopyalehome.com/is-my-lock-compatible-Sk_Ow7pY4
- Yale Assure Lock 2 pre-installation FAQ: https://support.shopyalehome.com/pre-installation-faqs-for-yale-assure-lock-2-B1z803ba9
- Yale Assure Lock 2 installation instructions: https://support.shopyalehome.com/installation-manual-HyOjzjQZB
- Aqara U100 US product and installation requirements: https://www.aqara.com/us/product/smart-lock-u100
- Aqara U100 specifications: https://www.aqara.com/en/product/smart-lock-u100/specs/
- Schlage Encode BE489 door-preparation instructions: https://www.schlage.com/content/dam/sch-us/documents/pdf/installation-manuals/schlage-encode-door-prep-with-holes.pdf
- Schlage Encode BE489 product specifications: https://www.schlage.com/en/home/products/BE489WBGRWFFF.html
- August Wi-Fi Smart Lock compatibility and specifications: https://august.com/products/august-wifi-smart-lock
- Kwikset smart-lock door-preparation support PDF: https://images.kwikset.com/is/content/Kwikset/Support/Tech%20Docs/SmartLocks_Troubleshooting_Guide.pdf
- SERP overlap examples (directional sample): https://homesystemstested.com/guides/smart-lock-buying-guide ; https://smartlivingweb.com/devices/smart-lock-door-thickness-and-backset/ ; https://www.itechguides.com/how-to-check-whether-a-smart-door-lock-will-fit-your-door/

### Evidence limitations

This is a model-specific evidence sample, not a comprehensive catalogue of every US smart lock or every trim/SKU. The exact product package, hardware revision, installation template and current US availability must be rechecked before any product is approved. No Amazon ASIN, product record, price, rating, stock assertion, image or guide draft was created.


## 7. Smart-plug SERP overlap — expanded pass (1 December 2026)

### Observed competing page types
The US results are already saturated with recently updated:
- Broad smart-plug rankings (TechRadar, PCWorld and multiple 2026 buying guides).
- Dedicated Matter smart-plug comparisons that separate Wi-Fi and Thread and list exact certification/model status.
- Dedicated energy-monitoring smart-plug rankings with model, pack size, energy features and platform comparisons.
- Dedicated outdoor smart-plug buying guides with IP ratings, outlet count, GFCI use context, load ratings and ecosystem compatibility.
- Amazon-price/rating refresh pages updated through 25–29 November 2026.

Examples from the sampled SERPs:
- https://mattercatalog.com/guides/best-matter-smart-plugs-2026
- https://techsilico.com/buying-guides/best-matter-smart-plugs-energy-monitoring
- https://www.techradar.com/home/smart-plugs/best-smart-plugs
- https://www.pcworld.com/article/583524/best-smart-plugs.html
- https://themisreviews.com/matter-smart-plugs.html
- https://themisreviews.com/wifi-smart-plugs.html
- https://homegearlab.org/best-outdoor-smart-plug
- https://www.tomsguide.com/best-picks/best-outdoor-smart-plugs

### Decision
**Do not create a standalone smart-plug guide from this batch.** Generic, Matter, Thread, energy-monitoring and outdoor buying intents already have multiple current pages. A load/compatibility guide would need a much more specific, defensible gap than a restatement of 15A/1,800W labels; it must distinguish resistive vs motor/inrush loads, exact manufacturer limits and app-level energy reporting. No safe load recommendation can be inferred from a generic amp/watt rating alone. Retain the technical findings as a possible section in a broader smart-home buying resource only if a separate SERP gap is proven.

## 8. Smart-lighting SERP overlap — expanded pass (1 December 2026)

### Observed competing page types
The US SERP sample is also highly developed:
- Broad tested smart-lighting roundups (TechRadar, WIRED and PCMag/Yahoo syndication).
- Matter-specific bulb lists with model-level Thread vs Wi-Fi comparison and CSA certificate checks.
- Dedicated smart-bulb lists split by A19/E26, BR30, E12, tunable white, colour and strip formats.
- Platform/ecosystem explainers covering Matter controller and Thread border-router requirements.
- Current 2026 product lists refreshed in October/November 2026.

Examples:
- https://www.techradar.com/news/best-smart-lighting
- https://www.wired.com/story/best-smart-light-bulbs/
- https://tech.yahoo.com/home/articles/best-smart-led-light-bulbs-140000102.html
- https://mattercatalog.com/guides/best-smart-matter-lights-2026
- https://mattercatalog.com/guides/best-matter-smart-lights-2026
- https://themisreviews.com/matter-bulbs.html

### Decision
**Do not create a standalone Matter smart-lighting setup or generic smart-bulb guide from this batch.** Existing pages already compare protocols, certification, socket formats and hub prerequisites. Reconsider only if a later, more precise SERP sample identifies an underserved US task such as fixture/dimmer compatibility or a specific installation constraint, supported by manufacturer instructions. Do not treat A19/E26, BR30, E12, GU10 or strip-light products as interchangeable.

## 9. Consolidated smart-home category decisions

| Category | Current decision | Reason |
|---|---|---|
| Smart Locks | No standalone fit-only page; compatibility matrix may become a section in a future broader guide | Multiple fit guides and official manufacturer checkers already exist; broad buying SERPs are also competitive |
| Smart Plugs | No standalone guide | Current broad, Matter, Thread, energy and outdoor buying guides already cover the principal intents |
| Smart Lighting | No standalone guide | Current broad and Matter-specific guides cover bulbs, strips, protocols and ecosystems |
| Baby Monitors | Hold | Need a demonstrably underserved device/privacy task and safe editorial scope |
| Automatic Pet Feeders | Next category for semantic/SERP validation | Dry timed vs wet-food vs microchip/RFID are materially different buyer jobs |
| Pressure Washers | Deprioritise broad rankings | Test-led competition; PSI alone is insufficient evidence |
| Robot Lawn Mowers | Regulatory and model-specific hold | Exact US model authorization/market eligibility must be verified |

No new guide or product record has been created by these decisions. The purpose of this stage is to remove weak page proposals before product sourcing and drafting.
