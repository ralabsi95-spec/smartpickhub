# SmartPickHub — Agent Handoff (6 December 2026, 10,000 Target / Preview-first Release)

**Repository:** ralabsi95-spec/smartpickhub  
**Active working branch:** research/buyer-intent-1000-batch-01  
**Production branch:** main — do not modify without explicit release approval.  
**Current production URL:** https://smartpickhub.pages.dev/  
**Isolated preview URL:** https://smartpickhub-preview.pages.dev/ (deployment mapping/trigger not yet confirmed in this session).  
**Owner domain decision:** no custom domain selected or purchased; preferred SmartPickHub.com is unavailable. Never assume another domain.

## 1. Owner's latest priority

The owner wants:
1. A 10,000-record buyer-intent candidate phrase corpus.
2. A complete, reviewable website and editorial release candidate.
3. A non-indexable preview deployment on the existing environment for owner inspection.
4. Only after acceptance, select an available domain, purchase it, and migrate the entire approved site.

Do not buy a domain, change DNS/Cloudflare settings, deploy production, merge to main, or enable indexing without explicit approval.

## 2. 10,000 candidate-phrase target

Target: 10,000 exact-normalized unique buyer-intent candidate phrases, split 5,000 UK / 5,000 US.

Historical 3 December source-census baseline: UK 2,610; US 3,060; combined 5,670. Subsequent separately deduplicated batches have been added below.

**Latest reconciled candidate arithmetic (6 December 2026):**
- UK: 3,349 / 5,000; 1,651 remaining.
- US: 3,250 / 5,000; 1,750 remaining.
- Combined: 6,599 / 10,000 (65.99%); 3,401 remaining.

The canonical 1,000-row inventory overlaps source CSVs and must not be added as 1,000 new records. Preserve original source rows and IDs. Use exact normalization, cross-source deduplication, semantic review and SERP qualification as separate gates.

Important: 10,000 phrase candidates are not 10,000 proven search intents, search volume observations, products or pages. Qualified unique intent-cluster count remains unknown. Do not create one URL per phrase.

Operational source: research/BUYER_INTENT_10000_PROGRAMME_PLAN_2026-12-06.md

## 3. Current content catalogue

Research branch:
- 32 guide records.
- 125 product records.
- 25 guides are marked published and editorially approved.
- 7 additional guides remain drafts: sewing machines, garment steamers, electric shavers, car battery chargers, portable tyre inflators, travel backpacks and cabin luggage.

Production baseline remains 25 guides / 100 products. Research branch is not production. Do not assume the 125 records or seven drafts are live.

Seven draft records have passed a structural presence preflight (25/25 product records have HTTPS source strings, source notes, US/UK marketplace search identifiers and pros/cons lists). This is not proof that sources resolve, products are currently available, claims are accurate or drafts are approved. Continue the documented evidence/editorial audits. Do not change publication status until owner approval.

## 4. Application corrections completed on research branch

The following files were changed to make preview/production route eligibility consistent:
- astro.config.mjs
- src/layouts/Layout.astro
- src/pages/robots.txt.js
- src/pages/guides/[slug].astro
- src/pages/index.astro
- src/pages/guides/index.astro
- src/pages/sitemap.xml.js
- scripts/validate-distribution.mjs

Expected behaviour:
- Preview: all 32 research guide records can be reviewed, draft cards are labelled “Draft · preview only”, canonical host derives from the preview site setting, meta robots is noindex/nofollow and robots.txt returns Disallow: /.
- Production: homepage counts/cards, guide library, generated guide routes and sitemap include only guides explicitly marked published and editorially approved.
- Preview and production hostnames are configured independently via PREVIEW_SITE_URL and PUBLIC_SITE_URL.
- DEPLOYMENT_ENV takes precedence; if unset, CF_PAGES_BRANCH=main is production and any other/missing branch defaults to preview.

A specific bug was fixed: the homepage had previously listed all draft guides even though production route generation excluded them, creating links to routes that would not exist.

## 5. Work completed in this session

- Read current master project, handoff, 5,000-programme status, launch checkpoint, package scripts, catalogue and relevant application routes.
- Reconfirmed research-branch catalogue counts: 32 guides / 125 products; 25 approved and 7 draft.
- Defined 10,000 target and arithmetic gaps.
- Unified environment detection and route eligibility across the eight application/distribution files above.
- Added visible draft-only labels in preview homepage and guide library.
- Updated README, MASTER_PROJECT, 5,000 programme status and launch checkpoint.
- Created 10,000 programme plan and this handoff.
- Read back source changes and documentation from GitHub.

## 6. Not done

- No build, tests, smoke, accessibility, CI or GitHub Actions run.
- No deployment or live preview verification.
- No merge, PR, main-branch change or production change.
- No Cloudflare Pages project/environment/branch settings changed.
- No DNS, domain purchase, redirects, GSC, Pinterest or IndexNow changes.
- No guide publication statuses or product records changed.
- No new phrases added in this session; the 10,000 programme baseline and execution plan were documented only.

## 7. Next actions — execute in order

1. Continue new 200–400 phrase batches, selecting under-covered categories from the full source census and existing coverage matrix. Current arithmetic gaps: 1,651 UK / 1,750 US.
2. Reconcile each batch against all source CSVs, audit chunks and canonical inventory before counting. Preserve original strings, source provenance and stable IDs. Do not repeat any existing batch.
3. Finish the seven existing draft guide audits; verify manufacturer source content, exact regional model identity, retailer/Amazon search relevance, current policy/airline/vehicle compatibility where applicable, and editorial claims.
4. Inspect all site functionality and content without changing publication states or production.
5. When corpus and editorial work are ready, run one consolidated QA pass on the exact release candidate, respecting GitHub Actions limits.
6. Confirm Cloudflare preview project branch/build settings. Publish only a non-indexable preview review build to the isolated preview URL; do not use main/production.
7. Owner reviews and accepts the site.
8. Only then shortlist available domains for the owner to choose and purchase. Migrate the complete site with preserved paths, canonical URLs, affiliate tags, RSS/sitemap, verified domain ownership and per-path 301 redirects.

## 8. Continuity and safeguards

- Read this file, MASTER_PROJECT.md, README.md, the 10,000 programme plan and the launch checkpoint before continuing.
- Keep all research and source work on research/buyer-intent-1000-batch-01.
- Do not repeat the completed 241/241 semantic review. Latest discovery-proxy count is 40/241 (16.6%); Google Top 10 captures remain 0/241; approved capture plan 0/19 groups (0/38 exact-query pages).
- No interim CI/test cycles. Run consolidated QA once.
- Never invent ASINs, direct links, prices, ratings, reviews, stock, hands-on testing or product-image rights.
- Preserve all completed work and update the dated handoff after each substantial batch.


## Continuation addendum — trust pages and preview visibility
- Added src/pages/about.astro and linked it in navigation and sitemap.
- Added preview-only banner, preview title suffix, canonical social URL and Twitter metadata.
- Updated smoke-test sitemap expectation and accessibility route list for About.
- Contact, Privacy Policy and Terms remain outstanding; do not invent a public email or data-handling details. See docs/LAUNCH_READINESS_GAPS_2026-12-06.md.
- No build, tests, CI, Actions or deployment run.


## Latest QA-script correction — 6 December 2026
- Smoke test now derives preview/production mode and site host from the same environment rules as the app.
- It validates preview noindex/robots disallow versus production crawlability, host-matched canonical URLs, Open Graph URL equality, sitemap origin and About-page inclusion, and deployment-eligible guide routes.
- The production sitemap URL check uses PUBLIC_SITE_URL rather than a hard-coded pages.dev hostname.
- No tests were run; these are source changes only. Run them in the one consolidated QA pass after the 10,000 phrase corpus and editorial release candidate are ready.
- Latest source commit at this handoff update: 93d9a155aa1a63fb9ce5275f690a37adffd8961d.


## Continuation addendum — 6 December 2026 (water softener phrase expansion)
- Added 180 exact-normalized candidates in research/BUYER_INTENT_UK_US_WATER_SOFTENERS_BATCH_01.csv: UK 90 and US 90; IDs UK-WS-001..090 / US-WS-001..090. Evidence/method note: research/BUYER_INTENT_UK_US_WATER_SOFTENERS_BATCH_01.md.
- Checked all 9 existing audit chunks (5,677 staged phrase rows); all 180 passed exact collision screening. No prior source or canonical row was changed.
- Current candidate arithmetic: 5,850/10,000 (58.5%): UK 2,700/5,000; US 3,150/5,000; remaining 4,150 (UK 2,300; US 1,850).
- These are candidates only, not validated search-intent clusters or page approvals. No main/production, tests, Actions, deployment, Cloudflare, DNS or domain change.


## Continuation addendum — UK home EV charger candidate batch (6 December 2026)
- Added 89 UK candidate phrases in research/BUYER_INTENT_UK_HOME_EV_CHARGERS_BATCH_01.csv (UK-HC-001..089); source and safeguards in the companion Markdown note.
- All 89 passed exact-normalized collision screening against the 9 existing audit chunks (5,677 staged rows). They are not yet semantic/SERP-qualified or page-approved.
- Candidate progress: UK 2,789/5,000; US 3,150/5,000; total 5,939/10,000 (59.39%); remaining 4,061.
- No production/main, tests, Actions, deployment, Cloudflare, DNS or domain change.


## Continuation addendum — UK residential home battery storage (6 December 2026)
- Added 130 UK exact-normalized candidate phrases in research/BUYER_INTENT_UK_HOME_BATTERY_STORAGE_BATCH_01.csv (UK-HB-001..130); evidence and method note: research/BUYER_INTENT_UK_HOME_BATTERY_STORAGE_BATCH_01.md.
- Compared against all 9 audit chunks (5,677 staged rows) and the later EV charger and water-softener batch files. All 130 passed exact-normalized collision screening; zero exact collisions.
- Updated candidate arithmetic: UK 2,919/5,000; US 3,150/5,000; total 6,069/10,000 (60.69%); remaining 3,931 (UK 2,081; US 1,850).
- This is exact-text candidate counting only, not semantic/SERP qualification, search volume or page approval.
- No tests, CI, Actions, main/production, PR, merge, deployment, Cloudflare, DNS or domain changes.


## Continuation addendum — UK domestic air-source heat pumps (6 December 2026)
- Added 130 UK candidate phrases (UK-HP-001..130) in research/BUYER_INTENT_UK_AIR_SOURCE_HEAT_PUMPS_BATCH_01.csv; evidence, limitations and method are in the companion Markdown note.
- Exact-normalized screening compared candidates against all 9 audit chunks and the later water-softener, home EV charger and home battery batches (6,076 source rows); 130 accepted, zero exact collisions.
- Latest candidate arithmetic: UK 3,049/5,000; US 3,150/5,000; combined 6,199/10,000 (61.99%); remaining 3,801 (UK 1,951; US 1,850).
- Candidate text only: semantic/SERP qualification, demand and editorial/page approval remain separate. Do not repeat the completed 241/241 semantic review.
- No tests, CI, Actions, main/production, PR, merge, deployment, Cloudflare, DNS or domain change.


## Continuation addendum — UK residential solar PV (6 December 2026)
- Added 100 UK candidate phrases (UK-SPV-001..100) in research/BUYER_INTENT_UK_SOLAR_PV_BATCH_01.csv; evidence and method are in the companion Markdown note.
- Exact-normalized screen covered all 9 audit chunks plus water-softener, UK home EV charger, UK home battery and UK air-source heat-pump batches: 6,206 source rows / 6,199 distinct normalized phrases. Accepted 100; zero exact collisions.
- Latest candidate arithmetic: UK 3,149/5,000; US 3,150/5,000; total 6,299/10,000 (62.99%); remaining 3,701 (UK 1,851; US 1,850). Market gap now one phrase.
- Candidate phrases are not validated search-intent clusters, measured demand or page approvals. Do not repeat the completed 241/241 semantic review.
- No tests, CI, Actions, main/production, PR, merge, deployment, Cloudflare, DNS or domain changes.


## Continuation addendum — US residential solar PV (6 December 2026)
- Added 100 US candidate phrases (US-SPV-001..100) in research/BUYER_INTENT_US_SOLAR_PV_BATCH_01.csv; evidence/method note is research/BUYER_INTENT_US_SOLAR_PV_BATCH_01.md.
- Exact-normalized screen: 9 audit chunks + 11 historical US batch CSVs (7,159 rows / 5,670 distinct phrases), plus five subsequent candidate files (629 rows / 629 distinct phrases); 100 accepted, zero exact collisions.
- Latest candidate arithmetic: UK 3,149/5,000; US 3,250/5,000; total 6,399/10,000 (63.99%); remaining 3,601 (UK 1,851; US 1,750).
- Candidate phrases are not measured search demand, SERP-qualified intents or page approvals. Do not repeat completed 241/241 semantic review.
- No tests, CI, Actions, main/production, PR, merge, deployment, Cloudflare, DNS or domain changes.


## Continuation addendum — UK domestic ventilation systems (6 December 2026)
- Added 100 UK exact-normalized candidate phrases (UK-MV-001..100) in `research/BUYER_INTENT_UK_DOMESTIC_VENTILATION_BATCH_01.csv`; evidence and method note: `research/BUYER_INTENT_UK_DOMESTIC_VENTILATION_BATCH_01.md`.
- Coverage: whole-house MVHR, decentralised/single-room heat recovery ventilation, PIV, continuous MEV, controls, filters and replacement components.
- Exact-normalized screen: all 9 audit chunks plus six post-audit candidate CSVs (6,406 source rows / 6,399 distinct normalized phrases); 100 accepted, zero collisions and zero within-batch duplicates.
- Updated arithmetic: UK 3,249/5,000; US 3,250/5,000; total 6,499/10,000 (64.99%); remaining 3,501 (UK 1,751; US 1,750).
- Candidate phrases are not measured demand, SERP-qualified intents, product records or page approvals. Semantic review 241/241 remains closed and must not be repeated.
- No tests, CI, Actions, main/production, PR, merge, deployment, Cloudflare, DNS or domain changes.


## Continuation addendum — UK domestic dehumidifiers (6 December 2026)
- Added 100 UK exact-normalized candidate phrases (UK-DH-001..100) in `research/BUYER_INTENT_UK_DEHUMIDIFIERS_BATCH_01.csv`; evidence and method note: `research/BUYER_INTENT_UK_DEHUMIDIFIERS_BATCH_01.md`.
- Coverage: compressor/refrigerant and desiccant models, indoor laundry drying, capacity, controls, drainage, specialist spaces, integrated filtration and replacement parts.
- Exact-normalized screen: nine audit chunks + six post-audit candidate CSVs + UK domestic ventilation batch (16 files, 6,506 source rows / 6,499 distinct normalized phrases); 100 accepted, zero collisions and zero within-batch duplicates.
- Updated arithmetic: UK 3,349/5,000; US 3,250/5,000; total 6,599/10,000 (65.99%); remaining 3,401 (UK 1,651; US 1,750).
- Candidates only; no measured demand, SERP qualification, product validation or page approval claimed. No tests, CI, Actions, main/production, PR, merge, deployment, Cloudflare, DNS or domain changes.



## Continuation addendum — 6 December 2026 (water-filtration draft and source integrity)
- Official programme arithmetic is unchanged: **UK 3,349 / 5,000; US 3,250 / 5,000; total 6,599 / 10,000**. No new candidate rows are counted in this session.
- Created a research-only UK domestic drinking-water filtration CSV with 96 candidate rows (`UK-WF-001..UK-WF-096`) and a companion evidence/method note. DWI and UK vendor category sources were reviewed. The CSV is not yet accepted into the programme count: full repository-wide exact-normalized comparison is pending. The limited subset comparison is not proof of zero collisions.
- The companion note was corrected from 90 to 96 rows and now clearly marks the full exact-deduplication gate as pending.
- A known source-integrity issue was found: at least 50 rows in `BUYER_INTENT_UK_WATER_LEAK_DETECTION_BATCH_27.csv` duplicate phrases in audit chunk 03. Do not count those 50 as net new without reconciliation. Additional internal/cross-chunk duplicate rows were found in the selected audit files. No source rows were deleted or rewritten.
- The canonical 1,000-row inventory overlaps the nine audit chunks and must not be added on top of them.
- 87 potential phrase-source CSV paths were enumerated, but not all were fetched due to the GitHub connector call quota. The integrity audit remains open; no repository-wide uniqueness statement is made.
- Semantic human review stays closed at 241/241; do not repeat it. Discovery Proxy and controlled Google Top 10 evidence remain separate queues.
- No tests, CI, GitHub Actions, PR, merge, main/production change, deployment, Cloudflare, DNS, indexing request or domain purchase occurred.

### Next handoff action
Resume the source integrity audit by reading the pending phrase-source CSVs in small groups, identifying their actual phrase columns, preserving source path/ID/market, and producing a collision ledger. Reconcile the duplicate water-leak batch; only then accept/reject the 96 water-filtration candidates and update the official UK/US arithmetic. Do not make a new numeric progress claim before this reconciliation is complete.



## Superseding handoff update — 6 December 2026
- UK domestic water-filtration batch: **96/96 accepted as exact-normalized unique research candidates**. Internal duplicates: 0. Collisions against all 9 audit chunks and all 76 other candidate-batch CSV files: 0. Parse/phrase-column errors: 0.
- The canonical 1,000-row inventory was excluded from source comparison because it overlaps source audit data.
- Working gross candidate tally after this accepted increment: **6,695** (UK 3,445; US 3,250). The last reconciled baseline remains 6,599; do not call 6,695 the fully reconciled unique total while the historical 50-row water-leak overlap with audit chunk 03 remains unresolved.
- The earlier pending-dedup status in the filtration companion note is superseded. The separate historical integrity issue remains open.
- Next: build a source-preserving collision ledger for historical overlaps, starting with the 50 water-leak rows, then reconcile programme net totals. Keep semantic review 241/241 closed. Continue on research branch only; no tests/Actions, production edits or deployment.



## Correction to previous integrity note — 6 December 2026
The prior statement that 50 water-leak-detection records were duplicates was incorrect. All 50 are exact audit mirrors of the same original file and same IDs in audit chunk 03; they are not 50 extra candidates or 50 duplicate candidate records. The mirror ledger was corrected accordingly. A distinct scan of audit chunks 04–06 found 7 genuine exact-normalized duplicate groups / 7 excess rows across different source records. See `BUYER_INTENT_HISTORICAL_TRUE_DUPLICATES_AUDIT_CHUNKS_04_06.csv`. Do not subtract 50 from the baseline. Keep 6,599 as last reconciled baseline and 6,695 as working gross tally after the accepted 96 filtration candidates, pending a complete source-to-audit reconciliation of the 7 true duplicates. Filtration batch remains accepted as 96/96 exact-unique against all 9 audit chunks and 76 other candidate-batch CSVs.


## Source-integrity reconciliation update — 6 December 2026

- Reviewed the original source rows for all 7 exact-normalized duplicate groups previously found in audit chunks 04–06.
- Resolved all 7 groups using the specialist-topic source batch as the canonical record: six air-purifier phrases remain canonical in `BUYER_INTENT_US_AIR_PURIFIERS_BATCH_14.csv` rather than the general `BUYER_INTENT_US_BATCH_06.csv`; one electric water-heater phrase remains canonical in `BUYER_INTENT_US_ELECTRIC_TANK_WATER_HEATERS_BATCH_34.csv` rather than general `BUYER_INTENT_US_BATCH_10.csv`.
- Full decision lineage is in `research/BUYER_INTENT_HISTORICAL_DUPLICATE_CANONICAL_DECISIONS_2026-12-06.csv`. Both original records and IDs are retained; this is a counting/canonicalization decision only, not source deletion or rewrite.
- This resolves the disposition of the 7 known groups in audit chunks 04–06. It does not certify that every phrase-source CSV in the repository has been globally reconciled; broader source-census work remains open.
- The 50 water-leak rows remain same-source audit mirrors, not duplicate candidate records. The 96 UK water-filtration candidates remain accepted as exact-normalized unique against the 9 audit chunks and 76 other candidate-batch CSV files.
- For transparent arithmetic only, subtracting the 7 known excess rows from the 6,695 working gross tally gives a provisional 6,688 (UK 3,445; US 3,243). **Do not promote 6,688 to the official final unique total** until the full source-to-audit reconciliation confirms that the 7 excess rows are included in the gross tally and no other historical collisions exist. Last fully reconciled baseline remains 6,599.
- No original phrase CSV, source ID, product, guide, production branch, deployment, Cloudflare/DNS setting or domain was changed. No tests/CI/Actions were run.


## Full nine-chunk audit read-back — 6 December 2026
- Re-fetched and parsed all nine audit chunks (01–09), not just chunks 04–06. Confirmed the common schema and re-normalized the phrase field using NFKC/lowercase/apostrophe/ampersand/punctuation/whitespace rules.
- Scope: 5,677 rows; 5,670 distinct normalized phrases; exactly 7 two-record cross-source duplicate groups / 7 excess rows. All seven are the already-known groups in chunks 04–06; no additional exact duplicate groups were found in chunks 01–03 or 07–09.
- All seven groups now have documented canonical source decisions in `BUYER_INTENT_HISTORICAL_DUPLICATE_CANONICAL_DECISIONS_2026-12-06.csv`. Specialist-topic batches are canonical; original rows remain untouched.
- Full method and chunk-level counts: `research/BUYER_INTENT_HISTORICAL_AUDIT_CHUNKS_01_09_DEDUP_REPORT_2026-12-06.md`.
- This closes the nine-audit-chunk exact-duplicate review, not the complete repository source census. Working gross 6,695 less seven known excess rows gives 6,688 provisional (UK 3,445; US 3,243); do not call this final until non-audit source CSVs are reconciled. Last fully reconciled baseline remains 6,599.
- The 50 water-leak entries remain same-source audit mirrors and are not subtracted. No original phrase CSV, production file or environment was changed; no tests/CI/Actions/deployment/Cloudflare/DNS actions were taken.


## 77-file candidate batch census — 6 December 2026
- Enumerated and parsed all 77 phrase-source CSVs matching `BUYER_INTENT_*BATCH_*.csv` (excluding the historical water-leak disposition ledger); all 77 parsed successfully, including files using `candidate_phrase` as the phrase header.
- Census: 5,727 rows, 5,720 distinct exact-normalized phrases, 7 cross-source duplicate groups / 7 excess rows. No additional exact duplicate groups beyond the seven previously documented.
- Traceable row index: `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv`. Full results and source/audit reconciliation: `research/BUYER_INTENT_CANDIDATE_BATCH_SOURCE_CENSUS_2026-12-06.md`.
- Audit reconciliation: 4,677 batch records match the nine audit chunks by source_file + source_id; 1,050 records from ten newer batches are absent from that audit snapshot; 1,000 audit rows are from the canonical inventory file. Do not sum these overlapping views.
- The nine audit chunks are therefore an incomplete/stale snapshot against current batch sources. This does not alter the last fully reconciled official programme baseline (6,599); do not promote 6,688 or 6,695 as final. Canonical programme-ledger reconciliation remains open.
- No original source CSV rows or IDs changed; no production/deploy/CI actions occurred.


## Superseding authoritative exact-normalized census — 6 December 2026

The prior 6,599 baseline and 6,695 / 6,688 provisional figures are superseded by the completed source-level census below. This is a count reconciliation only; it does not change semantic/SERP qualification or publication status.

### Reconciled scope and arithmetic
- All **77** phrase-source batch CSVs matching `BUYER_INTENT_*BATCH_*.csv` were fetched and parsed successfully: **5,727 rows**.
- After exact normalization, those source batches contain **5,720 unique phrases** (7 cross-source duplicate excess rows removed). The seven duplicate groups are the six US air-purifier pairs and one US lowboy water-heater pair; canonical decisions are in `BUYER_INTENT_HISTORICAL_DUPLICATE_CANONICAL_DECISIONS_2026-12-06.csv`.
- The canonical inventory contains **1,000 rows**, all exact-normalized unique. There are **zero** exact-normalized overlaps between its 1,000 phrases and the 77 batch-source set. The 990 phrases with an explicit UK suffix plus 10 country-unsuffixed comparison phrases were checked against their source references in canonical inventory batches 08–10; all ten are UK-context comparisons. Therefore the inventory contributes 1,000 UK phrases.
- Authoritative candidate arithmetic: 5,720 batch-source unique + 1,000 canonical inventory unique = **6,720 exact-normalized unique candidate phrases**.

### Current target counter
| Market | Unique candidates | Target | Remaining |
|---|---:|---:|---:|
| UK | **3,470** | 5,000 | 1,530 |
| US | **3,250** | 5,000 | 1,750 |
| **Total** | **6,720** | **10,000** | **3,280** |

Overall progress: **67.20%**. The earlier 6,599 baseline is superseded; the 96 filtration increment and 25 UK smart-thermostat compatibility candidates are included in this reconciled total. The 10,000 target remains exact-normalized unique candidate phrases, not validated search demand or qualified intent clusters.

### Audit snapshot relationship
The nine audit chunks remain a historical snapshot with 5,677 rows: 4,677 batch-source records are shared by source_file + source_id, 1,050 newer batch-source records are not represented there, and 1,000 rows are from the canonical inventory. Do not add audit rows to the current source census. The 50 water-leak records remain same-source audit mirrors, not 50 duplicate candidate records.

### Files and safeguards
- Full batch index: `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv`.
- Detailed census and audit mapping: `research/BUYER_INTENT_CANDIDATE_BATCH_SOURCE_CENSUS_2026-12-06.md`.
- No original phrase rows, source IDs, product/guide data, production branch or deployment settings were modified. No 241-pair semantic review was repeated. No CI/Actions/tests/deploy/Cloudflare/DNS/indexing/domain actions were performed.

### Next task
Continue with SERP evidence and intent qualification, beginning with high-priority candidate clusters. Do not redo the exact-normalized source census or the completed 241/241 semantic pair review unless new source rows are added.


## Next work queue — paired Google SERP capture
- Read back `BUYER_INTENT_GOOGLE_SERP_CAPTURE_19_GROUPS_TEMPLATE_2026-12-06.csv` and `BUYER_INTENT_SERP_OVERLAP_TRIAGE_19_GROUPS_2026-12-03.csv`: 19 query-pairs / 38 exact queries are defined; **0/19 pairs are captured** (all template rows remain `NOT_CAPTURED`). Do not describe proxy research as Google SERP capture.
- Existing search-proxy assessments remain distinct evidence and must not be overwritten or counted as Google top-10 captures.
- Next priority: pair 01 (UK small computer speakers for desk) then 02–05; capture both queries under the recorded country, language, location, device and signed-out settings; record top-10 organic URLs, page types, capture date and location validation before computing overlap.
- Exact-normalized candidate census is now closed at 6,720 / 10,000 (UK 3,470; US 3,250). Do not repeat that census or the completed 241/241 semantic pair review unless new source records arrive.



## Continuation update — pair 01 discovery proxy (6 December 2026)
- Pair 01 (UK small computer speakers for desk) received a two-query discovery-proxy review. Both exact query strings surfaced relevant UK desktop-speaker buying guides; three distinct URLs appeared in both result sets (What Hi-Fi?, Audio Gear UK, What2Buy).
- Retain `LIKELY_SAME_INTENT` as provisional editorial routing only. No separate URL recommendation is justified by current evidence.
- **No Google SERP capture was completed.** The canonical capture template remains 0/19 pairs; pair 01 remains `NOT_CAPTURED`. No Google organic Top 10, rank, overlap@10 or Jaccard is claimed.
- Artifacts: `research/BUYER_INTENT_SERP_PROXY_UK_SMALL_COMPUTER_SPEAKERS_PAIR_01_2026-12-06.md` and matching CSV.
- Next: find a reproducible, genuine Google UK desktop signed-out capture workflow without paid credits or owner approval for spend. Do not repeat the 6,720 source census or 241/241 semantic review.



## Pair 02 continuation — US home-office air purifier (6 December 2026)
- Two exact queries reviewed with discovery-proxy searches. Returned visible URLs did not overlap, but this is not a controlled Google SERP result and must not be interpreted as zero SERP overlap.
- Keep `LIKELY_SAME_INTENT` provisionally because the phrases differ only by “a” and express the same home-office purifier buying task. No separate-page decision.
- Pair 02 remains `NOT_CAPTURED` in the canonical Google capture template; no Google Top 10, ranking or overlap metric is claimed.
- Evidence files: `research/BUYER_INTENT_SERP_PROXY_US_HOME_OFFICE_AIR_PURIFIER_PAIR_02_2026-12-06.md` and matching CSV.



## Pair 03 continuation — US small computer speakers (6 December 2026)
- Both exact US queries received discovery-proxy review. Four common URLs were surfaced (What Hi-Fi?, Tom's Guide, SnugSetup, TechRadar).
- Retain `LIKELY_SAME_INTENT` provisionally; no separate-page decision. Keep US catalogue/availability validation independent from UK.
- This is not Google SERP capture; pair 03 remains `NOT_CAPTURED`, with no Google Top 10 or overlap metric claimed.
- Evidence: `research/BUYER_INTENT_SERP_PROXY_US_SMALL_COMPUTER_SPEAKERS_PAIR_03_2026-12-06.md` and matching CSV.



## Pairs 04–05 continuation — discovery proxy (6 December 2026)
- Pair 04 UK 3.0 kW portable AC: proxy results were noisy/no common URL; same product class and exact capacity, so retain `LIKELY_SAME_INTENT` provisionally. Some results were fixed/window AC and are marked irrelevant/adjacent in the report.
- Pair 05 UK non-plumbed American fridge freezer: one category URL appeared in both proxy sets. Keep `LIKELY_SAME_INTENT` provisionally. Query B has a duplicated wording construction; source text is preserved and flagged, not edited.
- Both pairs remain `NOT_CAPTURED` in the canonical Google template. No Google Top 10 or overlap metric is claimed.
- Evidence reports/CSVs: `BUYER_INTENT_SERP_PROXY_UK_PORTABLE_AC_3KW_PAIR_04_2026-12-06.*` and `BUYER_INTENT_SERP_PROXY_UK_AMERICAN_FRIDGE_NONPLUMBED_PAIR_05_2026-12-06.*`.


## Continuation handoff — 7 December 2026 (SERP pairs 06–10)
- Read the current research-branch README, programme plan, agent handoff, Google capture template and 19-pair triage ledger before continuing. Confirmed the authoritative candidate count is 6,720 / 10,000: UK 3,470; US 3,250.
- Reviewed pairs 06–10 through search-provider discovery proxies and recorded results in `research/BUYER_INTENT_SERP_PROXY_PAIRS_06_10_2026-12-07.md` plus CSV ledger.
- Provisional triage retained: 06–09 `LIKELY_SAME_INTENT`; 10 `SAME_CAPACITY_VARIANT_PROVISIONAL`. Pair 10 remains a 40-gallon group; do not blend capacities.
- Canonical Google capture template was not edited. Pairs 01–10 remain `NOT_CAPTURED`; proxy search is not Google top-10 evidence. No overlap@10/Jaccard/rank claim.
- No new candidate phrases were counted; no source strings/IDs, 241-pair semantic review, catalogue, guides, products or publication states were changed.
- No paid research, paid browser automation, tests, CI, Actions, PR, merge, production, Cloudflare, DNS, domain or indexing action occurred.
- **Next:** pair 11 (US 50-gallon electric water heater) may receive the same proxy-only check; in parallel, identify a reproducible free Google desktop/signed-out capture method. Continue in research branch only and append this handoff after each substantial batch.


## Continuation handoff — 7 December 2026 (SERP pairs 11–15)
- Completed proxy-only paired-topic reviews for pairs 11–15. Artifacts: `research/BUYER_INTENT_SERP_PROXY_PAIRS_11_15_2026-12-07.md` and CSV.
- Provisional triage retained: 11–13 `SAME_CAPACITY_VARIANT_PROVISIONAL`; 14–15 `LIKELY_SAME_INTENT`.
- Keep water-heater capacities 40/50/55/80 distinct. Pair 12 needs exact 55-gallon product validation; pair 13 must distinguish heat-pump/resistance and residential/commercial. Pair 14 requires exact ThinkPad generation/port compatibility; pair 15 may split self-monitoring from professional monitoring if SERP evidence supports it.
- Pairs 01–15 remain `NOT_CAPTURED` in the canonical Google template. Search-provider proxy research is not Google Top 10 evidence; no rank, overlap@10 or Jaccard claimed.
- Candidate counter remains 6,720 (UK 3,470; US 3,250); no candidate rows/IDs or 241/241 semantic review changed.
- No paid tools, tests, CI, Actions, PR, merge, production, Cloudflare, DNS, domain or indexing action.
- Next: review pairs 16–19 and separately identify a reproducible free Google desktop/signed-out capture method. Research branch only.


## Final SERP proxy handoff — 7 December 2026 (pairs 16–19)
- Completed discovery-proxy review of pairs 16–19. Artifacts: `research/BUYER_INTENT_SERP_PROXY_PAIRS_16_19_2026-12-07.md` and CSV.
- Proxy-review queue is now **19/19 complete**. This is not Google capture or final page-routing approval.
- Canonical Google template remains **0/19 captured**; all 38 exact-query rows remain `NOT_CAPTURED`. No Top 10, rank, location validation, overlap@10 or Jaccard claim.
- Candidate corpus remains 6,720 / 10,000 (UK 3,470; US 3,250). Exact census and 241/241 semantic review remain closed; neither was repeated.
- No source phrase rows/IDs, products, guides, publication statuses or production data changed. No paid credits, tests, CI, Actions, PR, merge, deployment, Cloudflare, DNS, domain or indexing actions.
- **Next priority:** stop further proxy-only review of these 19 pairs. Establish a reproducible free Google desktop/signed-out capture workflow; otherwise keep the Google capture metric at zero and proceed to the next useful task.


## Buyer-intent expansion and launch acceleration — 7 December 2026
- Added 63 UK stand-mixer / compatible-attachment candidate phrases in `research/BUYER_INTENT_UK_STAND_MIXERS_EXPANSION_BATCH_02_2026-12-07.csv`, IDs `UK-SM2-001..UK-SM2-063`; evidence/method note is the companion `.md` file.
- Exact-normalized screening against the 5,727-row source working index and all 1,000 canonical inventory phrases found zero exact collisions. This is exact-text uniqueness only; semantic/SERP qualification and measured search demand remain unverified.
- Superseding candidate total: **6,783 / 10,000 (67.83%)** — UK **3,533 / 5,000**, US **3,250 / 5,000**; remaining 3,217 (UK 1,467; US 1,750). The 10,000 figure is the first programme milestone, not a ceiling; future expansion beyond it is permitted when candidates are genuinely distinct and useful. Do not delay the review release solely to exceed 10,000.
- The 241/241 semantic human review remains closed. The 19/19 proxy queue remains complete; controlled Google capture remains 0/19 pairs and 0/38 query captures.
- Launch acceleration: do not rebuild or re-import the existing 25 approved guides / 100 products. Focus next on the seven draft guide evidence/editorial reviews, accurate Contact/Privacy/Terms content after owner-supplied details, one consolidated QA on the exact release candidate, and a non-indexable review build after preview-project configuration is confirmed.
- No guide/product publication state, production branch, preview deployment, Cloudflare, DNS, domain, indexing, tests, CI, Actions, PR or merge changed in this update. All work remains research-only on this branch.
