# UK microwaves and steam irons · 30 December 2026

[Draft PR #77](https://github.com/ralabsi95-spec/smartpickhub/pull/77) on `editorial/uk-microwaves-steam-irons-20261230` from main 48175b51df29350df5e54f866d2db99137960d4a. Content commit 453afdf6c12dfd8bc8573471d7e6edd3954f8bb6. No deployment, IndexNow or new performance observations.

[Exact rows and rendered FAQ mapping](uk-microwaves-steam-irons-2026-12-30.csv) reuse launch/page-pipeline-parallel-20261209 at e2c5c406107ad8699b037cff72fcb46bd0efbf8f. UK source phrases retained as selection criteria, including comparisons beyond the shortlist. No claim of 69 matching products, published phrases or new acceptances. PR #73 baseline remains 13,661 raw candidates with accepted total and actual gap unknown.

## Evidence and assets

Manufacturer pages are the specification sources. UK retail pages corroborate model identity only. No availability inference. Each slug uses the free project generator scripts/generate-pinterest-images.mjs at build time for original typography and vector artwork, no third-party images. Outputs per slug are public/images/pinterest/{slug}.png (1000 × 1500) and public/images/webp/{slug}.webp (720 × 1080).

### /guides/microwaves-uk-buying-guide/

[Routing source](https://github.com/ralabsi95-spec/smartpickhub/blob/e2c5c406107ad8699b037cff72fcb46bd0efbf8f/docs/UK_MICROWAVES_40_PHRASE_ROUTING_2026-12-20.md) · 40 of 40 drafted. Built-in fit is guidance only.

- [Panasonic NN-E27JWMBPQ](https://www.panasonic.com/uk/consumer/home-appliances/microwaves/microwave-only/nn-e27jw.html) · [UK retail evidence](https://business.currys.co.uk/catalogue/kitchen-domestic-appliances/small-kitchen-appliances/microwaves/panasonic-nn-e27jwmbpq-compact-solo-microwave-white/N235838W) · [untagged search](https://www.amazon.co.uk/s?k=Panasonic+NN-E27JWMBPQ+microwave). 20 litre cavity and 255 mm glass turntable. Five power levels from 200 to 800 W.
- [Panasonic NN-GD37HSBPQ](https://www.panasonic.com/uk/consumer/home-appliances/microwaves/microwave-with-grill/nn-gd37hsbpq.html) · [UK retail evidence](https://www.costco.co.uk/Appliances/Air-Fryers-Microwaves/Panasonic-23-Litre-1000W-Grill-Microwave-in-Silver-NN-GD37HSBPQ/p/231718) · [untagged search](https://www.amazon.co.uk/s?k=Panasonic+NN-GD37HSBPQ+microwave). 23 litre cavity with a grill. 1,000 W inverter microwave output.
- [Panasonic NN-CT55JWBPQ](https://www.panasonic.com/uk/consumer/home-appliances/microwaves/combination-microwaves/nn-ct55jwbpq.html) · [UK retail evidence](https://business.currys.co.uk/catalogue/kitchen-domestic-appliances/small-kitchen-appliances/microwaves/panasonic-nn-ct55jwbpq-combination-microwave-white/N235287W) · [untagged search](https://www.amazon.co.uk/s?k=Panasonic+NN-CT55JWBPQ+microwave). 27 litres with convection from 100 to 220°C. 1,300 W quartz grill and 1,000 W microwave.

### /guides/steam-irons-uk-buying-guide/

[Routing source](https://github.com/ralabsi95-spec/smartpickhub/blob/e2c5c406107ad8699b037cff72fcb46bd0efbf8f/docs/UK_STEAM_IRONS_30_PHRASE_ROUTING_2026-12-20.md) · 29 of 30 drafted. Hold UK-SI-030 for a compatible generator family and official part reference.

- [Russell Hobbs Pearl Glide 23972](https://uk.russellhobbs.com/pearl-glide-23972) · [UK retail evidence](https://ao.com/product/23972-russell-hobbs-pearl-glide-iron-pink-65690-76.aspx) · [untagged search](https://www.amazon.co.uk/s?k=Russell+Hobbs+Pearl+Glide+23972+iron). 315 ml tank and ceramic soleplate. Anti-drip and self-clean functions.
- [Russell Hobbs Freedom Cordless 23300](https://uk.russellhobbs.com/freedom-cordless-23300) · [UK retail evidence](https://www.costco.co.uk/Home-Kitchen/Sewing-Garment-Care/Irons-Garment-Care/Russell-Hobbs-Freedom-Cordless-Iron-23300/p/299200) · [untagged search](https://www.amazon.co.uk/s?k=Russell+Hobbs+Freedom+Cordless+23300+iron). Cord-free movement away from the base. Ceramic soleplate with variable temperature.
- [Russell Hobbs Steam Power Aqua 24510](https://uk.russellhobbs.com/steampower-aqua-steam-generator-24510) · [UK retail evidence](https://www.kaleidoscope.co.uk/products/russell-hobbs-steam-power-aqua-steam-generator-iron-24510/_/A-64E817_) · [untagged search](https://www.amazon.co.uk/s?k=Russell+Hobbs+Steam+Power+Aqua+24510+iron). Removable 1.3 litre tank with continuous fill. Stainless steel soleplate and 4.5 bar system.

## QA and release hold for both guides

- Original 37 records deep-compared unchanged. Catalogue validation passed for 39 guides, 152 products, 134 US and 152 UK destinations. Image audit still flags 70 identical regional phrases in older records. New products are UK only.
- Astro check had zero errors or warnings and one existing unused declaration hint. Prebuild completed including covers. After a telemetry directory error, resumed with ASTRO_TELEMETRY_DISABLED=1 and Astro build, postbuild and smoke. Preview passed 48 HTML pages including 39 guides. Separate production build using the same generated covers passed 46 HTML pages including only 37 guides. Set PUBLIC_SITE_URL=https://smartpickhub.net for production smoke because the script defaults to a legacy host. Distribution passed for 37 approved guides in both builds.
- Chromium against locally served preview output at 390 and 1280 px verified both routes, all 15 FAQ answers, covers, related routes, no page overflow and exactly two correctly labelled UK search links per product with matching query and tag. No US buttons. Axe WCAG A/AA tags through 2.2 reported zero violations on these samples. This is not full conformance certification.
- Shared template metadata still says “US and UK marketplace links” on UK-only pages. Coordinate a common label fix before publication. The template declares decisionSections without displaying them, so these drafts use visible FAQs. Check this issue for adjacent batches.
- All six untagged Amazon UK searches returned HTTP 503 from Cloud. Before approval open the six search links above in a public browser, verify relevant UK results and regional identity, and record any substitutions. Confirm hosted preview and PR checks, then reconcile catalogue counts and appended guides against current main before sequential merge. Keep unverified guides as drafts. No affiliate setting edits or paid services.

## Release candidate 8fcdce92032aa2bb8d6c3d3a72fdb7d884c5f943 · 30 December 2026

This supersedes the draft hold above. Both guides have publication flags and a planned date of 30 December. The performance tracker records pending verification. Align dates if release slips. No deployment or indexing outcome is claimed.

All six exact UK codes were reconfirmed against the manufacturer and retailer pages linked above. The established catalogue policy permits exact model searches. The 503 responses only limit observation of search results. No retry, ASIN, stock, price, seller or direct listing claim. UK identifiers are brand and model search phrases with appliance type.

| Route | Source rows | Mapped to rendered FAQs | Model comparison | Selection advice only | Held |
|---|---:|---:|---:|---:|---:|
| Microwaves | 40 | 40 | 12 | 28 | 0 |
| Steam irons | 30 | 29 | 13 | 16 | 1 |

The 25 model comparison rows identify a concrete shortlist choice or comparison in the introduction or cards alongside the FAQ. The other 44 receive criteria only, without a matching recommendation. For example, a 45 cm niche has fitting advice, no built-in pick. All 69 FAQ mappings were checked against rendered HTML. UK-SI-030 remains outside the copy. These are source rows, not semantic uniqueness credits. Zero published coverage or new 20,000-target credits claimed.

Merge shared template PR #79 first. Tested separately with its 904e23b template and this catalogue, without editing shared files here. Preview build, distribution and smoke passed for 39 approved guides and 48 HTML pages. Chromium at 390 and 1280 px confirmed UK-only labels, search URLs and both button placements per product, covers, related links, FAQ answers and page reflow. Axe returned zero violations in these samples through WCAG 2.2 AA tags.

Production-mode npm run build and npm run smoke passed on this branch with PUBLIC_SITE_URL=https://smartpickhub.net. Original covers regenerated locally. Catalogue 39 guides, 152 products, 134 US and 152 UK destinations. Distribution 39 approved items. Smoke 48 HTML pages including both new routes. Manager to reconcile concurrent catalogue additions and count, verify latest CI and hosted preview, merge sequentially, then check live pages, deployment marker and guarded IndexNow workflow.

### Sequential catalogue reconciliation

Main 2d4e7ae merged #74 during review and already renders the correct UK-only label for these guides. This supersedes the #79 ordering dependency for this pair. The guides rely on visible FAQs, with no opt-in decision section dependency. Kept all 38 main records and appended these two. The combined catalogue passed validation with 40 guides, 155 products, 134 US and 155 UK destination checks. See PR #77 for final build results.
