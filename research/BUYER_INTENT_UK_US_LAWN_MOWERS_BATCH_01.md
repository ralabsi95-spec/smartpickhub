# UK + US conventional lawn mower buyer-intent batch 01 — 8 December 2026

**Branch:** `research/buyer-intent-1000-batch-01`  
**Scope:** 30 UK + 30 US research candidates; conventional walk-behind and riding lawn mowers only. Robotic lawn mowers are excluded because that category already exists in the source corpus.  
**Status:** Research candidates; exact-normalized collision check passed against the 5,790-row existing source index and within this 60-phrase batch. Semantic distinctness, market-specific SERP overlap, search demand and page approval remain unvalidated.

## Source evidence and category rationale

### United Kingdom
- Royal Horticultural Society buying advice distinguishes hand-push, corded electric, cordless battery and petrol power sources, and cylinder, rotary, hover, ride-on, robotic and mulching mower types. It also discusses battery interchangeability and practical limitations: https://www.rhs.org.uk/lawns/mowing
- Currys' 2026 lawnmower guide surfaces cordless, robotic, petrol and mains-powered models and differentiates small-lawn, large-garden and budget use cases: https://www.currys.co.uk/techtalk/kitchen-and-home/best-lawnmowers.html
- Expert Reviews' 2026 tested guide compares electric, cordless and petrol models and discusses lawn size, battery runtime and cutting-height adjustment: https://www.expertreviews.co.uk/home-garden/lawn-mowers/best-lawn-mower-electric-cordless-petrol-and-manual

### United States
- Consumer Reports' 2026 buying guide distinguishes battery push, gas walk-behind, riding/tractor, zero-turn and battery riding mower classes; it covers yard size, drive type, deck width, bagging, mulching and side discharge: https://www.consumerreports.org/home-garden/lawn-mowers/buying-guide/
- Lowe's buying guide differentiates push and self-propelled types, gas and electric power, yard size and terrain: https://www.lowes.com/n/buying-guide/push-mower-buying-guide

## Candidate design
The 60 phrases map to distinct product-selection tasks supported by the cited category taxonomies: power source, mower construction, lawn size/terrain, drive type, cutting width/deck size, clipping handling, storage, battery/runtime and residential riding formats. UK and US units, terminology and market suffixes are kept separate. These sources justify the existence of the buying dimensions; they do not establish query volume or ranking opportunity.

## Files and IDs
- `BUYER_INTENT_UK_LAWN_MOWERS_BATCH_01.csv`: `UK-LM-001..UK-LM-030`
- `BUYER_INTENT_US_LAWN_MOWERS_BATCH_01.csv`: `US-LM-001..US-LM-030`
- `BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv`: appended 60 rows with original phrase, normalized phrase, market, source path and stable ID.

## Validation result
- New records: 60 (UK 30; US 30).
- Exact collisions against the pre-existing 5,790-row source index: 0.
- Exact collisions within this batch: 0.
- The pre-existing robot-lawn-mower phrases remain untouched. The new conventional mower candidates are kept at research-candidate status because the generic mower family may still have SERP overlap with robotic mower queries; no semantic merge/exclusion is inferred from wording alone.
- No volume, KD, CPC, sales, price, product availability, ASIN or test-performance claims were added.
- No guide/product records, publication states, production/main branch, CI, deployment, Cloudflare, DNS, preview or indexing settings were changed.
