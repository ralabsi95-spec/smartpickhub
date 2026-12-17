# UK Tumble Dryers — 40-phrase routing proposal
**Date:** 17 December 2026  
**Work branch:** `launch/page-pipeline-parallel-20261209`  
**Source:** `research/BUYER_INTENT_UK_TUMBLE_DRYERS_BATCH_01.csv` (40 rows; blob SHA `5974333b1e0367a9213ca808743c54a697acf243`).  
**Coverage baseline:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv` (40 exact-source rows; all `ROUTING_REQUIRED`).  
**Catalogue reviewed:** `src/data/products.json` (37 guides / 146 product records at review; no dedicated tumble-dryer guide or matching product record).

## Decision
Recommend one substantive UK Tumble Dryer buying guide for all 40 phrases. No existing guide is a valid destination: the catalogue contains a Dehumidifiers guide that mentions laundry as a use case and a Heated Clothes Airers guide in the Laundry category, but neither covers tumble-dryer appliance selection. The existing alignment/candidate registers likewise contain no tumble-dryer guide family. Do not route these phrases to dehumidifiers, heated clothes airers, or the broader washing-machine/washer-dryer candidate.

The 40 source phrases are unique within this source file. All 40 are proposed for sections of one guide; no phrase is content-covered, QA-passed, approved or published by this routing decision. This is not a decision to create or publish the page automatically.

## Allocation summary
| Source IDs | Count | Proposed guide section |
|---|---:|---|
| UK-TD-001–004 | 4 | A — Dryer technology and capacity: heat-pump models and 8/9/10kg classes |
| UK-TD-005–008, UK-TD-034–036 | 7 | B — Household size, footprint, installation format and stacking/under-counter fit |
| UK-TD-009–011 | 3 | C — Noise, energy labels and evidence-based running-cost comparison |
| UK-TD-012–015 | 4 | D — Condenser vs vented vs ventless installation, drainage and room constraints |
| UK-TD-016–028 | 13 | E — Door design, sensor drying, programmes, fabric care and load-specific use |
| UK-TD-029–033 | 5 | F — Smart controls, drum light, filters, condenser maintenance and child lock |
| UK-TD-037–040 | 4 | G — Budget tiers, price limits and parts/labour warranty terms |
| **Total** | **40** | **One UK guide; no separate thin pages proposed** |

## Phrase-by-phrase ledger
| Source ID | Exact source phrase | Destination |
|---|---|---|
| UK-TD-001 | best heat pump tumble dryer UK | A — technology and capacity |
| UK-TD-002 | best 8kg heat pump tumble dryer UK | A — technology and capacity |
| UK-TD-003 | best 9kg heat pump tumble dryer UK | A — technology and capacity |
| UK-TD-004 | best 10kg heat pump tumble dryer UK | A — technology and capacity |
| UK-TD-005 | best 7kg tumble dryer for small household UK | B — household size and physical fit |
| UK-TD-006 | best large capacity tumble dryer for family UK | B — household size and physical fit |
| UK-TD-007 | best compact tumble dryer for flat UK | B — household size and physical fit |
| UK-TD-008 | best slim depth tumble dryer UK | B — household size and physical fit |
| UK-TD-009 | best quiet heat pump tumble dryer UK | C — noise and energy |
| UK-TD-010 | best energy efficient tumble dryer for low running costs UK | C — noise and energy |
| UK-TD-011 | best tumble dryer with low electricity consumption UK | C — noise and energy |
| UK-TD-012 | best condenser tumble dryer for occasional use UK | D — technology and installation |
| UK-TD-013 | best vented tumble dryer for fast drying UK | D — technology and installation |
| UK-TD-014 | best tumble dryer without external vent UK | D — technology and installation |
| UK-TD-015 | best tumble dryer with direct drain hose UK | D — technology and installation |
| UK-TD-016 | best tumble dryer with large door opening UK | E — doors, programmes and fabric care |
| UK-TD-017 | best tumble dryer with reversible door UK | E — doors, programmes and fabric care |
| UK-TD-018 | best tumble dryer with sensor drying UK | E — doors, programmes and fabric care |
| UK-TD-019 | best tumble dryer with automatic stop when clothes are dry UK | E — doors, programmes and fabric care |
| UK-TD-020 | best tumble dryer with anti crease function UK | E — doors, programmes and fabric care |
| UK-TD-021 | best tumble dryer with bedding programme UK | E — doors, programmes and fabric care |
| UK-TD-022 | best tumble dryer for drying towels UK | E — doors, programmes and fabric care |
| UK-TD-023 | best tumble dryer for drying duvets UK | E — doors, programmes and fabric care |
| UK-TD-024 | best tumble dryer for drying sportswear UK | E — doors, programmes and fabric care |
| UK-TD-025 | best tumble dryer for delicate fabrics UK | E — doors, programmes and fabric care |
| UK-TD-026 | best tumble dryer for pet hair UK | E — doors, programmes and fabric care |
| UK-TD-027 | best tumble dryer with wool drying programme UK | E — doors, programmes and fabric care |
| UK-TD-028 | best tumble dryer with quick dry cycle UK | E — doors, programmes and fabric care |
| UK-TD-029 | best tumble dryer with smart app control UK | F — convenience and maintenance |
| UK-TD-030 | best tumble dryer with interior drum light UK | F — convenience and maintenance |
| UK-TD-031 | best tumble dryer with easy clean filter UK | F — convenience and maintenance |
| UK-TD-032 | best tumble dryer with self cleaning condenser UK | F — convenience and maintenance |
| UK-TD-033 | best tumble dryer with child lock UK | F — convenience and maintenance |
| UK-TD-034 | best freestanding tumble dryer for utility room UK | B — household size and physical fit |
| UK-TD-035 | best integrated tumble dryer UK | B — household size and physical fit |
| UK-TD-036 | best stackable tumble dryer for small laundry room UK | B — household size and physical fit |
| UK-TD-037 | best tumble dryer under 300 pounds UK | G — budget and warranty |
| UK-TD-038 | best budget heat pump tumble dryer UK | G — budget and warranty |
| UK-TD-039 | best premium heat pump tumble dryer UK | G — budget and warranty |
| UK-TD-040 | best tumble dryer with long parts and labour warranty UK | G — budget and warranty |

## Editorial and evidence boundaries
- Compare heat-pump, condenser and vented designs as distinct technologies and installation choices. Do not imply that every condenser model is ventless or that all dryers support direct drainage.
- Use exact UK model codes and official datasheets/manuals for capacity, dimensions, depth, door swing/reversal, stacking kits, integrated fit, drainage, noise, cycle options and included accessories.
- Compare energy consumption using the applicable product energy label and a clearly stated tariff assumption/date if estimating cost. Do not present an unqualified annual saving or running-cost promise.
- Sensor drying, anti-crease, bedding, wool, sportswear, delicate, quick-dry and pet-hair claims require model-specific programme descriptions and operating caveats. Do not claim pet hair is fully removed.
- A self-cleaning condenser is a specific maintenance design, not a generic synonym for an easy-clean filter. Confirm what the manufacturer means and what manual cleaning remains necessary.
- Child-lock and app-control availability, app support, connectivity requirements and subscription terms must be model-specific.
- Warranty comparisons require current UK terms, parts/labour duration, registration conditions, exclusions and service route. Distinguish manufacturer cover from retailer rights and optional extended plans.
- No hands-on noise, drying-time, energy-use, reliability or fabric-care claims without documented comparative testing. Label specification facts as manufacturer-sourced.
- Tumble dryers are a plausible direct-purchase Amazon UK category, but no product records, ASINs, prices, ratings, review counts, stock, direct links or affiliate destinations were added.

## Open evidence tasks before page drafting
1. Review UK SERPs for the 40-phrase family to confirm that one broad buying guide is the correct primary format and whether installation-specific intent warrants any separate resource.
2. Build an exact UK model matrix across heat-pump, condenser and vented types, including model code, capacity, energy-label data, dimensions/depth, noise, cycle/programme features, drainage, door configuration, maintenance, warranty and current UK buying route.
3. Check manuals for stacking/integration constraints, ventilation/clearance, filter and condenser maintenance, wool/delicate programme restrictions and cycle-duration claims.
4. Validate the £300 threshold against current UK product choices only when product evidence is gathered; do not invent a price shortlist.
5. Confirm exact Amazon UK listing identity and package contents before adding product cards or affiliate destinations.

## Status and non-actions
- All 40 source IDs are allocated exactly once to one proposed guide.
- All 40 remain unverified for content coverage; baseline statuses were not changed.
- No catalogue record, page content, slug, product, image, affiliate link, publication state, template, build, QA, preview, Cloudflare, DNS, Search Console, deployment, PR, merge, `main` or research-branch content was changed.
- This document is routing only. The guide remains a proposed page-family candidate pending SERP, exact-model evidence and owner approval.
