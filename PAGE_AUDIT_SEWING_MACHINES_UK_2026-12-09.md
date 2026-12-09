# Sewing Machines UK — First Page Readiness Audit
**Review date:** 9 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Slug:** `sewing-machines-uk-buying-guide`  
**State:** Draft only — not approved for publication.

## 1. Why this page was selected
The research catalogue already contains a four-model UK sewing-machine comparison and the project has a prior sewing-machine research history. This allows page work to start without waiting for the separate keyword-research workstream to finish new category batches.

## 2. Search-intent / SERP sample
A live web search sample found that broad UK "best sewing machines" results are dominated by hands-on/test-led publishers:
- Which? published a 2027 beginner sewing-machine review dated 30 November 2026 and says it tested 15 machines, including setup, everyday fabrics, thick fabrics and buttonholes.
- The Independent's 2026 guide is expert-tested and includes Singer M2105 and Brother Innov-is A65 in its shortlist.
- Good Housekeeping UK's 2026 guide includes Brother Innov-is A65 and Janome Sewist 725S, with hands-on scoring and product tests.
- Other current results include a buying guide that discusses mechanical vs computerised machines, stitch count, and feature selection.

Implication: SmartPickHub must not imitate or claim to outperform hands-on testing. The page's defensible angle is a transparent, manufacturer-specification-led decision guide: mechanical vs computerised workflow, practical feature trade-offs, compatibility and ongoing accessory checks. Avoid "best tested", test scores, star ratings, reliability rankings or hands-on language. This search sample is not a complete location-personalised Google SERP capture; final SERP qualification remains open.

## 3. Manufacturer and retailer evidence checked

### Singer M2105
- Official Singer UK product page identifies SKU 230213551 and documents 8 stitches, four-step buttonhole, front-loading Class 15 transparent bobbin, 150 mm needle-to-tower workspace, up to 750 stitches/minute and 4.9 kg.
- Important availability caveat: the official UK product page currently marks online purchase unavailable. A third-party listing is accessible, but its displayed delivery information appears stale. Do not state that it is currently in stock; confirm seller, stock, delivery and box contents at checkout.
- Product page source: https://uk.singer.com/products/singer-m2105-sewing-machine
- Secondary UK listing: https://www.singermachines.co.uk/sewingmachines/beginners-range/singer-m2105.html

### Brother Innov-is A16
- Official Brother UK product page documents 16 stitches, three one-step automatic buttonhole styles, quick-set horizontal bobbin, advanced one-action needle threading, electronic jog dial, slide speed control, needle up/down, drop feed, 16 cm workspace and 850 stitches/minute maximum.
- The official page offers a where-to-buy route. Specialist UK listings surfaced during the review; live stock and exact retailer bundle must still be checked before any release.
- Manufacturer source: https://sewingcraft.brother.eu/en/products/machines/sewing-machines/beginner-sewing-machines/innov-is-a16
- Retailer evidence examples: https://www.sewingmachines.co.uk/browse-machines/sewing-machines/?built_in_stitches=2719&lock_stitch_facility=4284&variable_speed_control=4279 and https://www.thesewingstudio.co.uk/collections/1-step-buttonhole-sewing-machines/products/brother-innov-is-a16-sewing-machine

### Janome Sewist 725S
- Official Janome UK page documents 25 stitches including one-step buttonhole, jam-proof drop-in bobbin, built-in needle threader, extra-high presser-foot lift, foot-pressure adjustment, drop feed, auto-declutch bobbin winding, LED lighting, hard cover and 6.7 kg weight. It labels accessories as Category B; this must not be confused with every Category B foot being included.
- Janome UK links to J-SHOP. A specialist retailer listing showed pre-order status and an estimated delivery window that has elapsed; current stock is not confirmed.
- Manufacturer source: https://www.janome.co.uk/sewist-725
- Retailer evidence example: https://fabricmouse.co.uk/products/janome-sewist-725s-sewing-machine

### Brother Innov-is A65
- Official Brother UK page documents 60 stitches, six one-step buttonholes, automatic thread cutter, advanced one-action needle threader, quick-set bobbin, Start/Stop button, slide speed control and hard case. The official page lists a where-to-buy route.
- A UK specialist dealer page surfaced a showroom-stock indication; online dispatch and exact bundle remain unverified.
- Manufacturer source: https://sewingcraft.brother.eu/en/products/machines/sewing-machines/beginner-sewing-machines/innov-is-a65
- Retailer evidence example: https://www.sewingmachineworld.co.uk/collections/computerised-sewing-machines

## 4. Changes implemented on this branch
- Reframed the page title and description as a UK buying/decision guide rather than a generic "best" ranking.
- Rewrote the summary and introduction to state the evidence basis and explicitly disclaim hands-on testing.
- Added four original decision sections:
  1. Mechanical vs computerised by workflow.
  2. Why stitch count is a weak buying shortcut.
  3. Compatibility and ownership costs.
  4. How to interpret the comparison.
- Strengthened the buyer checklist around project fit, buttonhole type, workspace, bobbins, presser-foot compatibility, bundle contents, UK warranty and regional differences.
- Added dated availability caveats for all four products. Singer M2105's caveat explicitly says current live stock is unverified because the official page marks it unavailable and the third-party delivery data appears stale.
- Added `updatedAt: 2026-12-09` for the guide. The guide template now renders optional decision sections and uses `updatedAt` for the visible modified date and Article `dateModified`.
- Kept `publicationStatus: draft` and the existing non-approved editorial status unchanged.

## 5. QA and limitations
- Catalogue JSON was parsed and edited programmatically; the target guide and its four product records were found.
- The optional-section renderer was added with an explicit TypeScript type for the optional `decisionSections` and `updatedAt` properties.
- Manual source comparison was performed against the official manufacturer pages listed above and the retailer listings noted above.
- No Astro build, type check, browser render, accessibility run, smoke test, image audit, sitemap validation or full Google SERP capture has been run in this GitHub-only session. Do not report those as passed.
- Product images were not changed. No new product image rights were claimed.
- No prices, ratings, review counts, ASINs or guaranteed stock claims were added.
- No owner publication approval was granted.

## 6. Remaining gates before publication
1. Recheck live stock, seller, delivery, returns and exact bundle for each shortlisted model; Singer M2105 and Janome 725S are the clearest availability risks.
2. Decide whether Singer M2105 remains in the shortlist if a stable authorised/current UK buying route cannot be established.
3. Confirm that the guide's comparison remains useful beside test-led Which?, Independent and Good Housekeeping pages; do not claim hands-on superiority.
4. Run project-native validation, Astro check/build, smoke, accessibility and distribution checks in a proper project runtime.
5. Inspect the rendered page on mobile and desktop; confirm no duplicate affiliate-link UI, broken images or misleading model links.
6. Confirm preview access restrictions and noindex behaviour; preview noindex is not an access-control mechanism.
7. Obtain explicit owner approval before changing the guide to published or merging/deploying.

## 7. Next action
Continue with the next highest-readiness existing draft only after this page's material availability risks are resolved or explicitly documented. Keep all work on `launch/page-pipeline-parallel-20261209`; research phrase work remains isolated on `research/buyer-intent-1000-batch-01`.


## 8. Follow-up retailer availability review — 9 December 2026

A second pass was completed after the initial audit. This changes the evidence picture: each of the four models now has at least one UK retailer page displaying a purchase/in-stock state in the retrieved page snapshot. This is a retailer-page observation, **not a guarantee that stock remains available at checkout**, and no order was placed.

### Singer M2105
- Singer UK's regional product page still indicates that direct online purchase is unavailable.
- Tysew's product page displayed **Availability: In Stock**, with SKU 301 and a model-specific accessory list: https://tysew.co.uk/singer-m2105-sewing-machine
- Specialist Crafts displayed **In Stock** and an Add to Basket control: https://www.specialistcrafts.co.uk/singer-m2105
- Neither retailer's status as an authorised Singer dealer was established in this review. Keep the direct Singer caveat, but no longer describe all UK retailer availability as unconfirmed. Before publication, verify seller identity, model/SKU match, warranty route, delivery/returns and bundle at checkout.

### Brother Innov-is A16
- A61 Woodseats Sewing Machines displayed **In stock**, a £365 listing, a stated three-year warranty and its own box-contents list: https://woodseatssewingmachinesshop.co.uk/products/brother-innov-is-a16-sewing-machine
- Sewing Machines Direct displayed an **In Stock** Brother Innov-Is A16 listing labelled as a free carry-case bundle: https://www.sewingmachines.co.uk/browse-machines/sewing-machines/?built_in_stitches=2719&lock_stitch_facility=4284&variable_speed_control=4279
- These listings establish retailer-specific offers only. Do not merge their accessories, warranty, or bundle claims into one universal A16 package.

### Janome Sewist 725S
- Direct Sewing Machines displayed **Only 6 left in stock**, its own included-accessory list, a two-year manufacturer guarantee and free mainland UK delivery: https://www.direct-sewingmachines.co.uk/product-page/sewist-725s-janome-sewing-machine
- World of Sewing displayed **Availability: In stock** and an add-to-basket control: https://worldofsewing.com/machines/sewing-machines/janome/janome-sewist-725s/
- Fabric Mouse still showed pre-order wording and a supplier allocation note; this is a conflicting seller-specific status, not proof that the model is unavailable market-wide.
- Do not copy accessory contents across retailers. The Janome manufacturer's Category B accessory classification is not a guarantee that all Category B feet are included.

### Brother Innov-is A65
- Sewing Machine World's listing provides an add-to-basket control and states that the model is in stock in its King's Lynn showroom, with free UK mainland delivery on new machines, approved warranty-agent support and 14-day cancellation for online/phone orders: https://www.sewingmachineworld.co.uk/products/brother-innov-is-a65
- Sewing Direct also displayed an in-stock A65 offer with a free quilt-kit promotion: https://sewingdirect.co.uk/product/brother-innov-is-a65-sewing-machine/
- Treat promotions, stock, bundle contents and warranty as seller-specific.

## 9. Template QA corrections found during source review
Two source-level issues were corrected on the page branch:
1. The product card rendered the same Amazon marketplace search links twice: once near the top and again in the affiliate section. The upper duplicate block was removed; the single lower affiliate block remains.
2. The ItemList structured data declared `ItemListOrderAscending`, which could imply a ranked order even though this is an unordered decision comparison. It now declares `ItemListUnordered`.

These are source edits only. No rendered-browser verification has yet been performed, so the UI and JSON-LD output still require build/render inspection.

## 10. Current QA truth after this follow-up
- Confirmed in retrieved retailer page snapshots: each model has at least one seller listing displaying an in-stock or purchase-ready state.
- Not confirmed: stock at checkout, exact current delivery date, all seller authorisations, identical bundles, or a successful transaction.
- JSON catalogue was parsed again before updating the four availability notes.
- Template source was edited to remove duplicate marketplace links and remove implied ranking from ItemList schema.
- Still not run: Astro check/build, smoke, accessibility, browser/mobile/desktop rendering, image rights audit, sitemap/robots/noindex/canonical/distribution checks, and complete location-specific SERP capture.
- The guide remains draft and not owner-approved. No production or deployment action occurred.

## 11. Updated next action
Perform a controlled project-runtime validation of the edited template and guide, including a rendered-page check of the single affiliate-link block and unordered JSON-LD. Then complete the remaining seller/model/bundle and SERP gates. Keep the guide as draft until owner approval.


## 12. Static verification after follow-up edits
A programmatic read-back from the page branch was parsed and checked after the three content/template commits:
- 32 guide records and 125 product records remain.
- 25 guides remain published + editorially approved; 7 remain drafts.
- Sewing Machines remains draft, with the same four model records and non-approved editorial status.
- All four availability notes carry the 9 December 2026 review marker.
- At the time of this first read-back, the upper CTA had been removed; the owner subsequently clarified that both upper and lower CTA placements are intentional. The upper block has since been restored.
- Current expected template state after the restoration: one upper CTA group (`early-product-actions`), one lower CTA group, four marketplace URL render expressions per product (UK + US at each placement), and `ItemListUnordered`.
- Targeted source assertions against the restored template passed. This is not a substitute for Astro compilation, generated HTML, browser QA or the project-native validation report.

## 13. Conversion-placement decision correction — 9 December 2026
The earlier removal of the upper marketplace CTA block was reversed after reviewing the original conversion rationale with the project owner. The two CTA placements are intentional, not accidental duplication:
- Early CTA: gives visitors a purchase/search route before they have to read the full guide, reducing the chance they leave without reaching a buying action.
- Lower CTA: provides a second purchase/search route after the visitor has reviewed specifications and comparison context.
Both placements are retained. Do not remove either placement as a cleanup or deduplication task. They are separate conversion touchpoints in the intended page journey. The product-card explanatory note must continue to clarify that Amazon links are marketplace search links, not verified direct product listings.

## 14. Early CTA placement refinement — 9 December 2026
After restoring the upper CTA, a source-position review found it was initially adjacent to the lower CTA near the end of each product card. That would not deliver the owner's stated early-access purpose. The upper CTA has therefore been moved directly below each product heading, before the product image, advantages/limitations and detailed availability/source notes. The lower CTA remains after the explanatory marketplace-search note at the end of the product details. This establishes two genuinely separate touchpoints in the reading journey.

## 15. Source QA checkpoint and remaining gates — 9 December 2026
The restored CTA placement has passed targeted source-order checks: early CTA directly after product heading and before product image/details; lower CTA after marketplace-search clarification. Both US/UK marketplace destinations are represented at each placement and retain sponsored/nofollow attributes. Preview layout source retains noindex/nofollow and mobile CSS expands buttons to full width.
This is source inspection only. Astro compilation, generated markup, smoke, accessibility, responsive browser rendering and distribution checks remain unrun because a local isolated checkout could not be obtained in this runtime (GitHub DNS/network unavailable), and no GitHub Actions push run exists for the current head. Do not mark the page QA-passed or publication-ready. The guide remains draft.
