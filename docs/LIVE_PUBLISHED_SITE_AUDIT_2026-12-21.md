# SmartPickHub — Live Published-Site Audit
**Date:** 21 December 2026  
**Working branch:** `launch/page-pipeline-parallel-20261209`  
**Verified branch HEAD before this audit note:** `86f3702167f5febaa56c1e0c5b0dba508d36f5e7`  
**Scope:** read-only review of the currently published `https://smartpickhub.pages.dev/` and representative public routes. No production or source-code changes.

## 1. Publicly stated site identity and editorial claims
The live homepage identifies SmartPickHub as a research-led buying-guide resource for shoppers in the United States and United Kingdom. It says the guides explain features, trade-offs and product differences, and direct users to separate Amazon US and Amazon UK destinations where available.

The live `/how-we-research/` page states that product information is drawn from manufacturer product pages, technical specifications, manuals and support documentation where available. Retailer pages may corroborate regional model/part numbers or package details, but are not represented as manufacturer specification sources. The site explicitly warns that US and UK variants may differ in model identifiers, voltage, plugs, radio configurations, accessories, software, consumables and warranty.

The live methodology also states:
- comparisons are not automatically laboratory tests, universal rankings or claims that one model suits everyone;
- unless a guide explicitly documents hands-on testing, summaries are documentary research and editorial analysis, not physical testing;
- prices, stock, delivery, ratings and review counts may change and must be checked at the retailer;
- marketplace search links are not represented as verified direct product listings.

The live affiliate disclosure states: “As an Amazon Associate I earn from qualifying purchases.” It says SmartPickHub participates in Amazon Associates programmes for the United States and United Kingdom and may earn commissions at no additional cost to the shopper. Preserve this existing wording unless the owner requests a change.

## 2. Live route and index findings
Fetched from the live domain on 21 December 2026:
- Homepage: HTTP-success page, title “SmartPickHub – Clear Buying Guides for the US & UK”; robots metadata `index, follow, max-image-preview:large`.
- `/guides/`: lists **25 guides**.
- `/how-we-research/`: available.
- `/affiliate-disclosure/`: available.
- `/about/`: returned **404** to the live fetcher, despite `src/pages/about.astro` existing in the launch branch.
- `/contact/`, `/privacy/`, and `/terms/`: returned **404**.
- `/robots.txt`: allows crawling and points to `https://smartpickhub.pages.dev/sitemap.xml`.
- `/sitemap.xml`: exposes **29 URLs**: homepage, guides index, affiliate disclosure, how-we-research and 25 guide URLs. The About route is absent from the fetched sitemap.

Treat the About discrepancy as a live deployment/routing inconsistency to investigate; do not assume the source file is live. No attempt was made to change the production deployment.

## 3. Representative published-guide conventions
Reviewed `/guides/home-office-ergonomics-us-uk/`:
- Has an editorial introduction, quick comparison table, buyer checklist and product-by-product summaries.
- Uses “Best for”, potential advantages and points to consider, rather than unsupported universal rankings.
- Attributes product specification claims to manufacturer documentation.
- States clearly that the summaries are not hands-on test results.
- Amazon US and UK destinations are marketplace search URLs for the named model phrase, not verified direct product detail pages; the page tells readers to confirm model, seller, regional variant and current terms.
- The observed UK Amazon links use tracking ID `smartpickhubu-21`; US links use a separate US tracking ID. Do not alter or conflate them.

## 4. Reusable factual basis for future support pages
The following statements are supported by current public pages and can be reused consistently:
- SmartPickHub is a research-led buying-guide site for US and UK shoppers.
- Its content explains product specifications, regional differences, practical trade-offs and checks buyers should make before ordering.
- Unless specifically documented otherwise, product summaries are based on documentary research and editorial analysis, not physical hands-on testing.
- Affiliate links may earn commissions at no additional cost to the shopper.
- Current prices, availability, seller details, delivery and retailer terms must be checked on the retailer's own page.

The public pages do **not** establish a public contact email, legal operator/entity name, legal jurisdiction, hosting/logging details, analytics or cookie use, consent tooling, data-retention periods, contact-form processing or third-party data-sharing practices. Do not invent these facts in Privacy, Terms or Contact copy.

## 5. Project status and next actions
- Existing technical QA remains passed for code SHA `f8f3fc49dc632ae62b2c90e61fe2eb12bd1e91a7`, run `50638396771`; this read-only live audit did not change application code.
- The launch branch HEAD was verified as `86f3702167f5febaa56c1e0c5b0dba508d36f5e7` before this documentation commit.
- No source/catalogue/product/publication changes, PR, merge, main update, Cloudflare change, deployment, DNS, Search Console or IndexNow submission occurred.
- Next: inspect the exact live deployment/build association and why About is absent from the deployed sitemap; inspect all currently published guide routes against the sitemap; then proceed with support/legal page preparation only from owner-confirmed facts. Keep all 12 catalogue drafts out of production unless separately cleared through their existing editorial gates. Confirm Cloudflare production branch/build/rollback before any deployment.
