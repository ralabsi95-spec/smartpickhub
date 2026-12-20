# UK Treadmills — 30-phrase routing proposal
**Date:** 20 December 2026  
**Work branch:** `launch/page-pipeline-parallel-20261209`  
**Source:** `research/BUYER_INTENT_UK_TREADMILLS_BATCH_01.csv` (30 rows; source blob SHA `f80f93fc1d2a3e24433dc0f1ed31405422d64939`).  
**Coverage baseline:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv` (30 exact-source rows, all `ROUTING_REQUIRED`).  
**Catalogue reviewed:** `src/data/products.json` (37 guides / 146 products; no treadmill guide or treadmill product records).

## Decision
Recommend one substantial UK home-treadmill buying guide. The phrases cover distinct buyer dimensions within one product category: walking/running and user fit; folding and manual/curved formats; deck/speed/capacity/noise; app and console ecosystems; and safety/storage/training. No existing guide is a valid canonical destination and no matching treadmill product records were found. Do not route this family to smartwatches or other fitness wearables: treadmill hardware selection and app/device compatibility require their own guide.

All 30 phrases are allocated exactly once below. This is a routing proposal only. It does not mark phrases as content-covered, QA-passed, approved or published, and it does not create the guide automatically.

## Allocation summary
| Section | IDs | Count |
|---|---|---:|
| A — Home use, workout type, user fit and available space | UK-TM-001–007 | 7 |
| B — Folding, motorised and manual/curved designs | UK-TM-008–012 | 5 |
| C — Speed, user capacity, deck dimensions, cushioning and noise | UK-TM-013–018 | 6 |
| D — Connectivity, apps, subscriptions, console and heart-rate accessories | UK-TM-019–025 | 7 |
| E — Safety, folding/storage, upstairs placement and training use | UK-TM-026–030 | 5 |
| **Total** | **UK-TM-001–030** | **30** |

## Phrase-by-phrase ledger
| Source ID | Exact source phrase | Proposed section |
| UK-TM-001 | best home treadmill UK | A — Home use, workout type, user fit and available space |
| UK-TM-002 | best folding treadmill for home UK | A — Home use, workout type, user fit and available space |
| UK-TM-003 | best non folding treadmill for home UK | A — Home use, workout type, user fit and available space |
| UK-TM-004 | best treadmill for walking workouts UK | A — Home use, workout type, user fit and available space |
| UK-TM-005 | best treadmill for regular running UK | A — Home use, workout type, user fit and available space |
| UK-TM-006 | best treadmill for tall runners UK | A — Home use, workout type, user fit and available space |
| UK-TM-007 | best treadmill for small home gym UK | A — Home use, workout type, user fit and available space |
| UK-TM-008 | best treadmill with powered incline UK | B — Folding, motorised and manual/curved designs |
| UK-TM-009 | best treadmill with decline function UK | B — Folding, motorised and manual/curved designs |
| UK-TM-010 | best treadmill with automatic incline adjustment UK | B — Folding, motorised and manual/curved designs |
| UK-TM-011 | best manual treadmill for home UK | B — Folding, motorised and manual/curved designs |
| UK-TM-012 | best curved manual treadmill UK | B — Folding, motorised and manual/curved designs |
| UK-TM-013 | best treadmill with 20 km per hour top speed UK | C — Speed, user capacity, deck dimensions, cushioning and noise |
| UK-TM-014 | best treadmill with 150kg maximum user weight UK | C — Speed, user capacity, deck dimensions, cushioning and noise |
| UK-TM-015 | best treadmill with long running deck UK | C — Speed, user capacity, deck dimensions, cushioning and noise |
| UK-TM-016 | best treadmill with wide running belt UK | C — Speed, user capacity, deck dimensions, cushioning and noise |
| UK-TM-017 | best treadmill with adjustable deck cushioning UK | C — Speed, user capacity, deck dimensions, cushioning and noise |
| UK-TM-018 | best quiet treadmill for home use UK | C — Speed, user capacity, deck dimensions, cushioning and noise |
| UK-TM-019 | best treadmill with Bluetooth connectivity UK | D — Connectivity, apps, subscriptions, console and heart-rate accessories |
| UK-TM-020 | best treadmill compatible with Zwift UK | D — Connectivity, apps, subscriptions, console and heart-rate accessories |
| UK-TM-021 | best treadmill compatible with Kinomap UK | D — Connectivity, apps, subscriptions, console and heart-rate accessories |
| UK-TM-022 | best treadmill without paid workout subscription UK | D — Connectivity, apps, subscriptions, console and heart-rate accessories |
| UK-TM-023 | best treadmill with touchscreen console UK | D — Connectivity, apps, subscriptions, console and heart-rate accessories |
| UK-TM-024 | best treadmill with chest strap heart rate compatibility UK | D — Connectivity, apps, subscriptions, console and heart-rate accessories |
| UK-TM-025 | best treadmill with tablet holder UK | D — Connectivity, apps, subscriptions, console and heart-rate accessories |
| UK-TM-026 | best treadmill with magnetic safety key UK | E — Safety, folding/storage, upstairs placement and training use |
| UK-TM-027 | best treadmill with soft drop folding mechanism UK | E — Safety, folding/storage, upstairs placement and training use |
| UK-TM-028 | best treadmill with transport wheels for storage UK | E — Safety, folding/storage, upstairs placement and training use |
| UK-TM-029 | best treadmill for upstairs flat UK | E — Safety, folding/storage, upstairs placement and training use |
| UK-TM-030 | best treadmill for marathon training at home UK | E — Safety, folding/storage, upstairs placement and training use |

## Editorial and product evidence boundaries
- Distinguish walking-focused, running-capable, folding, non-folding, motorised, manual and curved-belt treadmills. Do not treat these formats as interchangeable.
- Check the exact model's continuous motor rating (where disclosed), top speed, incline/decline range, running-deck dimensions, user-weight limit and warranty. Avoid relying on peak motor marketing figures alone.
- Deck length/width, stride needs and maximum user weight must be checked against manufacturer specifications; don't infer tall-runner suitability from general product dimensions.
- For upstairs flats, assess assembled and folded dimensions, total weight, floor loading guidance where provided, vibration/noise, delivery route, ceiling clearance and safe placement. Never imply a treadmill is suitable for an upper floor without adequate building/floor assessment.
- App compatibility with Zwift/Kinomap, Bluetooth profiles, heart-rate chest straps and subscription-free operation must be verified by exact model and current app/service requirements. Bluetooth presence alone does not establish compatibility.
- Explain safety key, emergency stop, handrails, folding locks and soft-drop mechanisms using manufacturer instructions. No unsafe use or modification advice.
- Price and warranty phrases are query intent, not live price evidence. Do not fabricate current prices, availability, ratings, review counts or warranty duration.
- Treadmills are bulky, delivery-sensitive products. Any future Amazon UK product record needs exact UK model/variant and confirmed destination; check seller, delivery/returns and package contents. No ASIN, Amazon link, price, rating, stock, affiliate link or product record was added here.

## Status
- Source integrity: 30 rows, 30 unique IDs UK-TM-001–030, 30 unique normalized phrases, UK market only.
- Baseline: 30 exact-source records; all remain `ROUTING_REQUIRED`.
- Catalogue overlap: no treadmill guide or treadmill product record; no existing draft-family alignment found.
- Allocation: all 30 IDs assigned exactly once; no omissions or duplicates.
- Coverage: all 30 remain unverified for content coverage and QA.
- Change scope: documentation only. No catalogue, page content, slug, product, image, affiliate links, phrase status/coverage register, publication state, build, QA, preview, deployment, Cloudflare, DNS, Search Console, production, `main` or research branch changed.

## Next
Recheck branch HEAD, source-family register and latest handoff. Continue with the next untouched UK-first family whose source CSV is present on this branch. Do not repeat the treadmill routing; keep substantive page preparation and release readiness moving in parallel.
