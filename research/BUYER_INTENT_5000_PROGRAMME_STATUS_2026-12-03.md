# Consolidated 5,000 buyer-intent programme status — 3 December 2026

**Repository:** `ralabsi95-spec/smartpickhub`  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Purpose:** provide a single reconciled status snapshot for the 2,500 UK + 2,500 US candidate-phrase target.

## Executive count

| Measure | UK | US | Combined | Status |
|---|---:|---:|---:|---|
| Raw source rows including canonical layer | 2,610 | 3,067 | 5,677 | Audited row count |
| Exact-normalized unique candidate phrases | 2,610 | 3,060 | 5,670 | 7 exact duplicate excess rows removed from count |
| Target | 2,500 | 2,500 | 5,000 | Project target |
| Arithmetic variance vs target | +110 | +560 | +670 | Target exceeded |

**Progress:** 5,670 / 5,000 = 113.4% of the combined raw unique-candidate target. UK = 104.4% of its market target; US = 122.4%.

These are candidate phrase counts, not measured search demand, validated keywords, approved page opportunities, products or publishable guides.

## Source reconciliation and caveats

- 67 batch/source CSV files contain 4,677 data rows.
- The separate canonical inventory contains 1,000 rows. It overlaps the source corpus and must not be blindly added as 1,000 net-new opportunities.
- Combined staged corpus: 5,677 source records.
- Exact normalization (Unicode NFKC, lowercase, apostrophe normalization, ampersand expansion, punctuation/whitespace normalization) found 7 duplicate groups / 7 excess rows, all US; no exact UK or cross-market duplicate group. Result: 5,670 exact-normalized unique phrases.
- Canonical inventory has no explicit market column. Its 1,000 rows are assigned to UK for this report because 989 have an explicit UK suffix and 11 are unsuffixed phrases in the UK-first source context. This is inferred routing metadata, not source-declared market.
- Historical census previously claimed 68 batch/source CSVs / 4,827 rows. Tree comparison established 67 source paths and identical blobs across the compared snapshots; the 150-row discrepancy is reclassified as a historical census/counting-method discrepancy, not a confirmed missing file or deleted source. Do not invent or restore 150 rows.
- The seven exact-duplicate groups remain traceable in `BUYER_INTENT_EXACT_DUPLICATES_2026-12-03.csv`; no source rows have been deleted.

## Qualification and routing status

| Workstream | Latest recorded result | Interpretation |
|---|---:|---|
| Exact phrase normalization | 5,670 unique | Complete for the audited current CSV corpus |
| Exact duplicate groups | 7 | All US; proposed disposition, source rows preserved |
| Semantic candidate pairs | 495 | Similarity-generated review universe |
| Merge candidates | 19 | Proposed only; owner disposition required; no merges applied |
| Keep distinct | 235 | Distinct records retained |
| Review only / human review | 241 | Pair review queue completed 241/241; semantic classification, not SERP proof |
| Phrase routing | 5,677 / 5,677 | All records have proposed route; zero unclassified |
| UK routed rows | 2,610 | 907 existing-guide, 180 adjacent review, 1,523 new-category candidate |
| US routed rows | 3,067 | 1,036 existing-guide, 454 adjacent review, 1,577 new-category candidate |
| Combined routing | 1,943 existing-guide; 634 adjacent review; 3,100 new-category candidate | All routes remain pending editorial approval |

Route totals count source records, including seven exact duplicate excess rows. Do not mistake the 3,100 new-category route labels for 3,100 approved pages. Existing-guide matches should normally be handled as sections/FAQs/updates unless SERP evidence supports a new URL.

## SERP validation status

- The 19 owner-approved planning pairs have preliminary proxy triage; **0/19** have verified paired Google top-10 URL overlap.
- Four consolidation candidates have an initial discovery-proxy review.
- Nine additional technical pairs have discovery-proxy review.
- One further UK robot-mower quietness pair has discovery-proxy review.
- Five additional high-priority pairs have discovery-proxy review: US narrow-pit battery backup sump pumps; UK washer/dryer stacking-kit wording; US condensing vs non-condensing tankless heaters; US water-powered vs municipal-water-powered sump backup; UK fridge-freezer replacement shelf vs hinge.
- A further five UK appliance pairs have discovery-proxy review: portable/mobile AC synonyms (two pairs), slim-depth/shallow-depth washing-machine wording, and two washer-dryer facets (slim depth and heat-pump technology).
- Five additional compatibility/door-fit pairs have discovery-proxy review: EcoFlow DELTA 2 vs DELTA 2 Max compatibility and capacity (UK), DELTA 3 vs DELTA 3 Plus and DELTA 2 vs DELTA 2 Max compatibility (US), and generic vs metal-front-door smart-lock intent (US). See `research/BUYER_INTENT_SERP_PROXY_COMPATIBILITY_5_PAIRS_2026-12-03.md`.
- One further UK network-switch pair has technical-intent review: generic 2.5GbE PoE vs explicit PoE++ (802.3bt). Keep PoE++ as a separate technical filter/section; compare standard per port, per-port power and total budget. See `research/BUYER_INTENT_UK_25GBE_POE_POEPP_PAIR_REVIEW_2026-12-03.md`.
- Thus **30/241 (12.4%)** pairs from the 241-pair human-review queue have been touched in the current proxy pass (4 initial consolidation + 9 technical + 1 robot-mower quietness + 5 high-priority + 5 UK appliance follow-on + 5 compatibility/door-fit + 1 PoE/PoE++ technical pair). This is not 29/241 Google-validated pairs.
- **Controlled paired Google top-10 captures: 0/241 verified.** No overlap percentage is claimed. Search snippets and general web pages are not substitutes for paired top-10 organic URL sets.

## What is complete, partial, pending, unknown

### Complete / verified
- Current source-tree census for 67 batch/source CSVs and 4,677 rows.
- Exact normalization and 5,670 unique-phrase result for the audited corpus.
- Seven exact duplicate groups identified and preserved for disposition.
- 495 semantic candidate pairs have dispositions (19 merge candidates, 235 keep distinct, 241 review-only).
- Phrase-level routing for all 5,677 source records; zero unclassified.
- Semantic human-review queue completed 241/241.

### Partial / provisional
- Market progress exceeds the arithmetic 2,500-per-market target, but final qualified opportunity count is not established.
- 30/241 pairs have preliminary SERP-proxy research notes.
- 19 planning groups have preliminary intent triage, but no paired top-10 proof.
- 3,100 new-category and 634 adjacent routes need evidence-led grouping and editorial approval.

### Pending
1. Owner review/disposition of 19 merge candidates and 241 review-only pairs.
2. Controlled paired Google top-10 captures in each target market, URL normalization and overlap calculation.
3. SERP-led canonical grouping for new-category and adjacent-review candidates.
4. Final count of qualified, non-overlapping buyer intents after semantic/SERP disposition.
5. Search volume/KD/CPC and conversion metrics from approved sources (not currently collected).
6. Product/retailer/ASIN validation and any guide drafting/QA/publishing gates.

### Unknown / not claimed
- True search demand or number of commercially valuable keywords.
- Number of final approved new guide URLs.
- Number of candidates that will remain after semantic and SERP consolidation.
- Any exact Amazon ASIN, current price, ranking, conversion or sales outcome not independently verified.

## Protection and change control
This snapshot is documentation only. Original phrase files, canonical inventory, exact-duplicate register, semantic queue, owner disposition register, route files, products, guides, affiliate links, URL map, `main` and production are not changed. No tests, GitHub Actions, PR, merge or deployment are run as part of this status update.

## Next execution priority
Continue with evidence-based SERP grouping, not more raw phrase accumulation for its own sake. Latest proxy batches include the high-priority five-pair, UK-appliance five-pair, and compatibility/door-fit five-pair reviews. The newest files are `research/BUYER_INTENT_SERP_PROXY_COMPATIBILITY_5_PAIRS_2026-12-03.md` and its CSV companion. Counted queue-pair proxy coverage is 30/241; these remain discovery-proxy findings, not controlled Google overlap. Prioritize unresolved technical compatibility pairs and the 19 merge candidates; then complete controlled market-specific Google captures and derive the final canonical page map. Preserve all source records until the owner-approved disposition is recorded.


## Additional follow-on — UK 2.5GbE PoE / PoE++ pair
- Reviewed queue pair UK-NS-008 vs UK-NS-010 from the existing 2.5GbE switch seed file.
- Decision: KEEP_DISTINCT at technical-intent level (high confidence). Generic PoE can denote IEEE 802.3af/at/bt; PoE++ specifically requires 802.3bt capability and changes the compatible switch/endpoint shortlist. Treat as a distinct filter/section in a broader guide; separate URL requires paired Google SERP evidence.
- Added `research/BUYER_INTENT_UK_25GBE_POE_POEPP_PAIR_REVIEW_2026-12-03.csv` and companion Markdown report. Manufacturer evidence: NETGEAR MS108EUP and TP-Link UK TL-SG105PP-M2 documentation.
- Counted queue-pair proxy notes: **30/241 (12.4%)**; controlled paired Google top-10 captures remain **0/241 verified**. This counter reflects the specifically tracked queue-pair proxy ledger; category-level batch reviews elsewhere in `research/` are not added to this percentage until a full composite-key reconciliation prevents double-counting.
- No original phrase, batch source, semantic queue, canonical inventory, owner disposition, products, pages, affiliate URLs, `main`, production, tests or Actions changed.


## Reconciliation update — 5 December 2026

A full exact-key reconciliation was completed between the 241-row semantic human-review queue and the pair-specific review artifacts in `research/`. Matching used market, both pair IDs and both exact source-file paths; A/B reversal was accepted. Duplicate artifact coverage was collapsed to unique queue pairs.

| Measure | Result | Meaning |
|---|---:|---|
| Queue pairs with exact pair-review artifact match | **241 / 241 (100%)** | Documented pair-specific review record exists |
| Queue pairs without exact pair-review artifact match | **0 / 241** | No exact match in inspected pair-review artifacts |
| Tracked discovery-proxy ledger | **30 / 241 (12.4%)** | Preserve existing narrower proxy counter |
| Controlled paired Google Top 10 captures verified | **0 / 241** | No verified paired SERP capture yet |

The 495-row semantic review candidate file matches all 241 queue pairs, but its 241 matched rows repeat the queue's existing dispositions (7 HUMAN_REVIEW and 234 REVIEW_ONLY). It is excluded from pair-review-artifact coverage. The 241 count is not Google SERP validation, owner approval, or final URL/page approval. Matched artifact rows overlap; 264 exact pair-to-artifact associations reduce to 241 unique queue pairs.

Detailed row-level status and artifact mapping: `research/BUYER_INTENT_241_PAIR_REVIEW_RECONCILIATION_2026-12-05.csv`; methodology and per-artifact match counts: companion `.md`.

Next: begin controlled paired Google Top 10 capture for the 241 reviewed pairs, prioritising high-impact cases. Separately obtain owner disposition for the 19 merge candidates, which are outside this 241-pair review-only queue. Then perform controlled market-specific Google Top 10 capture and URL-overlap calculation. Keep all source phrase rows unchanged pending evidence and owner disposition.

This update is documentation-only. No source phrases, canonical inventory, queue, products, guides, affiliate URLs, `main`, or production changed. No tests, Actions, PR, merge, or deployment were run.


## Execution update — 6 December 2026

### Reconciliation correction and current counters
- Pair-specific review-artifact coverage: **241/241 (100%)** unique queue pairs.
- Exact artifact-row associations before overlap removal: **264**.
- Specifically tracked discovery-proxy ledger: **30/241 (12.4%)**.
- Controlled paired Google Top 10 captures verified: **0/241**.
- The 495-row semantic mirror is excluded because it repeats the queue's 7 HUMAN_REVIEW / 234 REVIEW_ONLY classifications. Where review artifacts have no source-path columns, exact matching used market + pair IDs + normalized exact phrase text; source paths were additionally checked where present.

### Google capture preparation for the 19 owner-approved planning pairs
- Created a 38-query blank capture ledger (two exact queries per group) and a controlled capture SOP. The SOP specifies country-local network context, signed-out/incognito desktop capture, exact query, UTC time, observed Google location, ten organic URLs, page types, SERP features and URL normalization/overlap calculations.
- Direct Google UK retrieval for the first query returned an unusual-traffic/sorry page. No organic result URLs could be extracted. Therefore **0/19 paired groups captured**; no snippets or non-Google results were mislabelled as Google data.
- A metered live-browser run using UK/US proxy was not launched; no paid automation spend was initiated.

### Files added
- `research/BUYER_INTENT_GOOGLE_SERP_CAPTURE_PROTOCOL_2026-12-06.md`
- `research/BUYER_INTENT_GOOGLE_SERP_CAPTURE_19_GROUPS_TEMPLATE_2026-12-06.csv`

### Next action
Run paired exact-query captures from valid UK/US-local network contexts, beginning with the 19 owner-approved planning pairs. Calculate overlap@10, Jaccard and page-type agreement only after both queries in a pair are captured under matched conditions. Keep owner approval and all production changes gated.

Documentation and research-template work only. No original phrase data, semantic queue, products, guides, affiliate links, URL map, `main` or production changed. No tests, Actions, PR, merge or deployment were run.

- Added `research/scripts/compare_google_serp_pairs.py` for reproducible overlap calculations after valid captures; it requires ten distinct organic URLs per query. It was not run or tested because the capture ledger is blank and the project defers tests to the final comprehensive QA stage.

- Ledger read-back confirmed 38 query rows × 49 aligned columns; all remain `NOT_CAPTURED` and no result URLs are present. Controlled Google capture progress for the 19 planning groups is **0/19 pairs (0/38 query pages)**.



## Follow-on — 19-group capture priority and query-quality review (6 December 2026)
- Added `research/BUYER_INTENT_19_GROUPS_CAPTURE_PRIORITY_2026-12-06.md` to order the 19 owner-approved planning pairs for capture and identify technical/query-quality caveats.
- First priority is model-specific expansion-battery compatibility (EcoFlow DELTA 2 Max, Group 07; BLUETTI AC200L, Group 16), followed by constrained product-fit/accessory cases, capacity-specific water heaters and lower-ambiguity wording variants.
- Flagged, without editing source data: duplicated wording in Group 05; possible short-vs-low-clearance distinction in Group 19; hard gallon-capacity facets in Groups 10–13; suffix-only variation in Group 08; and USB-C dock compatibility facets in Group 14.
- This is desk triage only. Google capture remains **0/19 pairs (0/38 query pages)** and **0/241 controlled queue-pair captures verified**. No Google overlap, final URL map or consolidation approval is claimed.
- Exact query strings in the capture ledger and all original phrase sources remain unchanged.



## Follow-on — UK heated-airer discovery proxy (6 December 2026)
- Added one new unique queue-pair discovery-proxy review: `HA-001` / `HA-004`, “best heated clothes airer UK” vs “best heated winged clothes airer UK”.
- Cross-checked all seven existing `SERP_PROXY*.csv` ledgers; no prior proxy record for this exact pair. The earlier Final 26 artifact provided semantic review, not this discovery-proxy evidence.
- Which? and Ideal Home category guides include winged and tiered models together; Minky/Dunelm winged-product specifications and Lakeland tiered-airer documentation confirm meaningful form-factor differences. Recommended treatment is one broad guide with a winged subsection/filter, preserving both phrase records.
- Discovery-proxy ledger: **31/241 (12.9%)**, up from 30/241. Pair-specific review-artifact coverage remains **241/241**. Controlled Google Top 10 captures remain **0/241**.
- Separate owner-approved planning set: **0/19 paired groups (0/38 exact-query pages)** captured. Search-discovery evidence is not a Google Top 10 capture; no overlap percentage is claimed.
- New files: `research/BUYER_INTENT_SERP_PROXY_UK_HEATED_AIRERS_1_PAIR_2026-12-06.csv` and companion Markdown.
- Source phrases, canonical inventory, queue, products, guides, affiliate URLs, `main` and production unchanged. No tests, Actions, PR, merge or deployment.



## Follow-on — two additional UK discovery-proxy pairs (6 December 2026)
- Added two unique queue-pair proxy reviews after checking all seven pre-existing `SERP_PROXY*.csv` ledgers for duplicates:
  - `HA-001/HA-004`: broad heated clothes airer vs winged heated airer. UK editorial guides include both forms in one broad category; recommend a winged subsection/filter, not an automatic separate URL.
  - `BM-003/BM-004`: non-Wi-Fi vs Wi-Fi baby monitors. UK editorial guides compare both within the broader category, and a Philips Avent hybrid example supports local parent-unit plus app connectivity. Recommend one broad guide with local/non-Wi-Fi, Wi-Fi/app and hybrid sections. Keep connectivity intents distinct; apply safety/privacy guardrails and avoid absolute security or SIDS-prevention claims.
- New files:
  - `research/BUYER_INTENT_SERP_PROXY_UK_HEATED_AIRERS_1_PAIR_2026-12-06.csv/.md`
  - `research/BUYER_INTENT_SERP_PROXY_UK_BABY_MONITORS_1_PAIR_2026-12-06.csv/.md`
- Discovery-proxy unique queue-pair coverage: **32/241 (13.3%)**, up from 30/241. Pair-specific review-artifact coverage remains **241/241**. Controlled Google Top 10 captures remain **0/241**.
- Separate owner-approved planning set remains **0/19 paired groups (0/38 query pages)** captured. Search-discovery proxies are not Google top-10 evidence; no overlap percentage is claimed.
- Source phrases, canonical inventory, semantic queue, products, guides, affiliate URLs, `main` and production unchanged. No tests, Actions, PR, merge or deployment.


## Execution update — 6 December 2026 (three-pair discovery-proxy batch)
- Added three new unique semantic-queue discovery-proxy reviews in `research/BUYER_INTENT_SERP_PROXY_3_PAIRS_2026-12-06.csv` and its Markdown companion:
  - UK smart locks: `LK-005/LK-006` (keypad vs fingerprint keypad) — one broad guide with distinct access-method filters/sections.
  - US heat-pump water heaters: `US-WH-112/US-WH-113` (four-person vs six-person household) — one sizing guide with demand/FHR-based scenarios; household count alone is insufficient.
  - UK car pressure washers: `PW-003/PW-024` (general vs battery-powered) — one guide with separate mains high-pressure and cordless/mobile low-/medium-pressure classes.
- Checked all eight existing `SERP_PROXY*.csv` files for these exact pair combinations before adding; no match was found for any of the three.
- Evidence is category/manufacturer/technical guidance discovery, not controlled Google results. No exact-query Google top-10 URLs, overlap@10 or Jaccard score was captured.
- Unique discovery-proxy queue-pair coverage: **35/241 (14.5%)**, up from 32/241. Pair-specific review-artifact coverage remains **241/241**; controlled Google Top 10 captures remain **0/241**. The separate 19 planning groups remain **0/19 (0/38 query pages)** captured.
- No source phrases, canonical inventory, semantic queue, product catalogue, guides, affiliate links, URL map, `main` or production were changed. No tests, GitHub Actions, PR, merge, deployment or paid/metered browser session was run.
- Next: continue with unreviewed high-value pairs from the 241 queue, prioritising model/compatibility and product-fit distinctions; keep controlled Google capture blocked until a valid country-matched route is available and separately authorised.


## Continuation update — 6 December 2026 (smart thermostat compatibility discovery-proxy batch)

### Work completed
- Added `research/BUYER_INTENT_UK_SMART_THERMOSTAT_COMPATIBILITY_BATCH_35.csv`: 25 UK research-only candidate phrases, IDs UK-ST-001..025, covering combi/system/heat-only boilers, relay vs OpenTherm, S/Y-plan zones, stored hot water, underfloor heating, district/gravity-fed heating, proprietary eBUS/EMS interfaces, thermostat generations and receiver fit.
- Reused the existing US batch `research/BUYER_INTENT_US_SMART_THERMOSTAT_COMPATIBILITY_BATCH_24.csv` (US-ST-001..050); no US candidate phrases were recreated or re-imported.
- Added `research/BUYER_INTENT_SMART_THERMOSTAT_COMPATIBILITY_PROXY_2_PAIRS_2026-12-06.csv` and its Markdown companion with two evidence-led market-specific pair reviews:
  - UK-ST-001 / UK-ST-002: combi-boiler system fit versus OpenTherm protocol. Keep technical facets distinct in one broad compatibility-guide candidate.
  - US-ST-001 / US-ST-037: two-stage heat-pump AUX versus general AUX/emergency-heat compatibility. Likely one core guide with stage/terminal details retained.
- Checked all 25 new UK phrase IDs and normalized phrases against the 1,000-row canonical inventory; no ID or exact normalized phrase collision was found. Checked the new UK IDs against the 241-pair reconciliation and current 6 December proxy ledger; no match found. Existing US IDs US-ST-001/037 are already part of the historical reconciliation and are intentionally reused as a pair, not re-created.
- Evidence reviewed: tado° UK compatibility and system-boiler support; Resideo UK OpenTherm/on-off product and wiring guidance; Google Nest US compatibility matrix; ecobee wire identification; ENERGY STAR smart thermostat compatibility guidance.

### Research interpretation and limits
- UK combi boiler is a boiler/system form; OpenTherm is a protocol. They are not interchangeable. Relay, OpenTherm and proprietary bus support must be checked against exact boiler and thermostat model/generation.
- US two-stage heat-pump support must preserve O/B, AUX, E, stage count, C-wire and zone-panel constraints. Never infer compatibility from wire colour.
- Search-discovery/manufacturer evidence only. No paired Google Top 10 URLs, overlap@10 or Jaccard scores captured. No separate URL/page decision is made.
- Phrase count is raw candidate coverage only; no search volume/KD/CPC or demand validation is claimed.

### Status / protections
- This batch adds 25 new UK phrase candidates; existing US batch 24 is referenced, not duplicated.
- No source phrases in the canonical inventory were modified. No product records, ASINs, Amazon direct links, prices, ratings, product images, guide drafts or public routes were created.
- No tests, GitHub Actions, PR, merge, production, Cloudflare, sitemap, robots, affiliate settings or deployment changes.
- Consolidated QA remains deferred to the agreed final stage.

### Next action
Continue with a fresh UK/US pair set drawn from the 241 queue, check the full reconciliation and all current proxy ledgers before selecting it, and preserve exact phrase strings. Keep Google Top 10 captures at zero until a valid country-matched capture route is available and separately authorised.


## Count reconciliation — 6 December 2026 (after smart thermostat batch)
- Latest confirmed queue-pair Discovery Proxy count: **37/241 (15.4%)**, up from **35/241**. The added two unique pair IDs are UK-ST-001/UK-ST-002 and US-ST-001/US-ST-037. This is an increment to the unique queue-pair count, not the review-artifact completion count.
- Pair-specific review-artifact coverage remains **241/241 (100%)**.
- Controlled Google Top 10 captures remain **0/241**; separately, the owner-approved 19-group capture plan remains **0/19 groups (0/38 exact-query pages)**. No overlap@10 or Jaccard calculation is available.
- Candidate inventory increment: **25 new UK phrases**, no new US phrases (the existing 50-row US thermostat batch was referenced). The existing 1,000-row canonical inventory was not modified; these 25 records remain a research-batch addition, not a claim that they have been merged into the canonical inventory.
- New files were read back from the branch and verified. Main/production, catalogue, products, guides, affiliate links and canonical phrase inventory remain unchanged. No Actions, tests, PR, merge, build or deployment ran.


## Continuation update — 6 December 2026 (three technical discovery-proxy pairs)

### Completed
- Added `research/BUYER_INTENT_SERP_PROXY_TECHNICAL_3_PAIRS_2026-12-06.csv` and its Markdown report.
- Reviewed three additional pairs already present in the semantic/review reconciliation, without repeating semantic classification:
  - UK `UK-NS-008/UK-NS-010`: generic 2.5GbE PoE versus 2.5GbE PoE++. Keep both facets in one guide; preserve IEEE power class, per-port output and total PoE budget.
  - US `US-EB-011/US-EB-018`: EcoFlow DELTA 3 extra-battery compatibility versus cable compatibility. One model guide, with separate battery and cable/adapter checks.
  - UK `UK-PA-167/UK-PA-168`: Meaco versus EcoAir portable-AC hose-free queries. Shared explanatory intent, but exact brand/model accessories remain separate; conventional portable AC must exhaust warm air outdoors.
- Evidence: Cisco PoE standards/power availability; EcoFlow UK cable listing and DELTA 3 manual; Meaco help/manual and EcoAir portable-AC/manual guidance.
- Checked all current SERP proxy ledgers and the older phrase-based ledgers. No exact ID-pair or exact phrase-pair collision found for these three pairs.

### Counts after this batch
- Unique Discovery Proxy coverage: **40/241 (16.6%)**, up from 37/241. Three new unique queue pairs added.
- Pair-specific review-artifact coverage: **241/241 (100%)**.
- Controlled Google Top 10 capture: **0/241**. Owner-approved capture plan: **0/19 paired groups (0/38 query pages)**. No overlap@10 or Jaccard values claimed.

### Status and protections
- Exact original query strings preserved; the 241-pair semantic/review reconciliation was not rewritten.
- No canonical inventory, products, ASINs, affiliate URLs, guides, public pages, URL map, `main` or production changed.
- No tests, GitHub Actions, PR, merge, build, Cloudflare or deployment ran. Consolidated QA remains deferred to the agreed final stage.

### Next action
Continue with a new batch of unreviewed technically meaningful pairs from the 241 queue. Before adding each batch, reconcile all proxy CSVs (ID-based and phrase-based), preserve market-specific wording, and keep Google capture metrics separate from discovery-proxy counts.

---

## Owner decision update — 6 December 2026: expand target to 10,000

The owner has superseded the earlier 5,000 combined candidate-phrase target with a new **10,000 exact-normalized unique buyer-intent candidate phrase** target, balanced across UK and US. This does not mean 10,000 pages or 10,000 proven search-intent clusters.

| Market | Latest reconciled unique candidate phrases | New target | Remaining |
|---|---:|---:|---:|
| UK | 2,610 | 5,000 | 2,390 |
| US | 3,060 | 5,000 | 1,940 |
| **Combined** | **5,670** | **10,000** | **4,330** |

The 5,670 baseline is the exact-normalized unique candidate phrase result from the 3 December source census. The 1,000-row canonical inventory overlaps the source corpus and must not be added again as new phrases.

### Distinct measures — latest known state
- Exact-normalized unique candidate phrases: **5,670 / 10,000 (56.7%)**.
- Semantic human-review queue: **241/241 complete**. Do not repeat the completed semantic classification.
- Unique Discovery Proxy queue pairs: **40/241 (16.6%)**.
- Controlled Google Top 10 captures: **0/241**.
- Owner-approved capture plan: **0/19 groups (0/38 exact-query pages)**.
- The qualified unique search-intent cluster count remains **unknown** until semantic/SERP qualification is complete. Candidate phrase totals must not be reported as validated demand.

### Revised execution priority
Run two coordinated workstreams on the research branch:
1. Expand and qualify the candidate-phrase corpus to 10,000 using large, deduplicated batches. Current net-new arithmetic is 2,390 UK and 1,940 US.
2. Complete the website and editorial release candidate, then publish a non-indexable review build on the existing isolated preview environment after consolidated QA. Do not purchase a domain until the owner chooses an available name after reviewing the site.

Operational source: research/BUYER_INTENT_10000_PROGRAMME_PLAN_2026-12-06.md


## Candidate expansion update — 6 December 2026 (UK/US residential water softeners)
- Added research/BUYER_INTENT_UK_US_WATER_SOFTENERS_BATCH_01.csv: 180 exact-normalized candidates, UK 90 (UK-WS-001..090) and US 90 (US-WS-001..090).
- Added research/BUYER_INTENT_UK_US_WATER_SOFTENERS_BATCH_01.md with source evidence, regional distinctions, method and safeguards.
- Exact collision screening used all 9 existing audit chunks (5,677 staged rows, preserving source file/ID/market/original phrase); all 180 candidates passed. No historical source or canonical inventory row was changed.
- Evidence reviewed: Which? UK buying guide, BWT UK Aquadial manual, Harvey UK selector and US EPA 2026 water-softener guide. UK ppm/WRAS/plumbing/block-tablet salt assumptions remain separate from US grain capacity/NSF-ANSI 44/well-vs-municipal/pellet salt.
- Revised candidate arithmetic: UK 2,700/5,000; US 3,150/5,000; combined 5,850/10,000 (58.5%); remaining 4,150 (UK 2,300; US 1,850). This adds only the 180 exact-screened candidates to the prior 5,670 baseline.
- Candidate phrases are not yet semantic/SERP-qualified intents or approved pages. No products, guides, production, main, Cloudflare, deployment, DNS, domain, tests or Actions changed.


## Candidate batch update — UK home EV chargers (6 December 2026)
- Added 89 UK candidates (UK-HC-001..089); see research/BUYER_INTENT_UK_HOME_EV_CHARGERS_BATCH_01.csv and companion evidence note.
- Exact collision screen against 9 audit chunks / 5,677 staged source rows: 89 accepted, zero exact collisions.
- Running 10,000 target: UK 2,789; US 3,150; combined 5,939 (59.39%); remaining 4,061.
- Candidate phrases are not validated intent clusters or page approvals. Do not rerun completed 241/241 semantic review.


## Candidate batch update — UK residential home battery storage (6 December 2026)
- Added 130 UK candidates (UK-HB-001..130); see research/BUYER_INTENT_UK_HOME_BATTERY_STORAGE_BATCH_01.csv and companion evidence note.
- Exact collision screen against 9 audit chunks / 5,677 staged rows plus later EV charger and water-softener candidate files: 130 accepted, zero exact collisions.
- Latest 10,000 target arithmetic: UK 2,919; US 3,150; combined 6,069 (60.69%); remaining 3,931 (UK 2,081; US 1,850).
- This is candidate phrase arithmetic, not validated intent clusters, search volume or page approval. Do not rerun the completed 241/241 semantic review.
- No production/main, tests, Actions, deployment, Cloudflare, DNS or domain change.


## Continuation addendum — UK domestic air-source heat pumps (6 December 2026)
- Added 130 UK candidate phrases (UK-HP-001..130) in research/BUYER_INTENT_UK_AIR_SOURCE_HEAT_PUMPS_BATCH_01.csv; evidence, limitations and method are in the companion Markdown note.
- Exact-normalized screening compared candidates against all 9 audit chunks and the later water-softener, home EV charger and home battery batches (6,076 source rows); 130 accepted, zero exact collisions.
- Latest candidate arithmetic: UK 3,049/5,000; US 3,150/5,000; combined 6,199/10,000 (61.99%); remaining 3,801 (UK 1,951; US 1,850).
- Candidate text only: semantic/SERP qualification, demand and editorial/page approval remain separate. Do not repeat the completed 241/241 semantic review.
- No tests, CI, Actions, main/production, PR, merge, deployment, Cloudflare, DNS or domain change.


## Continuation addendum — UK residential solar PV (6 December 2026)
- Added 100 UK candidate phrases (UK-SPV-001..100); see research/BUYER_INTENT_UK_SOLAR_PV_BATCH_01.csv and its evidence/method note.
- Exact-normalized collision screening against all 9 audit chunks plus the water-softener, UK home EV charger, UK home battery and UK air-source heat-pump batches: 6,206 source rows / 6,199 distinct normalized phrases; 100 accepted, zero exact collisions.
- Latest 10,000-target arithmetic: UK 3,149; US 3,150; combined 6,299 (62.99%); remaining 3,701 (UK 1,851; US 1,850). Market gap is now one candidate phrase.
- Candidate phrase arithmetic only; not validated search demand, semantic/SERP intent clusters or page approvals. Do not rerun completed 241/241 semantic review.
- No production/main, tests, Actions, deployment, Cloudflare, DNS, PR or merge changes.


## Continuation addendum — US residential solar PV (6 December 2026)
- Added 100 US candidate phrases (US-SPV-001..100); see research/BUYER_INTENT_US_SOLAR_PV_BATCH_01.csv and its evidence/method note.
- Exact-normalized screening against 9 audit chunks, 11 historical US batch CSVs and five subsequent candidate files found 100 accepted, zero exact collisions.
- Latest 10,000-target arithmetic: UK 3,149; US 3,250; combined 6,399 (63.99%); remaining 3,601 (UK 1,851; US 1,750).
- Candidate phrase arithmetic only; not measured demand, semantic/SERP intent clusters or page approvals. Do not rerun completed 241/241 semantic review.
- No production/main, tests, Actions, deployment, Cloudflare, DNS, PR or merge changes.



## Continuation update — 6 December 2026: UK domestic ventilation candidate batch

Added 100 UK candidate phrases (UK-MV-001..100) in `research/BUYER_INTENT_UK_DOMESTIC_VENTILATION_BATCH_01.csv`; evidence and deduplication method are in the companion Markdown file. Scope covers MVHR, PIV, MEV, decentralised/single-room heat recovery, controls, filters and replacement components. Exact-normalized screening against the nine audit chunks and six post-audit candidate files covered 6,406 source rows / 6,399 distinct normalized phrases; all 100 candidates passed with zero exact collisions and zero within-batch duplicates.

Updated 10,000-programme candidate arithmetic: UK 3,249/5,000; US 3,250/5,000; total 6,499/10,000 (64.99%); remaining 3,501 (UK 1,751; US 1,750). This is exact-normalized candidate phrase arithmetic only; it does not establish search volume, semantic/SERP qualification, product readiness or page approval. No tests, CI, Actions, main/production, PR, merge or deployment were run.



## Continuation update — 6 December 2026: UK domestic dehumidifiers

Added 100 UK candidate phrases (UK-DH-001..100) in `research/BUYER_INTENT_UK_DEHUMIDIFIERS_BATCH_01.csv`; evidence and deduplication method are in the companion Markdown file. Coverage includes compressor/refrigerant and desiccant models, laundry drying, capacity, controls, drainage, specialist spaces, integrated filtration and replacement parts. Exact-normalized screening against the nine audit chunks, six post-audit candidate files and the previous UK ventilation batch covered 6,506 source rows / 6,499 distinct normalized phrases; all 100 passed with zero exact collisions and zero within-batch duplicates.

Updated 10,000-programme arithmetic: UK 3,349/5,000; US 3,250/5,000; total 6,599/10,000 (65.99%); remaining 3,401 (UK 1,651; US 1,750). Exact-text candidate count only; no search-volume, SERP qualification, product readiness or page approval is claimed. No tests, CI, Actions, main/production, PR, merge or deployment were run.
