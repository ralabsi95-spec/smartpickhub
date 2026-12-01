# Draft Product Source QA — 1 December 2026

**Scope:** Four research-only buying guides, 14 candidate product records, production route behaviour.  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Status:** Review findings only. No product data or application code changed in this review.

## Executive result

- The official-source checks support the general identity and many core specifications for the 14 candidates.
- Several source/record mismatches must be resolved before editorial approval, notably the Philips 5000 Series steamer weight/power, the CTEK MXS 5.0 regional variant, and two non-exact model source URLs.
- Current retailer/Amazon availability and exact listing/bundle parity were not comprehensively verified. No ASINs, direct Amazon product URLs, prices or ratings were added.
- **Release blocker found:** `src/pages/guides/[slug].astro` currently returns every catalogue guide from `getStaticPaths()`, without filtering `publicationStatus` and `editorialStatus`. The guide index and sitemap exclude drafts, but this route generator does not. If draft records are merged to `main`, their direct URLs will be generated as public pages. On a production build, `Layout.astro` sets robots to `index, follow` and `robots.txt.js` allows crawling. The preview-only noindex/disallow logic does not protect a production build. Do not merge draft records until this gate is fixed and tested. No code change was made because production/code changes require explicit owner approval.

## 1. Product source checks and required follow-up

### Sewing machines

| Candidate | Evidence found | QA result / follow-up |
|---|---|---|
| Singer M2105 | Singer UK product page identifies SKU 230213551, 8 stitches, preset stitch length/width, 4-step buttonhole, 750 stitches/min, included accessories. | Core claims broadly supported. Existing record says "full-size sewing area"; source gives 150mm needle-to-tower space, which should be stated precisely rather than calling it full-size. Source URL in record is an older path; current UK source surfaced as https://uk.singer.com/products/singer-m2105-sewing-machine. |
| Brother Innov-is A16 | Brother Europe page lists 16 stitches, 3 one-step buttonholes, 850 stitches/min, 16cm workspace, soft cover and accessories. | Core claims supported. Note A16 bundle has a soft cover, not a hard case. |
| Janome Sewist 725S | Janome UK page lists 25 stitches, one-step buttonhole, top-loading bobbin, needle threader, drop feed, 6.7kg and Category B accessories. | Core claims supported. Avoid implying all Category B feet are included; distinguish accessory category/compatibility from included box contents. |
| Brother Innov-is A65 | Brother page lists 60 stitches, 6 buttonholes, auto thread cutter, 850 stitches/min, 16cm workspace, hard case and optional wide table. | Core claims supported. |

Official sources:
- https://uk.singer.com/products/singer-m2105-sewing-machine
- https://sewingcraft.brother.eu/en/products/machines/sewing-machines/beginner-sewing-machines/innov-is-a16
- https://www.janome.co.uk/sewist-725
- https://sewingcraft.brother.eu/en/products/machines/sewing-machines/beginner-sewing-machines/innov-is-a65

### Garment steamers

| Candidate | Evidence found | QA result / follow-up |
|---|---|---|
| Philips 5000 Series STH5030/20 | Current Philips page lists 1400W at 240V, 24g/min continuous steam, 35-second heat-up, two settings, tilting head, detachable 120ml and 200ml tank configurations, 800g product weight and 2-year warranty. | **Record correction needed:** current draft source note says 1300W and 0.72kg. Current official page says 1400W (at 240V) and 800g. Preserve the caveat that the two tank sizes depend on the configuration/SKU. Verify which tank/accessory configuration is actually sold with the UK listing. |
| Tefal AeroSteam DT9814G0 | Tefal UK support page confirms model reference, 30-second heat-up, 3 modes, removable 100ml chamber, ~6 minutes autonomy and 1.55kg with cord/full tank. It explicitly says it complements rather than replaces an iron. | Core claims supported. Do not position as a lightweight travel steamer. Use source as a product-support/specification page, not proof of current stock. |
| Morphy Richards VIBE 361002 | Manufacturer page confirms SKU 361002, 70ml tank, 30-second heat-up, 0.7kg, 12–20g/min, 3–4 minutes use and included storage bag/lint brush. | Core claims supported. Retailer product page currently shows purchase controls, but this is not proof of Amazon availability. |

Official sources:
- https://www.home-appliances.philips/gb/en/p/STH5030_20
- https://www.tefal.co.uk/instructions-for-use/csp/1830009473
- https://www.morphyrichards.co.uk/products/vibe-travel-garment-steamer

### Electric shavers

| Candidate | Evidence found | QA result / follow-up |
|---|---|---|
| Braun Series 5 52-N1200s | Braun UK confirms 3 flex blades, 2 modes, wet/dry waterproof use, up to 50 minutes and 5-minute quick charge; exact bundle includes precision trimmer attachment and charging accessories. | Core claims supported. Keep distinct from Series 5 SmartCare bundles. |
| Braun Series 7 72-G7200cc | Braun UK confirms 360° SkinFlex head, 3 modes, wet/dry, up to 60 minutes and 4-in-1 SmartCare Center in this exact bundle. | Core claims supported. Cleaning cartridge ongoing cost and bundle-specific contents are appropriate cautions. |
| Braun Series 9 PRO+ 9610s | Exact Braun UK model page exists and lists 9610s with charging stand, 5+1 shaving elements, Pro SensoAdapt, 40° adaptive head, wet/dry and 60-minute runtime. | Existing source URL points only to the Series 9 family page. Replace with the exact model URL before approval: https://uk.braun.com/en-gb/male-grooming/shavers-for-men/series-9/series-9-pro-plus-9610s. Do not imply the 9610s includes a SmartCare cleaning centre. |
| Philips i9000 X9000/30 | Philips UK exact model page confirms X9000/30, Triple Action Lift & Cut, Dual SteelPrecision blades, 360° flexing head and SH91 replacement heads. | Existing source URL is a longer legacy path; exact current page is https://www.philips.co.uk/c-p/X9000_30. Check 50-minute runtime and supplied Quick Clean Pod bundle against the exact retailer SKU before retaining those details. |

Official sources:
- https://uk.braun.com/en-gb/male-grooming/shavers-for-men/series-5/series-5-52-n1200s
- https://uk.braun.com/en-gb/male-grooming/shavers-for-men/series-7/series-7-72-g7200cc
- https://uk.braun.com/en-gb/male-grooming/shavers-for-men/series-9/series-9-pro-plus-9610s
- https://www.philips.co.uk/c-p/X9000_30

### Car battery chargers

| Candidate | Evidence found | QA result / follow-up |
|---|---|---|
| CTEK MXS 5.0 UK | Existing source URL resolves to MXS 5.0 EU, item 56-305. Official data shows 12V lead-acid, 5A, 1.2–110Ah, WET/MF/Ca-Ca/AGM/EFB/GEL, IP65, temperature compensation and 5-year warranty. A separate MXS 5.0 POWER KIT UK (item 40-698) includes the MXS 5.0 plus accessories and lists up to 160Ah. | **Regional/product bundle mismatch:** do not call the EU item a verified UK SKU. Decide whether the intended comparison is MXS 5.0 EU, MXS 5.0 UK, or MXS 5.0 POWER KIT UK; then align the title, item number, capacity and included accessories to that exact product. Do not combine the Power Kit's 160Ah specification with the bare MXS 5.0 EU product. |
| CTEK CT5 START/STOP UK | Official UK page identifies item 40-106, 3.8A, 14–130Ah, 12V WET/MF/Ca-Ca/AGM/EFB/GEL, IP65 and 5-year warranty. The captured official page showed out-of-stock status. | Technical claims supported. Out-of-stock observation is time-sensitive and must not be displayed as a durable availability claim. Recheck the live listing/Amazon before approval. |
| Ring SMARTCHARGE 6 RSC906 | Ring official product page and manual confirm 6V/12V operation and LiFePO4 mode. Manual's RSC906 table specifies up to 6A for 12V car batteries and up to 3A for 6V motorcycle batteries; 12V LFP mode is explicitly shown. | Core chemistry/current claims supported with an important qualification: maximum current varies by voltage/type, so do not imply 6A applies to every supported battery. Check exact retail pack and UK mains plug. |

Official sources:
- https://ctek.com/products/mxs-5-0-eu
- https://ctek.com/products/mxs-5-0-power-kit-uk
- https://ctek.com/products/ct5-start-stop-uk
- https://shop.ringautomotive.com/rsc906-6a-smart-battery-charger-maintainer.html
- https://shop.ringautomotive.com/media/catalog/product/file/UINS_RSC90x__ALL_1.pdf

## 2. Code-level release blocker — draft route generation

Observed source:
- `src/pages/guides/[slug].astro`: `getStaticPaths()` returns `(data.guides ?? []).map(...)` without publication-status filtering.
- `src/pages/guides/index.astro`: index filters to `publicationStatus === 'published'` and `editorialStatus === 'Approved for publication'`.
- `src/pages/sitemap.xml.js`: sitemap excludes non-published/unapproved records.
- `src/layouts/Layout.astro`: production builds set `robots=index, follow`; only preview builds set `noindex, nofollow`.
- `src/pages/robots.txt.js`: production allows crawling; preview disallows all.

Consequence: index and sitemap filtering alone do not prevent direct static route generation. Draft routes would be built and crawlable if draft records reach `main`.

Required fix proposal (not implemented):
1. Make production `getStaticPaths()` include only published + approved guides.
2. Keep draft route generation available only in an explicitly isolated preview build if the editorial QA workflow requires it.
3. Add a distribution/build assertion that fails if a production build contains any draft or unapproved guide URL.
4. Test the production build output, preview build output, sitemap, robots.txt and page robots meta before merge.
5. Preserve existing preview noindex/disallow safeguards.

## 3. Approval and next steps

No code, catalogue, product data, publication status, affiliate settings, branch protections or deployment configuration was changed in this review. Do not merge the four drafts until:
- the draft-route generation blocker is fixed with owner approval and regression tests;
- Philips steamer data and CTEK MXS variant are corrected/decided;
- Braun 9610s and Philips X9000/30 exact source URLs are aligned;
- all 14 candidates receive exact UK retailer/Amazon listing and bundle verification;
- catalogue validation, Astro check/build, smoke and accessibility tests run successfully in an isolated preview environment.


## 4. Execution and retailer verification status

- Attempted a local shallow clone of the research branch to run the repository scripts. The execution environment could not resolve `github.com` (DNS/network unavailable), so no local checkout was created and no npm command could be run.
- Queried GitHub Actions for runs on `research/buyer-intent-1000-batch-01`; the API returned zero workflow runs for that branch. Therefore there is no current CI result to cite for these commits.
- Amazon UK exact-listing searches did not return a sufficiently reliable, exact set for all 14 candidate model/bundle codes. Results included unrelated products, so no ASIN or direct Amazon product URL was accepted into the catalogue. Amazon search phrases remain search destinations only.
- The four drafts therefore remain **source-reviewed, not retailer-verified and not build-tested**.


## 5. Source/specification corrections applied — 1 December 2026

The following corrections were applied to the four draft guide records on the research branch. This resolves known source/record mismatches; it does not mean retailer/Amazon availability or every bundle has been verified.

- Singer M2105: replaced the obsolete Singer URL with the current Singer UK product page and replaced the vague “full-size sewing area” phrase with the documented 150 mm needle-to-tower space; source note now records SKU 230213551 and 750 stitches/minute.
- Janome Sewist 725S: clarified that Category B is an accessory-foot compatibility category and is not proof that every Category B foot is included in the retail box.
- Philips STH5030/20: replaced the old source URL with Philips' current UK product page; corrected source note from 1300 W / 0.72 kg to 1400 W at 240 V / 800 g, and retained the SKU-dependent 120/200 ml tank caveat.
- Braun Series 9 PRO+ 9610s: changed to the exact model page and clarified the charging-stand bundle, not a SmartCare-centre bundle.
- Philips i9000 X9000/30: changed to the exact current model URL and removed unconfirmed runtime/USB/Quick Clean Pod bundle claims from the positive specification bullets; those details now require exact retailer-SKU confirmation.
- CTEK MXS 5.0: selected the actual UK-market MXS 5.0 POWER KIT UK (item 40-698) and its official UK product page rather than treating the bare EU MXS 5.0 page as a UK SKU. Capacity figures are deliberately not transferred between variants without the UK kit manual.
- CTEK CT5 START/STOP: normalised the source URL to the exact UK product page.
- Ring RSC906: corrected the current statement to distinguish up to 6 A for 12 V car batteries from up to 3 A for 6 V motorcycle batteries, as specified in the manual.

Updated data file: `src/data/products.json`. Commit: `03ede5dd2ea061900c3f3691fd09e3c20575003a`.

Still open: exact Amazon UK listing/ASIN verification; exact retailer model/bundle availability for all 14 candidates; current stock and pricing (not to be asserted without live evidence); US-market equivalents; source/manual checks for any remaining bundle-specific claims; and final editorial review. All four guides remain drafts. No test/build was run in this work block, per owner instruction to batch tests once after the content work is complete.
