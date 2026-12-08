# SmartPickHub — buyer-intent continuation handoff

**Checkpoint:** 8 December 2026, after built-in ovens batch 01  
**Repository:** `ralabsi95-spec/smartpickhub`  
**Only approved working branch:** `research/buyer-intent-1000-batch-01`  
**Production:** do not modify, publish, merge, deploy or change domain/SEO settings without explicit owner approval.

## 1. Current authoritative counts
- Target: **12,527** exact-normalized unique candidate phrases across UK and US.
- Active source index: **6,520 rows**, **102 source CSV paths**.
- Source unique: **6,513** (UK **2,898**, US **3,615**); seven previously known excess US duplicate records are excluded by the canonical duplicate-decision ledger.
- Separate canonical inventory: **1,000 UK-context phrases**, with zero exact overlap with source index.
- Programme inventory: **7,513 / 12,527** (UK **3,898**, US **3,615**); **5,014 remaining** (**59.99%**).
- Latest addition: 30 UK + 30 US built-in oven/wall oven candidates; zero exact-normalized collisions against prior source index, canonical inventory and within batch.

## 2. Read these files first, in this order
1. `AGENT_HANDOFF.md` — latest checkpoint at the top; historical checkpoints follow.
2. `MASTER_PROJECT.md` — master project record; latest checkpoint at the top.
3. `research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv` — full active source index and provenance.
4. `research/BUYER_INTENT_1000_CANONICAL_INVENTORY.csv` — separate canonical 1,000 phrase inventory; always dedupe against it.
5. `research/BUYER_INTENT_CANDIDATE_BATCH_SOURCE_CENSUS_2026-12-06.md` — source counts, exclusions and reconciliation.
6. `research/BUYER_INTENT_10000_PROGRAMME_PLAN_2026-12-06.md` — programme target, gates and prior plan (target superseded to 12,527 in latest checkpoint).
7. Latest batch notes: `research/BUYER_INTENT_UK_US_MICROWAVES_BATCH_01.md`, `research/BUYER_INTENT_UK_US_CLOTHES_DRYERS_BATCH_01.md`, `research/BUYER_INTENT_UK_US_AIR_FRYERS_BATCH_01.md`, and `research/BUYER_INTENT_UK_US_ICE_MAKERS_BATCH_01.md`.

## 3. Important state and closed work
- Built-in ovens/wall ovens: 30 UK + 30 US saved and counted (batch 01); do not recreate these candidates.
- Hobs/cooktops: 30 UK + 30 US saved and counted (batch 01); UK uses “hob”, US uses “cooktop”. Do not recreate these candidates.
- Dishwashers: 30 UK + 30 US saved and counted (batch 01); do not recreate these candidates.
- Ice makers: 30 UK + 30 US saved and counted.
- Air fryers: 40 UK + 40 US saved and counted.
- Clothes dryers: 40 UK + 40 US saved and counted; washer-dryer combo phrases are separate and already present.
- Microwaves: 40 UK + 40 US saved and counted.
- Do not recreate or re-audit these batches except to resolve a concrete discrepancy.
- Do not repeat the closed semantic-pair review (**241/241**) or closed SERP-proxy group review (**19/19**).
- Prior target of 10,000 is superseded; current owner target is **12,527**.
- Historical mirrors/raw appearances are not additive unique inventory. Never count them as new phrases.

## 4. Candidate status — do not overstate readiness
Keep the stages distinct: (a) normalized exact-unique candidate; (b) evidence-backed candidate; (c) search-demand and SERP validated; (d) semantic qualified and grouped; (e) product/model/SKU/ASIN verified; (f) page drafted and QA passed; (g) owner approved for publication. Current 7,513 total is programme candidate inventory, **not** a publish-ready page count. No search volume, CPC, difficulty, ASIN validation or publication approval is implied by exact dedupe.

## 5. Required process for the next agent
1. Fetch latest file contents and blob SHAs from the exact branch before editing; never use stale SHA values.
2. Inspect all source index rows and canonical inventory for a proposed category, including spelling variants and related intents, before generating phrases. Search file paths and normalized phrases, not just first-page snippets.
3. Prefer genuinely uncovered, commercially useful categories with recent UK and US evidence. Preserve market-native language, currency and product terminology; avoid synthetic near-duplicate permutations.
4. Draft a balanced batch, then exact-normalize with the established normalization convention (NFKC, lowercase, apostrophe normalization, punctuation/space collapse). Check each phrase against the full source index, canonical inventory and itself. If collision appears, replace it; never inflate totals.
5. Retain stable IDs, market, original phrase, source file and evidence references. Create separate UK and US CSVs and an evidence/QA Markdown note.
6. Update the active source index, source census, `AGENT_HANDOFF.md`, `MASTER_PROJECT.md`, and programme plan. Update this continuation file at each meaningful checkpoint with exact counts, commits, unresolved work and next recommended action.
7. Fetch the files again after writing and verify rows, IDs, branch, and checkpoint text. Report only what is confirmed.
8. Do not touch `main`, production pages, Cloudflare, indexing directives, domain, Amazon links or deployment. No publishing without explicit owner approval.

## 6. Missing/uncertain project artifacts
At this checkpoint, root paths `PROJECT_STATUS_DASHBOARD.md` and `TASK_TRACKER.md` returned GitHub 404 on the approved branch. Do not assume they exist, recreate them under guessed paths, or treat their absence as project failure. Search the branch tree / repo for renamed equivalents if the relevant listing/search capability is available; otherwise maintain the canonical progress checkpoint in this file, `AGENT_HANDOFF.md`, and `MASTER_PROJECT.md`.

## 7. Next action
Continue expanding unique, evidence-backed UK/US candidate inventory toward 12,527, prioritizing categories absent from the full source index. Current remaining gap: **5,014**. Next, audit a different category with a confirmed full-index gap (for example, specialist coffee machines or cooking ventilation), including synonyms and both markets' terminology before drafting. Do not repeat any category already represented.

## 8. Latest batch files
- UK built-in ovens: `research/BUYER_INTENT_UK_BUILT_IN_OVENS_BATCH_01.csv`
- US wall ovens: `research/BUYER_INTENT_US_WALL_OVENS_BATCH_01.csv`
- Oven evidence: `research/BUYER_INTENT_UK_US_OVENS_BATCH_01.md`
- UK hobs: `research/BUYER_INTENT_UK_HOBS_BATCH_01.csv`
- US cooktops: `research/BUYER_INTENT_US_COOKTOPS_BATCH_01.csv`
- Hob/cooktop evidence: `research/BUYER_INTENT_UK_US_HOBS_COOKTOPS_BATCH_01.md`

- UK hobs: `research/BUYER_INTENT_UK_HOBS_BATCH_01.csv`
- US cooktops: `research/BUYER_INTENT_US_COOKTOPS_BATCH_01.csv`
- Evidence: `research/BUYER_INTENT_UK_US_HOBS_COOKTOPS_BATCH_01.md`
- UK dishwashers: `research/BUYER_INTENT_UK_DISHWASHERS_BATCH_01.csv`
- US dishwashers: `research/BUYER_INTENT_US_DISHWASHERS_BATCH_01.csv`
- Dishwasher evidence: `research/BUYER_INTENT_UK_US_DISHWASHERS_BATCH_01.md`
- UK microwaves: `research/BUYER_INTENT_UK_MICROWAVES_BATCH_01.csv`
- US microwaves: `research/BUYER_INTENT_US_MICROWAVES_BATCH_01.csv`
- Microwave evidence: `research/BUYER_INTENT_UK_US_MICROWAVES_BATCH_01.md`
