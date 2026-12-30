# OR1 production handoff · 31 December 2026

Parent f35c7df0af5f39e6079beb96a2b12c73e32ee2fb. Branch candidate only. Merge by slug into the current catalogue and recompute productCount after other releases. Preserve all earlier research records. Four new guide objects, 19 unique products, four related groups and four prelaunch tracker rows. This branch goes from 105/466 to 109/485. No deployed-page or traffic credit.

| Visitor route | Products | Decision | Visible references |
|---|---:|---|---:|
| /guides/mini-ovens-uk-buying-guide/ | 4 | Simultaneous hob use, heat modes, usable tray and spit space | 5 |
| /guides/toaster-ovens-us/ | 5 | Roll-top and linked rack access, toast slots, two-pan versus single roast | 5 |
| /guides/rice-cookers-uk-buying-guide/ | 5 | Grain-specific limits, care and steam clearance | 5 |
| /guides/rice-cookers-us/ | 5 | Minimum batch, cooked yield, grain and texture controls | 6 |

The two US proposals in OVENRICE_OR1.md lose the trailing -buying-guide because the validator requires US-only slugs to end in -us. Product source links and decision references are in src/data/products.json. The 22780 and BOV900 clearances are model-specific. The rice pages separate FSA and USDA leftover rules. Only the relevant regional Amazon model search is enabled. No ASIN, listing, price, stock, keyword metric, testing or product photography claims.

## Accounting

- [Reserve decisions](reserve-ovenrice-or1.csv) covers 17 exact keys from toaster-ovens disjoint from all earlier reserve review files on this parent. Three accepted decisions mapped to the branch, ten alias/support exclusions, four holds. Leave the three microwave or combi rows to their own route. No credit for those here.
- Follow-up only for the previous slow-cookers-multicookers hold “best rice cooker” (both). Route UK to the Tsuki grain limits and Sakura/Bamboo choice, US to the half-cup and grain menu sections. Zero new reviews or incremental credits for that row. Preserve its previous ledger and do not revisit other slow-cooker rows.
- [OR1 expansion](keyword-expansion-ovenrice-or1.csv) remains 96 candidates, 87 qualified and nine held. No new expansion count. Publication and full phrase coverage are separate. Leave the two 26090 setting queries for later model verification. US adaptive feedback, pressure comparison, quick jasmine, congee, orange display and NW-YNC sizing remain outside this five-model shortlist. No inference that every expansion phrase is now integrated.

## Verification

Compared all 105 base objects with the parent. Catalogue and distribution checks passed with 367 US and 361 UK destinations. Astro check returned zero errors and warnings and one hint. Preview build and smoke passed on 118 pages including 109 guides. Local Chromium at 390 and 1366 px followed the homepage button to the guide library, filtered by mini oven, countertop oven or rice cooker and opened all four titles. Checked headings, viewport overflow, 21 visible decision links, 19 source URLs, and both labeled Amazon searches per product against exact regional query and tracking parameters. No affiliate clicks. Generated covers are normal build outputs. No product image records added.

Before integration recheck collisions against concurrent batches, then run the combined release checks. Seller results, live external redirects, physical appliances, production deployment and indexing unverified. No publication or PR from this branch.
