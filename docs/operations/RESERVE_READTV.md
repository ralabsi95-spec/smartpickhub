# E-readers and streaming players | 31 December 2026

Release candidate only. Direct parent is #124 head da654c728555d8ae790d0b5b0dd21fd004b130c4. The original readtv branch at d4ca1748bd348221d445ea2313da055168f19f2d remains separate. Wait for manager confirmation of the exact #124 production release before opening a PR. The tracker is prelaunch.

Only the two e-readers-us-uk and streaming-media-devices-us-uk guides append to #124. All 107 parsed parent guides and 474 product records compared equal. The candidate has 109 guides and 482 records. The two guides use the existing template and regional model search identifiers, with explicit unverified-listing notes on all eight records. The tablet and soundbar guides link back through the related-guide map.

## Reproducible comparison

SHA-256 of sorted-key, compact UTF-8 JSON arrays with literal Unicode and no terminal newline

- #124 guides 336104186716e6b47433c0bebf7ca5ceeaf4c9638618172570e8b637433dec33
- Two appended guides 46427bc51137de61d00493a20a2672352c6150c83dc3848a03163338c2cedb1a
- All 109 guides cd2b43bab19292b78a7aab0abbbaf7bf29278520149c0e727906dc196323245d

## Inventory

Recomputed keys from raw phrase text using NFKC, lowercase, normalised curly apostrophes, ampersand expanded to and, non-alphanumerics as spaces and collapsed whitespace. The historical source census bac780239d54ddb9ef025d54ec3d360ae44562d8 (7,890 rows) and canonical 42cf1f32a507ceab24b8bb50c73e665ec03f56de (1,000) yielded 8,876 unique. Added 4,785 main reserve keys and 558 expansion keys on #124 for 14,219. The 20 new rows are disjoint, for 14,239 total raw candidates. The 40 reviewed reserve keys were already in the raw pool.

Both new ledgers were separately compared with the 20 reserve and 12 expansion rows for slow cookers and the 96 ovenrice research rows at f35c7df0af5f39e6079beb96a2b12c73e32ee2fb. All intersections were empty. No ovenrice files or counts are included.

| Layer | Reviewed | Accepted | Held | Excluded |
|---|---:|---:|---:|---:|
| This reserve batch | 40 | 15 | 14 | 11 |
| All reserve decisions | 2,893 | 394 | 737 | 1,762 |
| This expansion | 20 | 16 | 4 | 0 |
| All expansion decisions | 578 | 387 | 191 | 0 |

The reserve has 1,892 unreviewed keys. Exclusions combine 948 exclude and 814 reject labels. Expansion holds combine 102 hold and 89 held labels. The independently accepted subtotal is 781 (394 reserve plus 387 expansion), with global primary acceptance unknown. No measured demand, volume or live coverage claims.

## Regional sources

The product and decision links pair Kobo UK model pages with Kobo US specifications. Amazon UK documents its seven-inch Paperwhite launch generation, while Amazon US documents the 2026 lineup. Buyers should match the exact edition. Roku HD and 4K, Google TV Streamer and Apple TV 4K have regional links across the product and decision sections. Library support and app availability depend on provider and territory.

## Evidence boundaries

Official product and service links appear in the guide objects and CSV files. [Kobo library edition limitations](https://help.kobo.com/hc/en-us/articles/360017676893-Libby-limitations-on-the-Kobo-Books-app), [Adobe Digital Editions](https://help.kobo.com/hc/en-us/articles/360017814074-Add-eBooks-with-Adobe-Digital-Editions), [Amazon document transfer](https://www.amazon.com/sendtokindle), [Google 4K requirements](https://support.google.com/chromecast/answer/7151529) and [Apple TV app purchase restrictions](https://support.apple.com/guide/tvapp/restrict-access-to-content-atvb5408f9ae/web) supplement the product pages. Library eligibility depends on service, card and edition. No specific app catalogue, travel rights, device speed or retailer offer assumed. No borrowing, login, checkout, device or subscription tests.

## Local QA

Native catalogue validation passed with 369 US and 364 UK destinations. Production-mode build, generated covers, distribution checks and 118-page smoke passed. Astro check reported zero errors, zero warnings and one hint. Chromium followed the homepage directory to each route at 320 and 1280 px. Verified ten decision headings, four FAQs, eight explicit model search notices, all 32 regional search buttons per viewport, manufacturer and decision links, related links and horizontal fit. No selected axe WCAG violations. Confirmed reciprocal links in built HTML. External browser navigation blocked. No preview, deployment or IndexNow action.
