# SmartPickHub — Production Launch & Catalogue Handoff
**Checkpoint:** 22 December 2026  
**Purpose:** Preserve the verified production state and the exact next work after the first production release. This is a documentation-only handoff. It does not approve or publish draft guides.

## 1. Current production state — verified
- Repository: https://github.com/ralabsi95-spec/smartpickhub
- Production branch: `main`
- Production URL: https://smartpickhub.pages.dev/
- Release merge commit: `ca918b552e621241439ccb89114d0c21073b86dc` (short SHA `ca918b5`).
- PR #44 was merged; it delivered the site launch catalogue/template changes.
- PR #45 was merged; it corrected audit-report handling so axe/Lighthouse checks deferred on ordinary push events are not falsely treated as failed. Core build/catalogue/smoke checks remain required.
- GitHub/Cloudflare checks on the production merge commit were confirmed successful in the latest deployment check.
- Owner supplied a screenshot of the live production homepage at `smartpickhub.pages.dev` and a screenshot of `/guides/`. The homepage renders; the guide library visibly reports **25 guides available**.
- Do not repeat the already-passed release build/audit workflows unless source inputs change or an actual live defect is found.

## 2. Catalogue counts — important distinction
Current `src/data/products.json` on `main` contains:
- **37 guide records** in total.
- **146 product records** in total.
- **25 guides / 100 products** meet both production publication conditions:
  - `publicationStatus === "published"`
  - `editorialStatus === "Approved for publication"`
- **12 guides / 46 products** remain drafts and are deliberately excluded from production guide listings, generated guide routes and production sitemap.

The 25-guide count shown on the live website is therefore consistent with the current publication filter. It is not evidence that the 12 draft records were lost.

## 3. Draft backlog — do not publish automatically
The following 12 guides remain draft. Preserve their current status until their listed pending checks and owner approval are completed.

| # | Guide slug | Products | Current editorial note / remaining gate |
|---:|---|---:|---|
| 1 | `sewing-machines-uk-buying-guide` | 4 | Content expanded; lean QA and owner approval pending |
| 2 | `garment-steamers-uk-buying-guide` | 3 | Content expanded; lean QA and owner approval pending |
| 3 | `electric-shavers-uk-buying-guide` | 4 | Content expanded; lean QA and owner approval pending |
| 4 | `car-battery-chargers-uk-buying-guide` | 3 | Full validation, retailer checks and owner approval pending |
| 5 | `tyre-inflators-uk-buying-guide` | 4 | Query-specific SERP/Amazon checks, technical QA and owner approval pending; exact-model sources and dated availability reviewed 9 Dec 2026 |
| 6 | `travel-backpacks-uk-buying-guide` | 4 | Content expanded; lean QA and owner approval pending |
| 7 | `cabin-luggage-uk-airline-size-buying-guide` | 3 | Content expanded; lean QA and owner approval pending |
| 8 | `dehumidifiers-uk-buying-guide` | 5 | Final SERP/Amazon destination checks, technical QA and owner approval pending; manufacturer specs reviewed 13 Dec 2026 |
| 9 | `heated-clothes-airers-uk-buying-guide` | 4 | Exact marketplace destination checks, technical QA and owner approval pending; manufacturer specs reviewed 13 Dec 2026 |
| 10 | `water-flossers-uk-buying-guide` | 4 | Content expanded; lean QA and owner approval pending; UK identifiers present for 4/4, US identifiers 0/4 |
| 11 | `portable-air-conditioners-uk-buying-guide` | 4 | Exact UK SKU/bundle checks, marketplace destination review, technical QA and owner approval pending; manufacturer specs reviewed 15 Dec 2026; UK identifiers 4/4, US 0/4 |
| 12 | `food-dehydrators-uk-buying-guide` | 4 | Exact SKU/plug and retailer destination checks, technical QA and owner approval pending; manufacturer/UK supplier specs reviewed 15 Dec 2026; UK identifiers 4/4, US 0/4 |

Totals across drafts: 46 products. All 46 have UK identifier/search-phrase fields in the current data. 34/46 have US identifier/search-phrase fields; the remaining 12 are UK-only. This is consistent with the approved UK-first strategy; US parity is not a publication requirement.

## 4. Amazon affiliate implementation — verified in source, not live-click audited
- Affiliate URL builder: `src/config/affiliate.ts`.
- Amazon UK tracking ID: `smartpickhubu-21`.
- Amazon US tracking ID: `smartpickh0bc-20`.
- Product page template: `src/pages/guides/[slug].astro`.
- Product card component: `src/components/ProductCard.astro`.
- For the 100 products in the 25 currently published guides, source data contains UK and US identifier fields for **100/100** products.
- The identifiers are model/product search phrases, not ASINs. The helper creates Amazon marketplace search URLs for phrases and direct `/dp/{ASIN}` URLs only when a verified 10-character ASIN is supplied.
- The page renders separate labelled Amazon US and Amazon UK links where identifiers exist, marks them `rel="sponsored nofollow noopener"`, and labels affiliate links as paid links.
- Therefore, the current evidence confirms affiliate links are implemented in source/data for all 100 published products. It does **not** confirm that every Amazon search result is currently available, the exact listing matches, or that a user click/conversion has been tested. Do not describe search links as direct product links.
- No prices, ratings, stock, reviews or hands-on testing claims should be invented. Keep tracking IDs unchanged.

## 5. Page template capabilities — source inspection
The guide template includes:
- Breadcrumbs and guide introduction/summary.
- Quick comparison table.
- Buying checklist and optional decision sections.
- Product detail sections with best-for, verdict, pros/cons, manufacturer source and availability note where provided.
- Separate Amazon marketplace search links where identifiers exist.
- Optional product image only when image review status is approved.
- Article, BreadcrumbList and ItemList structured data.
- Canonical metadata via the shared layout.

This is a source-level template inspection, not a claim that every individual guide has every optional field or image. Product images are not a launch prerequisite; do not add unlicensed images.

## 6. Why the site shows 25, not 37
Both `src/pages/guides/index.astro` and `src/pages/guides/[slug].astro` filter production output to records with the two approved publication fields. Preview builds can show drafts for review, but production must not show drafts.
The live screenshot showing 25 guides is expected. Do not remove this safety filter merely to make the count display 37.

## 7. Decisions and guardrails
- Owner's current direction: proceed toward full public launch and then improve the site, without returning to repeated broad QA cycles.
- Preserve the current visual design and existing approved 25 guides / 100 products.
- Do not modify production content, publish drafts, or change settings without the required owner approval.
- Do not re-import existing products.
- Do not invent ASINs or turn search phrases into direct product URLs.
- Do not change Amazon tracking IDs.
- Keep Cloudflare Pages as the hosting target; do not reintroduce legacy InfinityFree/WordPress.
- Research branch is separate; do not merge unrelated research work into production.
- Do not change the guide publication filter to expose drafts.
- Keep preview noindex and crawl-disallowed.
- No code, catalogue, styling, affiliate, Cloudflare or production change was made in this documentation checkpoint.

## 8. Next work — execute in this order
1. Work through the 12 draft guides in the table above. Reuse existing research; do not repeat research that is already documented.
2. Complete only the missing targeted checks per guide: model/variant and UK plug/voltage/battery compatibility where material; manufacturer source; UK Amazon search destination relevance; US destination only where supplied; query-specific SERP checks where explicitly pending.
3. Run a lean, targeted editorial/technical review for each changed guide, not a full site-wide audit. Check that all products have a useful UK marketplace destination and the page content is coherent and evidence-proportionate.
4. Present the completed draft set for owner approval. Do not mark `published` or `Approved for publication` before the approval gate is met.
5. After approved status changes, deploy through the established branch/PR workflow; verify the resulting public guide count and sitemap once. Expected final target after all 12 are approved: **37 guides / 146 products**.
6. Then move to post-launch improvements: GSC indexing/coverage, analytics, internal links, conversion measurement and Pinterest distribution. Avoid repetitive indexing requests and do not conflate site clicks with Amazon reports.
7. Consider a .com domain only after the current production domain is stable and measurable.

## 9. Session log — 22 December 2026
- Reviewed: production source data, guide listing and dynamic guide route filters, product template, ProductCard component and affiliate URL helper.
- Confirmed: 37 guide records / 146 products in data; 25 published / 100 products; 12 draft / 46 products.
- Confirmed: all 100 published product records have both UK and US identifier fields; all 46 draft products have UK identifiers, and 34 have US identifiers.
- Confirmed: affiliate links are search destinations for non-ASIN phrases, using the configured marketplace tracking IDs.
- Owner screenshot confirms the live guide library shows 25 guides available.
- Executed: documentation handoff only on an isolated branch; no production or catalogue changes.
- Not executed: no draft guide approved or published; no Amazon listing live-click verification; no new QA workflow; no Cloudflare settings change.
- Next: targeted completion and owner approval of the 12 draft guides / 46 products, then publish in one controlled release.


## 10. Session log — 22 December 2026 (targeted sewing-machines update)
- Verified PR #46 is merged into `main`; merge commit: `522605dcfd0f758250d4b71a6c12b3a87e166b2a`. The PR changed only this handoff document and did not publish content.
- Inspected `src/data/products.json`, `src/config/affiliate.ts`, `src/pages/guides/[slug].astro`, and `src/components/ProductCard.astro` on `main`.
- Reconfirmed catalogue counts: 37 guides / 146 products total; 25 approved+published / 100 products live; 12 drafts / 46 products held back.
- Targeted the first backlog guide: `sewing-machines-uk-buying-guide` (4 products). Reused its existing manufacturer research and model shortlist; no product records were re-imported.
- Rechecked manufacturer specifications for Singer M2105, Brother Innov-is A16, Janome Sewist 725S and Brother Innov-is A65. Rechecked UK retailer evidence and Amazon UK search-result relevance for all four model phrases. Amazon search-result evidence showed matching model-family search results for the four terms; this is not a guarantee of listing availability, seller quality or direct product linking.
- Identified and documented the Singer direct-stock distinction (Singer UK page unavailable while some retailers list the model) and the Janome retailer specification discrepancy (official Janome UK says 25 stitches; some retailer copy says 23). Manufacturer figure retained.
- Executed: updated only the availability-check notes, the guide's `updatedAt` and its `editorialStatus` in `src/data/products.json` on `main`. Commit: `29b5d97e20e66eaa1a687142c102554e27a68e65`.
- Not executed: no `publicationStatus` change; no change to `editorialStatus` to Approved; no draft publication; no change to the 25 approved live guides; no website styling, affiliate settings, tracking ID, build configuration, Cloudflare settings or production publication filter change.
- Important: the commit to `main` updates the content-data file, but no separate production deployment has been initiated or independently confirmed in this session. The guide remains draft, so production should continue to expose only the existing 25 approved guides.
- Remaining guide checks: targeted technical page review and owner approval. The existing product search phrases and affiliate links were retained. No ASINs or direct Amazon product links were created.
- Next: work on the second remaining guide, `garment-steamers-uk-buying-guide`, reusing the saved research and checking only the outstanding retailer/destination details; keep it draft pending owner approval.


## 11. Session log — 22 December 2026 (targeted garment-steamers update)
- Re-read the canonical handoff and current `src/data/products.json` on `main` before continuing. Second backlog guide: `garment-steamers-uk-buying-guide` (3 existing products).
- Reused the previously recorded manufacturer and UK retailer research for Philips STH5030/20, Tefal AeroSteam DT9814G0 and Morphy Richards VIBE 361002; no broad re-research and no product re-import.
- Targeted Amazon UK destination checks: exact Philips STH5030/20 result found; a different Philips STH5030/80 variant also appeared and must not be substituted. Morphy Richards VIBE search result snippet identifies 361002 but is a search page, not a verified direct product URL. Tefal search returned AeroSteam family/category and DT9610G0 results but no confirmed exact DT9814G0 listing.
- Targeted Amazon US checks: Philips STH5030 family result appeared without a confirmed /20 suffix; no exact Tefal DT9814G0 or Morphy Richards 361002 match. US phrases retained as search terms only; no regional voltage/variant equivalence assumed.
- Executed: updated only the three products' dated marketplace/availability notes, the guide's buying-checklist date note, `updatedAt`, and `editorialStatus` in `src/data/products.json`. Commit: `97b63adb6e3514507cc0e5301921d3dd5291e070`.
- Not executed: no publication status or approval change; no direct ASIN URLs added; no change to product count, affiliate tracking, templates, filters, hosting settings or live content. The guide remains draft and requires lean technical review and owner approval.
- Current catalogue totals remain 37 guide records / 146 products; 25 approved+published / 100 live; 12 drafts / 46 products.
- Next guide: `electric-shavers-uk-buying-guide` (4 products). Reuse existing research and target only pending Amazon UK destination / model-variant checks; keep draft pending approval.


## 12. Session log — 22 December 2026 (targeted electric-shavers update)
- Re-read the handoff and current catalogue before work. Third backlog guide: `electric-shavers-uk-buying-guide` (4 existing products).
- Reused manufacturer specifications, replacement-head compatibility notes and UK retailer checks already recorded for Braun Series 5 52-N1200s, Braun Series 7 72-G7200cc, Braun Series 9 PRO+ 9610s and Philips i9000 X9000/30. No products re-imported and no broad repeat research.
- Targeted Amazon UK checks: exact 52-N1200S result found; 72-G7200cc exact match not found (nearby Series 7 suffixes/bundles differ); 9610SI appeared but is not an exact 9610s suffix match; Philips results included X9000/10 and X9002/30 but not exact X9000/30. These variants must not be substituted.
- Targeted Amazon US checks: no confirmed exact match for any of the four UK model codes; results showed other Series 5/7/9 model codes or Philips regional variants. Search phrases retained; no direct ASIN links or cross-region equivalence added.
- Executed: updated only the four products' dated marketplace/availability notes, guide `updatedAt` and `editorialStatus` in `src/data/products.json`. Commit: `b7d2b4100227c015a4e28a9c12327e08f61c4362`.
- Not executed: no approval/publication changes; no product/model substitutions; no changes to replacement-part claims, affiliate tracking, templates, filters, hosting or published content. The guide remains draft pending lean technical review and owner approval.
- Previous session's garment-steamer update: catalogue commit `97b63adb6e3514507cc0e5301921d3dd5291e070`; handoff update `d14365ebbdfbd592f6fb8b0ee47c7836e5acfaf4`.
- Current catalogue totals remain 37 guide records / 146 products; 25 approved+published / 100 live; 12 drafts / 46 products.
- Next guide: `car-battery-chargers-uk-buying-guide` (3 products). Reuse saved research; targeted checks must include UK plug/voltage and battery chemistry/vehicle compatibility where material. Keep draft pending owner approval.


## 13. Session log — 22 December 2026 (targeted car-battery-chargers update)
- Re-read the canonical handoff and catalogue before continuing. Fourth backlog guide: `car-battery-chargers-uk-buying-guide` (3 existing products).
- Reused prior manufacturer and retailer research for CTEK MXS 5.0 POWER KIT UK item 40-698, CTEK CT5 START/STOP UK item 40-106 and Ring SMARTCHARGE 6 RSC906. No product re-import and no broad repeat research.
- Targeted Amazon UK checks: CTEK MXS 5.0 standard charger result found, but not the exact UK Power Kit 40-698 bundle; CTEK 40-106 CT5 Start/Stop exact model result found; Ring SMARTCHARGE 6A result snippet identifies RSC906, though the displayed title does not verify all regional suffix/accessory details.
- Targeted Amazon US checks: no exact match for any UK item code. MXS results were North American 40-206 / 100–120V variants; CT5 results were other models/accessories; Ring RSC906 exact product result not found. Do not substitute these regional variants or assume plug/voltage equivalence.
- Executed: updated only the three products' dated marketplace/availability notes, guide `updatedAt` and `editorialStatus` in `src/data/products.json`. Commit: `2bbcca44262181fa041653c7c58f5ac421f2320f`.
- Not executed: no approval/publication changes; no battery compatibility claims changed; no direct ASIN links added; no changes to affiliate settings, templates, filters, hosting or live content. The guide remains draft pending lean technical review and owner approval.
- Previous electric-shaver catalogue update: `b7d2b4100227c015a4e28a9c12327e08f61c4362`; handoff update: `dee4394e0580642a2a3bd068c9a6aa2e146cb785`.
- Current catalogue totals remain 37 guide records / 146 products; 25 approved+published / 100 live; 12 drafts / 46 products.
- Next guide: `tyre-inflators-uk-buying-guide` (4 products). Reuse existing exact-model research; targeted checks should focus on UK plug/voltage, PSI/bar ranges, inflator power source and vehicle compatibility. Keep draft pending owner approval.


## 14. Session log — 22 December 2026 (targeted tyre-inflators update)
- Re-read the canonical handoff and current src/data/products.json on main before work. Fifth backlog guide: tyre-inflators-uk-buying-guide (4 existing products).
- Reused the existing manufacturer/model research for Ring RTC1600, Ring RTC4000, Ring RTI130 and Halfords SKU 514374. No broad re-research and no product re-import.
- Existing technical guidance was retained: RTC1600's 150 PSI figure is for bicycle use, not a car-tyre rating; RTC4000 and RTI130 have model-specific 15-minute operation / 15-minute cooling instructions; do not transfer those limits to RTC1600 or Halfords 514374. Vehicle cold-pressure recommendations must come from the vehicle placard/handbook, and 12V socket current/fuse compatibility matters for corded models.
- Targeted Amazon UK checks: RTC1600 returned a TYREINFLATE GO 10 page whose snippet identifies RTC1600; RTC4000 returned a TYREINFLATE GO 4 page whose snippet explicitly references RTC4000; RTI130 returned the ULTRAINFLATE 30 page and a separate snippet associating RTI130 with that model. These are relevant marketplace destinations, but exact package contents and current seller/stock status still require checking on the live listing.
- Amazon UK did not return a matching Halfords 514374 listing. Unrelated/other-brand results were not substituted; the existing retailer source and search phrase were retained.
- Query-specific SERP review surfaced current UK comparison pages and a Which? review page, confirming an active search landscape. No competitor claims or rankings were copied into the guide.
- Executed: updated only the four products' dated marketplace availability notes, the guide's updatedAt and editorialStatus in src/data/products.json. Catalogue commit: e862dffea366e80aedb637bdbb3e73062e61783e.
- Not executed: no direct ASIN field or invented product URL was added; no product/model substitution; no publication or approval status change; no changes to the live 25 guides, affiliate tracking IDs, templates, filters, Cloudflare settings or production deployment.
- The guide remains draft and still requires a lean technical page review and owner approval. Catalogue totals remain 37 guides / 146 products; 25 approved+published / 100 products live; 12 drafts / 46 products held back.
- Next guide: travel-backpacks-uk-buying-guide (4 products). Reuse its existing research and check only outstanding model/retailer/Amazon UK destination details; keep draft pending owner approval.


## 15. Session log — 22 December 2026 (targeted travel-backpacks update)
- Re-read the canonical handoff and current products.json before starting the sixth backlog guide: travel-backpacks-uk-buying-guide (4 existing products).
- Reused existing manufacturer research and the dated airline-policy snapshot (7 December 2026) for CabinZero Classic 36L, Osprey Farpoint 40, Thule Landmark 40L and Patagonia Black Hole Mini MLC 30L. No broad re-research or product re-import.
- Targeted Amazon UK checks: CabinZero returned two 36L product pages with matching 45 × 31 × 20 cm snippets; Osprey returned Farpoint 40 listings but some snippets show older/different dimensions and weights from the current Osprey UK S26 data, so no exact current S26 equivalence was assumed; Thule Landmark 40L TLPM240 / 3205311 exact destination was not found; Patagonia returned a Black Hole Mini MLC 30L family page but did not confirm exact style 49266. No model or variant substitutions were made.
- Executed: updated only four dated marketplace availability notes, guide updatedAt and editorialStatus in src/data/products.json. Catalogue commit: e0bd986e371655bcfaa3204bfc0a1a2933789b04.
- Not executed: no direct ASINs or direct product URLs were added to identifier fields; no airline-policy claims were refreshed or changed; no publication/approval changes; no changes to live guides, affiliate IDs, templates, filters, hosting or production deployment.
- Guide remains draft pending lean technical review and owner approval. Totals remain 37 guide records / 146 products; 25 approved+published / 100 products live; 12 drafts / 46 products held back.
- Previous guide, tyre-inflators-uk-buying-guide, targeted update saved in catalogue commit e862dffea366e80aedb637bdbb3e73062e61783e and handoff commit 5565411d3cd0da7e99e663b03b594369b32f201f.
- Next guide: cabin-luggage-uk-airline-size-buying-guide (3 products). Reuse existing research; check only exact dimensions/variants and UK Amazon destination relevance. Keep draft pending owner approval.


## 16. Session log — 22 December 2026 (targeted cabin-luggage update)
- Re-read the canonical handoff and current products.json on main before starting cabin-luggage-uk-airline-size-buying-guide (3 existing products).
- Reused existing manufacturer specifications and dated airline policy research (7 December 2026) for Samsonite C-Lite 55cm SKU 159481-1041, Samsonite Proxis 55cm Slim SKU 159484-1041 and American Tourister SoundBox 55cm SKU 88472-1027. No broad repeat research and no product re-import.
- Targeted Amazon UK checks: neither exact Samsonite SKU produced a matching exact-model page; other Samsonite families/sizes were not substituted. American Tourister SoundBox 55cm pages were found with snippets matching 55 × 40 × 20/23 cm, 35.5/41L and 2.6kg, but exact SKU 88472-1027 and colour/edition were not confirmed. Treat as model-family destination pending live-listing check, not an exact-variant guarantee.
- Executed: updated only three dated marketplace availability notes, guide updatedAt and editorialStatus in src/data/products.json. Catalogue commit: 84b0d7cc9c8dbc620066070bfbae0d5c1029ee12.
- Not executed: no exact ASINs were added to identifier fields; no product variant substitution; no airline-policy refresh; no publication/approval changes; no changes to live guides, affiliate settings, templates, filters, hosting or production deployment.
- Guide remains draft pending lean technical review and owner approval. Totals remain 37 guide records / 146 products; 25 approved+published / 100 products live; 12 drafts / 46 products held back.
- Next guide: carry-on-suitcases-uk-buying-guide (4 products). Reuse existing research; targeted checks should focus on exact model/size/expandable variants and Amazon UK destination relevance. Keep draft pending owner approval.


## 17. Session log — 22 December 2026 (targeted dehumidifiers update)
- Re-read the canonical handoff and current `src/data/products.json` on `main` before work. The current draft inventory confirms 12 draft guides / 46 products. The ordered backlog table identifies `dehumidifiers-uk-buying-guide` as the eighth draft guide (5 products); a previous session-log line had named `carry-on-suitcases-uk-buying-guide`, which is not present in the current 12-guide draft inventory. Followed the canonical draft inventory/table rather than creating or modifying an unlisted guide.
- Reused the existing manufacturer research and specifications for MeacoDry Arete Two 12L, MeacoDry Arete Two 20L, MeacoDry Arete Two 25L, Meaco DD8L Pro and EcoAir DD1 Simple MK3. No broad re-research and no product re-import.
- Targeted Amazon UK checks on 22 December 2026:
  - MeacoDry Arete Two 12L: matching product page returned; ASIN B0CTKPZ5FJ.
  - MeacoDry Arete Two 20L: matching product page returned; ASIN B0CTKK5WHR. Older Arete One and other capacity results were not substituted.
  - MeacoDry Arete Two 25L: matching product page returned; ASIN B0CTKS4TGW. Older Meaco 25L models and other capacities were not substituted.
  - Meaco DD8L Pro: matching product page returned; ASIN B0FB9LMWST. Older DD8L / Zambezi / Junior models were excluded as different models.
  - EcoAir DD1 Simple MK3: matching Blue MK3 model-family page returned; ASIN B00474K8SY. Search results also referenced Pink MK3, but exact colour/edition and seller package were not fully confirmed. DD1 Classic and DD1 Mini were excluded.
- Executed: added dated `availabilityNote` fields for the five existing products, updated the guide's `updatedAt` and `editorialStatus` in `src/data/products.json`. Catalogue commit: `d90e52a66e23b2696df94e929db62b50b73a0db4`.
- No ASIN was inserted into the product identifier fields and no direct affiliate URL was created. Existing UK/US search phrases and affiliate-link implementation were retained. Search-result presence is not a guarantee of current stock, price, seller quality or exact package contents.
- Not executed: no publication or approval status change; no product substitution; no changes to the published 25 guides / 100 products, affiliate tracking IDs, templates, publication filters, Cloudflare settings or production deployment.
- The guide remains draft pending lean technical QA and owner approval. Catalogue totals remain 37 guide records / 146 products; 25 approved+published / 100 products live; 12 drafts / 46 products held back.
- Next guide by the current canonical draft inventory: `heated-clothes-airers-uk-buying-guide` (4 products). Reuse existing manufacturer research and check only outstanding exact model/variant and UK Amazon destination details; keep draft pending owner approval.


## 18. Session log — 22 December 2026 (targeted heated-clothes-airers update)
- Re-read current catalogue data on `main` and continued with the next draft in the canonical inventory: `heated-clothes-airers-uk-buying-guide` (4 existing products).
- Reused the existing manufacturer specifications and product shortlist for Lakeland Dry:Soon Deluxe 3-Tier (model 24909), Lakeland Dry:Soon Mini 3-Tier, Minky sureDRI 4-Tier with Cover (SKU IH89294101), and JML DriBUDDi Compact (A002318). No broad repeat research and no product re-import.
- Targeted Amazon UK checks on 22 December 2026:
  - Lakeland Dry:Soon Deluxe 3-Tier: matching listing returned; snippet identifies model 24909 and 300W / 21m / 15kg (ASIN B016Q6NOCC). A separate accessories bundle appeared; bundle contents must be checked at checkout.
  - Lakeland Dry:Soon Mini 3-Tier: matching Mini listing returned with 13m / 15kg model-family details (ASIN B07B3RPVPL). A cover-only listing and search page also appeared; do not confuse accessories with the airer.
  - Minky sureDRI 4-Tier with Cover: no confirmed exact SKU IH89294101 listing found. Unrelated/older Minky airers and a heated hanger result were not substituted.
  - JML DriBUDDi Compact: matching listing returned with product code A002318 (ASIN B0DFR3L3MG).
- Executed: added dated `availabilityNote` fields for the four existing products, updated guide `updatedAt` and `editorialStatus` in `src/data/products.json`. Catalogue commit: `fdde9ee30ad9966d2711274a317d9e402a465702`.
- No ASIN was inserted into product identifier fields and no direct affiliate URL was created. Existing UK/US search phrases and affiliate implementation were retained. Search-result presence does not guarantee current stock, seller quality, exact package contents or price.
- Not executed: no publication/approval status change; no substitutions; no changes to the published 25 guides / 100 products, affiliate tracking IDs, templates, publication filters, Cloudflare settings or production deployment.
- The guide remains draft pending lean technical QA and owner approval. Catalogue totals remain 37 guide records / 146 products; 25 approved+published / 100 products live; 12 drafts / 46 products held back.
- Next guide by the canonical backlog: `water-flossers-uk-buying-guide` (4 products). Reuse the existing content and UK identifiers; check targeted Amazon UK destination relevance only. Keep draft pending owner approval.


## 19. Session log — 22 December 2026 (targeted water-flossers update)
- Re-read the current draft record on `main` and continued with `water-flossers-uk-buying-guide` (4 existing products), reusing its manufacturer and UK retailer research. No broad re-research or product re-import.
- Targeted Amazon UK checks on 22 December 2026:
  - Waterpik Ultra Professional WP-660UK: a listing URL titled for WP-660UK returned (ASIN B01N34KSKC), but the search snippet was sparse. Model match is provisional; verify exact bundle, UK plug and tip count on the live listing.
  - Waterpik Cordless Advanced WP-560UK: matching title explicitly identifies WP-560UK (ASIN B071HZV1H7). Other models and a travel case were not substituted.
  - Philips Sonicare Cordless Power Flosser 3000 HX3826/31: no exact Amazon UK result. HX3806/33 appeared but is a different model/version and was not substituted.
  - Panasonic Series 800 EW-DJ86-K511: matching title and 200ml / USB-C / two-nozzle details returned (ASIN B0D2D9P6N8).
- Executed: added dated `availabilityNote` fields for the four existing products and updated guide `updatedAt` / `editorialStatus` in `src/data/products.json`. Catalogue commit: `2fa26c7ad1f65f039f5e08f9ae23bb92a359492c`.
- No ASIN was inserted into product identifier fields and no direct affiliate URL was created. Existing UK search phrases and the existing absence of US identifiers (0/4) were retained; this remains consistent with the UK-first strategy.
- Not executed: no publication/approval status change; no substitutions; no changes to the published 25 guides / 100 products, affiliate IDs, templates, publication filters, Cloudflare settings or production deployment.
- The guide remains draft pending lean technical QA and owner approval. Catalogue totals remain 37 guide records / 146 products; 25 approved+published / 100 products live; 12 drafts / 46 products held back.
- Next guide by the canonical backlog: `portable-air-conditioners-uk-buying-guide` (4 products). Reuse manufacturer research already recorded and check only exact UK SKU/bundle and marketplace destination details; keep draft pending owner approval.


## 20. Session log — 22 December 2026 (targeted portable-air-conditioners update)
- Continued directly from the documented next task, `portable-air-conditioners-uk-buying-guide` (4 existing products), after confirming the current handoff and catalogue on `main`. Reused all recorded manufacturer specifications; no broad re-research or product re-import.
- Targeted Amazon UK checks:
  - MeacoCool MC Series Pro 9000 CH: listing title explicitly identifies 9000 CH (ASIN B0D3HYD5DK); exact kit/suffix/package still needs live listing confirmation.
  - MeacoCool MC Series Pro 10000 CH: a 10,000 Pro listing appeared (ASIN B0D3HW2GD2), but CH heating variant was not established. Kept as unconfirmed; no claim of exact CH match.
  - Meaco Cirro+ 14000: matching Meaco Cirro+ 14000 inverter listing appeared (ASIN B0H3PJ8VRC); exact cooling-only/heater variant and bundle still need confirmation.
  - De'Longhi PACEX130ECOREALFEEL: no exact Amazon UK result; no other Pinguino model substituted.
- Executed: wrote dated `availabilityNote` fields for the four existing products and updated guide `updatedAt` / `editorialStatus` in `src/data/products.json`. Catalogue commit: `7f98fdabd50c8415fbcbf36f2408e5b99560eeb5`.
- No ASIN inserted into product identifier fields; no direct affiliate URL created. Existing UK search phrases, manufacturer source notes and affiliate implementation retained.
- Not executed: no publication or approval status change; no product substitutions; no edits to the published 25 guides / 100 products, tracking IDs, templates, publication filters, Cloudflare settings or production deployment.
- Guide remains draft pending lean technical QA and owner approval. Totals remain 37 guide records / 146 products; 25 approved+published / 100 live; 12 drafts / 46 held back.
- Next task: re-read the current draft inventory and continue with the next not-yet-reviewed guide only. Avoid repeating the completed targeted checks above.


## 21. Session log — 22 December 2026 (targeted food-dehydrators update)
- Continued with the only remaining draft guide not yet updated in the current inventory: `food-dehydrators-uk-buying-guide` (4 existing products). Reused the existing manufacturer/manual and UK distributor research; no broad re-research or product re-import.
- Targeted Amazon UK checks:
  - Klarstein Fruit Jerky Plus 6: a six-shelf 420–500W family listing appeared (ASIN B075WW9MS8), but exact product code 10031935 and UK package/plug were not confirmed.
  - Cooks Professional K208: no confirmed exact listing.
  - Andrew James 6 stackable trays: matching family listing appeared (ASIN B08QCX115N); an older 6-tray listing also appeared (ASIN B00FF97SJ2). Revision, wattage and package equivalence not assumed.
  - Excalibur 4926T 230V: no confirmed exact listing; no other brand/model substituted.
- Executed: added dated `availabilityNote` fields to the four existing products and updated guide `updatedAt` / `editorialStatus` in `src/data/products.json`. Catalogue commit: `dd4469bb8a68e5df9730827313a3f93268adaddf`.
- No ASIN inserted into product identifier fields and no direct affiliate URL created. Existing UK search phrases and source records retained.
- Not executed: no publication/approval status change; no product substitutions; no changes to the published 25 guides / 100 products, tracking IDs, templates, publication filters, Cloudflare settings or production deployment.
- Guide remains draft pending lean technical QA and owner approval. Totals remain 37 guide records / 146 products; 25 approved+published / 100 live; 12 drafts / 46 held back.
- The current 12-draft inventory now has dated targeted destination notes across all 12 guides. Next phase is not another round of broad product searches: perform the lean launch-readiness/technical QA and resolve any exact-link or editorial blockers, then present the draft batch for owner approval before publication. Do not alter publication status or deploy without explicit owner approval.


## 22. Session log — 22 December 2026 (draft inventory completion and CI handoff)
- Completed the last unreviewed draft guide, `food-dehydrators-uk-buying-guide`; targeted marketplace checks for all four existing products are documented in section 21.
- Reconciled the full `src/data/products.json` draft inventory: 37 total guide records, 25 published/approved, 12 drafts; 46 products held in the 12 drafts. All 46 draft products have both a source and sourceNote, and all 46 now have an `availabilityNote`. No missing source/availability-note records were found by this structural inventory check.
- Package scripts inspected: `validate`, `check`, `build` (with prebuild catalogue/image validation and postbuild distribution check), `smoke`, and `accessibility` are available. No local build or script execution was performed in this session.
- GitHub Actions run triggered by the food-dehydrators catalogue commit `dd4469bb8a68e5df9730827313a3f93268adaddf`: workflow `Astro Build and Quality Checks`, run `51041288473`, run number 953. At the time checked, run status was `pending` and job `build-and-audit` was `queued`. Therefore CI is NOT yet recorded as passed.
- Latest handoff/catalogue update commits: handoff `9e86aae0361fac1479239acb967446cc997ed26b`; catalogue `dd4469bb8a68e5df9730827313a3f93268adaddf`.
- No publication status, production deployment, affiliate IDs, publication filters, templates or live 25-guide/100-product records were changed. All 12 drafts remain draft pending CI completion, final editorial/technical QA and explicit owner approval.
- Immediate next action: check the existing run `51041288473` once for completion and inspect only failed job logs if it fails; do not launch duplicate QA runs. If it passes, perform one consolidated launch review and request owner approval before any publication action.


### CI status refresh — run 51041288473
- Rechecked the existing run; it has advanced from pending/queued to `in_progress`.
- Setup, checkout and Node setup steps succeeded. Locked dependency installation is currently in progress; downstream catalogue validation, build, smoke, accessibility and Lighthouse checks have not yet completed.
- Do not mark the launch QA passed until the full workflow concludes successfully.


### CI status refresh — run 51041288473 (22 December 2026, 14:44 +03:00)
- Rechecked the existing GitHub Actions run for catalogue commit `dd4469bb8a68e5df9730827313a3f93268adaddf`.
- Workflow `Astro Build and Quality Checks`, run #953, completed with conclusion `success`.
- Confirmed successful steps: locked dependency installation, dependency audit report capture, Astro type/content checks, product intake dry-run and isolated integration tests, catalogue/affiliate validation, keyword research universe generation, static preview build, Pinterest RSS/approved-only social artifacts, smoke checks for generated pages/SEO/JSON-LD/affiliate links, consolidated audit report and artifact upload.
- The Chromium installation, axe accessibility audit and Lighthouse desktop/mobile/template audits were skipped by the workflow's conditions for this push event. Therefore this run is a successful core build/catalogue/smoke CI result, not evidence that axe or Lighthouse audits ran.
- No duplicate workflow was triggered. No source/catalogue files, publication states, Cloudflare settings or production deployment were changed in this status refresh.
- Next: use the successful core CI result as the gate to perform one consolidated review of the 12 draft guides / 46 products. Keep all drafts unpublished and request owner approval before changing publication states or deploying.


## 23. Reconciliation of older open PRs that are not visible on production (22 December 2026)
A read-only check of the repository's latest 20 pull requests found five older PRs still OPEN + DRAFT and NOT merged into `main`. These are separate from the merged launch PRs #44–#46 and explain why their proposed changes do not appear on the live site:

| PR | Proposal | Files / scope | Current disposition |
|---:|---|---|---|
| #38 | GA4 behind optional analytics consent | `Layout.astro`, `global.css`, handoff docs | Draft/unmerged. Requires privacy and tracker-inventory review, CI/browser consent tests, and owner approval. Do not enable tracking on production yet. |
| #39 | Five UK-first opportunity clusters | Research JSON + docs | Draft/unmerged, research-only. Not public guides/products and must not be imported or published without separate validation. |
| #40 | Homepage social image metadata | One-line homepage Layout prop + docs | Draft/unmerged. Requires preview HTML/image response and social-crop verification. The proposal reuses a vertical Pinterest image; do not merge based on source inspection alone. |
| #41 | 1,164-keyword research cluster dataset | Research JSON + docs | Draft/unmerged, research-only. Candidate phrases, not measured demand or publication-ready pages. |
| #42 | Verified execution roadmap | Roadmap + docs | Draft/unmerged, documentation-only. Does not change the website. |

- The five PRs were last updated on 24–25 November 2026 and remain open/draft as of this check. Their content is not part of `main` and therefore is not expected to appear on production.
- These are not evidence of lost data. Their proposed scope is preserved in their branches/PRs; the current production source remains the merged #44/#45 launch changes plus subsequent main-branch catalogue notes.
- No PR was merged, closed, rebased, or modified during this reconciliation. No application code, research data, analytics configuration, or production site was changed.
- Next: handle each PR according to its category, not as one bulk merge. #40 is the only small public metadata proposal; #38 requires privacy/consent gates; #39/#41 remain research-only; #42 is a roadmap document. Obtain explicit owner approval before any PR merge that changes production behavior or content.


## 24. PR #40 read-only preview verification (22 December 2026)
- Re-read this handoff and `src/data/products.json` on `main` before continuing. The catalogue remains 37 guide records / 146 products: 25 published/approved with 100 live products, plus 12 drafts with 46 held-back products. No catalogue changes were made.
- Rechecked PR #40: still OPEN + DRAFT + NOT MERGED; head branch `fix/homepage-social-image-2026-11-24`, head SHA `b1cadeba9a72b28d74a6e90c0e4975046a0fbe8b`. Its scope remains one homepage Layout prop plus documentation.
- The existing Cloudflare Pages preview deployment for this exact SHA is still reachable: `https://3d6bb060.smartpickhub.pages.dev/` (Cloudflare Pages check-run #138459130035 reported success). The branch alias `https://fix-homepage-social-image-20.smartpickhub.pages.dev/` also responded. This is preview only, not production.
- Read-only rendered metadata inspection confirmed on the preview homepage: `og:image`, `twitter:card=summary_large_image`, and `twitter:image` are present. Both image tags resolve to `https://smartpickhub-preview.pages.dev/images/pinterest/home-office-ergonomics-us-uk.png`; the canonical URL is `https://smartpickhub-preview.pages.dev/`, and robots metadata is `noindex, nofollow`. The first approved guide slug is `home-office-ergonomics-us-uk`.
- The image endpoint could not be validated for HTTP status, MIME type, dimensions, or visual crop: the available content fetcher returned `empty_content` for the binary PNG, and no independent HEAD/image inspection was available. Do not mark image delivery/cropping as verified. The meta URL's host is the configured preview host from `astro.config.mjs`; production host remains `https://smartpickhub.pages.dev` for main builds.
- The same SHA's Cloudflare Pages deployment checks succeeded (both the `smartpickhub` and `smartpickhub-preview` Pages checks). A separate legacy `Workers Builds: smartpickhub` check failed; it is not a Pages deployment and is not evidence of a failed Pages preview. No new workflow was triggered.
- Decision/status: PR #40 is partially validated only. Do not merge yet; still require image HTTP 200/content-type/dimensions and visual social-crop validation, then explicit owner approval. No PR state, code, production site, Cloudflare configuration, catalogue, affiliate links, or publication status was changed.
- Next: finish image-response and crop verification if a suitable inspection path is available; otherwise present this limitation and retain PR #40 as draft. Continue to keep all 12 draft guides / 46 products unpublished pending consolidated review and explicit owner approval.


## 25. PR #38 consent/privacy review and PR #40 asset-generation clarification (22 December 2026)

### PR #40 asset source clarification
- Re-read the handoff and `src/data/products.json` on `main` before this review. No catalogue or publication changes were made.
- Inspected `scripts/generate-pinterest-images.mjs` on PR #40 head `b1cadeba9a72b28d74a6e90c0e4975046a0fbe8b`. The prebuild image-generation script creates `public/images/pinterest/<slug>.png` from catalogue data using Sharp, then checks PNG format and exact dimensions 1000×1500; it also creates 720×1080 WebP derivatives. The PNG assets are generated during prebuild rather than committed in the Git tree. This explains why no static PNG blob appeared in the PR tree; source generation and CI build support the expected asset path/dimensions, but do not independently prove the deployed binary response.
- The exact live image-response check through the browser automation could not start because the TinyFish wallet balance was negative (-$0.47). No charge/run was started. Do not retry until the owner chooses whether to top up. The image's deployed HTTP status, Content-Type and visual social crop remain unverified. PR #40 stays OPEN + DRAFT + NOT MERGED.

### PR #38 GA4 consent/privacy review
- Rechecked PR #38: OPEN + DRAFT + NOT MERGED, base `main`, branch `fix/ga4-google-tag-2026-11-24`, current head `81135727cc462937d3ac0625b0406780d071e2db`; three changed files remain `src/layouts/Layout.astro`, `src/styles/global.css`, and `MASTER_PROJECT.md`.
- Workflow run #913 (run ID `45395986747`) for this exact head completed successfully. Locked dependency install, Astro checks, catalogue/affiliate validation, static preview build, Pinterest artifacts, and smoke checks passed. This is a successful project build/quality workflow, not a consent-interaction test. No explicit browser test of first visit, accept/reject, withdrawal, reload, duplicate GA4 load, or preview exclusion was present in the observed job steps; comprehensive axe/Lighthouse steps were not part of the successful observed step list.
- Static review found a consent-withdrawal gap: after GA4 has loaded following acceptance, choosing Reject from reopened preferences only stores `rejected` and hides the banner; it does not disable/stop the already-loaded GA4 tag or prevent further collection in the current page. This must be corrected and tested before merge.
- Additional design checks needed: persist a versioned/timestamped consent record or define a review/expiry policy; verify focus management and keyboard/screen-reader behavior; test storage unavailable/private browsing; ensure rejection and withdrawal remain effective; and verify exactly one page_view/tag load on acceptance. The implementation is a custom first-party choice panel, not a certified CMP and does not itself establish legal compliance.
- Important correction to earlier handoff notes: `src/pages/privacy.astro` DOES exist on current `main` (last reviewed 21 December 2026). It describes email enquiries, Cloudflare Pages technical processing without claiming a specific log-retention period, affiliate/external links, and states that cookies/analytics may depend on configuration. However, this page is absent from PR #38's older head branch because that branch predates the current main update. The existing notice is general and does not yet specifically describe GA4 purpose, data/processor details, consent withdrawal, or any confirmed analytics retention/settings. It must be reviewed and updated factually before GA4 is enabled. Do not overwrite it with a guessed policy.
- Current main `src/layouts/Layout.astro` has no GA4/Google Tag Manager, Meta Pixel, Pinterest Tag, or Zaraz reference in its source text. GitHub code-search results for `gtag`, `fbq`, `pintrk`, `zaraz`, and `googletagmanager` returned zero items but were marked incomplete; this is not proof that Cloudflare dashboard injection or other external integrations do not exist. Owner previously stated uncertainty about Meta/Pinterest/Zaraz; no Cloudflare dashboard settings were inspected.
- No code, privacy notice, PR state, GA4 settings, Cloudflare settings, production deployment, product data, affiliate links, or publication status was changed. Keep PR #38 Draft and do not merge/deploy until withdrawal behavior, full consent tests, factual privacy notice and tracker inventory, and explicit owner approval are complete.
- Next: if TinyFish browser validation is desired, owner must first decide whether to top up the wallet; otherwise proceed with source-level review and prepare a proposed isolated fix for the GA4 withdrawal behavior without merging or deploying. Then complete the factual GA4/privacy disclosure and tracker inventory before seeking owner approval.


## 22 December 2026 — Owner-approved publication batch prepared
- Owner approved proceeding with completion/publication of the 12 existing UK draft guides and asked to avoid repeated broad test cycles.
- Reused the existing researched guide/product content in `src/data/products.json`; no product was re-imported and no product record, source, availability note, affiliate identifier, or tracking ID was rewritten.
- Confirmed the 12 guides have summaries and introductions; all 46 product records have name, best-for, verdict, manufacturer/source note, availability note, pros/cons and a UK identifier/search phrase. UK identifiers remain Amazon UK marketplace search destinations unless an exact ASIN had already been verified. No unverified ASIN was added and no search phrase was converted into a direct product URL.
- Updated the 12 guide records to `publicationStatus: published` and `editorialStatus: Approved for publication`; set missing `publishedAt` values to 2026-12-22 and updated catalogue `lastApproved` to 2026-12-22. This changes only the publication metadata; the 25 previously approved guides and their 100 products remain unchanged.
- Prepared on isolated branch `release/publish-12-uk-guides-2026-12-22`, commit `9eee64df027d3d3b7e55a8681c8a11f284ac9567`. Production `main` and Cloudflare production have not yet been changed by this commit.
- No broad QA or repeated full-site test suite was run, per owner direction. Existing successful release checks remain the baseline; the publication PR should be merged/deployed only after the normal deployment gate confirms it is safe.
- Expected production catalogue after deployment: 37 guides / 146 products. Amazon search links are not guaranteed exact listings; availability notes retain model/variant caveats and must remain visible.
- GA4 PR #38 and homepage social metadata PR #40 remain separate and are not included in this publication batch.


## 22 December 2026 — Publication batch merged to main
- PR #47 (`Publish 12 completed UK buying guides`) was merged by squash after explicit owner approval.
- Merge commit: `36635b7324ac337e3bb1284a1f2417417b48e6c7`.
- Read-back from `main` confirms `src/data/products.json` now contains 37 guides / 146 products, all 37 marked published and editorially approved. The original 25 guides / 100 products were retained; the 12 added guides / 46 products are now included in the published catalogue metadata.
- The change was publication metadata only. Existing research, product names, source URLs, availability notes, UK/US search phrases and Amazon tracking configuration were preserved. No new ASINs or direct product URLs were invented.
- No broad or repeated test suite was run, per owner direction. GitHub commit status returned no status records for the merge commit. Attempts to open the public guide index and sitemap through the available web viewer were unsuccessful; therefore Cloudflare Pages deployment and the live visible count are **not yet confirmed**.
- Next: confirm Cloudflare Pages deployment for the main merge commit and then check that `/guides/` displays 37 guides. Do not repeat catalogue QA; this is a deployment confirmation only.


## 23 December 2026 — Owner decision: retain original guide design
- Owner explicitly approved keeping the original established buying-guide design exactly, including the existing Amazon US/UK marketplace buttons already present in each product detail card.
- Do not add a separate "Quick product links" block, do not move buttons, and do not introduce new visual styles or section treatments.
- PR #48 was closed unmerged at the owner's direction. Its code changes were reverted on its isolated branch; main and production were not changed.
- The 12 newer guides remain drafts as before. No product data, marketplace identifiers, affiliate tracking, content, or publication state was changed.
- Future visual alignment must reuse the original guide structure and styling without adding new UI elements. If the original template already renders the existing Amazon buttons, retain those placements unchanged.


## 23 December 2026 — Production deployment and guide-design decision confirmed
- Owner supplied Cloudflare Pages deployment screenshot showing the Production environment on `main`, commit `6e9e180`, successful deployment to `https://52ccd36d.smartpickhub.pages.dev`, with `smartpickhub.pages.dev` listed as the production domain.
- Owner supplied live-site screenshots showing the homepage and `/guides/` listing 37 guides, plus a newly added Sewing Machines guide with product detail cards and Amazon marketplace search buttons.
- Read-back of `src/data/products.json` on `main` confirms 37 guides / 146 products; publication metadata is `published` for all 37 and editorial status is `Approved for publication` for all 37. No remaining draft guides in this file.
- This supersedes the earlier sentence in section 25 stating that the 12 newer guides remain drafts. That sentence was stale and must not be used as current status.
- Owner explicitly chose the original established guide design exactly. PR #48 remains closed unmerged. No separate Quick product links block, no button relocation, and no additional green panels. Existing Amazon buttons inside product cards remain as they were.
- No further visual or product changes were made in this session. No broad tests were run. Deployment confirmation is based on the owner's Cloudflare and live-site screenshots plus GitHub commit/file read-back.
- Current confirmed state: 37 guides / 146 products are on main and the owner-provided Cloudflare screenshot shows a successful production deployment; the visible guide index screenshot shows 37 guides.


## 23 December 2026 — Marketplace button and affiliate destination review
- Re-read the canonical handoff and current `src/data/products.json` on `main` before review.
- Confirmed the existing guide template renders two marketplace-button placements inside each product card: an early `Quick marketplace links (paid links)` placement before the product verdict, and the original lower `Affiliate links (paid links)` placement. This is existing approved layout; do not add a guide-level block or move/remove either placement without owner instruction.
- Confirmed affiliate URL builder in `src/config/affiliate.ts`:
  - Amazon US domain: `amazon.com`, tracking ID `smartpickh0bc-20`.
  - Amazon UK domain: `amazon.co.uk`, tracking ID `smartpickhubu-21`.
  - 10-character uppercase alphanumeric identifiers are rendered as direct `/dp/{ASIN}` URLs; all other identifiers are rendered as Amazon marketplace search URLs (`/s?k=...`). No ASINs should be inferred from product names.
- Catalogue review: 146 products total; all 146 have UK marketplace identifiers; 134 have both UK and US identifiers; 12 have UK-only identifiers (the 12 products in the Water Flossers, Portable Air Conditioners and Food Dehydrators guides). No products are missing a UK identifier. The 12 US omissions are intentional for UK-focused new guides and no US IDs were invented.
- All 146 UK identifiers and all 146 US identifiers where present are search phrases, not verified 10-character ASINs. Therefore current marketplace buttons open search-result pages, not guaranteed direct product pages. This is accurately disclosed in the guide template.
- This was a source/data review only. No product identifiers, links, template code, affiliate tags, button placements, or production settings were changed. No broad test suite or browser click-through was run.
- Next useful action: keep current link behavior as-is unless the owner requests a specific product-level ASIN verification batch; do not bulk-convert search phrases to direct links.


## 23 December 2026 — Restore original Quick comparison layout
- Owner confirmed the original design should be retained exactly, specifically the original Quick comparison panel after the guide cover image and on-page navigation, with its original comparison-table content. No separate Quick product links panel.
- Read current `src/pages/guides/[slug].astro` on `main`: the original structure already places the cover image first, then on-page navigation, then the `Quick comparison` table, then the original buying checklist, then product details and existing Amazon buttons.
- Identified the visual difference on the 12 newer guides: their data includes extra `decisionSections`, rendered as additional green `buyer-checklist decision-section` panels. These extra panels are not part of the original design.
- Created PR #49 on isolated branch `design/restore-original-guide-structure` to remove only the extra `decisionSections` rendering. The original Quick comparison section, original checklist, product details, and existing Amazon buttons remain unchanged.
- PR #49 head commit: `31abde994e21a57911af3d3f430642114f199046`.
- No data, product records, ASIN/search identifiers, affiliate URLs/tags, publication metadata, or production files were changed. PR #49 is open and unmerged; production is unchanged pending owner review of preview.


## 23 December 2026 — PR #49 merged and live design verified
- Owner reviewed the Cloudflare Preview for PR #49 and explicitly approved the design.
- PR #49 was squash-merged into `main`; merge commit: `3b8c8ce1974ef9b8ee55a1532c987d3f4b3e4bca` (short SHA `3b8c8ce`).
- Owner supplied a Cloudflare Pages screenshot showing successful Production deployment from `main` at commit `3b8c8ce`, deployment URL `https://3ee79dd2.smartpickhub.pages.dev`, with `smartpickhub.pages.dev` configured as the production domain. Preview for the same commit also succeeded.
- Owner supplied a live production screenshot of `/guides/food-dehydrators-uk-buying-guide/`. The screenshot confirms the original layout: cover image, on-page navigation, Quick comparison table, original “What to check before you buy” checklist, then Product details and existing Amazon marketplace button(s). The extra green decision-section panels are absent.
- The visual change was limited to removing the optional `decisionSections` rendering from `src/pages/guides/[slug].astro`. Product data, identifiers, affiliate tracking, publication states, and existing button placements were not changed by PR #49.
- Status: PR #49 is merged and its production deployment is owner-confirmed. The design-restoration task is closed; do not repeat its preview/build checks.
- Next project work should move to post-launch measurement and discoverability: inspect current Google Search Console/indexing evidence and analytics configuration before proposing changes. Keep PR #38 (GA4 consent/privacy) separate and unmerged until its documented consent-withdrawal and privacy gates are resolved. Do not enable tracking or alter production settings without explicit approval.


## 23 December 2026 — Post-launch Google indexing baseline (read-only)
- OpenSEO project context confirms the connected Google Search Console property is `https://smartpickhub.pages.dev/`; Google Analytics is not connected to OpenSEO. The separate Windsor.ai Search Console connector currently exposes the legacy InfinityFree property only, so it was not used for current Pages-domain conclusions.
- Pulled Search Console performance for 23 Nov–20 Dec 2026 (latest complete 28-day window available): homepage 1 impression, 0 clicks, average position 5; no query rows. This is a very small data sample and does not support ranking or demand conclusions.
- Inspected all 37 guide URLs from the current `src/data/products.json` using Search Console URL Inspection. Result: 0/37 indexed; all 37 returned `URL is unknown to Google`. The `/guides/` index URL was also unknown. Homepage remains indexed with verdict PASS, successful fetch, robots allowed and canonical matching.
- This is a Search Console index-status result, not proof of HTTP failure or a content/robots block. Do not infer the reason before checking the current sitemap submission/read status and the live sitemap contents. Direct public retrieval of `/sitemap-index.xml`, `/sitemap.xml`, and `/robots.txt` via the available web viewer failed with an access error, so no live response status/content was verified.
- Source-only observation: current `astro.config.mjs` sets production/preview site URLs and static output; it does not declare an Astro sitemap integration in the visible config. The dependency `@astrojs/sitemap` is present in package.json. Do not change sitemap generation until the actual deployed sitemap route and GitHub workflow/build artifact are inspected.
- No URL indexing requests, sitemap submissions, robots changes, code changes, analytics changes, or production settings changes were made.
- Next: inspect the Google Search Console Sitemaps report for the Pages property and verify which sitemap URL is submitted, last read/downloaded, and its discovered URL count/errors. Then compare that with the actual generated sitemap contents before deciding on a single corrective action. Keep all changes behind owner approval.


## 23 December 2026 — .net domain purchased; migration preparation
- Owner confirmed purchase of `smartpickhub.net` through Namecheap. Cart screenshot showed 1-year registration at $12.48 + $0.20 ICANN fee = $12.68 subtotal; Domain Privacy enabled/free; PremiumDNS disabled; Stellar Web Hosting disabled; auto-renew enabled at purchase time.
- Strategic decision: use `smartpickhub.net` as the intended global domain for UK and US audiences. `.com` is premium-priced at $595 and was rejected. This is a domain strategy choice, not a claim that .net has a ranking advantage over .com.
- Migration has NOT started. Existing production remains `https://smartpickhub.pages.dev`; do not change DNS, Pages custom domains, canonicals, redirects, sitemap, Search Console properties, or production settings until the owner completes the guided Cloudflare/Namecheap steps and explicitly approves each consequential change.
- Next step: add `smartpickhub.net` as a site/zone in the owner's Cloudflare account (Free plan), then capture the Cloudflare-assigned nameservers. Owner must update Namecheap nameservers to those exact Cloudflare values. After nameserver activation, add the domain as a custom domain to the existing Pages project `smartpickhub`; configure apex and www behavior, verify HTTPS and routes, then plan canonical/301/Search Console migration. Keep `smartpickhub.pages.dev` working throughout validation.
- Do not buy hosting or PremiumDNS from Namecheap; Cloudflare Pages remains the hosting platform. Confirm registrar renewal price later in Namecheap account; the checkout screenshot did not show it.
