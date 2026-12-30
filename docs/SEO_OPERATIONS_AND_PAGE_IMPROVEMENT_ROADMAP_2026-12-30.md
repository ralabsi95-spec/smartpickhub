# SmartPickHub SEO Operations & Page Improvement Roadmap
**Audit snapshot:** 30 December 2026  
**Production:** https://smartpickhub.net/  
**Repository:** https://github.com/ralabsi95-spec/smartpickhub

This is the persistent evidence-led work queue for future contributors. Findings below are not claims of completed fixes.

## Operating rules
- Work on dedicated branches and submit PRs against main. Do not merge, publish, edit production content, catalogue data, affiliate destinations or Cloudflare settings without owner approval.
- Do not repeat completed Google/Bing URL Inspection submissions. A sitemap discovery or IndexNow acceptance is not proof of indexing.
- Preserve the existing guide design. Never invent ASINs, prices, ratings, hands-on testing, organization details, logos or social profiles.
- Record audit date, tool, export filename, affected URL, evidence, severity, proposed fix, PR, checks, deployment and post-release validation.
- Ahrefs traffic estimates are not first-party traffic.

## Tools and evidence register

| Tool | Purpose | Evidence at this checkpoint | Limit |
|---|---|---|---|
| Google Search Console | Google indexing, sitemap, queries, impressions, clicks | Domain property verified; sitemap previously read 23 Dec 2026 with 45 discovered URLs; recorded guide URL Inspection requests submitted | Discovery/request is not indexing |
| Bing Webmaster Tools | Bing indexing, performance, Site Scan, IndexNow | Sitemap Success, 45 URLs discovered, 0 errors/warnings; owner screenshot of missing ALT warning affecting Privacy, Terms, Contact | Discovered is not indexed; screenshot is not a full scan export |
| Ahrefs Site Audit | Crawl, redirects, internal links, metadata, schema | Four CSV exports supplied 30 Dec 2026; findings below | Crawl issue is not a ranking/traffic measurement |
| GitHub Actions | Build and quality checks | Existing CI workflows; PR checks required before merge | Build success is not indexing |
| Cloudflare Pages | Preview and production deployment | Production branch main; validate in preview | Preview is not production |
| IndexNow | Notify participating engines | Previous workflow accepted 45 URLs | Acceptance does not guarantee crawl/index |
| Pinterest RSS | Category feeds | Five feeds verified with 37 guides on 28 Dec 2026 | Feed does not prove Pin publication |

## Verified baseline
- Last verified catalogue: 37 published and editorially approved guides, 146 products.
- Sitemap baseline: 45 URLs (8 static + 37 guides).
- Related buying guides across 37 guides: PR #51, verified on production.
- Pinterest RSS mapping: PR #53, five feeds contained 37 guides.
- IndexNow PR #56 accepted 45 URLs; do not repeat without a meaningful new release.
- Google and Bing URL Inspection submissions are recorded in prior handoff; do not resubmit those URLs.

## Ahrefs findings — 30 Dec 2026

### P1 — Missing Organization structured data
**Export:** `smartpickhub_30-dec-2026_organization-schema_2026-12-30_13-47-21.csv`  
**URL:** `https://smartpickhub.net/`  
**Evidence:** HTTP 200, indexable home page; Schema items/properties empty.

**Diagnosis:** Shared `src/layouts/Layout.astro` had no site-wide Organization JSON-LD. Guide pages already include Article, BreadcrumbList and ItemList structured data, with SmartPickHub as author/publisher.

**Proposed fix:** PR #70 adds a minimal Organization entity (name, site URL, stable @id) via shared layout. No unverified logo, sameAs, address, telephone or founding details.

**Status:** PR #70 open at last read. Build-and-audit and Cloudflare Pages preview checks were in progress. Do not call this fixed or merge until checks complete and JSON-LD is inspected on homepage and guide page for validity and duplication.

### P1 — Three guides have only one recorded dofollow inbound link
**Export:** `smartpickhub_30-dec-2026_page-has-only-one-do_2026-12-30_13-47-08.csv`

| Guide URL | HTTP | Ahrefs depth | Dofollow inlinks |
|---|---:|---:|---:|
| /guides/portable-projectors-us-uk/ | 200 | 0 | 1 |
| /guides/cordless-drills-us-uk/ | 200 | 0 | 1 |
| /guides/home-printers-us-uk/ | 200 | 0 | 1 |

This is weak internal-link coverage, not proof of orphan pages. Verify the source link and current crawl before editing. Then map each guide to 3–5 genuinely relevant existing guides and a relevant category/library route where appropriate. Reuse existing related-guides architecture. Acceptance: crawlable HTML anchors, targets 200, no self-links or duplicates.

### P2 — Redirect chain
**Exports:**
- `smartpickhub_30-dec-2026_redirect-chain_2026-12-30_13-47-40.csv`
- `smartpickhub_30-dec-2026_http-to-https-redire_2026-12-30_13-47-32.csv`

**Observed:**
- `http://www.smartpickhub.net/` → `https://www.smartpickhub.net/` (301) → `https://smartpickhub.net/` (200): two hops.
- `http://smartpickhub.net/` → `https://smartpickhub.net/` (301) → 200: one hop.
- No redirect loop reported; zero recorded inlinks to these HTTP variants.

Low-priority cleanup. Inspect current Cloudflare hostname/redirect configuration first. Preserve canonical host `https://smartpickhub.net/`. If safe, propose a one-hop rule in a separate PR. Do not edit Cloudflare directly or risk a loop.

### P2 — Bing Site Scan missing ALT warning
**Evidence:** Owner screenshot dated 30 Dec 2026. Issue “ALT attribute for images is missing”; source pages `/privacy/`, `/terms/`, `/contact/`; target appears to be a Cloudflare email-protection URL under `/cdn-cgi/l/email-protection`, target 404, anchor `[email protected]`.

Likely a Cloudflare email-obfuscation/generated-markup artefact, but not confirmed. Inspect rendered HTML for all three pages. If a real content image is missing ALT, add descriptive text. If Cloudflare-generated, document as third-party crawl artefact; do not disable email protection or add meaningless ALT based on screenshot alone.

## Prioritised work queue

| Priority | Item | Scope | Acceptance criteria | Status |
|---|---|---|---|---|
| P1 | Organization JSON-LD | Shared layout/home | Valid JSON-LD, one Organization, stable @id, no invented properties, CI pass | PR #70 |
| P1 | Internal links | Three guides above | Relevant contextual links, crawlable anchors, 200 targets, no duplicates/self-links | Planned |
| P2 | Bing ALT warning | Privacy, Terms, Contact | Root cause verified; real images corrected; generated artefact documented | Investigate |
| P2 | Redirect chain | HTTP www homepage | Safe one-hop canonical redirect, no loop, canonical unchanged | Investigate |
| P2 | Titles/descriptions | 37 guides + 8 static pages | Unique, intent-aligned, preserve visible H1; review fresh export | Needs export |
| P2 | Open Graph/social metadata | Homepage + guides | Absolute image URL, 200, correct crop/dimensions, accurate metadata; social preview verified | Needs export |
| P3 | Image accessibility/performance | Covers/content images | Descriptive ALT, dimensions, compression, appropriate loading | Needs export |
| P3 | Guide structured data | Guide pages | Validate Article/BreadcrumbList/ItemList; no unsupported Product rich-result claims | Audit |
| P3 | Indexing/performance | GSC + Bing | Separate indexed/discovered/crawled-not-indexed; compare clicks, impressions, CTR, queries | Await reports |
| P3 | Affiliate UX | Guide templates | Correct region destinations, disclosure and CTA clarity; no unverified ASIN claims | Ongoing |

## Page quality classification
Do not call a page excellent based on one tool warning or Ahrefs traffic estimate. Use:
- **A — Strong:** 200, indexable, correct canonical, useful unique content, valid schema, healthy links, no material technical/accessibility errors, and positive first-party performance where available.
- **B — Good/monitor:** technically sound with minor warnings or insufficient performance history.
- **C — Needs improvement:** documented content, link, metadata, accessibility or schema gaps.
- **D — Critical:** unintended noindex/block, 4xx/5xx, wrong canonical, broken essential content/affiliate links or severe duplication.

At this checkpoint there is insufficient per-URL GSC/Bing evidence to assign A. The three guides are provisionally C for internal-link coverage only, not editorial quality. Homepage is provisionally C for missing Organization schema pending PR #70 validation.

## Reporting cadence
For each Ahrefs crawl archive: issue summary, internal pages/indexability/status codes, redirects, internal-link opportunities, schema, titles/descriptions, images/ALT, canonicals/duplicates. Record crawl date, scope, settings, filenames and whether full or partial.

For GSC/Bing archive: sitemap status/last read, indexed vs discovered vs crawled-not-indexed vs excluded counts, performance by page/query with date range, URL Inspection examples without resubmitting, and Site Scan issue exports.

## Session handoff — 30 Dec 2026
**Reviewed:** Four owner-supplied Ahrefs CSV exports, Bing Site Scan screenshot, shared Astro layout, homepage and guide template.  
**Implemented:** PR #70 prepared for minimal Organization JSON-LD.  
**Not implemented:** No production merge/deployment; no internal-link edits; no Cloudflare redirect changes; no Bing ALT changes.  
**Decisions:** Organization schema first, then internal-link coverage for three guides; investigate Bing warning; redirect chain is low priority.  
**PR #70 branch:** `seo/add-organization-schema-20261230`; head `f8b7700060d613d86499376d5941846cb70c58a6`.  
**Next:** Wait for PR #70 checks, inspect preview JSON-LD on homepage and guide page, then review before owner approval. Prepare a separate internal-link PR afterwards.
