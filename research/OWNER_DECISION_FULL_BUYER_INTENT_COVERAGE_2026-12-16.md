# Owner decision — full buyer-intent phrase coverage for site launch

**Decision date:** 16 December 2026  
**Research branch:** `research/buyer-intent-1000-batch-01`  
**Observed branch HEAD:** `90447b60ef850fe65c709015c706701a7be2b773`

The owner has changed the intended content/release scope: the site must use the complete target of **12,527 unique buyer-intent phrases**, complete the corresponding content, and launch on the existing `https://smartpickhub.pages.dev/` domain. Live verification follows deployment; .com migration follows only after the current domain is verified.

## Verified baseline

The latest research handoff and root `AGENT_HANDOFF.md` record **8,876 / 12,527 (70.85%)**, leaving **3,651** candidates to reach the target. This is 7,883 unique source-index phrases plus 1,000 canonical-inventory phrases less 7 cross-layer overlaps. Do not describe 12,527 as already collected.

The corpus is a candidate inventory, not a fully SERP-validated or publication-ready page list. At the latest 15–16 December checkpoint, 260 candidate-register rows remained `final_serp_qa = PENDING` (22 KEEP / 235 MERGE / 3 REJECT); 0/22 certified same-surface Google top-10 comparisons had been demonstrated for the KEEP candidates.

## Research workstream responsibilities

1. Continue toward 12,527 exact-normalized unique candidates, preserving the established normalization and duplicate controls.
2. Do not recreate closed batches, repeat closed semantic-pair reviews, or repeat prior evidence passes without a concrete discrepancy.
3. Keep candidate inventory, evidence-backed status, SERP status, semantic disposition and page readiness as separate states.
4. Preserve UK/US language and market identity; do not infer model or marketplace equivalence across countries.
5. Maintain provenance and stable IDs so every phrase can be routed by the page workstream.
6. Do not create pages, edit the page catalogue/code, change publication states, merge branches, deploy, or alter production settings from this research branch.

## Integration contract

The page workstream on `launch/page-pipeline-parallel-20261209` will build a phrase-to-content coverage register and use all 12,527 phrases across appropriate guides, sections, comparison blocks, use cases and FAQs. One phrase does not automatically mean one page or one product record. Close variants should be grouped; genuinely distinct buyer tasks should receive separate content. Any phrase not suitable for publication must remain accounted for with a reasoned disposition.

Existing phrase-routing exports are an earlier 5,677-row snapshot and must be reused, not repeated. Their current route counts are 2,610 UK (907 EXISTING_GUIDE / 1,523 NEW_CATEGORY_CANDIDATE / 180 ADJACENT_REVIEW) and 3,067 US (1,036 EXISTING_GUIDE / 1,577 NEW_CATEGORY_CANDIDATE / 454 ADJACENT_REVIEW). They do not yet cover the complete 8,876 snapshot or the 12,527 target.

The owner’s full-coverage decision supersedes the 16 December note that the 12,527 target was not on the release critical path. The page workstream now owns integration and content completion; this research branch remains responsible only for phrase discovery, evidence, deduplication and handoff.

**Next research action:** resume from the actual latest research HEAD, reconcile the current 8,876 baseline and outstanding evidence queues, then fill the 3,651-phrase gap without duplicating completed work.
