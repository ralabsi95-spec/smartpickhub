# SmartPickHub — Search Growth & AI Visibility Roadmap
**Prepared:** 29 December 2026  
**Status:** Working plan; documentation only. No production changes authorised.

## 1. Current baseline (evidence date 29 Dec 2026)
- Production: https://smartpickhub.net (Cloudflare Pages).
- Main catalogue: 37 published/approved buying guides and 146 product records (last verified in `src/data/products.json`, SHA `123a59512be2385c5efba5ea5523f4b14383182b`).
- Sitemap: 45 URLs (37 guides + 8 static pages); Google Search Console showed 45 indexed and 3 not indexed. The three exclusions are Cloudflare email-protection 404, HTTP homepage redirect, and `/rss.xml` crawled-not-indexed. These are not evidence that a buying guide is missing from the index.
- GSC performance report (3 months): 226 impressions, 0 clicks, 0% CTR, average position 47. Latest report update shown: 3 hours before screenshot; page/indexing report last update 25 Dec 2026. Treat these as dated snapshots, not live guarantees.
- GSC query sample includes some promising page-one/two observations: “which battery charger is a good choice for long warranty?” position 5 (1 impression); “foil vs rotary shaver” position 9.3 (3); “wireless mouse comparison” position 13 (2); “wifi 7 mesh” position 33 (3); “best wifi 7 mesh uk” position 47 (2). Tiny impression counts mean these are discovery signals, not stable rankings.
- Breadcrumb enhancement: 21 valid, 0 invalid. Core Web Vitals: no field data yet for mobile or desktop. HTTPS report: 29 secure, 0 non-HTTPS (report coverage differs from total indexed URLs).
- Cloudflare AI crawler snapshot (last 7 days): 702 detected requests, 677 allowed, 25 unsuccessful, 633 HTTP 200 in overview. Detailed crawler table: Googlebot 210 allowed/11 unsuccessful; BingBot 23/0; GPTBot 90/2; ChatGPT-User 5/9; ClaudeBot 178/2; PerplexityBot 14/0; Meta-ExternalAgent 59/1. Dashboard subtotals may differ by view; preserve original view context. These are fetch metrics, not citations or search impressions.
- IndexNow accepted a notification for 45 URLs on 28 Dec 2026. Acceptance does not guarantee crawl or indexing. Do not resubmit or repeat URL Inspection requests without a specific reason and user approval.

## 2. Goals and measurement
Primary goals:
1. Grow relevant non-brand organic impressions and qualified clicks in UK first, US second.
2. Improve CTR for pages already receiving impressions.
3. Improve page-level positions by satisfying the exact buyer task and providing verifiable evidence.
4. Earn citations/mentions in Google generative search features and external AI answer engines.
5. Measure Amazon outbound engagement separately from Google clicks and GA4 sessions.

Measurement rules:
- Always record date range, report freshness, search type, country, device, page, query, clicks, impressions, CTR and position.
- Segment UK and US; never blend materially different airline, electrical, warranty, model or availability facts.
- Use GSC page-query pairs as primary prioritisation evidence. One-impression positions are hypotheses until repeated.
- Do not equate crawls, indexed URLs, impressions, AI crawler requests, AI citations, visits, or affiliate sales.
- GA4 currently showed no data received. Do not enable or change analytics until privacy/consent review and explicit approval. PR #38 remains separate and is not approved by this roadmap.

## 3. Workstreams and order

### A. Baseline and opportunity extraction
- Export GSC Performance by Pages and Queries for last 3 months and 28 days; split UK/US, mobile/desktop, Web search. Keep dated exports.
- Build a page-query matrix for all 37 guides. Identify: high impressions/low CTR; positions 4–20; relevant queries ranking 20–50; irrelevant queries; pages with no impressions.
- Validate each query against its actual landing page before changing copy.
- Check GSC Generative AI report separately; record only actual reported data and coverage dates.
- Review Bing Search Performance and Indexing separately. Existing URL inspection submissions must not be repeated.
- No new keyword subscription or paid tool purchase without approval.

### B. Page-level improvements (existing guides first)
Prioritise in this order, subject to GSC page-query validation:
1. Cabin Luggage UK (58 impressions in the observed page sample).
2. Electric Shavers (query “foil vs rotary shaver”, position 9.3, 3 impressions).
3. Gaming Mice (query “wireless mouse comparison”, position 13, 2 impressions).
4. Car Battery Chargers (warranty-related query position 5, 1 impression).
5. Wi-Fi 7 Mesh Routers (relevant query family observed).
6. Home Office Ergonomics and other pages with repeated relevant impressions.
- For each guide, review title/H1/SEO title/meta description, opening answer, headings, comparison criteria, evidence/source dates, internal links, image alt text, mobile readability and product/affiliate disclosure.
- Improve snippet clarity without keyword stuffing. Avoid false “best tested” language, fabricated hands-on experience, unsupported product rankings, current prices, availability or ratings.
- Preserve existing design components, product data, Amazon links/tags, layout and navigation. No product re-imports.
- One canonical guide per distinct buyer intent. Add sections/FAQs to existing pages rather than creating near-duplicate pages unless a genuinely different SERP intent is proven.

### C. Technical SEO and experience
- Do not rerun completed build/QA checks unless code changes justify them.
- Review GSC Core Web Vitals again when field data becomes available; meanwhile use existing Lighthouse/CI evidence rather than assuming CWV is poor.
- Maintain canonical HTTPS domain, production-only sitemap, preview noindex and current robots controls.
- Inspect actual response codes only for important URLs when evidence identifies a problem. Do not alter Cloudflare bot settings based solely on aggregate unsuccessful counts.
- Do not mark RSS or expected redirect paths as guide-indexing failures.

### D. Authority, trust and internal discovery
- Keep the central related-guides mapping already implemented for all 37 guides.
- Add or improve internal links only where they genuinely help the next buyer question; avoid sitewide repetitive link stuffing.
- Strengthen editorial transparency: research method, source dates, correction/contact path, affiliate disclosure and clear distinction between manufacturer specifications and editorial interpretation.
- Seek relevant, legitimate references and editorial mentions; no paid link schemes, mass directory submissions or automated spam.
- Continue Pinterest cadence already agreed (one post/day rotating five categories); do not change schedule or publish new Pins without approval.

### E. AI/GEO visibility (continue prior work; do not restart)
- Preserve prior audit: 30 pages reviewed, 19 questions tested, 14 usable answers and five recorded gaps. Retrieve the original detailed audit before implementing fixes; do not guess the fifth gap.
- Preserve original 25-guide intent map (`EXISTING_25_GUIDES_INTENT_MAP.md`); it is a legacy priority set, not the full current 37-guide catalogue.
- Continue the agreed validation questions: Portable Power Stations and Wi-Fi 7 Mesh Routers. Record exact prompt, engine, date, whether SmartPickHub is cited, cited URL, competitors/sources and missing evidence.
- Distinguish GPTBot (general crawler), ChatGPT-User (user-initiated retrieval), and OAI-SearchBot (search discovery). Absence from one dashboard view does not prove blocking. Do not change crawler access without verified evidence and approval.
- Make answers quotable through precise definitions, concise direct answers, transparent sources/dates, clear comparison tables, region-specific facts and useful original synthesis. Do not create generic AI filler or duplicate FAQs.
- Google Generative AI report, Bing AI performance and third-party answer-engine tests are separate data sources; do not combine their metrics.

### F. Analytics and conversion
- GSC clicks are not sessions; sessions are not Amazon clicks; Amazon reports are not website outbound clicks.
- GA4 showed no data received in the open account. Privacy/consent and PR #38 require separate review and approval before enabling.
- Later, define privacy-respecting outbound click measurement and reconcile with Amazon Associates reporting, without claiming every outbound click becomes an Amazon click or sale.

## 4. Operating cadence
For each target guide:
1. Capture GSC page-query evidence and current source snapshot.
2. Read the current repository content and relevant previous audit notes.
3. Produce a concise proposed change list with evidence and risks.
4. Wait for user approval before editing.
5. Work on a separate research branch; never commit directly to main.
6. Run only relevant targeted validation plus the existing required release checks when code changes warrant them.
7. Present PR and test evidence; wait for explicit merge approval.
8. After deployment, compare GSC at 14/28/90-day intervals where data volume allows; do not promise ranking gains.

## 5. Current active task: Cabin Luggage
- Current canonical slug: `cabin-luggage-uk-airline-size-buying-guide`.
- GSC page sample: 58 impressions, 0 clicks (from the observed Pages table; query report includes multiple suitcase-size variants).
- Product data entry last read in `src/data/products.json`:
  - Title: “Cabin Luggage UK: Airline Size Rules, Underseat Bags and 55cm Suitcases”.
  - SEO title: “Cabin Luggage UK: Airline Sizes and 55cm Suitcases”.
  - Meta description mentions exact dimensions, expandability, weight, capacity, wheels, locks and named airlines.
  - Opening clearly states there is no universal cabin-bag size and distinguishes under-seat from overhead allowances.
  - Airline rules are explicitly dated 7 Dec 2026 and tell travellers to recheck the live fare/booking.
  - Product records include manufacturer source URLs and notes; Amazon exact-SKU matches are not confirmed for all products. Preserve search destinations where exact listings are unverified.
- Initial review findings / candidate checks:
  1. The visible GSC queries include many close variants of cabin suitcase dimensions and size; consolidate them naturally around a useful size-comparison answer rather than creating separate pages.
  2. Query sample suggests the page has many impressions but mostly low positions (e.g. size variants commonly around 78–99); improve usefulness and snippet promise, but first obtain page-filtered query export to confirm exact query-to-page mapping.
  3. Ensure the first screen directly answers “under-seat vs overhead” and provides a compact airline comparison with allowance type, dimensions, weight, fare/add-on condition, checked date and official policy link.
  4. Keep dimensions consistent: include wheels/handles where airline policy says so; separate personal item from overhead bag; explain expandable depth.
  5. Add an explicit “check your booking” caution and link each carrier name to the official baggage policy source; verify official sources before updating the dated snapshot.
  6. Review SEO title/meta for clarity and click value, but do not change yet. Existing metadata is already relevant and descriptive.
  7. Verify whether current source notes and airline rules need refresh as of the actual review date; do not assert currentness based on the 7 Dec snapshot.
  8. Do not change products, affiliate links, layout, design, or publish any content until the user approves a specific change proposal.
- Status: research review started; no content/code edit made.

## 6. Explicit guardrails
- No production edits, deployments, page publication, deletions, product imports, affiliate-link changes, sitemap/robots/IndexNow actions, Cloudflare setting changes, analytics activation, paid tools, or Pinterest schedule changes without explicit approval.
- Never invent ASINs, prices, ratings, stock, product testing, search volume or rankings.
- Never repeat prior indexing requests or completed QA.
- Keep a clear distinction: completed/verified, partial, planned, unknown.

## 7. Handoff checklist for the next chat
1. Read this roadmap and `docs/SEO/SEARCH_CRAWL_AI_VISIBILITY_EVIDENCE_2026-12-29.md`.
2. Read `EXISTING_25_GUIDES_INTENT_MAP.md` and locate the original AI/GEO audit (30 pages / 19 questions / 14 answers / five gaps).
3. Confirm latest main SHA and PR #57 status; do not merge without approval.
4. Continue Cabin Luggage from the current product record and the GSC evidence; next obtain page-filtered query data if available, then prepare an evidence-based change proposal.
5. Keep all work on a separate branch and wait for approval before editing or publishing.
