# UK + US home treadmill buyer-intent batch 01 — 8 December 2026

**Scope:** 30 UK + 30 US phrases covering motorised/manual home treadmills, walking vs running, deck and motor requirements, incline/decline, space/storage, connectivity and subscription choices. Walking-pad-only phrases were deliberately excluded to avoid crossing into a separate compact walking-machine intent.
**Status:** Research candidates. Exact-normalized collision check passed against the pre-existing 5,850-row source index and within this batch. Semantic/SERP uniqueness, search demand and editorial approval remain pending.

## Evidence supporting the category and buying dimensions

### UK market
- Currys' 2027 treadmill and walking-pad guide distinguishes flat walking pads, folding treadmills and full running treadmills; it discusses motor power, speed, running surface, incline, folding footprint, user-weight capacity, cushioning, app subscriptions and noise: https://www.currys.co.uk/techtalk/how-to/what-to-buy/best-treadmills-for-home.html
- Argos' treadmill buying guide (last edited November 2026) segments products by walking/jogging, steady running and endurance training and identifies belt length, incline, speed and supported user weight: https://www.argos.co.uk/features/choosing-the-best-treadmill
- Simply Fitness Equipment's UK guide explains CHP vs peak power, running deck dimensions, cushioning, incline, folded footprint and noise: https://www.simplyfitnessequipment.co.uk/guides/home-treadmill-buying-guide-uk-2025/

### US market
- Consumer Reports' treadmill buying guide distinguishes walking and running use, deck length, folding footprint, safety clearance, incline, top speed, controls, safety key, handrails and heart-rate monitoring: https://www.consumerreports.org/health/treadmills/buying-guide/
- NordicTrack's 2026 buying guide identifies motor power, belt size, incline, cushioning, weight capacity, user goals, folding/non-folding design and subscription costs as core selection dimensions: https://www.nordictrack.com/blog/2026-treadmill-buying-guide
- FitnessCriteria's 2026 guide explains continuous-duty motor rating, running deck dimensions, top speed, incline/decline, folded footprint and subscription-dependent screens: https://fitnesscriteria.com/guides/treadmill-buying-guide

These sources support the existence of real product-selection dimensions, not keyword search volume or ranking opportunity.

## Files and stable IDs
- `BUYER_INTENT_UK_TREADMILLS_BATCH_01.csv`: `UK-TM-001..UK-TM-030`
- `BUYER_INTENT_US_TREADMILLS_BATCH_01.csv`: `US-TM-001..US-TM-030`
- `BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv`: 60 appended records with normalized phrase, original phrase, market, source path and stable ID.

## Exact validation
- New candidates: 60 (UK 30; US 30).
- Exact-normalized collisions against the prior 5,850-row source index: 0.
- Exact-normalized collisions within the new batch: 0.
- Existing index scan found no prior treadmill / running-machine / exercise-bike / rowing-machine / elliptical phrases; the category was not already represented in the source corpus at this checkpoint.
- Walking-pad-only terms were excluded. Do not merge these treadmill candidates with existing desk/standing-desk topics based solely on workspace context.
- No search volumes, KD, CPC, price, stock, ASIN or product-performance claims were invented.
- No guides, product records, publication state, production/main branch, CI, deployment, Cloudflare, DNS, preview or indexing settings changed.
