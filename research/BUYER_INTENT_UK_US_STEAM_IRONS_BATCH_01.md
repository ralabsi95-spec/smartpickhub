# Steam Irons — UK and US Candidate Batch 01

**Date:** 8 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Status:** 60 exact-deduplicated research candidates; not page/product approvals

## Coverage gate completed

The complete source census and separate canonical inventory were both re-fetched and parsed before adding this batch:
- Source census before addition: 6,940 rows; 6,933 exact-normalized unique phrases (UK 3,078; US 3,855).
- Canonical inventory: 1,000 rows and 1,000 exact-normalized unique phrases.
- Cross-layer exact overlap: 7 (preserved; no records deleted).
- Historical duplicate decision ledger: 7 US source-alias decisions. These are distinct from the seven source/canonical cross-layer overlaps; preserve both forms of provenance.
- Steam-iron phrase-family matches in source census: 0.
- Steam-iron phrase-family matches in canonical inventory: 0.
- Adjacent garment steamer phrases are present but are not the same product category.

## Batch outcome

- UK: 30 candidates, IDs `UK-SI-001..030`.
- US: 30 candidates, IDs `US-SI-001..030`.
- Prior exact-normalized collisions: 0 against source census; 0 against canonical inventory.
- Within-batch exact duplicates: 0.
- No semantic/SERP qualification, measured search demand, CPC, keyword difficulty, product/model/SKU/ASIN validation, price/rating verification, guide QA or publication approval is claimed.

## UK source CSV — `BUYER_INTENT_UK_STEAM_IRONS_BATCH_01.csv`

01. `best steam iron UK`
02. `best steam generator iron UK`
03. `best cordless steam iron UK`
04. `best lightweight steam iron UK`
05. `best steam iron for heavy cotton UK`
06. `best steam iron for linen UK`
07. `best steam iron for quilting UK`
08. `best steam iron for sewing room UK`
09. `best steam iron with large water tank UK`
10. `best steam iron with anti calc system UK`
11. `best steam iron with auto shut off UK`
12. `best steam iron with ceramic soleplate UK`
13. `best steam iron with stainless steel soleplate UK`
14. `best high steam output iron UK`
15. `best fast heat up steam iron UK`
16. `steam iron vs steam generator iron UK`
17. `cordless steam iron vs corded UK`
18. `steam generator iron vs steam station UK`
19. `steam iron with removable water tank UK`
20. `steam iron with precision tip for shirts UK`
21. `best compact steam iron for small home UK`
22. `best travel steam iron with dual voltage UK`
23. `best steam iron for delicate fabrics UK`
24. `best steam iron for large laundry loads UK`
25. `steam iron limescale maintenance comparison UK`
26. `steam generator iron continuous refill comparison UK`
27. `steam iron anti drip feature comparison UK`
28. `steam iron soleplate glide comparison UK`
29. `steam iron cable length and storage comparison UK`
30. `steam generator iron replacement anti scale cartridge UK`

## US source CSV — `BUYER_INTENT_US_STEAM_IRONS_BATCH_01.csv`

01. `best steam iron USA`
02. `best steam generator iron USA`
03. `best cordless steam iron USA`
04. `best lightweight clothes iron USA`
05. `best steam iron for quilting USA`
06. `best steam iron for sewing room USA`
07. `best steam iron for linen USA`
08. `best steam iron for cotton shirts USA`
09. `best steam iron with large water tank USA`
10. `best steam iron with anti calc system USA`
11. `best steam iron with auto shut off USA`
12. `best steam iron with ceramic soleplate USA`
13. `best steam iron with stainless steel soleplate USA`
14. `best high steam output clothes iron USA`
15. `best fast heat up steam iron USA`
16. `steam iron vs steam generator iron USA`
17. `cordless iron vs corded steam iron USA`
18. `steam generator iron vs steam station USA`
19. `steam iron with removable water tank USA`
20. `steam iron with precision tip for collars USA`
21. `best compact steam iron for apartments USA`
22. `best dual voltage travel steam iron USA`
23. `best steam iron for delicate fabrics USA`
24. `best steam iron for large laundry loads USA`
25. `steam iron descaling and mineral buildup comparison USA`
26. `steam generator iron continuous refill comparison USA`
27. `steam iron anti drip feature comparison USA`
28. `steam iron soleplate glide comparison USA`
29. `steam iron cord length and storage comparison USA`
30. `steam generator iron replacement anti scale cartridge USA`

## Evidence sources

### United Kingdom
- Good Housekeeping UK, steam irons tested and reviewed, updated 6 October 2026: https://www.goodhousekeeping.com/uk/product-reviews/house-garden/g689767/best-steam-irons/
- Which?, best steam irons 2026, dated 31 August 2026: https://www.which.co.uk/reviews/steam-irons/article/how-to-buy-the-best-steam-iron-aNerF5q8l41F
- The Independent, best steam irons 2026: https://www.independent.co.uk/extras/indybest/house-garden/household-appliances/best-steam-iron-b2088972.html

### United States
- Good Housekeeping, best clothes irons 2026, updated 27 May 2026: https://www.goodhousekeeping.com/what-to-buy/g1991/best-irons-0409/
- TechGearLab, clothing irons 2026, updated 23 March 2026: https://www.techgearlab.com/topics/electronics/best-clothes-iron
- Consumer Reports steam iron buying guide (the page notes it is not currently testing steam irons): https://www.consumerreports.org/appliances/steam-irons/

Sources establish category coverage and comparison dimensions, not keyword metrics or endorsement of specific products.

## Updated programme arithmetic

After appending the 60 records:
- Source census: **7,000 rows**, 120 distinct source CSV paths.
- Exact-normalized source unique: **6,993** (UK **3,108**, US **3,885**).
- Canonical inventory: **1,000 unique**.
- Cross-layer overlap: **7**, unchanged.
- Combined candidate inventory: **6,993 + 1,000 - 7 = 7,986 / 12,527 (63.75%)**.
- Remaining to target: **4,541**.

## Files updated

- `research/BUYER_INTENT_UK_STEAM_IRONS_BATCH_01.csv`
- `research/BUYER_INTENT_US_STEAM_IRONS_BATCH_01.csv`
- `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv` (60 rows appended; original rows retained)
- This evidence note and project handoff/checkpoint files.

## Safety and scope

No canonical inventory row was changed. No duplicate or rejected source record was deleted. No production/main, site page, product catalogue, Amazon destination, price, rating, deployment, Cloudflare, DNS, indexing directive, CI or publication setting was changed.
