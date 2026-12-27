# SmartPickHub — Operating Standard & Successor Handoff
**Checkpoint:** 27 December 2026  
**Status:** Working handoff on an isolated improvement branch; not merged and not deployed.  
**Repository:** https://github.com/ralabsi95-spec/smartpickhub  
**Production branch:** `main`  
**Working branch:** `improvement/internal-linking-standard-20261227`

## 1. Source-of-truth hierarchy
When records disagree, use this order:
1. Current `main` source code and catalogue for implemented behaviour and data.
2. Latest dated production handoff for operational history, provided it does not conflict with current source or later owner-confirmed decisions.
3. Owner-confirmed decisions in the project conversation.
4. Older master notes and branch documents as historical context only.

Never copy old counts, domains, statuses, or pending-task lists forward without checking them against current source and owner-confirmed decisions.

## 2. Verified repository snapshot — 27 December 2026
Read-only inspection of `main`:
- `src/data/products.json` blob SHA: `123a59512be2385c5efba5ea5523f4b14383182b`.
- Catalogue: **37 guides / 146 products**.
- All 37 current records have `publicationStatus = published` and `editorialStatus = Approved for publication`.
- Each guide has 3–5 product records.
- The catalogue metadata says UK-first, US secondary, and explicitly defines identifiers as product/model search phrases unless a verified ASIN is supplied.
- `src/pages/guides/[slug].astro` blob SHA: `7cb20b84028904e5f54c50704b3e1e3ee679eb6f`.
- `src/pages/guides/index.astro` blob SHA: `75723a5c1aeeb48fefb6f6f707c187ed00c57fa1`.
- The current guide template has breadcrumbs, page contents, quick comparison, buyer checklist, product details, marketplace search links and structured data.
- The current guide template does **not** render a related-guides section.
- `src/data/products.json` has no `relatedGuides`, `relatedSlugs` or `related` field on guide records.
- No changes to production source or deployment were made during this checkpoint.

## 3. Domain and deployment — reconcile before any release
The older `MASTER_PROJECT.md` and 22 December handoff refer to `smartpickhub.pages.dev`; this is stale relative to the later owner-confirmed project conversation, which identifies `https://smartpickhub.net` and `https://www.smartpickhub.net` as the working production domain. The current `main` source and Cloudflare project settings must be checked before changing canonical origins, sitemap, redirects, or deployment configuration. Do not revert to pages.dev or change the domain based on older documents.

Owner-confirmed GSC checkpoint in the project conversation:
- Domain property `smartpickhub.net` verified through DNS.
- Sitemap `https://smartpickhub.net/sitemap.xml` reported Success, with 45 discovered pages at the last reported read.
- Homepage indexing request was submitted successfully.
- Only the Dehumidifiers guide request was confirmed successful in the last quota-limited indexing batch. Do not resubmit the other URLs or repeat indexing requests without a new reason.

## 4. Amazon and editorial rules
- UK tracking ID: `smartpickhubu-21`.
- US tracking ID: `smartpickh0bc-20`.
- Do not change either tracking ID without explicit owner approval.
- Search phrases produce Amazon marketplace search pages; they are not direct product URLs or verified ASINs.
- Never invent ASINs, product URLs, prices, ratings, stock, seller claims, reviews, or hands-on testing.
- Maintain clear paid-link disclosures and the existing `sponsored nofollow noopener` attributes.
- Preserve the current guide design and the Amazon marketplace actions at both their existing positions in product cards.
- No product re-imports. No unlicensed images.
- UK is primary; US marketplace parity is optional where identifiers are not supplied.

## 5. Standard for internal links across all guides
**Purpose:** help readers discover genuinely adjacent guides and create useful crawl paths without creating artificial link volume.

### Editorial rules
1. Add a consistent “Related buying guides” section near the end of every guide, after product details and before the closing article/layout boundary.
2. Show up to three related guides. Prefer exactly three only where three genuinely relevant destinations exist; never force unrelated links to fill a quota.
3. Link only to real guide slugs present in the catalogue and approved for production.
4. Use editorial relevance: same task, complementary product, shared use case, or a meaningful next decision. Category similarity alone is insufficient.
5. Avoid self-links, duplicate links, circular link patterns with no reader value, and repeated identical recommendations across unrelated guides.
6. Use descriptive, human-readable guide titles as anchor text. Do not use keyword-stuffed anchors.
7. Keep the section visually consistent with the established design; do not introduce new bright cards, gradients, badges, or layout changes.
8. Do not change guide copy, product data, Amazon links, canonical URLs, robots directives, sitemap rules, or publication filters as part of internal-link work.
9. Keep the related-link mapping explicit and centrally maintained. Do not generate links from fuzzy runtime matching or title similarity.
10. If a guide has fewer than three suitable related destinations, show only the suitable links. If none are suitable, omit the section.

### Implementation and release rules
- Keep implementation on a dedicated branch based on the latest `main`.
- Before coding, verify each mapped slug exists in `src/data/products.json` and is production-approved.
- Use one centrally maintained mapping (or a clearly typed catalogue field); never maintain conflicting maps in the page template and separate docs.
- Build must fail or safely omit a mapping that points to a missing/unapproved slug; it must never emit a broken production link.
- Check a representative sample across different categories, plus all 37 mapping records for valid destinations and no self-links.
- Run only relevant build/targeted checks; do not repeat broad audits already passed unless source changes require them.
- Open a PR to `main), review its diff and preview, and wait for explicit owner approval before merge/deployment.
- After merge, verify a small representative set of live pages and sitemap once.

## 6. Previously proposed topic relationships — draft only
A prior session proposed relationships such as:
- Home Office Ergonomics ↔ Webcams, Monitors, Docking Stations.
- Wi-Fi 7 Routers ↔ Security Cameras, NAS Storage, Docking Stations.
- USB-C GaN Chargers ↔ Portable Power, Docking Stations, Tablets.
- Portable SSD ↔ NAS Storage, Docking Stations, Home Office.
- Air Fryers ↔ Espresso Machines, Food Dehydrators.
- Cordless Vacuums ↔ Robot Vacuum Mops, Air Purifiers.
- Noise-Cancelling Headphones ↔ Wireless Earbuds, Webcams, Gaming Mice.
- Electric Shavers ↔ Electric Toothbrushes, Water Flossers.
- Travel Backpacks ↔ Cabin Luggage, Portable Power.
- Dehumidifiers ↔ Heated Clothes Airers, Portable Air Conditioners.
- Car Battery Chargers ↔ Tyre Inflators, Dash Cams.
- Food Dehydrators ↔ Air Fryers, Espresso Machines.

These are **editorial suggestions, not implemented or fully validated mappings**. Validate exact catalogue slugs, current titles, and relevance before adopting them. Extend coverage to all 37 guides only where meaningful relationships exist.

## 7. Other ongoing work — do not silently mark complete
- Pinterest: five RSS feeds were previously inspected; their coverage appeared older than the current 37-guide catalogue. Owner's latest cadence is one post per day, rotating categories. Do not schedule, republish, or publish Pins without checking current feed contents and Pinterest saved state and obtaining approval.
- Analytics/privacy: PR #38 was previously recorded as open/draft/not merged, with a consent-withdrawal issue in GA4 and an incomplete privacy disclosure. Recheck the current PR and source before acting. Do not merge or enable tracking until withdrawal behaviour, test coverage, injected third-party trackers, and accurate privacy wording are verified.
- Search Console: avoid repeated indexing requests and quota consumption. Focus on site improvements and measured coverage.
- Do not assume any previous task is complete merely because it was proposed or a branch exists.

## 8. Protected production guardrails
- Never push directly to `main` for site changes.
- Never merge or deploy without explicit owner approval.
- Never publish, unpublish, or alter guide approval status without explicit owner approval.
- Never change Cloudflare settings, domain/DNS, analytics, affiliate IDs, Pinterest schedules, or privacy settings without explicit owner approval.
- Before risky changes, establish a suitable backup/rollback point.
- Preserve existing approved design, copy, URLs, and product records.
- No paid tools or subscriptions without owner approval.

## 9. Session log
### Reviewed
- Current catalogue and its publication/editorial status.
- Current guide template and guide-library page.
- Existing design branches and older launch/master handoff documents.
- Existing data structure for any related-guide mapping.

### Actually completed
- Created isolated branch `improvement/internal-linking-standard-20261227` from `main`.
- Prepared this operating standard/handoff document on that branch.
- No production file, catalogue entry, page, setting, or deployment was changed.

### Not completed
- Related-guide mapping for all 37 guides.
- Related-guides UI implementation.
- Build or CI run for the proposed change.
- PR creation, merge, or deployment.

### Next exact action
Validate a complete editorial relationship map against all 37 current guide slugs, then implement the shared related-guides section on this branch. Do not merge or deploy until the owner reviews the preview and explicitly approves.


## 10. Internal-link implementation checkpoint — 27 December 2026
### Implemented on the isolated branch (not merged or deployed)
- Added `src/data/related-guides.ts` as the single explicit editorial mapping for all 37 current guide slugs.
- Added a conditional “Related buying guides” section to `src/pages/guides/[slug].astro`, using the central map and resolving destination titles from the catalogue.
- The section is omitted for guides with no suitable destinations; it does not force links to fill a quota.
- Existing guide structure, product cards, marketplace buttons, affiliate URL construction, canonical tags, robots rules and publication filters were not intentionally changed.

### Targeted static validation performed
- Catalogue source: `src/data/products.json` on `main`, blob SHA `123a59512be2385c5efba5ea5523f4b14383182b`.
- Approved published guide slugs: 37.
- Mapping entries: 37; destination links: 90.
- Missing mapping records: 0.
- Invalid/unapproved source or destination slugs, self-links, duplicate destinations: 0.
- Validation result: PASS.
- Template includes central mapping import and conditional related section: YES.

### Not yet verified
- Local `npm run check` / `npm run build` have not been run in this session.
- GitHub Actions and Cloudflare Pages Preview status have not yet been confirmed.
- No live production pages have been changed; no merge or deployment occurred.

### Files changed on this branch
- `docs/OPERATING_STANDARD_AND_HANDOFF_2026-12-27.md`
- `src/data/related-guides.ts`
- `src/pages/guides/[slug].astro`

### Next step
Open a draft PR to `main` for CI and Preview review. Do not merge or deploy until the owner inspects the preview and explicitly approves.


### PR status update — 27 December 2026
- Draft PR #51 opened: https://github.com/ralabsi95-spec/smartpickhub/pull/51
- Base: `main`; head: `improvement/internal-linking-standard-20261227`.
- PR contains 3 changed files and 5 branch commits relative to main at creation.
- PR remains open, draft, unmerged. No production deployment was initiated.
- GitHub Actions lookup for the PR head commit returned no workflow runs at the time checked. CI/Preview is therefore pending or not triggered; do not report it as passed.


### Preview smoke-test results — 27 December 2026
- Cloudflare Pages preview project `smartpickhub-preview` reported **Deploy successful** for head commit `505701d50e60c738631a5b6c538c2680f13ba6b8`.
- Inspected the rendered `#related-guides` section on all 37 guide URLs in the preview.
- 36 guides rendered their mapped Related buying guides section; the one guide with an intentionally empty mapping (`cordless-drills-us-uk`) correctly omitted the section.
- All 36 extracted sections contained the expected human-readable title anchors and the expected mapped destinations. The static mapping audit had already confirmed all 90 destinations resolve to published/approved catalogue slugs, with no self-links or duplicate destinations.
- Preview pages reported `noindex, nofollow`, as expected for preview. Their canonical metadata points to `smartpickhub-preview.pages.dev`; this is preview metadata and was not changed. Production canonical configuration remains untouched.
- The `/guides/` library rendered and reported 37 guides available.
- A separate Cloudflare Worker service named `smartpickhub` reported **Failed / Not deployed** for this same commit. This is distinct from the successful `smartpickhub-preview` Pages deployment. The exact Worker build log has not been inspected, so the cause is unknown; no production deployment occurred.
- GitHub Actions run lookup returned no runs and the commit combined-status endpoint returned no statuses. Do not report GitHub Actions CI as passed.
- Public preview fetch verification was read-only. No production pages, source settings, affiliate URLs, or deployment targets were changed.

### Remaining validation / release gate
- Obtain the exact failure log for the separate `smartpickhub` Worker service if that service is part of the intended production path; determine whether it is relevant to this Pages-only PR.
- If a GitHub Actions workflow is expected, confirm why no run/status was created and run the repository's targeted checks in an authorized environment.
- Owner should inspect the Pages preview. Keep PR #51 draft/open and do not merge until the owner explicitly approves.


### Successor checkpoint — 27 December 2026, 07:20 UTC
#### Latest GitHub / Cloudflare state
- Re-read PR #51 metadata and discussion. PR remains **open + draft + unmerged**, base `main`, head branch `improvement/internal-linking-standard-20261227`, latest head SHA `99e1d0f41d77b8c2ae59da5422a9a7fc76818108`.
- Cloudflare Pages project `smartpickhub`: **Deploy successful** for commit `99e1d0f`; preview URL `https://7dc47123.smartpickhub.pages.dev`.
- Cloudflare Pages project `smartpickhub-preview`: **Deploy successful** for commit `99e1d0f`; preview URL `https://7d5c0aa5.smartpickhub-preview.pages.dev`.
- The separate Cloudflare Worker service `smartpickhub`: **Failed / Not deployed** for the same commit `99e1d0f`. Worker build ID: `909ec9af-ea6b-478b-bfa9-4853b0ba4e08`. Failure log URL: `https://dash.cloudflare.com/?to=/511292ff40ac0ed9d35373ffdefd2dd5/workers/services/view/smartpickhub/production/builds/909ec9af-ea6b-478b-bfa9-4853b0ba4e08`.
- This Worker failure is separate from the successful Pages deployments. Its cause and whether this Worker is part of the production delivery path remain **unknown**.
#### Attempt to inspect Worker log
- A read-only browser inspection was attempted against the exact Worker build log URL. TinyFish did not start the run because its wallet balance was `-$0.472`; no browser navigation or log inspection occurred.
- Do not interpret this as a Cloudflare or GitHub failure. No code/configuration change or retry was made.
- To continue browser inspection, the owner must add wallet credit using the service checkout page. Current displayed options were: [Pay $7 to add $10](https://agent.tinyfish.ai/api/wallet/checkout?c=2k_8FsAHhd3e1jScaAbxxw&utm_source=chatgpt.com&utm_medium=insufficient_funds&utm_campaign=automation), [Pay $35 to add $50](https://agent.tinyfish.ai/api/wallet/checkout?c=yRcLnEnaeIizz4jsIwhUeg&utm_source=chatgpt.com&utm_medium=insufficient_funds&utm_campaign=automation), or [Pay $70 to add $100](https://agent.tinyfish.ai/api/wallet/checkout?c=fJyXupJSM_e2mIvJNETlSQ&utm_source=chatgpt.com&utm_medium=insufficient_funds&utm_campaign=automation). No purchase was made.
#### What is verified vs. not verified
- Verified: latest Pages deployment succeeded for both Pages projects on `99e1d0f`; related-guides smoke test on the previous successful preview remains valid because the application code did not change after that test (the later commit updated documentation only).
- Verified: Worker deployment failed/not deployed for `99e1d0f`.
- Not verified: exact Worker failure reason; whether Worker service is required for this Pages-based site; local `npm run check` / `npm run build`; GitHub Actions success.
- No production merge, publish, or deployment was performed. PR #51 remains draft/open pending owner review.
#### Next exact actions for the successor
1. If the owner authorizes/adds TinyFish wallet funds, open the exact Worker build log above in the signed-in Cloudflare session and capture the first actionable error plus build command/config context. Do not change anything yet.
2. Determine from Cloudflare project/service configuration and repository deployment setup whether Worker `smartpickhub` is actually in the current production path or an unrelated/legacy deployment target.
3. If the Worker is unrelated to the Pages site, document that with evidence and keep its failure separate from Pages preview readiness. If it is required, diagnose the exact cause before proposing the smallest fix.
4. Review PR #51 diff and latest Pages preview with the owner. Keep it draft and do not merge until explicit approval.
5. Do not rerun the 37-page smoke test unless application code changes; do not repeat indexing requests or broad QA without a source change/reason.


### Follow-up result — 27 December 2026, 07:23 UTC
- Cloudflare Pages project `smartpickhub` completed successfully for commit `0743f5e`; deployment preview: `https://cdd06cb5.smartpickhub.pages.dev`.
- Cloudflare Pages project `smartpickhub-preview` completed successfully for commit `0743f5e`; deployment preview: `https://dd33b852.smartpickhub-preview.pages.dev`.
- The separate Worker service `smartpickhub` again reported **Failed / Not deployed** for this documentation-only commit. Worker build ID: `8cfebbc4-bd0b-41a6-83de-e8b822523ece`; log URL: `https://dash.cloudflare.com/?to=/511292ff40ac0ed9d35373ffdefd2dd5/workers/services/view/smartpickhub/production/builds/8cfebbc4-bd0b-41a6-83de-e8b822523ece`.
- Repeated Worker failure across both application-code commit `99e1d0f` and documentation-only commit `0743f5e` suggests the failure is not necessarily caused by the related-guides code. This is an inference only; exact cause and Worker relevance remain unknown until the log and Cloudflare configuration are inspected.
- PR #51 remains open, draft, unmerged; latest head at this checkpoint: `0743f5ef0dcbeeb11f3ca4ddab933b3a2d63079c`; base `main` at `4d8526b75630b24923d48d2f80e7ea1d9afcd422`.
- Pages deployments are successful. Do not conflate their success with Worker deployment or claim that GitHub Actions/local checks passed.
- No production merge or release occurred.


### Owner clarification — deployment scope (27 December 2026)
- The owner explicitly reconfirmed: SmartPickHub uses **Cloudflare Pages only**. The separate Cloudflare Worker service is not part of this project’s deployment scope.
- Treat all Cloudflare Worker build/deployment statuses, errors, logs, and dashboard warnings as **out of scope / irrelevant noise** for SmartPickHub Pages work.
- Do not inspect, troubleshoot, spend credits on, change, or report Worker failures as a project blocker. Do not bring up the Worker again unless the owner explicitly asks.
- Deployment readiness and preview verification must be based on the Cloudflare Pages projects only.
- Pages status at this checkpoint: project `smartpickhub` and project `smartpickhub-preview` both successfully deployed commit `0743f5e` (documentation-only handoff update). PR #51 remains open/draft/unmerged. No production merge was performed.
