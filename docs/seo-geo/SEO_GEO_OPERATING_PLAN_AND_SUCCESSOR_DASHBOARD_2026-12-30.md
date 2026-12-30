# SmartPickHub — SEO & GEO Operating Plan and Successor Dashboard

**Baseline date:** 30 December 2026  
**Repository:** https://github.com/ralabsi95-spec/smartpickhub  
**Account:** `ralabsi95-spec`  
**Production:** https://smartpickhub.net  
**Branch policy:** this document is on an isolated documentation branch. It does not authorize a production change.

## 1. Purpose and operating outcome

Build a durable, evidence-led operating system so any successor can continue SmartPickHub without repeating research, losing decisions, or confusing suggestions with completed work.

Business outcomes, in order:
1. Earn relevant organic visibility in Google and other search engines.
2. Turn impressions into qualified clicks (CTR), then guide engagement and Amazon outbound clicks.
3. Improve the probability of inclusion/citation in AI answers (GEO/AEO) while keeping the site useful to human buyers.
4. Measure affiliate outcomes separately from site visits and outbound clicks.

**Do not treat ranking, impressions, AI mentions, or Amazon clicks as sales.** Track each stage separately.

## 2. Source-of-truth and handover rules

Use this precedence:
1. Current `main` source and catalogue for implemented site facts.
2. Latest verified production deployment marker and current production page for live behaviour.
3. Latest Google Search Console / GA4 / affiliate reports for measured performance.
4. This dashboard for process, historical snapshots and decisions.
5. Older handoffs and chat notes as historical context only.

At the start of every session:
- Read this file and `docs/OPERATING_STANDARD_AND_HANDOFF_2026-12-27.md`.
- Read the current `src/data/products.json` and verify counts/statuses.
- Check open PRs and the current `main` SHA.
- Check the most recent GSC date range before interpreting trends.
- Check the research log before buying or repeating keyword/competitor research.
- State what is verified, partially verified, planned, or unknown.
- Never repeat a completed QA run, indexing request, research purchase or deployment check without a new reason.

## 3. Approved tools and their roles

| Tool / source | Use | Evidence standard / limitation |
|---|---|---|
| Google Search Console (connected through OpenSEO) | Queries, page impressions, clicks, CTR, average position, indexing reports | Primary source for Google organic performance. Latest available data is delayed; record exact date range. |
| OpenSEO | Search Console retrieval, keyword metrics/research, SERP, competitor and AI visibility tools where available | Check project context and research log first. Check credits before any paid/credit-consuming action. No assumption that all functions are free. |
| Ahrefs (connected app) | Independent keyword/competitor/backlink/AI visibility analysis if useful | Use only if connected and the specific data adds value; do not duplicate GSC or spend credits without checking. |
| Ubersuggest SEO Skills | Open-source workflow reference: keyword research, competitor analysis, content briefs, site audit, AI visibility | Repository/skills may be free; live data and account limits are subject to Ubersuggest plan. Do not claim its live data is free/unlimited. Claude Code plugin is not installed or executed by this ChatGPT session. |
| GitHub | Source control, issues/PRs, changelog and successor handoff | Use account `ralabsi95-spec`. All website changes on isolated branches and PRs. |
| Cloudflare Pages | Preview and production deployment | Only deployment platform in scope. Verify the production marker before claiming live. |
| Bing Webmaster Tools / IndexNow | Discovery and Bing notification | Notification acceptance is not proof of crawl/indexing. Do not resubmit previously completed URL inspections. |
| Google Analytics 4 | On-site engagement and outbound event analysis | Currently not connected in OpenSEO context as of this baseline. Do not enable tracking without privacy/consent review and owner approval. |
| Amazon Associates UK/US | Affiliate clicks and earnings | Separate Amazon reports from site click events. Never infer revenue from GSC or GA4 alone. |
| Pinterest RSS / Pinterest | Social discovery and referrals | Existing five RSS feeds map 37 guides. One post/day rotating categories is the recorded cadence. Do not publish/schedule without owner approval. |

### Tool safety
- No paid service, plan upgrade, new subscription or credit-consuming research without explicit cost review and owner approval.
- Never store API keys, OAuth tokens, passwords or private account identifiers in repository docs.
- Do not install an external agent/plugin into the website or CI pipeline just because a video recommends it.
- Treat external skill repositories as code: inspect license, scripts, permissions, network calls and data handling before installation.

## 4. Current verified site baseline

Read-only inspection of `main` on 30 December:
- `src/data/products.json`: 37 guide records and 146 product records.
- Guide slugs are listed in the page tracker CSV beside this file.
- The current domain is `smartpickhub.net`; do not revert to pages.dev.
- Amazon UK tracking ID: `smartpickhubu-21`.
- Amazon US tracking ID: `smartpickh0bc-20`.
- Product identifiers/search phrases must not be represented as verified ASINs or direct product links unless explicitly validated.
- Related buying guides are implemented and live following PR #51/#52; do not repeat their 37-page QA unless relevant code changes.
- PR #66 (Cabin Luggage) and PR #67 (Food Dehydrators) were merged in the prior session; their content changes are in `main`. Deployment confirmation must be based on current Cloudflare production marker, not merge status alone.
- No new manual URL inspection requests were submitted during the 30 December SEO work.
- IndexNow PR #56 previously produced a confirmed accepted notification for 45 URLs. Acceptance does not guarantee crawling or indexing.

## 5. Search performance baseline — GSC

### Measurement window A: 27 September–27 December 2026 (last 3 months)

The latest retrieved page report returned 34 page rows. Every row in this snapshot had zero clicks; this is the most important conversion gap to address. Impressions are still low, so average positions are directional and can fluctuate.

**Strong visibility cohort — average position 1–7**
- Dash Cams: 4 impressions, position 1.
- USB-C GaN Chargers: 1 impression, position 1.
- Heated Clothes Airers: 1 impression, position 3.
- Air Fryers: 2 impressions, position 7.
- Cordless Drills: 4 impressions, position 6.
- Home Air Purifiers: 2 impressions, position 6.5.
- Cordless Vacuum Cleaners: 5 impressions, position 7.4.
- Espresso Coffee Machines: 11 impressions, position 7.3.
- Portable Projectors: 2 impressions, position 6.
- Portable Power & Travel Tech: 6 impressions, position 9 (borderline; monitor).
- Tyre Inflators: 3 impressions, position 8.3 (borderline; monitor).
- Smartwatches: 6 impressions, position 8.7 (borderline; monitor).

**Near-page-one cohort — average position 8–20**
- Electric Shavers: 5 impressions, position 9.8.
- Food Dehydrators: 5 impressions, position 9.6.
- Garment Steamers: 5 impressions, position 7.8 (also strong cohort).
- Tablets for Work & Study: 10 impressions, position 11.2.
- Gaming Mice: 3 impressions, position 11.7.
- Home Printers: 1 impression, position 11.
- Noise-Cancelling Headphones: 1 impression, position 10.
- Thunderbolt / USB-C Docking Stations: 1 impression, position 9.
- Travel Backpacks: 3 impressions, position 19.
- 4K USB-C Monitors: 3 impressions, position 21.3 (borderline; monitor).

**Needs broader visibility improvement — average position >20**
- Car Battery Chargers: 6 impressions, position 33.5.
- Wi-Fi 7 Mesh Routers: 6 impressions, position 39.2.
- Portable Air Conditioners: 6 impressions, position 36.5.
- Sewing Machines: 10 impressions, position 48.8.
- Dehumidifiers: 6 impressions, position 51.5.
- Portable SSD: 5 impressions, position 64.2.
- Webcams: 4 impressions, position 58.5.
- Cabin Luggage: 58 impressions, position 82.2.
- Guides index page: 36 impressions, position 78.6.
- Electric Toothbrushes: 3 impressions, position 25.7.

**No page row in this GSC response:** Home Office Ergonomics, Portable Projectors? (check exact current report before classifying any absent row), Smart Home Security Cameras, Wireless Earbuds, Home NAS Storage, Water Flossers. Absence from this limited response is not proof of zero impressions or poor performance. Re-fetch the complete page report next cycle and classify as `No row / insufficient data` until then.

### Measurement window B: 30 November–27 December 2026 (last 28 days)

Retrieved 80 query/page rows. Key examples:
- `foil vs rotary shaver`: 3 impressions, average position 9.3.
- `electric shaver rotary vs foil`: 1 impression, position 10.
- `choosing a shaver`: 1 impression, position 11.
- `best commercial dehydrator`: 1 impression, position 9.
- `best commercial food dehydrator`: 1 impression, position 11.
- `best industrial dehydrator`: 1 impression, position 11.
- `which multi tier food dehydrator is best for drying herbs, fruit, and beef jerky?`: 1 impression, position 10.
- `best ipad for office work`: 1 impression, position 11.
- `ipad for work`: 1 impression, position 7.
- `best ipad for business 2020`: 1 impression, position 14.
- `wireless mouse comparison`: 2 impressions, position 13.
- `usb c 4k monitor`: 1 impression, position 14.
- `usb-c monitor 4k`: 1 impression, position 11.
- `how to choose a thunderbolt hub`: 1 impression, position 9.
- `which battery charger is a good choice for long warranty?`: 1 impression, position 5.

Use these as observed query signals, not proof of stable demand. Single-impression queries are weak evidence; aggregate them into intent clusters before making large content changes.

## 6. Page portfolio: how to classify and prioritize

The CSV `docs/seo-geo/page-performance-tracker.csv` is the working page-level register. Update it after each GSC snapshot, retaining the previous snapshot date and notes.

Classification rules:
- **Strong:** average position 1–7 with impressions. Protect the page; improve snippet relevance, intent satisfaction, internal links and trust. Do not rewrite a page that already performs well without query-level evidence.
- **Near page one:** average position 8–20. Highest priority for targeted improvements based on actual query/page pairs and SERP review.
- **Needs visibility:** average position >20 with impressions. Check intent match, topical depth, internal links, technical eligibility, competition and content quality before editing.
- **Insufficient data:** no row or very few impressions. Do not call it a failure; collect more evidence.
- **CTR opportunity:** impressions with zero/low clicks. Review query mix, title/description, SERP features and actual page snippet. CTR cannot be judged from tiny samples alone.

A page can have multiple labels (e.g. Strong + CTR opportunity). Keep the numeric metrics and evidence date; never overwrite history.

## 7. Workstreams and roadmap

### Workstream A — protect and grow strong pages
First candidates: Dash Cams, USB-C GaN Chargers, Cordless Drills, Air Fryers, Espresso Coffee Machines, Cordless Vacuum Cleaners.
- Inspect query-level GSC data and current SERP for each.
- Check whether snippets accurately communicate the guide's unique value.
- Strengthen relevant internal links and concise answers where the current guide has a real gap.
- Do not inflate copy or repeat keywords.

### Workstream B — move near-page-one pages upward
First candidates: Electric Shavers, Food Dehydrators, Tablets, Gaming Mice, Home Printers, Noise-Cancelling Headphones, Docking Stations.
- Prioritize query clusters with positions 8–20.
- Match the page's title, intro, comparison criteria and FAQs to the actual search intent.
- Add evidence and authoritative references where a claim needs support.
- Maintain product and affiliate data unless independently verified and approved.

### Workstream C — diagnose low-visibility pages
Candidates: Cabin Luggage, Sewing Machines, Dehumidifiers, Portable SSD, Webcams, Portable AC, Wi-Fi 7.
- Review page-level and query-level GSC data.
- Compare current SERP intent and competitor page formats.
- Check indexing/canonical/robots/internal discovery before assuming content is the only issue.
- Create a page-specific brief and a measurable hypothesis before editing.

### Workstream D — GEO / AI visibility
- Define the brand entity and concise business overview in OpenSEO project context only after owner confirmation.
- Build a stable prompt set across UK and US purchase-intent topics (e.g. best X, how to choose X, X vs Y, size/compatibility questions).
- Record each AI visibility check date, platform/model, prompt, whether SmartPickHub is mentioned/cited, cited URL, competitor mentions, and evidence URL/screenshot where available.
- Make pages citation-friendly: clear answer near the top, transparent methodology, named authoritative sources, update dates, factual comparison criteria, useful FAQs, and consistent brand/entity details.
- Never claim an AI system cited the site without captured evidence.
- AI visibility tracking may be credit-consuming or paid. Check pricing and available balance before scheduling or running.

### Workstream E — technical SEO and site quality
- Keep one canonical production domain.
- Keep preview/branch deployments noindex.
- Maintain sitemap and robots consistency.
- Preserve structured data correctness and page-level canonical URLs.
- Monitor mobile performance, accessibility, Core Web Vitals and broken internal links when source changes justify a test.
- Do not repeat full audits on unchanged code.

### Workstream F — conversion and analytics
- GSC measures organic search performance, not on-site user behaviour or affiliate sales.
- GA4 is not connected in OpenSEO baseline. Before enabling, review consent, withdrawal, privacy notice, outbound-link event design, and third-party data handling.
- Define distinct events: guide view, product-card view (if measurable), outbound Amazon UK click, outbound Amazon US click. Do not collect unnecessary personal data.
- Compare site outbound click counts with Amazon Associates reporting; they are different measurement systems.
- Report affiliate orders/earnings only from Amazon's own reports.

### Workstream G — social discovery
- Maintain the five Pinterest RSS boards and one-post-per-day rotating-category cadence.
- Measure Pinterest impressions, outbound clicks and assisted sessions separately.
- No new Pin publication or schedule changes without owner approval.

## 8. Experiment and change-control template

Every page improvement must have a record:
1. Page URL and current baseline date.
2. GSC query/page evidence (clicks, impressions, CTR, position).
3. Search intent and SERP observations.
4. Hypothesis (what is wrong and why the change should help).
5. Exact fields/sections to change.
6. Explicitly protected fields: product records, Amazon identifiers/search phrases, affiliate URLs/tags, prices, ratings, images, canonical/robots and publication status.
7. Branch and PR.
8. Targeted QA evidence.
9. Merge approval and production deployment marker.
10. Re-measure after enough new data; compare same-length windows and annotate seasonality.

Do not interpret a rank change after one or two impressions as causal proof of an edit. Prefer 28-day and 3-month comparisons and annotate dates.

## 9. Research ledger and anti-duplication

Before new keyword/competitor research:
- Search this dashboard, the OpenSEO project research log, saved keyword list and prior reports.
- Reuse prior results when still relevant.
- Log seed terms, market, tool, date, cost/credits, result summary, and next action.
- Distinguish measured GSC queries from third-party keyword estimates.
- Never add third-party estimated volume to GSC impressions as if they were the same metric.

## 10. Current priorities for the next successor

1. Confirm Cloudflare production marker for merged PR #66 and #67; do not infer deployment from merge.
2. Refresh the full GSC page report and query report for the latest complete date window; export exact data and update the tracker.
3. Query-level review of the Strong cohort, starting with Dash Cams and USB-C GaN Chargers, to find snippet/CTR opportunities.
4. Query-level review of Electric Shavers and Tablets, then one page-specific improvement at a time.
5. Establish a GEO prompt baseline without scheduling paid checks.
6. Decide whether to complete OpenSEO project context (brand name, overview, positioning, competitors, key pages) after owner review.
7. Evaluate Ubersuggest skills safely as an optional reference; do not install or integrate until repository and permission review is complete.

## 11. Verified / partial / planned / unknown

### Verified
- Search Console connection exists in OpenSEO for `sc-domain:smartpickhub.net`.
- Google Analytics is not connected in OpenSEO at this baseline.
- GSC reports retrieved for 27 Sep–27 Dec and 30 Nov–27 Dec 2026.
- Current catalogue read: 37 guides / 146 products.
- PR #66 and #67 merge records exist in GitHub history.
- OpenSEO project context currently has no saved sections, competitors, key pages or research log entries.

### Partially verified
- PR #66/#67 content is in `main`; live Cloudflare production deployment for the latest main commit needs current marker confirmation.
- Page-level cohort classifications are based on one three-month snapshot; refresh before making a new change.
- AI visibility capability exists in the toolset, but no baseline AI mention/citation measurement was collected in this session.

### Planned
- Full tracker refresh and dated snapshots.
- Query/SERP-based page briefs and controlled improvement PRs.
- GEO prompt set and evidence log.
- Privacy-reviewed analytics plan.

### Unknown / not to assume
- Whether Google has indexed every submitted URL.
- Whether any AI platform cites SmartPickHub.
- Whether GA4 is installed on production or merely unconnected in OpenSEO.
- Amazon click/order/commission performance.
- Current Cloudflare deployment SHA for the latest merged main commit until marker is read.
- Whether the Ubersuggest free account has sufficient remaining daily/monthly data for every workflow.

## 12. Session log — 30 December 2026

### Reviewed
- Existing operating handoff and current main catalogue.
- OpenSEO project context and Search Console connection state.
- GSC page report for 27 Sep–27 Dec 2026.
- GSC query/page report for 30 Nov–27 Dec 2026.
- Ubersuggest SEO Skills concept and tool roles.

### Completed
- Created this operating plan/dashboard on an isolated documentation branch.
- Prepared a page-performance tracker with all 37 current guide slugs and baseline classifications where GSC page rows were returned.
- No website source, product data, settings, affiliate links, indexing requests or production deployment changed.

### Not completed
- No PR has yet been opened for this documentation.
- No OpenSEO context values or competitors were saved.
- No Ubersuggest skill was installed.
- No AI visibility baseline or paid research was run.
- No GA4 integration was enabled.

### Next exact action
Review the dashboard and CSV for completeness, open a PR to `main`, then use this file as the mandatory handoff index for all future SEO/GEO sessions.


## 13. Bing Webmaster Tools Site Scan — 30 December 2026

Owner-provided screenshot of Bing Site Scan issue details:
- Issue: **WARNING — Alt attribute for images is missing**.
- Affected URLs in the scan: `https://smartpickhub.net/guides/` (page depth 1) and `https://smartpickhub.net/` (page depth 0).
- The scan lists exactly **2 affected page URLs** for this issue.
- This is an accessibility and image-context warning. Missing descriptive alt text can reduce image understanding for search engines and makes meaningful images less accessible to screen-reader users. It is a warning, not evidence of a crawl/indexing failure.
- The screenshot does not identify the exact image element(s), their source URLs, or whether the affected images are decorative. Do not add generic or keyword-stuffed alt text blindly.
- Next technical action: inspect the rendered HTML of the homepage and `/guides/` page and identify each `img` element without an `alt` attribute. For meaningful images, add concise accurate alt text; for purely decorative images, use `alt=""`. Preserve existing image URLs, dimensions, layout and loading behaviour.
- Then run a targeted local/build check and re-run only the relevant Bing Site Scan issue to confirm the warning is cleared. Do not run a full broad audit unless the fix reveals wider impact.
- No code change has yet been made for this issue. The Bing screenshot is the evidence source; exact offending image elements remain unknown.


## 14. Bing image ALT fix — merged and production verified (30 Dec 2026)

- PR #69 merged successfully into `main` using squash merge.
- Merge commit: `6db494e97649cb127f6e7b310b9fbbebb1fb225b`.
- Files changed: `src/pages/index.astro` and `src/pages/guides/index.astro`.
- Meaningful guide-cover images now use concise dynamic alt text: `{guide.title} buying guide cover`.
- GitHub Actions run #1006 (ID `52732530966`) completed successfully.
- Production `https://smartpickhub.net/deployment.json` confirms commit `6db494e97649cb127f6e7b310b9fbbebb1fb225b`, branch `main`, environment `production`, generatedAt `2026-12-30T10:39:23.489Z`.
- The change is merged, CI-successful, and deployed to production.
- Remaining verification: rerun the relevant Bing Site Scan issue to confirm whether the missing-ALT warning has cleared. Do not claim Bing warning resolution until Bing reports it.

## 15. Ahrefs Site Audit snapshot — 30 Dec 2026

Owner-provided Ahrefs "All issues" PDF, page 1, dated 30 Dec 2026:
- Actual issues: 4; New: 0; All tracked: 69; Turned off: 0; importance filter: Warning.
- 3XX redirect: 3 crawled.
- Meta description too long: 6 crawled.
- Meta description too short: 3 crawled.
- Open Graph tags incomplete: 8 crawled.
Earlier Ahrefs screenshots/exports also showed:
- "Page has links to broken page": 3 links, all from `/privacy/`, `/terms/`, and `/contact/` to Cloudflare's `/cdn-cgi/l/email-protection`, target status 404, anchor `[email protected]`. Treat as a Cloudflare email-obfuscation crawler interaction, not three independent missing content pages; do not disable email protection merely to silence Ahrefs.
- Related 404 report: one target URL `/cdn-cgi/l/email-protection` with 3 internal references.
- Bing Site Scan missing image ALT warning affected `/` and `/guides/`; PR #69 addressed guide-cover image alt text. Await Bing rescan.

### Ahrefs issue handling policy
- Inspect actual source and target URLs before changing redirects.
- Do not remove canonical HTTP/HTTPS/www redirects solely to reduce 3XX counts; redirects to the preferred canonical host are expected.
- Review the 6 long and 3 short meta descriptions individually against page intent and current snippets before edits. Keep natural UK/US wording; avoid keyword stuffing.
- Review the 8 Open Graph affected URLs and determine exactly which properties are missing. Preserve existing social image assets and use a suitable absolute production URL if an image property is genuinely absent.
- No changes to meta descriptions, redirects, or Open Graph have yet been made from this Ahrefs snapshot.


## 16. Full Ahrefs Site Audit issue-count export — user supplied 30 Dec 2026

The user supplied the full issue-count export (not URL-level detail rows). It adds the following verified counts to the baseline:

### Items requiring attention or interpretation
- Internal pages: 404 page = 1; 4XX page = 1; 500/5XX/timeouts = 0.
- Organization schema missing or incomplete = 1.
- Indexable links: Page has links to broken page = 3 (already traced to Cloudflare email-protection URLs from privacy, terms and contact; treat as crawler interaction pending browser verification).
- Page has only one dofollow incoming internal link = 3.
- 3XX redirect = 3; HTTP to HTTPS redirect = 2; redirect chain = 1. Broken redirect, redirect loop and redirect chain too long = 0.
- Meta description too long = 6; too short = 3; missing/empty = 0.
- Open Graph tags incomplete = 8; OG missing = 0; OG URL mismatch canonical = 0.
- Images: missing alt text = 0 in this Ahrefs crawl; broken images = 0; oversized images = 0.

### Important clean results
- Canonical/indexability checks: zero canonical-to-4XX/5XX/redirect, zero noindex pages, zero pages blocked by robots in the listed checks, zero indexability regressions.
- AI discoverability: zero pages over 2MB, zero indexable pages blocked from all/some AI search bots, zero JS-only main content, zero slow AI crawler responses, zero inconsistent AI training bot policy.
- Structured data: no missing Product schema, no missing Article schema, no missing category ItemList or FAQPage schema. Organization schema is the single reported gap.
- Freshness: zero stale content/date signals.
- IndexNow: zero changed pages not submitted.
- Links: zero orphan pages, zero pages without outgoing links, zero internal HTTPS-to-HTTP links, zero links to redirects.
- Redirects: zero broken redirects, loops, or long chains.
- Content: zero missing/empty title tags, descriptions or H1s; zero duplicate title/description tags; zero low-word-count pages.
- Social: zero missing OG tags entirely and zero incomplete X/Twitter cards.
- Performance/usability: zero reported poor CWV, slow pages, large HTML, uncompressed pages, small tap targets or viewport issues.
- Images: zero broken/redirected images and zero HTTP image links.

### Prioritised next steps (do not implement blindly)
1. Inspect the one 404 and one 4XX URL-level details; confirm whether they are the Cloudflare email-protection endpoint already documented. Do not alter Cloudflare email protection without evidence.
2. Inspect the three pages with only one dofollow internal incoming link; determine whether they are important guide pages and add contextual internal links only where editorially useful. Avoid sitewide boilerplate link inflation.
3. Review six long and three short meta descriptions against each page's title, intent and actual content; draft revised descriptions for review before committing.
4. Inspect the eight incomplete Open Graph pages and exact missing properties. Keep existing image assets and add only genuinely missing metadata.
5. Inspect the one Organization schema issue against the current shared layout/schema implementation; avoid duplicate or conflicting Organization entities.
6. Review the three redirects only to ensure the final URL is canonical and there are no unnecessary chains. Preserve normal HTTP-to-HTTPS canonicalization.

### Caution
This export provides counts but no affected URLs or exact issue descriptions. It is a baseline, not sufficient evidence to modify specific pages. The Ahrefs count of Missing alt text = 0 is a separate crawl snapshot from the earlier Bing warning; PR #69 has already deployed descriptive alt text to homepage and /guides/, but Bing rescan remains the confirmation step.
