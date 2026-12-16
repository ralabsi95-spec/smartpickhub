# Site support pages and release facts required from owner
**Review date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Status:** Read-only audit; no site page or configuration changed.

## Existing shell reviewed
- `src/layouts/Layout.astro` provides the shared header/footer, canonical URL, description, Open Graph/Twitter basics, Pinterest verification, and a preview robots meta tag.
- Main navigation currently links Home, About, Buying Guides, How We Research, RSS and Affiliate Disclosure.
- Footer currently contains the Amazon Associate disclosure and general affiliate/product-change wording.
- Existing trust pages: `/about/`, `/how-we-research/`, `/affiliate-disclosure/`.
- Sitemap source `src/pages/sitemap.xml.js` explicitly lists Home, About, Guides, Affiliate Disclosure and How We Research, then eligible guide routes. It does not list Contact, Privacy or Terms.
- `src/pages/robots.txt.js` returns `Disallow: /` for preview builds and `Allow: /` plus the sitemap URL for production builds.
- `src/pages/guides/[slug].astro` filters production routes to guides with both `publicationStatus === 'published'` and `editorialStatus === 'Approved for publication'`; preview routes include drafts.
- Important: preview deployments are not access-restricted according to the existing handoff. A noindex tag or robots directive is not access control; draft preview pages may be reachable by anyone who knows the URL. Do not share sensitive material in draft pages. Confirm an access-control solution before using preview deployments for private owner review.
- Sitemap source currently uses `guide.publishedAt` as `lastmod` rather than preferring `updatedAt`. Record for final technical cleanup; do not change until release QA is scheduled.

## Missing support pages
The current source tree does not contain dedicated routes for:
- `/contact/`
- `/privacy/` or `/privacy-policy/`
- `/terms/` or `/terms-of-use/`

These are release blockers for a complete trust/legal surface. Do not create pages with invented operator identity, contact details, data practices or legal jurisdiction.

## Exact owner facts needed

### 1. Public contact
- Public-facing contact email address to display on the site.
- Whether the contact route should be email-only or include a contact form.
- If a form is desired: which inbox receives submissions, whether messages are stored, and how long they are retained. Do not build a form until the handling path is known.

### 2. Site operator identity
- The exact public name of the site operator (individual name, registered business name or trading name).
- Country of establishment and public business/contact address if the operator intends to disclose one.
- Whether SmartPickHub is operated as an individual project or through a registered legal entity. Do not invent a company registration number or address.

### 3. Data collection and privacy
Confirm which of these are actually active on the production site:
- Analytics (for example GA4, Cloudflare Web Analytics or another provider), including whether IP anonymisation or consent controls are configured.
- Advertising/affiliate tracking scripts beyond ordinary outbound Amazon affiliate links.
- Cookies, local storage, pixels, embedded videos, external fonts or other third-party resources.
- Cloudflare Pages request/security logs and any additional logging; identify the known retention/processor facts from the provider's current terms/settings.
- Newsletter, account, comment, search, contact-form or other personal-data collection (current visible source reviewed here does not establish these as active).
- Any data transferred outside the UK/EEA and any consent mechanism already implemented.

### 4. Terms and legal scope
- Intended governing-law country/jurisdiction for the website terms.
- Public operator/contact identity that should appear in the terms.
- Whether any user-submitted content, accounts, subscriptions or purchases are actually offered by SmartPickHub (do not imply services that do not exist).
- Confirmation that the site is an informational affiliate publisher and does not sell or fulfil products directly.

## What can be prepared without these facts
- Route skeletons and layout integration can be prepared after the owner supplies the facts above.
- General wording can explain affiliate links, external retailer responsibility, changing product information and research limitations, using facts already supported by the site.
- Do not add a fabricated address, email, company identity, cookie banner, analytics declaration, data-retention duration, legal jurisdiction or promise of security controls.

## Non-actions
- No page, layout, route, navigation, footer, robots, sitemap, analytics, cookies, Cloudflare or deployment setting changed.
- No privacy/terms/contact copy has been published or drafted as if owner facts were known.
