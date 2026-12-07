## Release preparation checkpoint — 7 December 2026

- Current owner priority is to prepare the existing catalogue for release; new keyword expansion is paused.
- Research branch contains 32 guides / 125 products: 25 approved guides / 100 products plus 7 draft guides / 25 candidate products. The 25/100 approved baseline is preserved.
- Internal content/schema review of all seven drafts is complete. All 25 product records have the expected UK/US marketplace search identifier fields and source notes; the page template consumes them. See `docs/DRAFT_GUIDE_CONTENT_AUDIT_2026-12-07.md`.
- The seven drafts remain drafts. Exact model/bundle/manual, retailer/Amazon relevance, airline-policy and SERP checks remain open; internal completeness is not publication approval.
- Contact, Privacy/data-use and Terms pages remain incomplete pending verified owner/operator/contact and data-handling facts.
- Preview remains not access-restricted. Do not share draft preview content until access protection is confirmed.
- No build, test, CI, preview deployment, production change or publication was performed in this checkpoint.

# SmartPickHub

UK-first, research-led affiliate buying guides, with a secondary US marketplace track.

## Current production environment
- Production: https://smartpickhub.pages.dev/ (Cloudflare Pages + Astro).
- Preview: https://smartpickhub-preview.pages.dev/ (must remain noindex/nofollow and crawl-disallowed).
- Source repository: https://github.com/ralabsi95-spec/smartpickhub
- Production branch: `main`.
- The former InfinityFree domain/hosting and former WordPress site are cancelled and completely outside SmartPickHub. Do not access, connect, edit, migrate, redirect, import from, or use them as fallback or data source.

## Current release (19 November 2026)
- 25 buying guides / 100 product records are owner-approved and published in the repository.
- Amazon UK tracking ID: `smartpickhubu-21`; secondary US ID: `smartpickh0bc-20`.
- Product identifiers are marketplace search phrases, not verified direct ASIN links. Do not invent ASINs, prices, ratings, reviews, stock, discounts or hands-on testing.
- Product imagery is optional. Use only exact-model images with documented commercial reuse rights; otherwise retain the existing text-based product information card.
- Production sitemap contains 28 URLs. Robots allows crawling; this does not guarantee Google/Bing indexing.
- Five category-specific RSS feeds are live and connected to their matching Pinterest boards per owner confirmation. Actual feed ingestion and Pin publication have not been independently verified; do not claim a Pin was published without Pinterest-side evidence.
- IndexNow key file is live. Guarded notification is gated on successful main CI and verified production deployment. Do not claim a notification until the workflow result confirms acceptance.
- Google Search Console sitemap processing/submission remains unconfirmed; OpenSEO currently has no connected GSC or GA4 account.

## Current audit snapshot
- Latest production deployment marker: `88f7f86d6083e2546f229d0ba4c6258df30dc62b`.
- Fresh OpenSEO audit: 28/28 pages crawled, all HTTP 200, indexable and in sitemap; no critical crawl issues.
- Informational SEO improvements: 21 title tags exceed the audit's 60-character recommendation; 4 meta descriptions exceed 160 characters. Preserve visible guide H1s; use separate concise SEO titles where appropriate.
- Catalogue: 25 guides / 100 products; four products per guide; all product records have manufacturer sources and US/UK marketplace search identifiers.
- OpenSEO has 32 saved UK keyword records, including dehumidifier and heated-clothes-airer research. Provider volume/difficulty/CPC figures are third-party estimates, not first-party traffic. The US seed universe remains hypotheses until separately measured.

## Project continuity and safety
- Read [AGENT_HANDOFF.md](AGENT_HANDOFF.md) before work and [MASTER_PROJECT.md](MASTER_PROJECT.md) for the chronological record.
- [25-guide editorial approval audit](EDITORIAL_APPROVAL_AUDIT_25_GUIDES.md) records the evidence scope and regional caveats.
- [Product ingestion playbook](PRODUCT_INGESTION_PLAYBOOK.md) governs safe product research and intake.
- [Product structured-data policy](PRODUCT_STRUCTURED_DATA_POLICY.md) is mandatory for every new product, guide JSON-LD change and Product rich-result eligibility decision.
- [Product discovery and million-record scale plan](PRODUCT_DISCOVERY_AUTOMATION_SCALE_PLAN.md) defines the keyword, buyer-intent, trend, AI visibility and automation roadmap.
- Do not re-import products or repeat the 25-guide release.
- Never publish, delete, or materially change production content without owner approval.
- Do not run `npm audit fix --force`, blind major upgrades, or destructive dependency changes.
- No paid service, API or subscription without owner approval.

## Development commands
```bash
npm ci
npm run dev
npm run check
npm run validate
npm run keywords
npm run import:self-test
npm run import:integration-test
npm run build
npm run smoke
npm run accessibility
npm run audit-report
```


## Latest deployment checkpoint (19 November 2026)
- Production deployment marker confirms main commit `88f7f86d6083e2546f229d0ba4c6258df30dc62b`.
- PR #10's full PR-head quality workflow #825 passed before merge; the post-merge IndexNow notification result still requires separate confirmation.
- See `AGENT_HANDOFF.md`, `MASTER_PROJECT.md` and `SEARCH_DISCOVERY_INDEXING_LIFECYCLE.md` for the current operating state and scale-up plan.


## Research and growth plans
- [US market, global trend radar and civil-preparedness opportunity plan](US_GLOBAL_TREND_PREPAREDNESS_PLAN.md) — separate US keyword discovery, event-led demand validation, GTA VI launch snapshot, and non-alarmist household resilience research. All unmeasured terms remain hypotheses; no paid research or product intake is implied.


## Launch priority update — 6 December 2026
The immediate owner priority is now to complete publishable pages and prepare the full migration to an owner-selected `.com` domain. Further keyword-universe expansion is paused for this launch workstream.

- Research branch catalogue: **32 guides / 125 product records**.
- Of these, **25 guides are marked published and editorially approved**; **7 remain drafts** and must complete their evidence/editorial checks and owner approval before publication.
- These are dynamically generated routes from `src/data/products.json`; do not recreate pages manually or repeat the 25-guide release.
- The current production snapshot remains separately documented as 25 guides / 100 products; do not assume research-branch records are already deployed.
- Custom-domain source preparation and the full migration gates are documented in [Launch & Domain Migration Checkpoint](docs/LAUNCH_AND_DOMAIN_MIGRATION_CHECKPOINT_2026-12-06.md).
- Three source files were made domain/environment-aware on this research branch only. No production deployment, DNS, Cloudflare settings, domain purchase, tests, Actions, merge or indexing changes occurred.
- Keep preview noindex and crawl-disallowed. Production must use the owner-approved domain via `PUBLIC_SITE_URL` and an explicit production environment.

 
## Owner priority update — 6 December 2026
- New research target: **10,000 exact-normalized unique buyer-intent candidate phrases**, split 5,000 UK / 5,000 US.
- Latest reconciled baseline: 5,670 / 10,000 (56.7%): UK 2,610; US 3,060. Remaining arithmetic: UK 2,390; US 1,940.
- Phrase candidates are not measured search demand, qualified intent clusters, products or pages. Do not generate one URL per phrase; build pages from defensible, evidence-led topic clusters.
- The preferred .com is unavailable; no domain has been selected or purchased. Finish the research corpus and website first, then deploy a non-indexable review build to the existing isolated preview environment for owner approval.
- Operational plan: [10,000 buyer-intent programme](research/BUYER_INTENT_10000_PROGRAMME_PLAN_2026-12-06.md).
- Preview/production guide filtering has been aligned across homepage, guide library, route generation, sitemap, robots and distribution validation. Drafts are preview-labelled; production emits approved pages only.
- All work remains on the research branch. No build/tests/Actions, merge, production deployment, Cloudflare setting, DNS or domain purchase occurred.

- Latest continuation handoff: [AGENT_HANDOFF_2026-12-06_LAUNCH.md](research/AGENT_HANDOFF_2026-12-06_LAUNCH.md).

- About page added on the research branch; Contact, Privacy Policy and Terms remain launch blockers pending owner contact/data-handling details. Current gaps are tracked in [Launch Readiness Gaps](docs/LAUNCH_READINESS_GAPS_2026-12-06.md).


## Latest buyer-intent corpus snapshot — 6 December 2026
- Research branch candidate corpus: **6,299 / 10,000 (62.99%)** exact-normalized phrases: UK **3,149 / 5,000**, US **3,150 / 5,000**; remaining **3,701** (UK 1,851; US 1,850).
- Latest addition: 100 UK residential solar PV candidates, IDs UK-SPV-001..100. Exact-normalized collision screening against the 9 audit chunks and four subsequent candidate batches accepted all 100 with zero exact collisions.
- Counts represent candidate phrase text only, not validated search demand, semantic/SERP-qualified intent clusters, products or approved pages. Do not repeat the completed 241/241 semantic review.
- Details: [UK solar PV candidate batch](research/BUYER_INTENT_UK_SOLAR_PV_BATCH_01.csv) and [evidence/method note](research/BUYER_INTENT_UK_SOLAR_PV_BATCH_01.md).


## Latest buyer-intent corpus snapshot — 6 December 2026
- Research branch candidate corpus: **6,399 / 10,000 (63.99%)** exact-normalized phrases: UK **3,149 / 5,000**, US **3,250 / 5,000**; remaining **3,601** (UK 1,851; US 1,750).
- Latest addition: 100 US residential solar PV candidates, IDs US-SPV-001..100. Exact-normalized screening across the 9 audit chunks, 11 historical US batch files and five subsequent candidate files found zero exact collisions.
- Counts are candidate phrases only, not measured demand, semantic/SERP-qualified intent clusters, products or approved pages. Do not repeat completed 241/241 semantic review.
- Details: [US solar PV candidate batch](research/BUYER_INTENT_US_SOLAR_PV_BATCH_01.csv) and [evidence/method note](research/BUYER_INTENT_US_SOLAR_PV_BATCH_01.md).



## Buyer-intent research progress — 6 December 2026

The research branch has reached **6,499 / 10,000 exact-normalized candidate phrases (64.99%)**: UK 3,249 / 5,000 and US 3,250 / 5,000. The latest addition is 100 UK domestic ventilation candidates (MVHR, PIV, MEV, single-room heat recovery, controls and replacement components), documented in `research/BUYER_INTENT_UK_DOMESTIC_VENTILATION_BATCH_01.csv` and its companion evidence/method note. These are research candidates, not measured search demand, SERP-qualified intents, products or approved pages. Production and `main` remain unchanged.



## Buyer-intent research progress — 6 December 2026 (continued)

The research branch now contains **6,599 / 10,000 exact-normalized candidate phrases (65.99%)**: UK 3,349 / 5,000 and US 3,250 / 5,000. The latest addition is 100 UK domestic dehumidifier candidates covering compressor/desiccant types, laundry drying, sizing, controls, drainage, specialist spaces, filtration and replacement parts. See `research/BUYER_INTENT_UK_DEHUMIDIFIERS_BATCH_01.csv` and its evidence/method note. Candidate phrases are not measured search demand, SERP-qualified intents, product records or approved pages. Production and `main` remain unchanged.


## Buyer-intent and SERP progress update — 7 December 2026
- Supersedes the older 6,599 counter above: the source-level census is reconciled at **6,720 / 10,000** exact-normalized unique candidate phrases (UK **3,470 / 5,000**, US **3,250 / 5,000**; 3,280 remaining).
- These are candidate phrases, not measured search volume, qualified unique intent clusters, products or approved pages. The 241/241 semantic review remains complete; do not repeat it.
- Discovery-proxy reviews now cover pairs 01–10. Pair 06–10 evidence: `research/BUYER_INTENT_SERP_PROXY_PAIRS_06_10_2026-12-07.md` and CSV ledger.
- The canonical 19-pair Google capture template remains 0/19 captured; pairs 01–10 are still `NOT_CAPTURED`. Search-provider proxies must not be described as Google Top 10, rankings, overlap@10 or Jaccard.
- All work remains on the research branch. No main/production, tests, Actions, merge, deployment, Cloudflare, DNS, domain or indexing changes were made.


## SERP discovery-proxy progress — 7 December 2026 (pairs 11–15)
- Discovery-proxy reviews now cover pairs 01–15. Pair 11–15 report: `research/BUYER_INTENT_SERP_PROXY_PAIRS_11_15_2026-12-07.md` and CSV ledger.
- Pairs 11–13 retain provisional capacity-specific classifications; keep 40/50/55/80-gallon water-heater groups distinct. Pair 14 remains a ThinkPad-specific dock task requiring host compatibility checks; pair 15 may need alarm-monitoring segmentation.
- These are proxy observations, not Google SERP captures. The canonical Google template remains 0/19 pairs captured; pairs 01–15 remain `NOT_CAPTURED`.
- Official candidate counter remains 6,720 / 10,000 (UK 3,470; US 3,250). No candidate source rows, products, guide publication states, main/production or deployment settings changed.


## SERP proxy queue closure — 7 December 2026
- Discovery-proxy reviews now cover all **19/19** defined query pairs. Final report: `research/BUYER_INTENT_SERP_PROXY_PAIRS_16_19_2026-12-07.md`; pairs 06–10 and 11–15 have separate dated reports/ledgers.
- This is not Google SERP capture. The canonical Google template remains **0/19 captured** and all 38 exact queries remain `NOT_CAPTURED`. No Google Top 10, ranking, location validation, overlap@10 or Jaccard is claimed.
- Candidate corpus remains 6,720 / 10,000 (UK 3,470; US 3,250); 241/241 semantic review remains complete. Neither the candidate census nor semantic review was repeated.
- Next focus: a reproducible free Google desktop/signed-out capture workflow, or move to another useful project task while preserving the 0/19 Google-capture status.


## Manual Google capture operator runbook — 7 December 2026
- Added `research/BUYER_INTENT_GOOGLE_SERP_MANUAL_OPERATOR_RUNBOOK_2026-12-07.md` with a zero-metered manual workflow, validation gates, CSV field mapping and stop/go rules.
- Current connected Google session is signed in and regionally identifies Jordan; it is not valid for UK/US SERP capture. A country parameter alone is not a substitute for a matching UK/US network exit.
- No free automated capture route has been validated as reproducible and evidence-complete. Manual capture is conditional on an already available legitimate UK/US VPN exit. No paid browser automation or wallet spend was used.
- Google capture remains 0/19 pairs (0/38 query pages); candidate corpus remains 6,720 / 10,000 (UK 3,470; US 3,250).


## Search Console observational note — 7 December 2026
- Read-only view of the current `https://smartpickhub.pages.dev/` property showed 1 indexed page, 0 not-indexed pages and 0 total web search clicks in the displayed recent period (chart through 3 December 2026). This is an early snapshot, not a diagnosis.
- A separate legacy `smartpickhub.infinityfree.me` property showed 39 not-indexed and 4 indexed pages; keep those figures out of current Cloudflare Pages reporting.
- No Search Console settings, sitemaps, URL inspections, validation or production state were changed. Do not interpret zero clicks while pre-launch/noindex review remains in force.


## Buyer-intent expansion and launch acceleration — 7 December 2026
- Added 63 UK stand-mixer / compatible-attachment candidate phrases in `research/BUYER_INTENT_UK_STAND_MIXERS_EXPANSION_BATCH_02_2026-12-07.csv`, IDs `UK-SM2-001..UK-SM2-063`; evidence/method note is the companion `.md` file.
- Exact-normalized screening against the 5,727-row source working index and all 1,000 canonical inventory phrases found zero exact collisions. This is exact-text uniqueness only; semantic/SERP qualification and measured search demand remain unverified.
- Superseding candidate total: **6,783 / 10,000 (67.83%)** — UK **3,533 / 5,000**, US **3,250 / 5,000**; remaining 3,217 (UK 1,467; US 1,750). The 10,000 figure is the first programme milestone, not a ceiling; future expansion beyond it is permitted when candidates are genuinely distinct and useful. Do not delay the review release solely to exceed 10,000.
- The 241/241 semantic human review remains closed. The 19/19 proxy queue remains complete; controlled Google capture remains 0/19 pairs and 0/38 query captures.
- Launch acceleration: do not rebuild or re-import the existing 25 approved guides / 100 products. Focus next on the seven draft guide evidence/editorial reviews, accurate Contact/Privacy/Terms content after owner-supplied details, one consolidated QA on the exact release candidate, and a non-indexable review build after preview-project configuration is confirmed.
- No guide/product publication state, production branch, preview deployment, Cloudflare, DNS, domain, indexing, tests, CI, Actions, PR or merge changed in this update. All work remains research-only on this branch.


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
