# SmartPickHub Manager — operating checkpoint, 30 Dec 2026

## Verified startup
- Owner explicitly activated recurring SmartPickHub management with broad routine merge/publish permission, no extra spending, no deletions, no sensitive account changes. The main operating charter is now merged: PR #72, merge SHA `915b4ecf595fe8507dfeb69633e378ee096d4c41`. PR #68 (SEO/GEO dashboard and tracker) merged at `713118d0ad2c6ea4ffda2d9cef3d2ce8e8e21756`; both PR-head Cloudflare previews succeeded. No site source files were changed in either PR. Production deployment marker not confirmed by this session; do not claim a new deployment or IndexNow submission.
- GitHub account ralabsi95-spec, repository admin/push access verified. OpenSEO GSC property sc-domain:smartpickhub.net verified read-only. Production domain remains https://smartpickhub.net.
- Recurring operational run every three hours and daily evening Arabic report scheduled, subject to actual availability, usage limits and successful runs.

## Exact candidate inventory count (not accepted count)
Read and parsed the source files on research/buyer-intent-1000-batch-01 at HEAD `e486e19ac04f4f64c9102c1ee8803f113a1d6d37`:
- research/BUYER_INTENT_SOURCE_CENSUS_WORKING_INDEX_2026-12-06.csv, blob `bac780239d54ddb9ef025d54ec3d360ae44562d8`: 7,890 rows; 7,883 exact normalized distinct phrases across 136 source files.
- research/BUYER_INTENT_1000_CANONICAL_INVENTORY.csv, blob `42cf1f32a507ceab24b8bb50c73e665ec03f56de`: 1,000 rows, 1,000 exact normalized distinct phrases.
- Recomputed from raw phrase text using NFKC, lowercase, curly apostrophes normalized, ampersand expanded to 'and', punctuation/non-alphanumerics as spaces, whitespace collapsed. Seven cross-layer duplicates. Union = **8,876 exact unique candidates**. Minimum numerical gap to 20,000 = 11,124 even if each candidate were accepted; actual accepted count is not yet established. Do not equate exact-normalized uniqueness with intent/semantic or publication approval. Seven precomputed source normalized keys differ from this re-normalization; count agrees with the recorded union. No source edits or deletion.
- Current main catalogue: **37 guides published, 146 product records** (catalog status, not fresh external deployment check).

## Executed routing reconciliation
- Historical routing exports (UK + US, 2026-12-03): 5,677 rows matched to 5,670 exact-unique candidate keys, zero unmatched old rows. 3,206 candidates have no row in those historical exports; 678 have a matched separate historical routing review.
- 2,529 unique candidates historically mention a slug present in today's guide catalogue, including adjacent-review routes. This does not establish actual content coverage.
- `inventory-source-reconciliation-2026-12-30.csv`: 137 primary-source groups (source layer takes precedence for cross-layer duplicates, plus canonical file), counts add to 8,876; historical matched/missing counts add to 5,670/3,206.
- `uk-existing-guide-route-review-2026-12-30.csv`: 469 unique UK phrases in ten historical new-category groups now directed to review against ten already-published UK guides (not counted as used). All ten exact slugs currently exist; no US phrase auto-mapped to a UK-only guide. These require subtype/section and country fit checks. No new guides for these groups without distinct evidence.
- GSC 2026-09-30 to 2026-12-27, finalized web results: 226 impressions, 0 clicks, 34 page rows. Low sample; no conversion conclusion and no AI/affiliate data claimed. No paid credits used.

## Next exact action — first new guide
UK stand mixers: 30 unique prior candidates with historical route UK stand mixers + 63 unique expansion candidates, disjoint in this union = 93 candidate phrases, not volume/acceptance. Existing catalogue has no dedicated stand mixer guide. Read the existing launch-branch `docs/UK_STAND_MIXERS_EXPANSION_BATCH_02_63_PHRASE_ROUTING_2026-12-17.md`: 54 expansion phrases proposed in one guide, nine model/part-specific repair terms held. Reuse this work; do not repeat the 63-row routing. Confirm current UK exact model/manual evidence, manufacturer limits, UK affiliate destination identity (search links honestly labeled, no invented ASIN), original guide cover rights, draft under isolated branch, QA then publish only after gates. Use the existing guide format, correct marketplace, two existing Amazon button placements, and no price/review/test claims. Prioritize this one page while extending the other backlog and accepted-status ledger in parallel. Home energy/installer-led topics must not be forced into direct affiliate product guides. Do not charge for research or image assets.

## Pending
- Establish precise accepted/rejected status and reconcile additional branch sources if present; 8,876 is the verified union of these two inventory layers, not an all-branches acceptance certification.
- Recheck production marker and CI after merges; web read of deployment.json failed in this session. No IndexNow action required for docs-only changes.
- Review 469 existing-guide candidates in meaningful batches; 3,206 without historical routing require review; preserve original records.
- Verify other open PRs and latest project activity before changes. Use existing tools with zero incremental cost only.
- Next checkpoint must report real product/page/phrase changes, exact SHA and QA, no double counting and no invented progress.

## Follow-up: cross-branch census (supersedes single-branch pool total)

All 87 listed refs were enumerated; no remaining page. All 11 research/* branch trees plus launch, main, release and relevant historical refs inspected at exact SHAs; trees not truncated. Four additional structured phrase inventories were located and completely parsed, applying the same exact-text normalization. Sequential additions are order-dependent for provenance but union is not.

| Branch / source | Rows | Additional distinct keys |
|---|---:|---:|
| research/keyword-clusters-1164-2026-11-24 / research/keyword-clusters-1164-2026-11-24.json | 1,164 | 1,139 |
| research/uk-opportunity-clusters-2026-11-24 / research/uk-opportunity-clusters-2026-11-24.json | 63 | 60 |
| research/scale-1000-batch-001 / research/keyword-intelligence/uk-buyer-keywords-2026-11-22.json | 2,028 | 1,987 |
| research/scale-1000-batch-001 / research/keyword-intelligence/us-buyer-keywords-2026-11-22.json | 1,850 | 1,599 |
| **Reserve** | 5,105 | **4,785** |

The revised raw exact-text pool is **13,661 distinct candidate phrases** (8,876 + 4,785), absolute minimum gap toward 20,000 is 6,339 if all qualify. Not a verified accepted count. The reserve contains 791 buy, 348 research, 60 unclassified, 2,866 commercial, 720 transactional original labels. Some are pattern-generated; 85 reserve keys overlap the prior pool when stripping trailing market suffix, requiring market-aware review; other semantic overlaps may exist. Do not collapse legitimate UK/US intent differences. The new `cross-branch-keyword-reserve-2026-12-30.csv` records all 4,785 distinct additional keys and origin fields as RESEARCH_RESERVE_UNREVIEWED. Original files remain intact. Launch index 7,630 rows / 7,623 distinct contributes no new key.

Read the newer launch-branch `docs/BUYER_INTENT_FULL_COVERAGE_RECONCILIATION_OVERLAY_2026-12-16.csv` (blob b252ad8f8c63c1cf6ee605ea1c23e0fade60ae07): 8,876 rows and exact unique keys match all 8,876 prior pool keys. Coverage states: 8,436 NOT_CONTENT_VERIFIED, 425 DRAFT_CONTENT_INTEGRATED_PENDING_QA, 15 SEPARATE_PRODUCT_TYPE_REVIEW_REQUIRED. No new acceptance claimed. This overlay supersedes historical 5,677-row routing for operational use. The 3,206 count above is absence from the older routing, not from this overlay. All 469 UK candidate suggestions already appear in the overlay; 255 match its proposed slug, 214 differ or are unresolved. Reuse overlay and reconcile only genuine differences against live guide content, do not redo routing or count the 469 as newly integrated.

Codex Cloud task started for UK Stand Mixers, working separately on draft, evidence, original cover, build and PR. Do not duplicate the task. Next: check its actual result and PR, preserve the 37-guide catalogue, publish only after quality and evidence gates. Qualification batches from reserve and guide coverage should proceed alongside safely, preserving prior checkpoints. No extra charges allowed.
