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
