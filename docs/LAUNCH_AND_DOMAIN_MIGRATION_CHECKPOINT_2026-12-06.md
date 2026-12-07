# SmartPickHub — Launch Completion & .com Migration Checkpoint

**Date:** 6 December 2026  
**Working branch:** `research/buyer-intent-1000-batch-01`  
**Purpose:** Prioritise completion of publishable pages and prepare a complete custom-domain migration.  
**Execution state:** Preparation only. No production deployment, DNS change, domain purchase, merge, or indexing change has been performed.

## 1. Owner's current priority

The current priority supersedes further keyword-universe expansion for the immediate workstream:

1. Complete and validate the existing guide pages.
2. Prepare the complete site for publication on a custom `.com` domain.
3. Preserve the existing site, content, affiliate tracking, URLs and SEO signals during migration.
4. Perform one consolidated QA/release pass, then request explicit owner approval for cutover.

Do not continue expanding the 5,000-phrase research programme until the launch-critical page work is ready, unless the owner changes this priority.

## 2. Verified repository state

On the working research branch, `src/data/products.json` currently contains:

| Measure | Current branch |
|---|---:|
| Guide records | 32 |
| Product records | 125 |
| Guides marked `published` and editorially approved | 25 |
| Guides marked `draft` | 7 |

The 32 guide routes are generated dynamically from the catalogue; they are not 32 hand-maintained page files. The production build emits only records marked `published` with `editorialStatus: Approved for publication`. Preview builds can render drafts for review.

The seven draft guide records are:

1. Sewing Machines UK
2. Garment Steamers UK
3. Electric Shavers UK
4. Car Battery Chargers UK
5. Portable Tyre Inflators UK
6. Travel Backpacks UK
7. Cabin Luggage UK

Their current status strings explicitly retain pending final SERP, availability, retailer/Amazon, policy or owner approval checks. They must not be silently changed to published. Complete the evidence and editorial review for each record, then request owner approval before changing publication status.

The repository's root README and some older launch documents still describe earlier snapshots (25 guides / 100 products, or older zero-approval states). Use the live catalogue JSON and this dated checkpoint for the current research-branch counts; do not conflate research-branch content with the currently deployed production site.

## 3. Domain migration preparation completed

The original site configuration assumed `smartpickhub.pages.dev` was the only production hostname. This would incorrectly classify a new `.com` hostname as preview and emit `noindex,nofollow`.

The following source changes were made on the research branch only:

- `astro.config.mjs`: production hostname is configurable through `PUBLIC_SITE_URL`; preview hostname through `PREVIEW_SITE_URL`. Builds are production only when `DEPLOYMENT_ENV=production` or `CF_PAGES_BRANCH=main`; otherwise they default to the preview hostname.
- `src/layouts/Layout.astro`: indexing mode now follows the explicit production/preview environment, not a hard-coded hostname comparison. Canonicals and social-image URLs continue to derive from `Astro.site`.
- `src/pages/robots.txt.js`: production robots output is enabled only for an explicit production build or Cloudflare's `main` branch. Local/preview builds remain disallowed. Newline escaping was read back and corrected.

These changes do not enable indexing by themselves. They prepare the source code to use a custom production hostname after Cloudflare environment configuration and owner approval.

## 4. Required production environment after domain purchase

Set these only in the appropriate Cloudflare Pages project/environment; do not commit secrets:

| Variable | Production value |
|---|---|
| `PUBLIC_SITE_URL` | `https://<owner-approved-domain>.com` |
| `DEPLOYMENT_ENV` | `production` |
| `CF_PAGES_BRANCH` | Cloudflare supplies `main` for the production branch |
| `PREVIEW_SITE_URL` | Keep the existing preview hostname in preview environment |

Keep the preview project on its preview branch and confirm its output remains `noindex,nofollow` with `Disallow: /`.

## 5. Full migration runbook

### Phase A — choose and purchase the domain (owner action)
- Confirm the exact domain spelling before purchase; do not assume availability.
- Prefer Cloudflare Registrar if the required TLD and account eligibility permit it, to simplify DNS management; otherwise use a reputable registrar and point authoritative DNS to Cloudflare.
- Enable registrar lock and account MFA. Keep recovery details and ownership under the site owner's control.
- Do not cancel or remove the current Pages hostname.

### Phase B — attach the domain to Cloudflare Pages
- Add the owner-approved custom domain to the existing production Pages project `smartpickhub`, not `smartpickhub-preview`.
- Configure apex and `www` deliberately. Choose one canonical hostname (apex or www) and make the other a single-hop 301 redirect.
- Wait for Cloudflare domain validation and active TLS before cutover.
- Do not change the repository production branch or disconnect the existing deployment while domain validation is pending.

### Phase C — prepare the release candidate
- Select the exact reviewed commit from the research/release branch; never deploy the research branch merely because it has the newest keyword data.
- Confirm the release includes only owner-approved guide records.
- Verify the Amazon UK tracking ID `smartpickhubu-21` on all UK destinations. Keep US `smartpickh0bc-20` only where the page intentionally serves US shoppers.
- Preserve search URLs as search URLs. Do not invent or infer ASINs, prices, stock, ratings, review counts or hands-on tests.
- Keep only images with documented commercial-use rights. Editorial cover art must not be presented as product photography.
- Confirm legal/disclosure, contact/about information if present, RSS and all navigation routes.

### Phase D — hostname, SEO and integrations
- Set `PUBLIC_SITE_URL` to the exact approved HTTPS canonical hostname and `DEPLOYMENT_ENV=production` in the production Pages environment.
- Confirm canonical tags, Open Graph URLs, Twitter image URLs, JSON-LD, RSS absolute links and sitemap URLs all use the new host.
- Confirm production `robots.txt` allows crawling and references the new sitemap; confirm preview remains blocked and noindex.
- Add/verify the custom domain in Google Search Console. A Domain property verified by DNS may cover subdomains; verify the actual property and ownership state rather than assuming it.
- Submit the new sitemap and monitor processing. Do not promise indexing or rankings.
- Re-verify Pinterest domain ownership for the custom domain; the existing meta verification tag is present, but ownership for the new domain is not yet confirmed.
- Recheck IndexNow host/key verification. Do not send notifications until the new hostname's key file and host are validated.
- Verify analytics and affiliate-click measurement on the new host. Keep website outbound clicks distinct from Amazon Associates reporting.

### Phase E — redirects and preserving the old site
- Configure a single-hop permanent 301 redirect from every old production URL on `smartpickhub.pages.dev` to the equivalent path on the chosen custom domain, preserving query strings where appropriate.
- Redirect the old host at the Cloudflare edge using a hostname-matched redirect rule; do not rely on a path-only Pages redirect file to distinguish hostnames.
- Preserve each guide slug and trailing-slash convention. Do not redirect all pages to the homepage.
- Keep the old hostname active and redirecting; do not delete the Pages project.
- Verify old-to-new mappings, canonical consistency, no redirect loops and no chains.

### Phase F — consolidated acceptance and cutover
- Run one full QA pass on the exact release candidate after the batch is complete. Avoid repetitive CI runs before then, respecting the Actions-minute constraint.
- Build and inspect all routes; validate links, sitemap, robots, canonical, JSON-LD, mobile layout, accessibility, image assets, affiliate tags and redirect map.
- Retain a known-good previous deployment and source commit for rollback.
- Owner must approve the exact domain, commit SHA, Cloudflare project, indexing state and cutover window.
- After approval, deploy, verify HTTPS and routes, enable indexing, apply redirects, submit sitemap, and record all results.

## 6. Release blockers and completion criteria

| Workstream | Current state | Completion evidence required |
|---|---|---|
| Existing 25 guides | Marked published/approved in this research catalogue | Final release-candidate audit; no re-authoring or duplicate work |
| Seven additional guides | Draft; not approved | Evidence checks, SERP/retailer checks, editorial QA, owner approval |
| Product records | 125 total on research branch | Identity, exact model/region, manufacturer evidence, limitations and destination checks |
| Affiliate | IDs configured in source | Live destination checks and account/tag confirmation; no fabricated direct ASINs |
| Product imagery | Use rights policy applies | Exact-model asset and documented rights, or retain text card |
| Custom domain | Not purchased/selected in this checkpoint | Owner-selected domain, purchase and Cloudflare validation |
| Canonical / sitemap / robots | Source prepared for configurable host | Production build verification on actual domain |
| Redirects | Not configured | Per-route 301 map and loop/chain validation |
| GSC / Pinterest / IndexNow | Existing host state does not prove new-host verification | New-host ownership and sitemap/key acceptance evidence |
| Backup / rollback | Source history available; production rollback target not freshly verified | Named known-good deployment and restore procedure |
| QA | No tests run in this checkpoint | One consolidated QA report on final release SHA |

## 7. Explicitly not done

- No domain was purchased or registered.
- No DNS, Cloudflare Pages settings, environment variables, TLS, redirects or production deployment were changed.
- No content, product records, guide publication statuses, affiliate identifiers or public URLs were changed.
- No changes to `main`, no merge, PR, build, test, GitHub Actions run or indexing request was made.
- No Amazon product listing, ASIN, price, rating, review, stock or product image was invented.
- The seven draft guides remain drafts.

## 8. Exact next actions

1. Complete the seven draft guide audits in batches, preserving all existing source notes and product records.
2. Build a release inventory showing the 25 already-published guides plus only newly approved additions.
3. Confirm the exact `.com` domain with the owner before any purchase or DNS action.
4. Finish the single consolidated QA and produce a signed-off migration manifest before cutover.

**Latest code commits on this branch:**
- `127d9f7be871ec287eef4307ed8b9a9e3af7107b` — configurable production/preview site URL.
- `4a63de2860a1c39376a48c36d3de10bfb689fd0e` — environment-based indexing mode.
- `a65407cc1a72d1fdc706b7b025936548dfc10d94` — corrected robots output generation and verified newline escaping by readback.


## 9. Draft catalogue structural preflight — 6 December 2026

A read-only inspection of the seven draft guide records was completed after the launch pivot. No catalogue fields were changed.

| Draft guide | Products | HTTPS source fields | Source notes | US + UK search identifiers | Pros/cons present |
|---|---:|---:|---:|---:|---:|
| Sewing Machines UK | 4 | 4/4 | 4/4 | 4/4 | 4/4 |
| Garment Steamers UK | 3 | 3/3 | 3/3 | 3/3 | 3/3 |
| Electric Shavers UK | 4 | 4/4 | 4/4 | 4/4 | 4/4 |
| Car Battery Chargers UK | 3 | 3/3 | 3/3 | 3/3 | 3/3 |
| Portable Tyre Inflators UK | 4 | 4/4 | 4/4 | 4/4 | 4/4 |
| Travel Backpacks UK | 4 | 4/4 | 4/4 | 4/4 | 4/4 |
| Cabin Luggage UK | 3 | 3/3 | 3/3 | 3/3 | 3/3 |
| **Total** | **25** | **25/25** | **25/25** | **25/25** | **25/25** |

Additional structural observations:
- No identifier in these 25 records is a 10-character ASIN-shaped value; all remain marketplace search phrases.
- No missing source note, US/UK search identifier, pros list or cons list was found in this read-only pass.
- This is a schema/content-presence preflight only. It does **not** prove that source URLs currently resolve, product models are in stock, retailer/Amazon search results match the exact model, SERP intent is validated, claims are fully accurate, or a guide is editorially approved.
- No build, tests, CI, GitHub Actions, live link checking or deployment was run. These remain part of the single consolidated QA stage after the editorial work is complete.

 
---

## Owner decision superseding the earlier sequence — 6 December 2026

The owner clarified that no domain is selected or purchased. The previously discussed SmartPickHub.com is unavailable and must not be assumed or used. The required sequence is now:

1. Complete the 10,000 exact-normalized unique buyer-intent candidate phrase target (5,000 UK / 5,000 US).
2. Complete the website and editorial release candidate.
3. Run the single consolidated QA pass.
4. Publish a **non-indexable review build** to the existing isolated preview environment for owner inspection.
5. After owner approval, check currently available domain options; the owner purchases the selected domain.
6. Migrate the complete approved site to that domain, preserve paths and SEO signals, and cut over only after explicit approval.

### 10,000 phrase baseline
- UK: 2,610 / 5,000; remaining 2,390.
- US: 3,060 / 5,000; remaining 1,940.
- Combined: 5,670 / 10,000 (56.7%); remaining 4,330.
- These are exact-normalized candidate phrases, not qualified intent clusters, measured search demand or page count. The final qualified intent count remains unknown.
- Do not double-count the overlapping 1,000-row canonical inventory.

### Application corrections made on this branch
The owner-review build must expose drafts without leaking them into a public production build. The following source files now use a consistent deployment-mode rule:
- astro.config.mjs
- src/layouts/Layout.astro
- src/pages/robots.txt.js
- src/pages/guides/[slug].astro
- src/pages/index.astro
- src/pages/guides/index.astro
- src/pages/sitemap.xml.js
- scripts/validate-distribution.mjs

Preview behaviour: all 32 research guide records can be browsed, with seven drafts labelled “Draft · preview only”; preview meta robots is noindex/nofollow and robots.txt disallows crawling. Production behaviour: homepage, guide library, generated guide routes and sitemap include only the 25 guides explicitly marked published and editorially approved. Preview site URL remains configurable independently from production URL.

A previously identified homepage issue was corrected: it had displayed draft guide links/counts even though production did not generate draft routes. The homepage and guide library now follow the same route eligibility policy.

### Verification limits
- Source files were read back from GitHub after updates.
- No build, test, smoke test, accessibility run, CI, GitHub Actions, deployment or live preview verification has been performed.
- No Cloudflare Pages settings, preview branch settings, production settings, DNS, redirects, indexing, GSC, Pinterest or IndexNow state was changed.
- The expected review URL is https://smartpickhub-preview.pages.dev/ but the deployment trigger/branch mapping must be confirmed before claiming that a preview is live.

Operational source: research/BUYER_INTENT_10000_PROGRAMME_PLAN_2026-12-06.md


## 10. Site trust page addition — 6 December 2026
- Added src/pages/about.astro with a factual overview of SmartPickHub, research approach, affiliate links and regional model checks.
- Added About to primary navigation and the sitemap.
- Added About to the smoke-test static-route count and accessibility route list.
- Added an explicit review-only banner to preview builds, plus preview-specific browser titles, canonical social URL and Twitter metadata.
- Contact, Privacy Policy and Terms pages remain unbuilt because public contact details and exact data/analytics handling have not been confirmed. Do not invent these details; treat them as launch blockers.
- No build or tests run; source changes are read back separately before the final consolidated QA.


## 11. Release smoke-test and privacy transparency update — 6 December 2026
- Smoke-test now checks environment-specific indexing, selected-host sitemap and canonical URLs, Open Graph URL equality, the About route and eligible guide-route set. It can validate a future custom host via PUBLIC_SITE_URL.
- The About route is included in the sitemap and accessibility route list.
- Amazon UK Associates Participation Requirements require accurate disclosure of data collection/use/storage/disclosure, including applicable third-party cookies/advertising technologies; a privacy policy or equivalent disclosure is needed. The existing commission disclosure is not a complete privacy statement. See https://affiliate-program.amazon.co.uk/help/operating/policies.
- Do not claim analytics/cookies are absent without checking Cloudflare and connected services. Contact, Privacy Policy and Terms remain incomplete.
- No tests or build run.


## Owner priority superseding the previous sequence — 7 December 2026
The owner has directed that the existing repository material be prepared for release now; do not delay website/release preparation to reach 10,000 candidate phrases. Pause external/new keyword expansion until the current release candidate is prepared and reviewed. Further research expansion can resume later.

### Verified inventory and count interpretation
- Direct parse of `src/data/products.json`: **32 guides / 125 products** on this research branch: **25 published + editorially approved guides / 100 products** already in the existing production baseline, plus **7 drafts / 25 candidate products**. Preserve the approved 25/100; do not re-import or rewrite them.
- Seven drafts: Sewing Machines UK (4 products), Garment Steamers UK (3), Electric Shavers UK (4), Car Battery Chargers UK (3), Portable Tyre Inflators UK (4), Travel Backpacks UK (4), Cabin Luggage UK (3). All remain drafts; no publication status changed.
- Keyword census after the 63-phrase addition: 5,790 batch-source rows; 5,783 exact-normalized unique batch-source phrases; plus 1,000 canonical inventory phrases with zero exact overlap = **6,783 exact-normalized unique candidates** (UK 3,533; US 3,250).
- The nine historical audit chunks contain 5,677 rows, but mirror 4,677 source records plus the 1,000 canonical inventory. Raw appearances across source rows + canonical inventory + audit chunks = **12,467**, not 12,467 unique candidates. Never add historical audit mirrors to the canonical count.
- The 241/241 semantic review and 19/19 proxy groups remain closed. Controlled Google capture remains 0/19 pairs and 0/38 queries. Do not reopen completed reviews or claim Google Top 10 evidence.

### Release preparation status
- Created `docs/RELEASE_CANDIDATE_PREPARATION_MANIFEST_2026-12-07.md` with the exact 25 approved / 7 draft inventory, per-draft remaining gates, trust/legal page blockers, preview safety and consolidated QA plan.
- Existing code-level publication gate is present on this branch: production routes/home/index/sitemap emit only published + editorially approved guides; preview can show all 32 and marks drafts. `scripts/validate-distribution.mjs` checks the generated route set.
- **Preview safety blocker:** `smartpickhub-preview.pages.dev` is explicitly not access-restricted. noindex and robots disallow are not privacy/access controls. Do not deploy/share draft content there until access protection is confirmed/enabled.
- About, Affiliate Disclosure and How We Research exist. Contact, Privacy/data-use disclosure and Terms remain incomplete pending owner-supplied public contact and verified hosting/analytics/cookie/consent/operator facts. Do not invent these.
- All seven drafts remain unapproved pending exact model/bundle, retailer/Amazon search relevance, query-level SERP/editorial and other guide-specific checks. Structural preflight is not substantive QA.
- One consolidated QA pass is still pending on a frozen release SHA; no tests/build/CI/deployment were run in this update.

### Explicit non-actions
No publication status, product data, production/main, Cloudflare, DNS, domain, preview deployment, sitemap submission, indexing, Pinterest, IndexNow, PR, merge or production deployment changed. Work remains research-only on `research/buyer-intent-1000-batch-01`.
