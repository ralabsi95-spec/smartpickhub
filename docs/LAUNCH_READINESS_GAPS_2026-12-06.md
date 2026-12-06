# SmartPickHub — Current Launch Readiness Gaps (6 December 2026)

**Working branch:** research/buyer-intent-1000-batch-01  
**Purpose:** Separate verified repository facts from remaining launch blockers before the 10,000-phrase milestone and preview release.

## 1. Verified catalogue snapshot

Read-only inspection of src/data/products.json confirms:

| State | Guides | Products |
|---|---:|---:|
| Published + editorially approved in research catalogue | 25 | 100 |
| Draft | 7 | 25 |
| **Research branch total** | **32** | **125** |

The 25 approved guides are already the existing approved catalogue; do not rewrite or re-import them. The seven draft guide records are:
- Sewing Machines UK
- Garment Steamers UK
- Electric Shavers UK
- Car Battery Chargers UK
- Portable Tyre Inflators UK
- Travel Backpacks UK
- Cabin Luggage UK

Production remains a separate baseline of 25 guides / 100 products. Research-branch records are not live.

## 2. Structural product-record preflight

A read-only scan of all 125 product records found:

| Check | Published 100 | Draft 25 | Combined 125 |
|---|---:|---:|---:|
| Missing manufacturer source field | 0 | 0 | 0 |
| Source field not HTTPS-shaped | 0 | 0 | 0 |
| Missing source note | 0 | 0 | 0 |
| Missing UK marketplace search identifier | 0 | 0 | 0 |
| Missing US marketplace search identifier | 0 | 0 | 0 |
| 10-character ASIN-shaped identifier | 0 | 0 | 0 |
| Missing pros list | 0 | 0 | 0 |
| Missing cons list | 0 | 0 | 0 |
| Product image metadata present | 0 | 0 | 0 |

This confirms field presence and the current search-phrase-only identifier policy. It does **not** verify that source URLs resolve, that a manufacturer page supports every claim, that a live Amazon search returns the exact regional model, or that any product is currently in stock. No live-link checking was run.

No product images are currently attached to these 125 records. Original guide-cover artwork must not be represented as exact-model product photography. Add product imagery only when exact model identity and commercial-use rights are documented; otherwise retain the existing text-first product cards.

## 3. Site route and deployment readiness

Existing routes include:
- Home
- Buying Guides
- Dynamic guide pages
- How We Research
- Affiliate Disclosure
- 404
- RSS and category RSS feeds
- Sitemap and robots.txt

An About page has now been added on the research branch and linked in primary navigation and sitemap. No Contact, Privacy Policy or Terms page exists yet. These remain required completion items for a credible public site. Do not invent a public email address, legal entity, postal address, analytics/cookie behaviour or privacy contact. The owner must supply the public contact email and approve the data-handling disclosures before those pages are finalised.

No current GA4, Search Console, cookie-consent or affiliate-click measurement configuration has been independently verified in this source inspection. Do not claim analytics/conversion measurement is active. Site outbound clicks and Amazon Associates reporting must remain separate metrics.

## 4. Security advisory correction

The 18 November historical release audit treated GHSA-fc5q-39xc-vjpf / CVE-2026-112366 (picomatch) as a high-severity open blocker. The GitHub Advisory Database now labels that advisory **withdrawn on 18 November 2026**, stating that it was withdrawn because it is not a security issue. Do not downgrade dependencies, add overrides or treat that withdrawn advisory as a current confirmed vulnerability.

The final consolidated QA must still run the current dependency audit and review any other findings. The historical advisory status is not a substitute for a fresh audit.

Source: https://github.com/advisories/GHSA-fc5q-39xc-vjpf

## 5. 10,000 phrase programme

Current exact-normalized candidate baseline:
- UK: 2,610 / 5,000; 2,390 remaining.
- US: 3,060 / 5,000; 1,940 remaining.
- Combined: 5,670 / 10,000 (56.7%); 4,330 remaining.

This is a candidate-phrase count, not qualified search demand or the number of publishable pages. Qualified intent clusters remain unknown pending evidence-led grouping and SERP validation. The 241-pair semantic review is complete; do not repeat it. Discovery Proxy is 40/241; controlled Google Top 10 captures remain 0/241.

See research/BUYER_INTENT_10000_PROGRAMME_PLAN_2026-12-06.md.

## 6. Release blockers before preview

1. Complete evidence/editorial review of the seven drafts. Keep them drafts until owner approval.
2. Complete About, Contact, Privacy Policy and Terms pages with accurate owner-supplied contact and data-handling information.
3. Confirm product evidence and exact-model retailer/Amazon search relevance. Do not invent ASINs or direct product listings.
4. Confirm Cloudflare preview project, connected branch, build command, output directory and preview deployment trigger. The expected review URL is https://smartpickhub-preview.pages.dev/, but this was not independently verified during this session.
5. Run one consolidated QA pass on the exact release candidate: build, catalogue, route count, internal/external links, affiliate tags, sitemap, robots, canonical, JSON-LD, RSS, generated image assets, mobile, accessibility, security and performance.
6. Review the actual preview site on mobile and desktop after deployment. Do not claim it is ready based on source inspection alone.

## 7. Explicitly not done

- No domain purchased or selected.
- No production deployment, preview deployment or live site verification.
- No DNS, Cloudflare settings, redirect, GSC, Pinterest, IndexNow or analytics changes.
- No guide publication status changed.
- No product record, ASIN, price, rating, review, stock, product image or affiliate destination added.
- No build, test, GitHub Actions or CI run.


## 8. Amazon UK data-transparency requirement

The current Amazon UK Associates Participation Requirements require the site to disclose accurately how the site and third parties collect, use, store and disclose visitor data, including relevant cookies and advertising technologies. Amazon allows this to be disclosed through a privacy policy or otherwise; the existing Affiliate Disclosure page covers commission relationships but is not a substitute for accurate data-handling disclosure. The product guide template already places “paid links” labels near its Amazon link groups, and the global footer carries the required Associate statement.

Official source: https://affiliate-program.amazon.co.uk/help/operating/policies

Before public release, document actual hosting/logging, analytics, consent, third-party affiliate and cookie behaviour, then add a clear privacy/data-use page or equivalent disclosures. Do not state that analytics or cookies are absent until Cloudflare and other deployment settings are checked.
