# SmartPickHub — First Release Readiness Review

**Date:** 15 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Scope:** Read-only review of the catalogue, route renderer, guide index, sitemap, robots policy and affiliate helper. No publication or deployment performed.

## Executive status

- Catalogue inventory: **37 guides / 146 products**.
- Production-approved records: **25 guides** (both gates already satisfied).
- Draft records: **12 guides / 46 products**.
- The existing renderer already supports all new draft routes in preview mode and only emits records in production when BOTH `publicationStatus === "published"` AND `editorialStatus === "Approved for publication"`.
- Guide index and sitemap use the same production gate. Preview mode includes drafts; `robots.txt` disallows crawling on preview.
- Affiliate helper uses Amazon UK domain and tag `smartpickhubu-21`; model phrases become Amazon search URLs, not direct product pages. This is disclosed in the guide template.
- This review did not deploy or publish. It did not verify a live Cloudflare preview, browser-rendered pages, or click-through to Amazon.

## Current draft inventory

| Guide slug | Products | Editorial status |
|---|---:|---|
| sewing-machines-uk-buying-guide | 4 | Draft — pending final SERP, availability and owner approval |
| garment-steamers-uk-buying-guide | 3 | Draft — pending final SERP, availability and owner approval |
| electric-shavers-uk-buying-guide | 4 | Draft — pending final SERP, availability and owner approval |
| car-battery-chargers-uk-buying-guide | 3 | Draft — pending full validation, retailer checks and owner approval |
| tyre-inflators-uk-buying-guide | 4 | Draft — exact-model sources and dated availability reviewed 9 December 2026; pending query-specific SERP/Amazon checks, technical QA and owner approval |
| travel-backpacks-uk-buying-guide | 4 | Draft — pending full SERP review, airline policy checks, retailer/Amazon verification and owner approval |
| cabin-luggage-uk-airline-size-buying-guide | 3 | Draft — airline-policy matrix dated 1 December 2026; pending repeat policy check, retailer/Amazon verification and owner approval |
| dehumidifiers-uk-buying-guide | 5 | Draft — manufacturer specifications reviewed 13 December 2026; pending final SERP/Amazon destination checks, technical QA and owner approval |
| heated-clothes-airers-uk-buying-guide | 4 | Draft — manufacturer specifications reviewed 13 December 2026; pending exact marketplace destination checks, technical QA and owner approval |
| water-flossers-uk-buying-guide | 4 | Draft — manufacturer specifications reviewed 13 December 2026; pending exact retailer/model bundle checks, marketplace destination review, technical QA and owner approval |
| portable-air-conditioners-uk-buying-guide | 4 | Draft — manufacturer specifications reviewed 15 December 2026; pending exact UK SKU/bundle checks, marketplace destination review, technical QA and owner approval |
| food-dehydrators-uk-buying-guide | 4 | Draft — manufacturer and UK supplier specifications reviewed 15 December 2026; pending exact SKU/plug and retailer destination checks, technical QA and owner approval |

## Renderer and release-gate findings

1. `src/pages/guides/[slug].astro` includes all catalogue records in preview mode; production filters strictly to the two approval fields.
2. The guide page renders title, summary, introduction, checklist, decision sections, product comparison table, product pros/cons, source notes and marketplace search links.
3. The Markdown FAQ sections in content-draft files are not a rendered FAQ component in the current template. Do not count FAQ as visible page content.
4. `src/pages/guides/index.astro` uses the same production gate; draft badges are shown only in preview.
5. `src/pages/sitemap.xml.js` includes drafts only in preview and excludes them from production.
6. `src/pages/robots.txt.js` returns `Disallow: /` for preview and allows crawling only in production.
7. `src/config/affiliate.ts` constructs direct `/dp/{ASIN}` links only for exact 10-character alphanumeric identifiers. Current draft identifiers are descriptive search phrases, so they resolve to Amazon search results with the UK tracking tag. Exact listing match and live stock are not established.
8. Product detail template currently renders a quick marketplace-link block near the product heading and another marketplace-link block lower in the same product card. This is a UI duplication opportunity, not a publication blocker; do not change template without a separate scoped implementation and QA.

## Release candidate recommendation (not an approval)

Prioritise a first controlled UK batch after targeted checks:
- `dehumidifiers-uk-buying-guide`
- `heated-clothes-airers-uk-buying-guide`
- `water-flossers-uk-buying-guide`

Why these first: recent manufacturer-led research and clear UK buyer intent. Before owner approval, verify exact regional product variants, retailer bundles/availability caveats, the actual Amazon UK search results for each phrase, and visible page rendering on a protected preview. Keep water-flosser medical/dental language strictly informational. Keep Panasonic EW-DJ86 unavailability explicit.

Second wave: portable air conditioners and food dehydrators, after resolving the regional SKU/plug and availability caveats. Cabin luggage needs a fresh airline-policy matrix check; travel backpacks need query-specific SERP/retailer review. Other older drafts still have explicit availability/model checks pending.

## Minimal release sequence

1. Build/use a protected preview for this branch; confirm preview `noindex` and `Disallow: /` remain active.
2. Inspect the three candidate routes visually on mobile and desktop; confirm comparison table, product cards, source links, disclaimers and no broken cover images.
3. Open each Amazon UK search link and verify it returns a relevant model/variant. Keep it labelled as a search link unless a true direct listing has been independently verified.
4. Recheck product model suffix, plug/voltage, accessories, stock caveats and manufacturer source for each shortlisted product.
5. Present a concise owner approval sheet with exact slugs and products. Only after explicit approval change both publication fields for the approved guides.
6. Run the required production-mode build/targeted QA, inspect emitted route count and sitemap, then obtain separate explicit approval before any production deployment or DNS/indexing change.

## What remains unverified

- Actual preview deployment availability and live page rendering.
- Browser click-through to Amazon UK for all 46 draft product links.
- Current retailer stock, prices, ratings and exact listing match.
- Full QA after recent data additions (not required for data-only commits under the approved workflow path filter, but a release validation is still required).
- The first three guides are recommendations for review, not owner-approved publication.

## Governance

No `main`, production, research branch, Cloudflare, DNS, Search Console, PR/merge, deployment, or publication changes. All 12 drafts remain Draft. Do not change approval fields without explicit owner approval.


## 15 December 2026 — focused Amazon UK search-result spot check

- Re-read the live catalogue on this branch and confirmed the first three recommended guides remain Draft: Dehumidifiers (5 products), Heated Clothes Airers (4), Water Flossers (4). No catalogue or editorial-status changes were made.
- Ran model-specific public web searches restricted to Amazon.co.uk for all 13 product phrases across these three guides. This is a search-result relevance check only: it is not a logged-in Amazon Associates link click-through, does not confirm current stock, price, seller, fulfilment, bundle contents or affiliate attribution, and does not justify changing search phrases into direct ASIN links.
- Dehumidifiers: clear matching Amazon UK result titles surfaced for MeacoDry Arete Two 12L, 20L and 25L, Meaco DD8L Pro, and EcoAir DD1 Simple MK3. Search results include multiple older/generational variants for Meaco DD8L and EcoAir; retain the model-specific phrases and confirm exact listing/bundle before any direct-link decision.
- Heated clothes airers: relevant Amazon UK results surfaced for Lakeland Dry:Soon Deluxe 3-Tier and JML DriBUDDi Compact. Search results also surfaced related but not necessarily identical Dry:Soon variants/accessory packs; exact Mini and Minky sureDRI 4-Tier matches need a careful final seller/model comparison before owner approval. Do not assume a near-match is the same product.
- Water flossers: relevant model-specific results surfaced for Waterpik WP-660UK, Waterpik Cordless Advanced (search results include WP-560UK and newer WP-580UK/WP-583UK variants), Philips HX3826/31, and Panasonic EW-DJ86. The Waterpik cordless family/model suffix must be reconciled with the guide's named model and UK plug/accessories; Panasonic's earlier official UK unavailability caveat remains in place despite a marketplace result appearing.
- Amazon search result pages were not opened as live product-detail pages in a browser session; no direct listing verification or purchase-state check was performed. Keep all catalogue identifiers as descriptive search phrases and preserve the UK tracking tag smartpickhubu-21 through the existing helper.
- Preview deployment availability was not established from the available GitHub Actions result for the latest docs commit (no push workflow run was returned). No guessed preview URL was tested. Protected preview rendering and live link click-through remain open.
- Branch head re-read from GitHub API: 2bdd9272f8a1b8bddfc46b6214de8c5e701249ce (15 December 2026 11:52:56 UTC). The previously reported 2b69cd35f297fc503ac015045967ca62473e41f9 is its parent, not current HEAD.
- No source/catalogue content, product identifiers, editorial approval fields, workflow, production, main, research branch, Cloudflare, DNS, Search Console, PR/merge, publication or deployment was changed.
- Next: obtain/identify the real protected preview deployment URL without guessing; inspect the three routes and their actual generated Amazon URLs in desktop/mobile browser. Resolve the Waterpik cordless suffix and heated-airer Mini/Minky exact matches before presenting any of the three guides for owner approval.


## 15 December 2026 — protected preview live inspection

- Located the documented preview host from repository README: https://smartpickhub-preview.pages.dev/ (this is a known project URL, not a guessed branch alias).
- Fetched the preview homepage and guide library. Both returned HTTP-success content and page metadata robots: noindex, nofollow; homepage canonical remained on the preview host. robots.txt returned User-agent: * Disallow: /. The preview crawl-protection controls are therefore confirmed on the inspected host.
- The live preview is NOT current for this page-launch branch: its guide library reports 25 guides available, and its homepage promotes a 25-topic collection. All three target routes returned 404: /guides/dehumidifiers-uk-buying-guide, /guides/heated-clothes-airers-uk-buying-guide, /guides/water-flossers-uk-buying-guide. The preview host therefore does not contain the 37-guide / 146-product page-branch catalogue at the time checked.
- https://smartpickhub-preview.pages.dev/sitemap.xml returned 404. This endpoint is not the repository's current sitemap route; do not infer sitemap failure from this URL alone. Check the configured sitemap index path during a later branch build/preview validation.
- No browser visual desktop/mobile inspection of the three candidate pages was possible because their routes are absent on the preview host. No Amazon affiliate CTA click-through was possible from these pages. The previous Amazon UK public search-result spot check remains search-only.
- This finding is a release blocker for preview-based owner review: the branch must be deployed to the protected preview environment through the approved process, or the correct branch-specific preview URL must be established. Do not deploy, change Cloudflare settings, or expose draft routes without explicit owner approval.
- Preview protection is confirmed for the currently deployed preview host only; this does not prove the page-launch branch deployment itself is protected. No publication, deployment, Cloudflare, DNS, Search Console, production/main/research branch, PR/merge, or catalogue change was made.


## 15 December 2026 — deployment-path configuration inspection

- Inspected every workflow listed under `.github/workflows` on `launch/page-pipeline-parallel-20261209`: `build-check.yml`, `draft-research.yml`, `indexnow-after-production.yml`, `indexnow-notify.yml`, `indexnow.yml`, and `page-launch-qa.yml`.
- The page-launch QA workflow runs `npm ci`, checks, builds a local preview, starts a local HTTP server, runs browser/accessibility/Lighthouse checks, then builds production-mode output to verify approved-only eligibility. It uploads QA artifacts; it contains no Cloudflare Pages deployment/upload step.
- The general build-check workflow is triggered by `main` pushes/PRs and schedule/manual dispatch; it also builds and tests locally and uploads reports. It is not a branch-preview deployment workflow.
- `astro.config.mjs` selects the preview canonical/site URL by default for non-main/preview builds and production URL for production builds. This controls generated URLs/metadata; it does not deploy files.
- No `wrangler.toml` or `wrangler.jsonc` was found in the repository root listing. No Cloudflare deployment action/configuration was identified in the inspected workflow set.
- Conclusion: GitHub Actions does not deploy this page-launch branch. Cloudflare Pages may still have an external Git integration configured, but its project/build/branch settings are outside repository evidence and have not been inspected. Do not infer a branch URL or trigger a deployment.
- The documented preview host remains protected (noindex/nofollow + robots disallow) but stale at 25 guides; target new routes return 404. Page branch catalogue remains 37 guides / 146 products, with 12 drafts / 46 products. All drafts remain unapproved.
- No workflow, source, catalogue, Cloudflare, production, main, research branch, DNS, Search Console, deployment, publication, PR or merge was changed.
- Next safe step: obtain owner authorization to inspect Cloudflare Pages project settings in read-only mode, or have the owner provide the exact branch-specific preview URL from the Cloudflare deployment dashboard. Only after confirming the deployment's noindex and crawl-disallow protections should browser review proceed.
