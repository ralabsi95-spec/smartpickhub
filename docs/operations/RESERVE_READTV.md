# E-readers and streaming players | 31 December 2026

Isolated candidate on 4704c6853d5226b74a904f500bbaa357d91f9f60. No equivalent route in 105 existing guides. Both additions use the #123 editorial date. The new routes are e-readers-us-uk and streaming-media-devices-us-uk. Tablets and TV soundbars link back. No changes to prior parsed guide objects or their 466 records. Branch totals 107 guides and 474 model records, with 365 US and 360 UK destination checks.

## Integration

Append only the last two guides, recalculate productCount on the destination catalogue, add both related-guide entries and preserve all existing links including concurrent additions. Append two pending tracker records. Keep the two readtv ledgers. Reconcile concurrent ledgers again on the integration base. No production claim.

SHA-256 of the two-element append array encoded as UTF-8 JSON with sorted object keys, literal Unicode, compact commas and colons and no trailing newline is 9bc99b7c8922d3eca8e49b8afa12971fc922481ac9d34fa96ca281bcbef2960a. Original array under the same encoding is 55fb274cbc5fcda6319bd8f39752ebfbb138835d588de1bbee2a109058029bc0.

## Inventory

Recomputed keys from raw phrase text using NFKC, lowercase, normalised curly apostrophes, ampersand expanded to and, non-alphanumeric characters as spaces and collapsed whitespace. Historical source census bac780239d54ddb9ef025d54ec3d360ae44562d8 (7,890 rows) and canonical 42cf1f32a507ceab24b8bb50c73e665ec03f56de (1,000) yielded 8,876 unique. Added the 4,785 main reserve keys and all 546 rows from 28 existing expansion files for 14,207. No incremental credit for historical rows.

Both 20-row reserve clusters were disjoint from the prior 2,833 reviewed rows. Of 40 reviewed, 15 accepted, 14 held, 11 excluded (four aliases, seven broad selection wrappers). Branch-only totals 2,873 reviewed, 389 accepted, 729 held, 1,755 excluded and 1,912 remaining. Twenty exact-new editorial hypotheses bring the branch-only raw union to 14,227. Sixteen supported, four held. Independent accepted subtotal 768 including previous expansions. No measured search demand or global coverage estimate.

## Evidence boundaries

Official product and service links appear in the guide objects and CSV files. [Kobo library edition limitations](https://help.kobo.com/hc/en-us/articles/360017676893-Libby-limitations-on-the-Kobo-Books-app), [Adobe Digital Editions](https://help.kobo.com/hc/en-us/articles/360017814074-Add-eBooks-with-Adobe-Digital-Editions), [Amazon document transfer](https://www.amazon.com/sendtokindle), [Google 4K requirements](https://support.google.com/chromecast/answer/7151529) and [Apple TV app purchase restrictions](https://support.apple.com/guide/tvapp/restrict-access-to-content-atvb5408f9ae/web) supplement the product pages. Library eligibility depends on service, card and edition. No specific app catalogue, travel rights, device speed or retailer offer assumed. No borrowing, login, checkout, device or subscription tests.

## Local QA

Native production-mode build, catalogue validation, distribution checks and 116-page smoke passed. Astro check reported zero errors, zero warnings and one hint. Chromium navigated from home through Explore buying guides to each new route at 320 and 1280 px. Confirmed eight decision headings, four FAQs, manufacturer and section links, related navigation, eight comparison rows and 32 Amazon model searches per viewport (both positions, correct query and regional tag). Verified both incoming links in built HTML. No horizontal overflow or selected axe WCAG violations. External browser requests blocked. No preview, production or IndexNow actions.
