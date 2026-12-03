# Owner disposition — semantic merge candidates — 3 December 2026

## Decision

The owner instructed the project to choose the best course and continue. The 19 records previously marked `MERGE_CANDIDATE` are now approved for **planning-level consolidation into 19 intent groups**, not for destructive source merging.

Why this is the safest and most useful decision:
- The 19 pairs were previously screened as wording variants or the same underlying task, without detected model, numeric, connector, compatibility or use-case conflicts.
- A single canonical planning phrase per group prevents duplicate guide concepts from entering the page queue.
- The original records remain intact for auditability, traceability and later SERP confirmation.

## Applied disposition

- 19 pairs moved to `OWNER_DECISION_CONSOLIDATE_ALIAS_PENDING_SERP`.
- A 19-row mapping register records the preferred planning phrase and its paired alias.
- This decision does **not** delete, merge, overwrite or rewrite any source CSV record.
- It does **not** authorise a redirect, canonical URL change, guide creation, product import or publication.
- Before page planning is finalised, each group must pass SERP overlap validation in its target market. If SERPs show materially different intent, split the group again.

## Deferred cases

The remaining 235 `KEEP_DISTINCT` pairs stay separate. The 241 `REVIEW_ONLY/HUMAN_REVIEW` pairs remain unresolved and should be checked by SERP before deciding whether to consolidate or separate. Do not force a decision where fitment, room, model, size, performance, installation or compatibility can change the buyer task.

## Next sequence

1. SERP-check these 19 approved planning groups first.
2. Review the 241 unresolved pairs by category clusters, not one-off random checks.
3. Use validated clusters to group the 3,100 new-category candidates and 634 adjacent-review rows.
4. Only then prepare guide/page drafts; publishing remains separately gated by QA and explicit release approval.

## Source files
- `research/BUYER_INTENT_SEMANTIC_REVIEW_PAIRS_2026-12-03.csv`
- `research/BUYER_INTENT_CROSS_SOURCE_PAIR_REVIEW_2026-12-03.csv`
- `research/BUYER_INTENT_SEMANTIC_OWNER_DISPOSITION_2026-12-03.csv`

No production branch, published page, product catalogue, affiliate link, sitemap or deployment was changed. No CI or Actions run was started.
