# Release assets and affiliate destination audit
**Date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Scope:** read-only source/data audit; no runtime build or deployment.

## Affiliate link implementation
- `src/config/affiliate.ts` maps UK to `https://www.amazon.co.uk` with tracking tag `smartpickhubu-21`, matching the owner's configured UK Associates tracking ID.
- The same helper maps US to `https://www.amazon.com` with its separate US tag.
- `buildAffiliateUrl` creates a direct `/dp/{ASIN}` URL only when the supplied identifier matches a 10-character uppercase alphanumeric ASIN. All other identifiers are treated as search phrases and generate `/s?k={phrase}`; the helper does not invent ASINs.
- The guide page labels destinations "Search Amazon US" / "Search Amazon UK", marks the link as a paid link, and uses `rel="sponsored nofollow noopener"`. The affiliate disclosure and site footer also disclose commissions.

## Catalogue destination census
Parsed current `src/data/products.json`:
- 37 guide records / 146 product records.
- UK identifiers: 146 search phrases, 0 verified ASINs.
- US identifiers: 134 search phrases, 0 verified ASINs, 12 missing US identifiers.
- 70 products have identical US and UK search phrases; these should receive regional-intent review, but do not assume they are wrong where the exact model name is genuinely shared.
- Every product record has a source URL. This is not proof that every Amazon search result will resolve to the exact variant; the destination remains a marketplace search until manually verified.

**Interpretation:** the current implementation is transparent and does not misrepresent search links as direct product links. Before release, perform targeted UK search-result checks on the 25 approved guides, prioritising products with regional suffixes, electrical differences, accessories, bundles and discontinued/renamed models. Do not manufacture ASINs or convert search phrases to direct links without an exact Amazon UK product-detail match.

## Image implementation
- Current catalogue has no `image` object on any of the 146 product records. Thus there are 0 product images marked approved and no product photographs render in the guide template.
- `scripts/audit-product-images.mjs` requires URL, source page, alt text, licence, attribution, rights basis, review status and a verification date before a product image can be marked approved. Metadata completeness alone is not legal clearance.
- The guide template renders a product image only when `image.reviewStatus === 'approved'` and a URL exists.
- `scripts/generate-pinterest-images.mjs` programmatically creates an original editorial PNG cover (1000×1500) and WebP derivative (720×1080) for each catalogue guide using title, category and summary. It uses local SVG generation and Sharp; it does not retrieve product photos or use an external stock/image service.
- The build's `prebuild` script runs product-image audit and generates the editorial covers. This audit did not run a build, so generated output existence, dimensions, visual quality and missing files have not been runtime-verified in this session.

## Remaining release checks
1. Run the image audit and build only after content/source freeze; inspect generated covers visually and verify every expected guide cover exists.
2. Keep product photographs absent until a rights-cleared source and exact model match are documented and human-approved.
3. Review the 70 identical US/UK search phrases for regional relevance; UK is the primary market.
4. Verify UK Amazon search-result relevance for each product on the 25 approved guides; preserve search-link labelling unless exact direct product URLs are proven.
5. Recheck the tracking tag in the live rendered link output after final build; no account-level Amazon settings were accessed.

## Non-actions
- No catalogue, affiliate helper, guide template, image metadata, assets or tracking IDs changed.
- No Amazon account, ASIN, direct product URL, price, rating or availability claim was added.
- No build, CI, deployment, Cloudflare, DNS, Search Console or production action occurred.
