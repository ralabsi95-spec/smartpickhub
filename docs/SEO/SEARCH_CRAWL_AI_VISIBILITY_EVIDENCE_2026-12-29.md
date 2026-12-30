# Search, Crawl & AI Visibility Evidence — 2026-12-29

## Purpose
Record the user's 29 Dec 2026 screenshots and decisions without changing the production site, Cloudflare settings, sitemap, robots rules, or requesting additional indexing.

## Confirmed site baseline
- Production domain: https://smartpickhub.net
- Hosting: Cloudflare Pages.
- Published inventory previously verified in repository: 37 approved guides and 146 products.
- Sitemap: 45 URLs (37 guides + 8 static pages), previously reported successfully discovered by Google and Bing.
- IndexNow: accepted notification for 45 URLs on 28 Dec 2026. Acceptance does not guarantee crawling or indexing.

## Google Search Console evidence supplied 29 Dec 2026
### Page indexing
- Indexed: 45 pages.
- Not indexed: 3 pages across 3 reasons.
- The 3 examples shown:
  1. `https://smartpickhub.net/cdn-cgi/l/email-protection` — Not found (404), last crawled 23 Dec 2026. This is a Cloudflare email-protection path, not a buying guide.
  2. `http://smartpickhub.net/` — Page with redirect, last crawled 24 Dec 2026. Expected HTTP-to-HTTPS canonicalisation behaviour; the HTTPS homepage is the preferred URL.
  3. `https://smartpickhub.net/rss.xml` — Crawled - currently not indexed, last crawled 23 Dec 2026. RSS is a feed, not a normal landing page intended to rank.
- The indexed-pages sample shows guide URLs and static pages, with crawl dates mainly 23–25 Dec 2026. The report lists 45 indexed pages, matching the known sitemap count. This is strong evidence that Google has crawled and indexed the site's current URL set; it is not evidence of meaningful rankings or traffic yet.
- Do not press Validate Fix for these three items based on the screenshots alone. No change is currently indicated.

### Search performance
- Date range selected: 3 months.
- Total impressions: 226.
- Clicks: 0.
- Average CTR: 0%.
- Average position: 47.
- The Pages tab showed 34 rows in the report; top examples included:
  - Cabin luggage guide: 58 impressions.
  - /guides/: 36 impressions.
  - Espresso coffee machines: 11 impressions.
  - Tablets for work/study: 10 impressions.
  - Sewing machines: 10 impressions.
- The Queries tab included terms such as “smart locker buyer's guide” and “smart locker buying guides”. These may be weakly relevant or irrelevant query matches; do not treat them as confirmed target keywords or evidence of conversions.
- Interpretation: Google visibility has begun (impressions and indexed pages), but the site has not yet generated clicks in the selected report period. Average position 47 indicates low visibility. Prioritise relevance, snippets, internal linking and content usefulness rather than requesting indexing again.

## Cloudflare AI Crawl Control evidence supplied 29 Dec 2026
### Overview (Last 7 days)
- 702 requests detected from AI crawlers.
- 677 allowed requests; 25 unsuccessful requests.
- 633 crawls received HTTP 200 (overview summary).
- Most crawled path: homepage `/` with 41 successful requests.
- ClaudeBot: 180 requests in the overview summary.
- Google crawlers accessed 7.23 MB of images.
- The screenshot's detailed crawler table reports:
  - Googlebot: 210 allowed, 11 unsuccessful.
  - ClaudeBot: 178 allowed, 2 unsuccessful.
  - GPTBot: 90 allowed, 2 unsuccessful (another overview card showed 95; retain the detailed Security table value as the explicit allowed count and note dashboard aggregation can differ).
  - ChatGPT-User: 5 allowed, 9 unsuccessful.
  - Meta-ExternalAgent: 59 allowed, 1 unsuccessful.
  - Baidu: 47 allowed, 0 unsuccessful.
  - Applebot: 35 allowed, 0 unsuccessful.
  - BingBot: 23 allowed, 0 unsuccessful.
  - PerplexityBot: 14 allowed, 0 unsuccessful.
  - Internet Archive: 10 allowed, 0 unsuccessful.
  - Bytespider: 6 allowed, 0 unsuccessful.
- The active-crawler table did not show a separate OAI-SearchBot activity row in the supplied view. This is not enough to conclude that OAI-SearchBot is blocked or that it has never visited.
- User clicked the ChatGPT-User row but no drill-down details appeared. Do not ask them to click it again.
- Do not change Block Crawler switches, AI Crawl Control policies, Bot Fight Mode, or other Cloudflare settings. The supplied settings screenshot showed Cloudflare managed rules enabled by default; AI Labyrinth and Bot Fight Mode appeared off.

### Most-crawled paths (AI crawler metrics, Last 7 days)
- `/`: 32 requests in the path table.
- `/guides/home-nas-storage-us-uk/`: 16.
- `/_astro/Layout.DdhmHG1O.css`: 14.
- `/images/webp/home-air-purifiers-us-uk.webp`: 13.
- `/guides/cabin-luggage-uk-airline-size-buying-guide/`: 11.
- `/affiliate-disclosure/`: 10.
- `/_astro/Layout.BoMZPYV_.css`: 10.
- `/guides/`: 9.
- `/contact/`: 9.
- `/about/`: 9.
- Note: this path report aggregates AI crawler traffic; it does not identify which crawler requested each path or prove that every request was a search-engine crawl.

## Previously established AI visibility work — preserve, do not restart
- A prior AI/GEO audit reviewed 30 pages and tested 19 questions; 14 produced usable answers.
- Five gaps were recorded: clearer free-guide information, editorial contact route, error-reporting route, and accessibility-related discoverability/usability (the prior audit grouped these into five findings; retrieve its detailed source before implementing).
- No changes from that audit had been implemented at the time it was recorded.
- A specific ergonomic-keyboard query was tested across ChatGPT, Gemini and Perplexity: SmartPickHub appeared in 0 of 3 results.
- Possible content gaps identified for that query: a direct concise answer, a scannable comparison table, UK layout/price/VAT context, and multiple trustworthy source links.
- The agreed next validation topics were Portable Power Stations and Wi-Fi 7 Mesh Routers before deciding on content changes.
- The original 25-guide priority set was already mapped in `EXISTING_25_GUIDES_INTENT_MAP.md` (PR #29). Do not recreate the keyword/intent map. The 25 legacy topics are:
  1. Home Office Ergonomics
  2. Portable Power & Travel Tech
  3. Smart Home Security Cameras
  4. Wi-Fi 7 Routers & Mesh Systems
  5. USB-C GaN Chargers
  6. Webcams for Video Calls & Streaming
  7. 4K USB-C Monitors
  8. Thunderbolt & USB-C Docking Stations
  9. Portable SSDs
  10. Air Fryers
  11. Cordless Vacuum Cleaners
  12. Cordless Drills
  13. Robot Vacuum & Mop Combos
  14. Noise-Cancelling Headphones
  15. Wireless Earbuds
  16. Home Air Purifiers
  17. Home Espresso Machines
  18. Tablets for Work & Study
  19. Dash Cameras
  20. Portable Projectors
  21. Home & Small-Business NAS
  22. Electric Toothbrushes
  23. Wireless Gaming Mice
  24. Smartwatches
  25. Home & Small-Office Printers
- This is a legacy priority set, not the full current catalogue (which was later verified at 37 guides).

## Decisions and constraints
- No production content, code, metadata, canonical, robots, sitemap, Cloudflare setting, or affiliate destination was changed in this session.
- No new Google/Bing URL Inspection requests were submitted.
- No repeat IndexNow submission was made.
- Do not interpret crawler requests as AI citations, recommendations, search impressions, or indexed pages.
- Keep OAI-SearchBot status unconfirmed until a trustworthy per-crawler record is available. Do not unblock/allow or block any crawler based on absence from a screenshot.
- Avoid reopening the ChatGPT-User row; user confirmed it yielded no details.
- Keep the AI/GEO 30-page audit and original 25-guide intent map as existing work; continue from the recorded findings instead of repeating them.

## Next actions (read-only / research first)
1. Preserve this evidence snapshot and compare future GSC indexing/performance reports against it.
2. Analyse the 3 excluded URLs as above; no fix validation is warranted from current evidence.
3. Review the 25-guide intent map and prior AI/GEO audit source, then continue the agreed two-query AI visibility test (Portable Power Stations, Wi-Fi 7 Mesh Routers).
4. For those tests, record engine, exact query, date, whether SmartPickHub is cited, cited URL, competitors cited, and missing evidence/content elements.
5. Only after both tests, propose narrowly scoped content improvements for approval. Do not publish or merge without explicit approval.
6. Revisit ChatGPT-User unsuccessful requests only if Cloudflare provides a useful request-level export/log; do not ask the user to repeat the failed click.
