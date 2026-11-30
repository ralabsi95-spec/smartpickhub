# SmartPickHub — 1,000 Buyer-Intent Opportunity Programme

**Working branch:** `research/buyer-intent-1000-batch-01`  
**Baseline:** `main` at `df225f2baed8cb71a6929d983eb2b4a21d20d12d`  
**Research date:** 30 November 2026  
**Status:** Research-only; no catalogue, guide, page, affiliate destination, image, sitemap, production setting or deployment changed.  
**Target:** 1,000 deduplicated buyer-intent keyword opportunities, each mapped to a real buyer task, candidate product set, component/accessory needs, market and evidence status. This is an opportunity inventory, not a target of 1,000 indexable pages.

## 1. Continuity and fixed baseline

- Production remains `https://smartpickhub.pages.dev/`, Astro on Cloudflare Pages.
- Preserve the existing 25 published guides and 100 product records in `src/data/products.json`. Do not re-import, rewrite or duplicate them.
- Existing keyword taxonomy is `src/data/keyword-clusters.json` (12 clusters). Existing `scripts/build-keyword-universe.mjs` creates synthetic candidate phrases; generated phrases are not measured demand.
- The previous scale plan's first new-category priorities were **dehumidifiers** and **heated clothes airers**. This document continues those two queues rather than restarting keyword discovery.
- UK is primary; US is secondary and must be researched independently. This first batch is UK-only. No US equivalence or US retail availability is implied.
- Amazon UK tracking ID remains `smartpickhubu-21`; US remains `smartpickh0bc-20`. Search phrases are search destinations, not verified direct product links or proof of stock.
- Product structured-data policy remains mandatory: editorial comparison guides use one ItemList with Thing entries; do not add Product rich-result entities or fabricated offers/reviews/ratings.
- No prices, stock claims, ratings, review counts, ASINs or hands-on testing claims are introduced here.

## 2. Programme design: 1,000 opportunities, not 1,000 pages

The unit being counted is a **deduplicated buyer-intent opportunity**. Close wording variants that lead to the same buyer task and same SERP should be grouped under one cluster, not counted as separate publishable pages.

Each opportunity should eventually carry:
- stable opportunity ID;
- exact primary phrase and supporting variants;
- market and language;
- intent class and buyer task;
- product category and relevant product/variant IDs;
- components, accessories or consumables affecting the purchase;
- evidence source/date and measured metrics (or explicit null);
- SERP notes and competing page type;
- existing canonical guide mapping / cannibalisation decision;
- differentiation statement;
- lifecycle status and reviewer decision.

**Statuses:** candidate → researching → needs_review → evidence_verified → draft_ready → QA_passed → owner_approved → release_authorised → published. Also allow monitor, reject, refresh_due and retired. No candidate advances automatically to publication.

**Market split:** maintain distinct UK and US keyword records. Do not assume a UK SKU, voltage, plug, warranty, retailer listing or product name applies to the US.

**No volume fabrication:** no search volume, KD, CPC, traffic or conversion metric is asserted in this batch. Those fields remain null until captured from a named source with market and collection date. SERP observations are qualitative and dated.

## 3. Batch 01 — two UK category clusters

### Cluster A — Dehumidifiers (UK)

**Provisional buyer task:** choose a suitable domestic dehumidifier for damp/condensation, laundry drying or a particular room/environment, while understanding extraction performance, noise, energy use, drainage and filter costs.

**40 candidate phrases / opportunity seeds (not measured):**

| ID | Candidate primary phrase | Intent | Buyer constraint / subtask | Initial disposition |
|---|---|---|---|---|
| DH-001 | best dehumidifier UK | commercial investigation | general home shortlist | candidate |
| DH-002 | best dehumidifier for condensation UK | commercial investigation | window condensation | candidate |
| DH-003 | best dehumidifier for damp rooms UK | commercial investigation | damp control | candidate |
| DH-004 | best dehumidifier for mould prevention UK | commercial investigation | moisture management; avoid medical/remediation claims | candidate |
| DH-005 | best dehumidifier for drying clothes UK | commercial investigation | laundry mode / drying performance | candidate |
| DH-006 | best dehumidifier for a small flat UK | commercial investigation | footprint and noise | candidate |
| DH-007 | quiet dehumidifier for bedroom UK | commercial investigation | night noise / operating modes | candidate |
| DH-008 | low energy dehumidifier UK | commercial investigation | measured power at stated conditions | candidate |
| DH-009 | 10L dehumidifier UK | commercial investigation | small-home capacity class | candidate |
| DH-010 | 12L dehumidifier UK | commercial investigation | compact capacity class | candidate |
| DH-011 | 20L dehumidifier UK | commercial investigation | larger-home capacity class | candidate |
| DH-012 | 25L dehumidifier UK | commercial investigation | high extraction class | candidate |
| DH-013 | compressor vs desiccant dehumidifier UK | comparison | technology and room temperature | candidate |
| DH-014 | desiccant dehumidifier for cold rooms UK | commercial investigation | lower-temperature operation | candidate |
| DH-015 | compressor dehumidifier for heated home UK | commercial investigation | typical indoor temperature | candidate |
| DH-016 | dehumidifier with HEPA filter UK | commercial investigation | combined air filtration | candidate |
| DH-017 | dehumidifier with continuous drainage UK | commercial investigation | hose / gravity drainage | candidate |
| DH-018 | dehumidifier with pump UK | commercial investigation | pumped drainage where gravity is unsuitable | candidate |
| DH-019 | dehumidifier with app control UK | commercial investigation | Wi-Fi/app features | candidate |
| DH-020 | dehumidifier for a garage UK | commercial investigation | operating temperature and drainage | candidate |
| DH-021 | dehumidifier for a basement UK | commercial investigation | low temperature / drainage | candidate |
| DH-022 | dehumidifier for a bathroom UK | commercial investigation | placement and electrical safety | candidate |
| DH-023 | dehumidifier for a caravan UK | commercial investigation | compactness / power draw | candidate |
| DH-024 | portable dehumidifier for a bedroom UK | commercial investigation | compact domestic use | candidate |
| DH-025 | dehumidifier with large water tank UK | commercial investigation | tank capacity / emptying frequency | candidate |
| DH-026 | dehumidifier with washable filter UK | commercial investigation | maintenance | candidate |
| DH-027 | dehumidifier replacement HEPA filter UK | transactional / accessory | exact compatible filter | product/accessory candidate |
| DH-028 | dehumidifier charcoal filter replacement UK | transactional / accessory | odour/VOC filter compatibility | product/accessory candidate |
| DH-029 | dehumidifier continuous drainage hose UK | transactional / accessory | diameter and fitting compatibility | product/accessory candidate |
| DH-030 | dehumidifier condensate pump UK | transactional / accessory | compatible pump / lift height | product/accessory candidate |
| DH-031 | dehumidifier castor wheels UK | transactional / accessory | exact compatible base/model | product/accessory candidate |
| DH-032 | dehumidifier running cost UK | commercial investigation | wattage × tariff × run time | candidate |
| DH-033 | dehumidifier electricity use per day UK | commercial investigation | realistic duty cycle and conditions | candidate |
| DH-034 | dehumidifier extraction rate at 20C 60RH UK | comparison | comparable test conditions | candidate |
| DH-035 | dehumidifier for laundry room UK | commercial investigation | laundry performance and room conditions | candidate |
| DH-036 | dehumidifier for drying clothes without tumble dryer UK | commercial investigation | laundry use case | candidate |
| DH-037 | dehumidifier for a 2 bedroom house UK | commercial investigation | capacity / room coverage claims | candidate |
| DH-038 | dehumidifier for a 3 bedroom house UK | commercial investigation | capacity / room coverage claims | candidate |
| DH-039 | dehumidifier with night mode UK | commercial investigation | noise and display behaviour | candidate |
| DH-040 | dehumidifier with humidistat UK | commercial investigation | target RH control | candidate |

**Candidate product families/models identified from primary-source research:**

| Candidate | Product role | Primary-source evidence found | Current evidence / blocker |
|---|---|---|---|
| MeacoDry Arete Two 12L | compact compressor dehumidifier + air purifier | https://www.meaco.com/collections/home-dehumidifiers/products/meacodry-arete-two-12l-dual-dehumidifier-hepa-air-purifier | Manufacturer page states 2.5L tank, 220–240V/50Hz, compressor, R290, 5–35°C operating range, 155W, 35dB minimum, HEPA included, optional charcoal filter, app, laundry mode and continuous drain. Page showed out-of-stock/expected return in November 2026; current stock must be rechecked. |
| MeacoDry Arete Two 20L | larger compressor dehumidifier + air purifier | https://www.meaco.com/products/meacodry-arete-two-20l-dual-dehumidifier-hepa-air-purifier | Manufacturer data: 4.8L tank, 220–240V/50Hz, R290, 5–35°C, 207W at 20°C/60% RH, 8.5L/day at 20°C/60% RH, 38dB low setting, HEPA included, optional charcoal, app, laundry mode and continuous drainage. Do not compare headline extraction ratings without matching test conditions. |
| MeacoDry Arete Two 25L | higher-capacity compressor family | https://www.meaco.com/collections/dehumidifiers | Range listing confirms product family exists; exact model specifications, stock and current manual still need individual verification. |
| Meaco DD8L Pro | desiccant comparator | https://www.meaco.com/collections/laundry-dehumidifiers | Manufacturer collection confirms model family; exact current specification/manual and stock not yet verified in this batch. |
| EcoAir DD1 Classic MK6 | desiccant comparator | https://ecoair.org/ | Exact official model page/specification not yet captured; hold as candidate only pending source confirmation. |

**Important comparison rule:** a label such as “20L/day” is not a directly comparable everyday extraction figure unless temperature and relative humidity are the same. Use the manufacturer condition table. Do not equate compressor and desiccant models solely by headline litres/day. Running-cost calculations must state the wattage, tariff, duty cycle and test condition; do not copy a retailer's pence/hour as universal.

**Accessory/component map:**
- washable dust filter (cleaning interval and replacement status);
- exact model-compatible H13 HEPA filter;
- optional activated-charcoal filter;
- gravity-drain hose (diameter, fitting and routing);
- compatible condensate pump (lift height, power and whether sold separately);
- model-specific castors/wheels;
- water tank, float and tank-full shutoff (spare-part availability not yet researched).

### Cluster B — Heated Clothes Airers (UK)

**Provisional buyer task:** choose between a heated rail airer, tiered airer, winged airer or fan-heated drying pod based on drying area, load, room footprint, wattage, controls, cover and storage.

**40 candidate phrases / opportunity seeds (not measured):**

| ID | Candidate primary phrase | Intent | Buyer constraint / subtask | Initial disposition |
|---|---|---|---|---|
| HA-001 | best heated clothes airer UK | commercial investigation | overall shortlist | candidate |
| HA-002 | best 3 tier heated clothes airer UK | commercial investigation | tiered format | candidate |
| HA-003 | best 4 tier heated clothes airer UK | commercial investigation | larger load / vertical storage | candidate |
| HA-004 | best heated winged clothes airer UK | commercial investigation | horizontal rail layout | candidate |
| HA-005 | best heated clothes airer with cover UK | commercial investigation | heat retention / cover fit | candidate |
| HA-006 | heated clothes airer with timer UK | commercial investigation | timed shutoff | candidate |
| HA-007 | heated clothes airer for small flat UK | commercial investigation | footprint / storage | candidate |
| HA-008 | compact heated clothes airer UK | commercial investigation | folded dimensions | candidate |
| HA-009 | heated clothes airer for family laundry UK | commercial investigation | load capacity / rail length | candidate |
| HA-010 | large capacity heated clothes airer UK | commercial investigation | max load and drying area | candidate |
| HA-011 | low wattage heated clothes airer UK | commercial investigation | rated watts | candidate |
| HA-012 | energy efficient heated clothes airer UK | commercial investigation | energy per hour / drying outcome | candidate |
| HA-013 | heated clothes airer running cost UK | commercial investigation | watts × tariff × hours | candidate |
| HA-014 | 300W heated clothes airer UK | commercial investigation | rated-power class | candidate |
| HA-015 | heated clothes airer with automatic shut off UK | commercial investigation | timer / safety features | candidate |
| HA-016 | foldable heated clothes airer UK | commercial investigation | folded depth / storage | candidate |
| HA-017 | heated clothes airer for towels UK | commercial investigation | rail spacing / load | candidate |
| HA-018 | heated clothes airer for bedding UK | commercial investigation | long-item clearance / usable rail area | candidate |
| HA-019 | heated clothes airer for winter UK | commercial investigation | indoor laundry use | candidate |
| HA-020 | heated clothes airer vs tumble dryer UK | comparison | energy, time and outcome | candidate |
| HA-021 | heated airer vs drying pod UK | comparison | heated rails vs fan-heated enclosure | candidate |
| HA-022 | heated clothes airer with drying pod UK | commercial investigation | enclosed hot-air format | candidate |
| HA-023 | portable heated clothes dryer UK | commercial investigation | moveability / storage | candidate |
| HA-024 | heated clothes airer with wheels UK | commercial investigation | portability | candidate |
| HA-025 | heated clothes airer cover replacement UK | transactional / accessory | exact model fit | product/accessory candidate |
| HA-026 | heated airer cover for 3 tier airer UK | transactional / accessory | size / model fit | product/accessory candidate |
| HA-027 | heated airer cover for Minky 4 tier UK | transactional / accessory | exact Minky compatibility | product/accessory candidate |
| HA-028 | heated airer cover for Dry:Soon UK | transactional / accessory | exact Lakeland model compatibility | product/accessory candidate |
| HA-029 | heated airer replacement power cable UK | transactional / spare part | manufacturer-approved replacement | product/accessory candidate |
| HA-030 | heated airer replacement control unit UK | transactional / spare part | exact model spare | product/accessory candidate |
| HA-031 | heated clothes airer for a studio flat UK | commercial investigation | smallest useful footprint | candidate |
| HA-032 | heated clothes airer for drying school uniforms UK | commercial investigation | garment spacing / routine | candidate |
| HA-033 | heated clothes airer for sportswear UK | commercial investigation | rail layout / airflow | candidate |
| HA-034 | heated clothes airer for delicate clothes UK | commercial investigation | manufacturer care instructions | candidate |
| HA-035 | heated clothes airer with adjustable shelves UK | commercial investigation | flexible rail arrangement | candidate |
| HA-036 | heated clothes airer with independent folding tiers UK | commercial investigation | loading flexibility | candidate |
| HA-037 | heated clothes airer maximum load 15kg UK | commercial investigation | load limit | candidate |
| HA-038 | heated clothes airer 20kg capacity UK | commercial investigation | high load limit | candidate |
| HA-039 | heated clothes airer electricity consumption UK | commercial investigation | actual kWh use / thermostat behaviour | candidate |
| HA-040 | heated clothes airer safety instructions UK | informational-commercial | safe assembly, loading, cool-down and supervision | candidate |

**Candidate product models identified from primary-source research:**

| Candidate | Product role | Primary-source evidence found | Current evidence / blocker |
|---|---|---|---|
| Lakeland Dry:Soon Deluxe 3-Tier Heated Airer, product 24909 | tiered heated-rail airer | https://www.lakeland.co.uk/content/documents/24909_DrySoon_Deluxe_3Tier_Heated_Airer_IB.pdf | Official instruction booklet confirms 300W, 230V/50Hz, 5.9kg and dimensions; max load 15kg. Retail listing/current stock, timer detail and exact bundle/cover inclusion need recheck. |
| Minky 4 Tier sureDRI Heated 23m Airer with Cover, SKU IH89294101 | large tiered heated-rail airer | https://minky.com/products/minky-heated-clothes-airer-suredri-4-tier-airer-cover-included | Manufacturer page describes 23m capacity, vertex-angled arms, included cover, up-to-9-hour programmable timer and fold-flat storage. Exact rated wattage, max load, dimensions and current stock need to be captured from manual/specification. |
| Dunelm Extra Large 3 Tier Square Heated Airer, product 1000241570 | large square tiered airer | https://www.dunelm.com/product/extra-large-3-tier-square-heated-airer-1000241570 | Retailer page states 25m drying space, 36 rails, 15kg maximum load and 400W; listing currently showed delivery/collection unavailable in retrieved result. Not a manufacturer source; obtain manual/label and recheck stock before approval. |
| JML DriBUDDI Compact Heated Indoor Airer | fan-heated drying pod | https://www.jmldirect.com/ | Candidate family only; exact model/technical sheet, wattage, load, dimensions, timer and current availability not captured. Do not add to product intake yet. |

**Accessory/component map:**
- exact-fit thermal cover (not universal; verify model and dimensions);
- replacement timer/control module only where manufacturer-approved;
- replacement cable/plug only where the manufacturer supplies a compatible part;
- garment clips/pegs only if supplied or specified for the exact model;
- storage clips/bag and wheels where part of the exact product bundle;
- drying-pod cover/zipper and frame parts, where sold as official spares.

**Safety/editorial notes:** do not imply heated airers dry at a guaranteed speed or always cost less than a tumble dryer. Distinguish heated rails from fan-heated pods (substantially different wattage and operating method). Use exact manufacturer instructions for maximum load, assembly, placement, cool-down, unattended/overnight operation and electrical safety. A wattage × tariff calculation is a theoretical energy-cost estimate, not measured drying cost.

## 4. SERP and competitor observations (qualitative only)

- UK SERP research surfaces dedicated buying guides and review pages for heated clothes airers, including Which?, Ideal Home, The Independent and The Standard. Which? describes testing across heated rails and drying pods and compares drying speed, running cost, stability, capacity and folding. This indicates a competitive review-led SERP; differentiation must come from a transparent, specification-led comparison and a clear distinction between airer types.
- A retrieved 2026 review comparison shows several distinct form factors: 3-tier, 4-tier, winged and fan-heated pods. Avoid treating them as one interchangeable product class.
- Dehumidifier comparison material highlights the need to normalize extraction to room temperature and relative humidity. A headline 20L/day claim can differ materially from extraction at 20°C/60% RH.
- Meaco's official product pages provide unusually detailed condition-specific extraction, power, noise, tank, drainage, filter and operating-temperature data. This makes a source-led comparison possible, but current stock must be checked because some pages showed out-of-stock / pre-order states.
- These observations do not establish keyword volume, traffic, difficulty or SmartPickHub ranking potential.

## 5. Initial publication architecture recommendation — not approved

Do not create 80 separate pages for 80 phrase seeds. First test whether each category warrants one genuinely distinct guide:
- provisional guide candidate A: **Best Dehumidifiers for UK Homes** — compare compressor/desiccant technologies, small-home/laundry/low-temperature use, actual extraction under matched conditions, noise, tank/drainage, filters and running-cost method.
- provisional guide candidate B: **Best Heated Clothes Airers in the UK** — compare tiered/winged heated rails versus fan-heated pods, usable drying area, max load, wattage, controls, cover, folded size, safety and realistic running-cost method.

These are **research candidates only**, not approved routes or final titles. Check exact SERP overlap and cannibalization with existing 25 guides before drafting. No new URL should be proposed if the user task is already satisfied by an existing page.

## 6. Remaining work before either guide can be draft-ready

1. Verify exact current manufacturer model/SKU, lifecycle, manual and regional electrical rating for every product candidate.
2. Obtain at least four suitable, current UK models per category only if there are genuinely distinct options; do not pad the list.
3. Verify retailer/Amazon UK search-result relevance for exact models. Keep destinations typed as search unless a direct ASIN is independently verified.
4. Research accessories/consumables separately and map compatibility to exact models; do not present a generic cover/filter as universal.
5. Check product-market and accessory duplication against the existing 100 records and any prior candidate queue.
6. Collect measured keyword metrics only from an approved source/export; no paid OpenSEO credits are used by this batch.
7. Sample the top 10 UK SERP results for each shortlisted intent; record result types, domains, freshness, PAA/product modules and whether the query needs a distinct page.
8. Decide which phrases are supporting sub-intents inside a guide, which belong to a category/product page, and which should be rejected or monitored.
9. Assemble drafts only from verified claims, with manufacturer citations and visible limitations.
10. Run importer dry-run, schema/deduplication, affiliate-link, content/SEO/JSON-LD, accessibility and route smoke QA. Candidate products stay out of the production catalogue and sitemap.
11. Human editorial review, then explicit owner approval, then separate release authorisation. No auto-publication.

## 7. Source register — 30 November 2026

**Primary / manufacturer / retailer sources**
- Meaco Arete Two 12L official page: https://www.meaco.com/collections/home-dehumidifiers/products/meacodry-arete-two-12l-dual-dehumidifier-hepa-air-purifier
- Meaco Arete Two 20L official page: https://www.meaco.com/products/meacodry-arete-two-20l-dual-dehumidifier-hepa-air-purifier
- Meaco current range: https://www.meaco.com/collections/dehumidifiers
- Meaco laundry dehumidifier range: https://www.meaco.com/collections/laundry-dehumidifiers
- Lakeland Dry:Soon 24909 instruction booklet: https://www.lakeland.co.uk/content/documents/24909_DrySoon_Deluxe_3Tier_Heated_Airer_IB.pdf
- Minky SureDri 4 Tier 23m airer: https://minky.com/products/minky-heated-clothes-airer-suredri-4-tier-airer-cover-included
- Minky SureDri 4 Tier cover: https://minky.com/products/minky-suredri-4-tier-heated-airer-cover
- Dunelm Extra Large 3 Tier Square Heated Airer: https://www.dunelm.com/product/extra-large-3-tier-square-heated-airer-1000241570

**Independent / SERP context (not product specification authority)**
- Which? heated clothes airers review: https://www.which.co.uk/reviews/clothes-airers/article/best-heated-clothes-airers-a9kG61C6xNs1
- Ideal Home 2026 heated airer review: https://www.idealhome.co.uk/buying-guide-reviews/best-heated-clothes-airer-300663
- The Independent heated airer roundup: https://www.independent.co.uk/extras/indybest/house-garden/household-appliances/best-heated-clothes-airer-indoors-b1892835.html
- UK dehumidifier condition-comparison reference: https://dehumidifieradvice.co.uk/compare/ (use as a secondary normalization aid only; verify final claims against manufacturer manuals/specifications)

## 8. Batch 01 completion status

- Keyword opportunity seeds recorded: **80** (40 dehumidifier + 40 heated-airer phrases).
- Market coverage: UK only; US batch not started.
- Measured keyword metrics: **0**; all unknown/null.
- Product models with primary-source evidence: 3 substantial candidates (Meaco Arete Two 12L, Meaco Arete Two 20L, Minky SureDri 4 Tier 23m, Lakeland Dry:Soon 24909) plus 2 candidates requiring source completion (Meaco DD8L Pro / EcoAir DD1) and 1 product family requiring exact model verification (JML DriBUDDI).
- Product components/accessories mapped: filters, charcoal filters, drain hose, condensate pump, castors, covers, control/power spares, storage/garment accessories.
- Existing guide cannibalization review: not yet complete; both are new-category candidates in the scale plan, but recheck current taxonomy before route approval.
- Amazon UK exact listing / ASIN verification: not completed. No ASINs or direct links recorded.
- Images / commercial rights: not researched; default to no product image until exact-model rights approval.
- Guide drafts: not created.
- QA: not run (no code or catalogue change).
- Publication: not authorised or performed.
- Next batch: continue UK opportunity research and product verification within these two clusters, then expand to the next highest-priority categories from the existing taxonomy/scale plan. Preserve the 80 IDs and do not regenerate or duplicate them.
