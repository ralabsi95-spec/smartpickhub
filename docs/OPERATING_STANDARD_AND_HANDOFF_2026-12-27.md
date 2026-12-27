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

- GitHub Actions run lookup returned no runs and the commit combined-status endpoint returned no statuses. Do not report GitHub Actions CI as passed.
- Public preview fetch verification was read-only. No production pages, source settings, affiliate URLs, or deployment targets were changed.

### Remaining validation / release gate

- Owner should inspect the Pages preview. Keep PR #51 draft/open and do not merge until the owner explicitly approves.

### Successor checkpoint — 27 December 2026, 07:20 UTC
#### Latest GitHub / Cloudflare state
- Re-read PR #51 metadata and discussion. PR remains **open + draft + unmerged**, base `main`, head branch `improvement/internal-linking-standard-20261227`, latest head SHA `99e1d0f41d77b8c2ae59da5422a9a7fc76818108`.
- Cloudflare Pages project `smartpickhub`: **Deploy successful** for commit `99e1d0f`; preview URL `https://7dc47123.smartpickhub.pages.dev`.
- Cloudflare Pages project `smartpickhub-preview`: **Deploy successful** for commit `99e1d0f`; preview URL `https://7d5c0aa5.smartpickhub-preview.pages.dev`.

#### What is verified vs. not verified
- Verified: latest Pages deployment succeeded for both Pages projects on `99e1d0f`; related-guides smoke test on the previous successful preview remains valid because the application code did not change after that test (the later commit updated documentation only).
- Not verified: local `npm run check` / `npm run build`; GitHub Actions success.
- No production merge, publish, or deployment was performed. PR #51 remains draft/open pending owner review.
#### Next exact actions for the successor

4. Review PR #51 diff and latest Pages preview with the owner. Keep it draft and do not merge until explicit approval.
5. Do not rerun the 37-page smoke test unless application code changes; do not repeat indexing requests or broad QA without a source change/reason.

### Follow-up result — 27 December 2026, 07:23 UTC
- Cloudflare Pages project `smartpickhub` completed successfully for commit `0743f5e`; deployment preview: `https://cdd06cb5.smartpickhub.pages.dev`.
- Cloudflare Pages project `smartpickhub-preview` completed successfully for commit `0743f5e`; deployment preview: `https://dd33b852.smartpickhub-preview.pages.dev`.

- PR #51 remains open, draft, unmerged; latest head at this checkpoint: `0743f5ef0dcbeeb11f3ca4ddab933b3a2d63079c`; base `main` at `4d8526b75630b24923d48d2f80e7ea1d9afcd422`.
- No production merge or release occurred.

### Owner-confirmed deployment scope and session update — 27 December 2026
- Cloudflare Pages is the only deployment platform in scope for SmartPickHub. Evaluate production and preview readiness exclusively from the two Pages projects: smartpickhub and smartpickhub-preview.
- The owner removed the unrelated third dashboard resource from the account list. The remaining two listed applications are the production Pages project and the Pages preview project; preserve both.
- Do not spend time, credits, or project effort on unrelated dashboard resources. They are not a SmartPickHub task or release dependency.
- Latest PR #51 head: 5314899f4732d9b33ae1dba3484a45fea4d32f02; PR remains open, draft, unmerged, base main.
- Cloudflare Pages smartpickhub deployment for 5314899: successful; preview URL https://3eb7ee2f.smartpickhub.pages.dev.
- Cloudflare Pages smartpickhub-preview deployment for 5314899: successful; preview URL https://14641b8c.smartpickhub-preview.pages.dev.
- The 37-guide related-links preview smoke test remains valid because the latest commit only updates documentation after the tested application code. Do not repeat it unless application code changes.
- No production merge, publication, or deployment was performed. GitHub Actions/local npm run check and npm run build are not confirmed as passed.
- Next step: owner visual review of the Pages preview, then explicit approval is required before any merge to main.

### Follow-up review — Related Guides presentation
- Read-only inspection of the Pages preview confirmed the related section renders after product details, the expected three contextual destinations appear on the Dehumidifiers guide, and the section is included in the on-page navigation.
- The first preview render had no dedicated CSS for the new section. Added a restrained style block to src/styles/global.css on this isolated branch only: spacing, subtle top divider, heading hierarchy, list spacing and underlined links. No cards, gradients, badges or new visual system were introduced.
- No catalogue, product data, Amazon URLs, affiliate tags, guide copy, canonical/robots metadata or production files were changed.
- The latest CSS commit is 365b44fd37623b5379a3466464ee42a1e2b70d52. Pages builds for that commit are pending; do not treat the previous successful Pages build as validation of this CSS change.
- PR #51 was re-read after the documentation cleanup: open, draft, unmerged, and mergeable=true at that point. Recheck mergeability and Pages deployment status after the latest commit.
- No 37-page smoke test was repeated. The prior test remains applicable to the unchanged mapping/template; only a focused visual/CSS check is needed after this CSS addition.
- Next: verify the Pages build for the final head, inspect the related section's rendered markup/style on the branch preview, then await explicit owner approval before merge.

### Final release result — PR #52 merged and production verified — 27 December 2026
- Owner explicitly approved merging PR #52.
- PR #52: https://github.com/ralabsi95-spec/smartpickhub/pull/52 — **closed + merged** by Squash Merge.
- Fix commit on the PR head: `851b424d85c253acd248392beec8c5d260f18752`.
- Merge commit on `main`: `148161ceac5d50ef09d5330e43bf23196842c0b3`.
- Scope was one TypeScript type-predicate change in `src/pages/guides/[slug].astro`; it narrows related-guide lookup results to approved, published guide records. No catalogue, Amazon identifiers, affiliate tags, canonical URLs, publication filters, or product data were changed.
- GitHub Actions for the PR head completed successfully: workflow `Astro Build and Quality Checks`, run ID `52101511274`, conclusion `success`.
- Cloudflare Pages Preview deployment for head `851b424`: successful. Focused Dehumidifiers preview inspection confirmed the Related buying guides section, three relevant guide links, and the matching on-page navigation entry. Preview robots directive was `noindex, nofollow`.
- Cloudflare Pages production deployment for head `851b424` was reported successful in the PR deployment comment (deployment URL `https://e2139dc3.smartpickhub.pages.dev`).
- Read-only post-merge production fetch of `https://smartpickhub.net/guides/dehumidifiers-uk-buying-guide/` confirmed the Related buying guides section is live, contains three links, and appears in the on-page navigation.
- Production metadata verified: canonical is the live `smartpickhub.net` URL and robots directive is `index, follow, max-image-preview:large`.
- Existing Amazon marketplace search buttons remain at their existing top and bottom positions; the UK and US tracking IDs remain present in the inspected guide.
- No full 37-page re-test was repeated. No product records, affiliate links, Pinterest schedules, analytics/privacy settings, DNS, or indexing requests were changed.
- Important correction to this document's earlier sections: the related-guides implementation is now **merged and live in production**. The previous statements that the guide template does not render related guides and that PR #51/its follow-up were unmerged are historical checkpoints, not current status.
- Next step: continue with the next agreed site improvement from the current source of truth; avoid repeating the related-guides QA or spending Google indexing quota without a new reason.
