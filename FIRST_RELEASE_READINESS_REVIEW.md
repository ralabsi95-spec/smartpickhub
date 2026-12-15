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
