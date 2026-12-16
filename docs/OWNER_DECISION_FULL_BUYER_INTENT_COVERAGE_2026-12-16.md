# Owner decision — use the complete 12,527 buyer-intent phrase target

**Decision date:** 16 December 2026  
**Owner instruction:** Use the full target of 12,527 unique buyer-intent phrases, complete the corresponding site content, and launch on the existing `https://smartpickhub.pages.dev/` domain. Verify the live site with the owner after deployment; plan the .com migration only after the current-domain site is confirmed working.

## 1. This decision supersedes the previous limited launch scope

The previous release scope of 25 approved guides / 100 products is no longer the intended complete-site content scope. Those 25 guides and 100 products remain approved existing work and must be preserved, not rewritten or re-imported unnecessarily. The 12 existing drafts also remain available for evidence-led completion; their draft state is not approval to publish them without completing material checks.

The new goal is to account for and use the complete 12,527-phrase target in the site architecture and content.

## 2. Verified inventory baseline at decision time

- Research branch: `research/buyer-intent-1000-batch-01`, observed HEAD `90447b60ef850fe65c709015c706701a7be2b773`.
- Latest research handoff baseline: **8,876 / 12,527** exact-normalized unique candidates (**70.85%**), leaving **3,651** not yet present in the accepted programme inventory.
- Composition at that checkpoint: 7,883 unique source-index phrases plus 1,000 separate canonical-inventory phrases, less 7 cross-layer overlaps.
- Therefore, 12,527 is the target, not the current corpus. Do not report the full target as already collected or used.
- The source candidates are not all page-ready. Semantic intent, SERP separation, product fit, exact regional model and editorial usefulness remain separate checks.

## 3. How every phrase is to be used

**Do not create one page per phrase.** That would create unnecessary near-duplicate pages and dilute quality.

Instead:
1. Maintain a complete phrase-to-content coverage register with one row per unique phrase.
2. Assign each phrase to a canonical page and a specific section, comparison, FAQ, use case or buying task.
3. Create a new guide page only when the buyer task, product family, compatibility requirement or search-result family is genuinely distinct.
4. Merge close wording variants into the best matching guide while preserving the distinct information need.
5. Use natural language; do not keyword-stuff or force awkward exact-match repetitions.
6. Preserve UK and US market separation for terminology, models, voltage, plugs, warranties, availability, prices and Amazon destinations.
7. Keep the original phrase, market, source ID, provenance, canonical page, section and disposition auditable. No phrase should silently disappear.
8. A phrase that proves irrelevant, unsafe, unsupported or not genuinely commercial must remain visible in the register with a reasoned disposition rather than being forced into unsuitable copy.

The target is complete phrase coverage, not 12,527 product records. Product records should represent distinct, evidence-supported products and variants; multiple phrases can support one guide, one section or one product comparison.

## 4. Existing routing work — useful but incomplete

The existing UK/US phrase-routing exports contain 5,677 rows from an earlier inventory snapshot:
- UK: 2,610 rows — 907 EXISTING_GUIDE, 1,523 NEW_CATEGORY_CANDIDATE, 180 ADJACENT_REVIEW.
- US: 3,067 rows — 1,036 EXISTING_GUIDE, 1,577 NEW_CATEGORY_CANDIDATE, 454 ADJACENT_REVIEW.

These exports are not a complete map of the current 8,876 phrases, and they do not cover the final 12,527 target. Reuse their decisions and provenance; do not redo their completed work. Extend and reconcile them against the current canonical inventory.

The separate 260-row candidate register is still provisional: 22 KEEP / 235 MERGE / 3 REJECT, with all 260 `final_serp_qa = PENDING` at the latest research checkpoint. Do not misrepresent those candidates as fully SERP-validated.

## 5. Execution sequence

1. Freeze and reconcile the current 8,876-phrase snapshot; reuse existing route maps and completed reviews.
2. Build a full coverage register for those 8,876 phrases, identifying existing guide coverage, section additions, new-guide clusters and unresolved evidence.
3. Continue the research branch to add the missing 3,651 unique candidates, without repeating closed batches or reviews.
4. Extend the coverage register to all 12,527 phrases and reconcile every row.
5. Build the required guide pages and supporting sections on the page-launch branch, preserving the approved 25/100 and resolving the existing 12 drafts.
6. Verify product identities, regional variants, manufacturer evidence and Amazon UK/US destinations. Never invent ASINs, direct links, prices, ratings, stock or testing claims.
7. Complete accurate Contact, Privacy and Terms pages using owner-confirmed operational facts.
8. Run a release-wide build and technical/editorial QA on a fixed release candidate. Do not skip pre-deployment QA; live-site verification with the owner happens after deployment.
9. Confirm Cloudflare branch mapping, preview access, backup and rollback path. Publish only the completed, QA-passed site to the current domain.
10. After live verification, plan the .com purchase and controlled migration.

## 6. Branch ownership and safety

- Page/content implementation remains on `launch/page-pipeline-parallel-20261209`.
- Phrase discovery, source evidence, deduplication and inventory counts remain on `research/buyer-intent-1000-batch-01`.
- The research branch is a read-only source for page work unless the owner explicitly coordinates a specific change. Do not merge research data blindly or alter source inventories from the page workstream.
- Do not touch `main`, Cloudflare, DNS, Search Console, Amazon Associates settings or domain registration without the required explicit action/approval.
- No production publication, deployment, or site-setting change is made by recording this decision.
- TinyFish is prohibited and must not be retried or topped up.

## 7. Current known page-branch baseline

At the 16 December launch inventory review: 37 guide records / 146 product records; 25 approved guides / 100 products; 12 drafts / 46 products. This is the current catalogue baseline, not the final full-coverage site.

**Next action:** create the complete phrase-to-content coverage register from the current research snapshot, starting with the existing routing exports and extending to every phrase without repeating closed work.
