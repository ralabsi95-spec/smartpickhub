# Product Image and Regional Identifier Review — 29 December 2026

## Verified catalogue snapshot
Source: `src/data/products.json` on `main`, blob SHA `70f868bc2e8b2dbd372aaf7e4037c8ae1193eea1`.

- Published guides in catalogue: 37
- Product records: 146
- Product image records: 0
- Approved product images: 0
- Product records without images: 146
- Identical US/UK identifier strings: 70

## Important interpretation: identical identifiers
The 70 records are flagged by the current audit because `us_identifier === uk_identifier`. This is a literal equality check of marketplace search phrases. It is **not proof** that the product is unavailable in one region, that a wrong ASIN is used, or that the product record is invalid.

Do not bulk-rewrite these identifiers. For each candidate, verify:
1. Exact manufacturer model / SKU and regional variant.
2. Whether a distinct UK or US model exists (plug, voltage, bundle, hardware revision, warranty or regulatory variant).
3. Whether the product is sold in the target Amazon marketplace.
4. Whether a regional query phrase would materially improve the marketplace search.
5. Whether a direct ASIN is actually verified; otherwise retain an honest search phrase.

If no material regional difference is established, keeping the same search phrase is acceptable. Mark unresolved cases for later review without changing production data.

## Product-image policy
The catalogue currently contains no product image records for all 146 products. The guide template intentionally renders a product image only when `image.reviewStatus === 'approved'` and a URL is present.

An image candidate must not render until all of the following are recorded:
- HTTPS image URL and source page.
- Exact product/model match.
- Alt text.
- Licence / rights basis and attribution.
- Human review status set to approved.
- Verification date.

A manufacturer's public product page is not automatically permission to reuse its image. A source URL or image being publicly accessible is not sufficient proof of commercial reuse rights. Do not scrape, hotlink or copy Amazon images. Prefer manufacturer/brand press or media assets with explicit reuse terms, Creative Commons assets whose licence permits commercial reuse, or images created by SmartPickHub that do not imitate protected product photography. If permission is unclear, leave the image absent.

## Approved next steps
1. Keep all 146 current image fields unchanged (none exist).
2. Build a separate candidate register for image sources, not live catalogue changes.
3. Review rights and exact model match before adding any image record.
4. Prioritise a small, high-value set of products only after evidence of traffic or conversion potential; do not source 146 images blindly.
5. Review the 70 identical regional search phrases one by one only when official manufacturer/retailer evidence demonstrates a real variant or availability difference.
6. Preserve all existing product data, affiliate identifiers, tracking IDs, card layout and disclosures.

## Scope of this document
Documentation only. No product identifiers, images, affiliate links, content, styles, layouts, indexing settings or deployment configuration were changed. No indexing requests were submitted.
