# SmartPickHub — First-pass Cluster Coverage and Qualification

**Date:** 30 November 2026  
**Market:** UK candidate inventory  
**Canonical source:** `research/BUYER_INTENT_1000_CANONICAL_INVENTORY.csv`  
**Cluster matrix:** `research/BUYER_INTENT_CLUSTER_COVERAGE.csv`

## 1. Inventory integrity

- Reconciled candidate rows: **1,000** across 11 batches.
- Unique IDs: **1,000** after correcting batch 11 garment-steamer IDs to `GMS-001..027`.
- Exact normalized phrase duplicates: **0**.
- Semantic duplicates, same-intent variants and overlapping SERPs: **not yet fully adjudicated**.
- This first pass groups the rows into **32 product-family clusters**. The 32 counts sum to 1,000.

## 2. Existing production coverage and exclusions

The production baseline on `main` remains 25 approved guides / 100 products. The following inventory clusters overlap directly with existing guides and must not generate duplicate pages:
- `NW` Wi-Fi 7 mesh systems — existing Home Networking guide.
- `DK` Thunderbolt/USB-C docking stations — existing Laptop Docks guide.
- `PS` portable SSDs — existing Portable SSD guide.

Other clusters require careful separation from adjacent published topics:
- `LK` smart locks are not the same product intent as security cameras, but share the broad Smart Home Security category.
- `LT` smart lighting and `SP` smart plugs are adjacent to smart home/security content; protocol, ecosystem and electrical ratings must define distinct buyer tasks.
- `JS` jump starters sit near portable power and car technology, but have a distinct automotive emergency purpose.
- `ES` electric shavers are distinct from electric toothbrushes, but both are personal-care products.
- `BL`, `FP` and `RC` were already researched in batch 05 and should be handled as one related kitchen-appliance cluster before separate pages are proposed.
- `DH` dehumidifiers and `HA` heated clothes airers appear in earlier research context; audit their existing work before creating any further drafts.
- `RM` robot lawn mowers appeared in earlier research; check that work before reopening the category.

## 3. Initial live UK SERP sample

### Baby monitors (`BM`)
- The Guardian published a UK test of 17 monitors on 20 November 2026, covering image quality, battery life and reliability.
- The Independent also published a tested UK roundup on 20 November 2026.
- Mumsnet has a 2026 shortlist with Wi-Fi/non-Wi-Fi, parent-unit and specialist feature groupings.
- Result: **highly competitive, safety/privacy-sensitive**. Any future guide must avoid health/medical claims, explain local-only vs cloud/app connectivity, and cite security/privacy documentation. Do not copy test-led "best" positioning without hands-on tests.
Sources:
  - https://www.theguardian.com/thefilter/2026/nov/20/best-baby-monitor-tested-uk
  - https://www.independent.co.uk/extras/indybest/kids/baby-tech-essentials/best-baby-monitor-video-camera-uk-smart-app-audio-breathing-wifi-b450898.html
  - https://www.mumsnet.com/reviews/baby-monitors

### Pressure washers (`PW`)
- Expert Reviews updated a test-led 2026 comparison on 16 November 2026, including Kärcher, Bosch, Nilfisk and cordless options.
- Which? published a tested guide on 29 October 2026, describing cleaning tests across paving, decking and cars.
- Result: **high competition**. Potential differentiator is a transparent specification guide: flow rate vs pressure, hose length, detergent/accessory compatibility, water supply and intended surface. Do not claim cleaning performance without tests.
Sources:
  - https://www.expertreviews.co.uk/home-garden/pressure-washers/best-pressure-washer-the-best-pressure-washers-for-your-car-patio-or-garden
  - https://www.which.co.uk/reviews/pressure-washers/article/how-to-buy-the-best-pressure-washer-aAEeH7I4FAth

### Hedge trimmers (`HT`)
- Which? has a 2026 test-led comparison covering Bosch, STIHL, Makita and Husqvarna, with battery runtime and hedge-type testing.
- Result: **high competition**. A credible alternative would need model compatibility, battery ecosystem, blade length/tooth spacing and safe-use boundaries—not unsupported performance rankings.
Source:
  - https://www.which.co.uk/reviews/hedge-trimmers/article/how-to-buy-the-best-hedge-trimmer-ayUPa9v2RwIh

### Car jump starters (`JS`) and tyre inflators (`TI`)
- Auto Express published a 2026 hands-on jump-starter comparison including combined jump-pack/inflator products.
- A UK tyre-inflator guide is also present in the sampled results.
- Result: **some test-led competition**, but the categories have clear specification and compatibility gates: supported engine/fuel types, battery voltage, peak vs starting current, compressor pressure/flow, duty cycle, gauge accuracy and power-source type. These claims require exact model documentation.
Sources:
  - https://www.autoexpress.co.uk/best-car-jump-starter-packs
  - https://www.motmateuk.com/blog/best-tyre-inflators-uk/

### Automatic pet feeders (`PT`)
- A recent UK result distinguishes timed dry-food hoppers, wet-food trays and microchip/RFID feeders.
- Result: buyer intent appears segmented by food type, feeding schedule, pet identity and power backup. Do not claim reliable unattended feeding or health benefits. Validate portioning, food compatibility, cleaning and fail-safe behaviour.
Source:
  - https://thecitybits.com/best/automatic-pet-feeders/

## 4. First-pass editorial priority

These are **research priorities**, not approved publication decisions.

| Priority | Cluster | Rationale | Main gate |
|---|---|---|---|
| A | `TI` tyre inflators | Clear buyer task; potentially useful comparison by power source and pressure control | Validate specifications and UK SERP competition |
| A | `BC` car battery chargers | Distinct from existing dash-cam guide; accessory/compatibility needs | Chemistry, voltage, charge modes and safety documentation |
| A | `CB` cabin luggage | Strong purchase intent and measurable size constraints | Airline rules change; date-stamp and source dimensions |
| A | `TB` travel backpacks | Distinct from luggage; capacity/carry-on use cases | Verify dimensions and airline fit; overlap with cabin-bag intent |
| B | `PT` automatic pet feeders | Distinct product types and buyer problems | Competitive check; no health claims |
| B | `SM` stand mixers / `BK` bread makers / `MW` microwaves | Separate kitchen purchase categories, already drafted only for stand mixers? No current draft exists | Group kitchen SERPs; verify exact SKUs and accessories |
| B | `LB` leaf blowers / `GS` garden shredders / `LS` scarifiers | Clear garden tool taxonomy | Safety, battery platform, seasonal demand and SERP review |
| C | `BM` baby monitors | High competition and sensitive privacy/safety claims | Only proceed with strong primary-source evidence |
| C | `PW` pressure washers / `HT` hedge trimmers | Established test-led competitors dominate | Need distinctive spec-led intent and avoid test claims |
| Hold | `NW`, `DK`, `PS` | Existing published guide coverage | No duplicate pages |
| Hold | `DH`, `HA`, `RM`, `BL`, `FP`, `RC` | Earlier research or related cluster already exists | Reconcile earlier work before any draft |

## 5. What is not yet known

- No keyword volume, KD, CPC or trend metrics were fetched; paid/credit-based SEO calls were not used in this pass.
- The six SERP topic samples above are not a complete review of all 1,000 phrases.
- No full semantic clustering or SERP overlap matrix has been completed.
- No US-specific keyword research or US SKU validation was performed in this step.
- The initial priority order is a human editorial hypothesis, not a data-backed ranking opportunity.
- No additional pages/products were created from this analysis. Three existing drafts remain in draft status.

## 6. Next work

1. Deep-check the highest-priority clusters (`TI`, `BC`, `CB`, `TB`) with exact UK SERP samples, including long-tail sub-intents.
2. Compare those SERPs against the existing guide taxonomy and identify whether phrases consolidate into one guide or separate buyer pages.
3. Build model shortlists only from official manufacturer documentation and current UK retailer listings.
4. Review all 3 existing drafts and run the repository's validation/build/preview checks before seeking approval.
5. Conduct a separate US-market pass rather than assuming UK demand or model availability transfers to the US.


## 7. Second SERP sample — priority A clusters

### Cabin luggage (`CB`) and travel backpacks (`TB`)
- Which? has a current airline allowance explainer covering British Airways, easyJet, Jet2, Ryanair and Wizz Air; its cabin-bag brand review highlights that dimensions differ by airline and can change. Source: https://www.which.co.uk/reviews/airlines/article/most-generous-airline-hand-luggage-aF9jK9M1uoMk and https://www.which.co.uk/reviews/cabin-bags/article/which-cabin-bag-brands-to-buy-akAYq0D2sy4m
- Which? also tests backpacks for comfort, water resistance and usable volume; The Independent and Good Housekeeping have current travel-backpack roundups. Sources: https://www.which.co.uk/reviews/outdoor-accessories/article/best-backpacks-ab9mW6b07Qg4 ; https://www.independent.co.uk/extras/indybest/travel-outdoors/best-travel-backpacks-b2305919.html ; https://www.goodhousekeeping.com/uk/product-reviews/house-garden/g70952043/best-travel-backpack/
- Editorial implication: luggage and travel backpacks should not be combined into one page by default. Cabin luggage is airline allowance and suitcase dimensions; travel backpacks are carry-on form factor, capacity, access, fit and organisation. Airline allowances must be date-stamped and checked against official airline sources immediately before publication. A standalone packing-cubes page is likely subordinate to packing/luggage intent until SERPs prove otherwise.

### Tyre inflators (`TI`)
- Which? has a 2026 tested comparison, including inflation speed, pressure accuracy, power source and portability. Source: https://www.which.co.uk/reviews/new-and-used-cars/article/best-tyre-inflators-asDyR0v04naE
- A recent UK comparison also separates 12V, cordless and multi-use pumps and gives model-level specifications. Source: https://thecitybits.com/best/tyre-inflators/
- Editorial implication: high competition; only proceed if a distinct buyer task (cordless vs 12V, vehicle tyre vs bicycle, auto-stop, duty cycle) can be covered accurately from primary specifications. Do not imply pressure-gauge accuracy or timed inflation performance without testing.

### Car battery chargers (`BC`)
- Current UK results include CTEK/NOCO comparisons and UK retail listings, while Ring's own UK shop documents several smart charger models and supported chemistries. Sources: https://www.batteryscout.co.uk/guides/best-car-battery-chargers-uk-2025 ; https://shop.ringautomotive.com/battery-care/smart-chargers.html ; https://www.halfords.com/motoring/battery-maintenance/battery-chargers/
- Editorial implication: a spec-led comparison can be defensible if it carefully separates lead-acid AGM/EFB from LiFePO4, 6V from 12V, charge-current from battery capacity, and charging from maintenance ratings. Safety instructions must defer to the exact battery, vehicle and charger manuals.

## 8. Fourth draft prepared — car battery chargers
- Added `car-battery-chargers-uk-buying-guide` to the research branch catalogue with 3 candidates: CTEK MXS 5.0 UK, CTEK CT5 START/STOP UK and Ring SMARTCHARGE 6 RSC906.
- Draft includes UK-oriented SEO metadata, comparison introduction, battery-chemistry/voltage/capacity checklist, safety boundaries, model-specific pros/cons and manufacturer source notes.
- No price, rating, ASIN, stock or hands-on performance claim was added. Amazon identifiers are search phrases only. Product compatibility, UK plug variant, current retailer/Amazon availability and direct product URLs remain to be verified before approval.
- All four guide drafts remain `publicationStatus: draft` and not approved.
