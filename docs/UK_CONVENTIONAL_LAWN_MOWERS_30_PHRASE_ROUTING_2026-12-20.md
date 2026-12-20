# UK Conventional Lawn Mowers — 30-phrase routing proposal
**Date:** 20 December 2026  
**Work branch:** `launch/page-pipeline-parallel-20261209`  
**Source:** `research/BUYER_INTENT_UK_LAWN_MOWERS_BATCH_01.csv` (30 rows; blob SHA `c58bfeaa58085221d4a4e0759b08e11865967cd0`).  
**Coverage baseline:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv` (30 exact-source rows; all `ROUTING_REQUIRED`).  
**Catalogue reviewed:** `src/data/products.json` (37 guides / 146 product records at review; no conventional lawn-mower guide or matching product records).

## Decision
Recommend one substantive UK conventional lawn-mower buying guide covering walk-behind mower types, garden conditions, cutting/collection options, cordless battery considerations and storage. The 30 phrases are explicitly for conventional walk-behind or riding mower selection, not robotic lawn mowers. Keep this family separate from the 30-phrase UK robotic lawn-mower candidate in the category registers. The catalogue has no conventional lawn-mower guide or matching product records.

All 30 source IDs and phrase strings are unique in this source. Route them into one guide with distinct sections; do not create thin pages for every mower type or lawn condition. This is a routing proposal only and does not approve or create a new catalogue page.

## Allocation summary
| Source IDs | Count | Proposed section |
|---|---:|---|
| UK-LM-001–010 | 10 | A — Power source, drive and mower cutting systems |
| UK-LM-011–018 | 8 | B — Garden size, terrain and grass conditions |
| UK-LM-019–024 | 6 | C — Collection, mulching, discharge, roller and storage |
| UK-LM-025–026, UK-LM-030 | 3 | D — Cordless battery platform, battery count and charger package |
| UK-LM-027–029 | 3 | E — Cutting width and practical sizing |
| **Total** | **30** | **One proposed UK conventional mower guide** |

## Phrase-by-phrase ledger
| Source ID | Exact source phrase | Destination |
|---|---|---|
| UK-LM-001 | best cordless lawn mower UK | A — power source, drive and cutting systems |
| UK-LM-002 | best electric lawn mower UK | A — power source, drive and cutting systems |
| UK-LM-003 | best petrol lawn mower UK | A — power source, drive and cutting systems |
| UK-LM-004 | best corded electric lawn mower UK | A — power source, drive and cutting systems |
| UK-LM-005 | best push lawn mower UK | A — power source, drive and cutting systems |
| UK-LM-006 | best cylinder lawn mower UK | A — power source, drive and cutting systems |
| UK-LM-007 | best rotary lawn mower UK | A — power source, drive and cutting systems |
| UK-LM-008 | best hover lawn mower UK | A — power source, drive and cutting systems |
| UK-LM-009 | best self propelled lawn mower UK | A — power source, drive and cutting systems |
| UK-LM-010 | best rear roller lawn mower UK | A — power source, drive and cutting systems |
| UK-LM-011 | best lawn mower for small garden UK | B — garden size, terrain and grass conditions |
| UK-LM-012 | best lawn mower for medium garden UK | B — garden size, terrain and grass conditions |
| UK-LM-013 | best lawn mower for large garden UK | B — garden size, terrain and grass conditions |
| UK-LM-014 | best lawn mower for uneven lawn UK | B — garden size, terrain and grass conditions |
| UK-LM-015 | best lawn mower for sloped garden UK | B — garden size, terrain and grass conditions |
| UK-LM-016 | best lawn mower for long grass UK | B — garden size, terrain and grass conditions |
| UK-LM-017 | best lawn mower for wet grass UK | B — garden size, terrain and grass conditions |
| UK-LM-018 | best lawn mower for thick grass UK | B — garden size, terrain and grass conditions |
| UK-LM-019 | best lawn mower with grass collection box UK | C — collection, mulching and storage |
| UK-LM-020 | best lawn mower with mulching function UK | C — collection, mulching and storage |
| UK-LM-021 | best lawn mower with side discharge UK | C — collection, mulching and storage |
| UK-LM-022 | best lawn mower with rear roller for stripes UK | C — collection, mulching and storage |
| UK-LM-023 | best lawn mower with folding handle UK | C — collection, mulching and storage |
| UK-LM-024 | best lawn mower with vertical storage UK | C — collection, mulching and storage |
| UK-LM-025 | best cordless lawn mower with two batteries UK | D — battery platform and package |
| UK-LM-026 | best cordless lawn mower compatible with existing battery system UK | D — battery platform and package |
| UK-LM-027 | best lawn mower with 32cm cutting width UK | E — cutting width and sizing |
| UK-LM-028 | best lawn mower with 40cm cutting width UK | E — cutting width and sizing |
| UK-LM-029 | best lawn mower with 46cm cutting width UK | E — cutting width and sizing |
| UK-LM-030 | best lawn mower with spare battery and charger UK | D — battery platform and package |

## Editorial and evidence boundaries
- Keep cordless, corded electric, petrol and manual/push designs distinct. Cylinder, rotary and hover describe cutting/mower designs, not interchangeable power-source categories.
- Distinguish walk-behind mower types from riding/ride-on products if any appear in future evidence; this source batch is primarily conventional lawn-mower intent. Robotic mowers are a separate family and must not be merged here.
- Match garden-size guidance to manufacturer-recommended cutting area only where supplied; explain that grass length, terrain, obstacles, cutting frequency and user effort affect suitability.
- Avoid encouraging mowing wet grass as a default. Explain manufacturer guidance and safety/traction limitations; do not make unsupported performance claims for wet, thick or long grass.
- Self-propelled drive, rear roller, hover operation, collection box, mulching and side-discharge features must be confirmed for the exact model. Do not infer that a rear roller guarantees stripes on every lawn.
- Battery voltage/platform compatibility, battery count, charger inclusion, runtime and cutting area must be model- and battery-specific. Do not imply that batteries from visually similar product ranges are interchangeable.
- Cutting width is not a standalone measure of suitability; verify actual deck width, access through gates, storage footprint and manufacturer specifications.
- Petrol models require accurate fuel/maintenance information and safe handling context. Do not provide unsafe modifications or imply that all users can store fuel without considering applicable instructions.
- No hands-on cut quality, runtime, reliability, noise or grass-condition performance claims without documented comparative testing. Identify manufacturer-sourced specifications.
- Lawn mowers are a plausible Amazon UK consumer category, but no products, ASINs, prices, ratings, review counts, stock, seller claims or affiliate destinations were added.

## Open evidence tasks before page drafting
1. Review UK SERPs for conventional mower types and garden-size queries to validate one guide and determine whether any distinct mower type merits a separate page.
2. Build a UK model matrix with exact model codes, power source, cutting system, drive type, cutting width/height range, collection/mulching/discharge, recommended area, weight, storage dimensions, battery/charger package, warranty and verified UK buying route.
3. Check battery platform compatibility and bundle contents directly against manufacturer documentation; verify the exact charger and battery SKUs.
4. Confirm current model support for long/thick grass, slopes and uneven ground without converting marketing language into unverified performance promises.
5. Keep robotic mower queries and products in their separate category family. Do not use this page to claim robotic mower coverage.

## Status and non-actions
- All 30 source IDs are allocated exactly once to one proposed guide.
- All 30 remain unverified for content coverage; baseline statuses were not changed.
- The separate UK robotic lawn-mower cluster remains distinct and is not covered by this routing.
- No catalogue record, page content, slug, product, image, affiliate link, publication state, template, build, QA, preview, Cloudflare, DNS, Search Console, deployment, PR, merge, `main` or research-branch content was changed.
- This document is routing only. The guide remains a proposed page-family candidate pending SERP, exact-model evidence and owner approval.
