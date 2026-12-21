# SmartPickHub — Continuation Handoff & Recheck Policy
**Checkpoint:** 21 December 2026  
**Purpose:** Give the next assistant/operator a reliable starting point. Separate stable configuration and completed evidence from volatile state and unresolved work. Do not repeat completed checks unless their inputs changed.

## 1. Start here — current verified state
- Repository: https://github.com/ralabsi95-spec/smartpickhub
- Active release branch: `release-candidate/site-launch-20261221`
- Branch HEAD at this checkpoint: `f94a14b022c4730bf6d2cd6d78900871ee7db5b3` (this handoff-only commit)
- Production base branch: `main`; base SHA and merge-base: `df225f2baed8cb71a6929d983eb2b4a21d20d12d`
- PR #44: https://github.com/ralabsi95-spec/smartpickhub/pull/44
  - OPEN, DRAFT, NOT MERGED; latest query after this documentation commit says mergeable=false. This is a GitHub mergeability state only; do not infer a conflict without checking PR checks and changed-file/base state.
  - 28 commits in PR; previous compare at the immediately preceding HEAD was 27 ahead / 0 behind. Re-run compare only if needed for merge readiness.
- Current-head workflow run: https://github.com/ralabsi95-spec/smartpickhub/actions/runs/50799381468
  - Run ID `50799381468`, commit HEAD `dec0a702...`, event pull_request, completed SUCCESS.
  - Job `build-and-audit`; all 20 substantive steps succeeded, including locked dependency install, Astro checks, importer dry runs, catalogue/affiliate validation, keyword universe generation, static preview build, smoke tests, axe audit, Lighthouse audits and report upload.
  - This is newer than run `50792600438`; use the current-head run as the latest CI evidence.
- Production `main` and live Cloudflare production were not changed by this continuation. No merge or deployment was performed.

## 2. Stable configuration — do not re-discover unless an actual change is reported
These values were previously inspected and are treated as stable configuration, not proof of current runtime health:
- Cloudflare Pages project: `smartpickhub`
- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: blank
- Automatic deployments: enabled; Preview deployments for non-production branches.
- Compatibility date: `2026-11-17`
- No Cloudflare environment variables, secrets or bindings were known at the last settings review.
- Production domain currently used: https://smartpickhub.pages.dev
- Previously recorded production deployment: commit `df225f2baed8cb71a6929d983eb2b4a21d20d12d`, deployment ID `7b6be856-eb64-4958-b3bf-0b6863419d2f`, URL https://7b6be856.smartpickhub.pages.dev, published 29 November 2026.
- Cloudflare deployment menu previously showed Retry deployment and Delete deployment; a Rollback control was not confirmed. Therefore recovery procedure remains an OPEN release gate. Do not assume the old deployment alone provides a one-click rollback.
- Preview URL previously verified: https://release-candidate-site-launc.smartpickhub-preview.pages.dev/
- Amazon UK tracking ID: `smartpickhubu-21`. Never replace it without owner instruction.
- Current contact email in the site: `ralabsi95@gmail.com`; owner may replace it when branded email/domain is ready.

**Recheck only if:** Cloudflare settings were edited, project/domain/branch/build configuration changed, a new deployment is made, or runtime behaviour contradicts these recorded values. Before production release, recovery/rollback must be explicitly established even if settings are unchanged.

## 3. Catalogue and editorial facts — do not re-import or re-approve
At the latest catalogue validation checkpoint:
- 37 guide records and 146 product entries.
- 25 guides / 100 products are approved and published in catalogue status.
- 12 guides / 46 products remain Draft / unapproved.
- QA success does not grant editorial approval. Keep all 12 drafts unchanged.
- Do not re-import existing products.
- Product-image readiness at the inspected report: 0 approved, 0 pending, 146 without product images. Do not add images without documented commercial reuse rights.
- Marketplace URL validation counts previously recorded: US 134 / UK 146; URL construction validation is not proof of live stock/listing availability.
- UK tracking ID must remain `smartpickhubu-21`; distinguish Amazon search links from direct product links. Do not invent ASINs, prices, ratings, availability or hands-on product testing.

## 4. Completed QA — avoid repeating while inputs remain unchanged
Artifact from run `50792600438`: `smartpickhub-quality-reports`, artifact ID `17435010040`, expiry recorded as 4 January 2027 11:43 UTC. This artifact was downloaded and inspected in the prior checkpoint.
- Smoke test passed: 46 generated HTML pages scanned, including all 37 guide routes; no smoke errors.
- axe passed on 41 routes: 0 violations; 39 incomplete/manual-review items. Most are gradient contrast cases axe cannot calculate. Human visual contrast review remains open.
- Lighthouse: Performance 100, Accessibility 100, Best Practices 100 across five samples. SEO 66–69 is not production evidence because this was a preview build intentionally marked noindex/nofollow.
- Preview noindex/disallow was previously verified on the deployed Preview. Keep Preview non-indexable.
- Audit-report evidence wiring gap: `previewSafety.robotsTxtDisallowAll=null` and `noindexVerified=false` because the report script looked for `test-reports/preview/smoke-test.json`, which the run did not create. This is a report-evidence gap, not proof Preview was indexable.
- npm audit at that checkpoint: 4 moderate, 0 high, 0 critical. Dependency chain included Astro/SVGO/css-select/css-what. The suggested automatic fix proposed Astro 5.15.9, a downgrade from the project Astro 7.4.12 range. Never apply that downgrade. Check current advisories only when dependencies/lockfile change or before final release sign-off; seek compatible patched transitive versions or document the exception.
- Do not rerun the full QA just to reproduce these same results. Rerun affected checks after code, dependency, catalogue or configuration changes; full workflow after meaningful code changes.

## 5. Open release gates — exact order
1. **Visual contrast review:** inspect saved responsive screenshots generated by `page-launch-qa.yml` and resolve any of the 39 axe incomplete contrast cases that remain applicable. Do not duplicate the workflow's existing palette endpoint guard.
2. **Production-mode build audit (not deployed):** build the release branch with production deployment mode, while leaving the deployed Preview noindex. Verify:
   - production meta robots is index/follow;
   - canonical host is https://smartpickhub.pages.dev and each guide canonical uses its correct path;
   - production sitemap includes the 25 approved guides and intended static pages only;
   - none of the 12 draft guides appear in production sitemap or public guide listing;
   - Lighthouse SEO is measured on this production-mode artifact, not the noindex Preview.
3. **Preview safety:** directly confirm Preview still has noindex/nofollow and robots disallow. Do not remove Preview protection.
4. **Dependency risk:** review the four moderate findings and document compatible remediation or accepted exception. No Astro downgrade.
5. **Recovery:** establish and document a practical Cloudflare production recovery path before any release. Capture current production deployment ID/URL and know how to restore/redeploy the known-good `main` state. Do not delete the previous deployment.
6. **Owner release review:** review the actual PR diff and Preview. Keep PR #44 Draft until gates pass and owner says go.
7. **Release:** only then merge this isolated release candidate (not the research branch), verify Cloudflare production deployment and all important routes, robots, sitemap, canonical, affiliate links, legal pages and mobile layout.
8. **After release:** monitor GSC and analytics on a sensible cadence; avoid repeated indexing requests. Only after the current domain is verified should the .com migration be planned.

## 6. Rules for next assistant/operator
- First read this file and `RELEASE_CANDIDATE_HANDOFF_2026-12-21.md`; then inspect `AGENT_HANDOFF.md` only for historical context or if this checkpoint conflicts with it. Correct root filename is `AGENT_HANDOFF.md`, not AGENT_HANDOVER.md.
- Do not search for `PROJECT_STATUS_DASHBOARD.md` or `TASK_TRACKER.md` on this branch: they were not found at the root during this checkpoint. Do not treat a 404 as proof they never existed elsewhere.
- Do not touch `main`, production settings or live deployment during preparation.
- Keep all launch changes on `release-candidate/site-launch-20261221` unless a new owner-approved branch strategy is documented.
- Do not merge the research branch or its 1,543 unrelated research commits.
- Do not repeat completed catalogue import, editorial approval, or QA checks unless inputs changed.
- Treat GitHub workflow status, PR mergeability, artifact expiry, Cloudflare deployments, GSC state, package advisories and live site behaviour as volatile: refresh those before acting.
- Treat Cloudflare build settings, tracking ID, catalogue counts and tested results as checkpoint facts, not immutable truths. Recheck only on relevant change or before the release gate that depends on them.
- Never claim an action was performed unless a tool confirms it.

## 7. Session log — 21 December 2026 continuation
- Reviewed current PR #44 and confirmed it is open, draft, unmerged and currently mergeable.
- Compared branch with main: 27 commits ahead, 0 behind; merge base remains the current main SHA.
- Queried workflow runs for current HEAD and confirmed run `50799381468` completed successfully; all 20 substantive steps succeeded.
- No code, catalogue, Cloudflare or production changes were made in this continuation.
- Added this handoff file to preserve stable configuration, verified evidence, non-repeat rules and exact next steps (commit `f94a14b...`).
- Workflow lookup for the documentation-only HEAD returned no PR-event run. Inspected `.github/workflows/page-launch-qa.yml` and discovered it already includes a source-level contrast palette guard, responsive screenshot capture, a production-mode non-deployed build, approved-only guide eligibility checks, production robots verification and production smoke test. This is stronger than the previous handoff's description, but execution of this exact workflow on the current branch was not confirmed. Run it before marking these gates passed.
- Latest PR query after the documentation commit reports `mergeable=false` (previously true at prior HEAD). This is volatile; investigate the current PR/checks before release, without assuming a code conflict.
- Next action: execute release gate 1 (human contrast review), then gate 2 (non-deployed production-mode audit).


## 8. Additional source inspection — 21 December 2026
- Inspected `src/styles/global.css`, `src/layouts/Layout.astro`, `src/pages/index.astro`, `astro.config.mjs`, `package.json`, `scripts/build-audit-report.mjs` and `.github/workflows/page-launch-qa.yml`.
- Confirmed the stylesheet already includes a contrast palette guard in the workflow; do not add a duplicate guard. It verifies white text against the teal button endpoint and dark hero heading gradient endpoints. Screenshot/manual review remains necessary for gradients and all incomplete axe cases.
- Confirmed the workflow builds production mode without deployment, expects exactly the approved/published guide routes and excludes drafts, checks index/follow robots, then runs production smoke. This workflow must be executed and its reports inspected; the previous 20-step success run is not sufficient evidence for this expanded workflow.
- Static contrast calculations on key solid pairs: white on `#117d75` = 4.98:1; white on `#087f78` = 4.86:1; white on `#334f62` = 8.62:1; `#64748b` on white = 4.76:1; `#526675` on the approach gradient endpoint colours = approximately 5.5:1. These calculations do not establish contrast at every gradient pixel or cover all page states.
- No CSS, application code, workflow or Cloudflare settings changed in this inspection. Only this handoff document is updated.


## Public deployment verification — 2026-12-21 (follow-up)

### Current production (read-only public checks)
- `https://smartpickhub.pages.dev/robots.txt` currently returns `User-agent: * / Allow: /` and points to `https://smartpickhub.pages.dev/sitemap.xml`.
- Production sitemap currently contains 29 URLs: homepage, guides index, affiliate disclosure, how-we-research, and 25 guide routes.
- Production homepage and guides index are live and expose 25 guides.
- Production `/about/`, `/contact/`, `/privacy/`, and `/terms/` each returned HTTP 404 at verification time. This confirms production remains the older deployment.

### Release preview (read-only public checks)
- Preview `robots.txt` returns `User-agent: * / Disallow: /`, as expected for a non-production preview.
- Preview sitemap currently lists 45 URLs, including all 37 guide routes and 12 editorial draft routes. This sitemap is preview-only and must not be used as production evidence.
- Preview sitemap URL host is `smartpickhub-preview.pages.dev`, not the exact release preview hostname. Production-mode canonical/sitemap host must be checked by the production-mode build in page-launch QA before release.
- Preview `/about/` and a sample draft guide route return content. The draft page visibly identifies itself as draft and states that editorial approval is pending.

### CI status on current HEAD
- PR #44 remains open, Draft, unmerged; mergeable=true at latest check.
- Branch comparison: 30 commits ahead of main, 0 behind.
- Current HEAD: `1eeae9bd0042853c0ac42a11427764cbc7b6103c`.
- Workflow run `50800761137` (Astro Build and Quality Checks) completed successfully; job `build-and-audit` passed all 20 substantive steps. Artifact `17437242796` (`smartpickhub-quality-reports`) downloaded and inspected.
- This is not the separate `Page Launch QA (isolated)` workflow. No dispatch of that workflow has been confirmed; connector has no workflow_dispatch action. Do not claim the extended QA passed.

### Release blockers remain
1. Run `.github/workflows/page-launch-qa.yml` manually on `release-candidate/site-launch-20261221` and inspect its artifact, especially production-mode canonical, sitemap and draft exclusion checks.
2. Review responsive screenshots and visual contrast / axe incomplete findings.
3. Confirm Cloudflare rollback/recovery procedure before any production deployment.
4. Review moderate npm advisories without downgrading Astro.
5. Keep PR #44 Draft and do not merge/deploy until gates and owner review are complete.

No production changes were made during this verification.


## 9. Follow-up audit — 21 December 2026 (Artifact #935 and launch source review)

### Branch / PR snapshot
- Re-queried PR #44: OPEN, DRAFT, NOT MERGED, mergeable=true.
- Base: `main` at `df225f2baed8cb71a6929d983eb2b4a21d20d12d`.
- Head at time of inspection: `aff5afed7381c933fbe6687d8815450afef8fc17`.
- 31 commits, 25 changed files. The PR remains a release candidate only; no merge or production deployment was performed.
- The prior sections in this handoff contain older checkpoint values. For any conflict, refresh PR/branch/workflow state rather than treating older SHAs as current.

### Files inspected at the release branch HEAD
- `astro.config.mjs`: production site defaults to `https://smartpickhub.pages.dev`; preview defaults to `https://smartpickhub-preview.pages.dev`. `DEPLOYMENT_ENV=production` explicitly selects production mode; otherwise the fallback treats any `CF_PAGES_BRANCH` other than `main` (including an unset value) as preview.
- `src/pages/sitemap.xml.js`: builds one `urlset`; eight static URLs plus deployment-eligible guide routes. Production filters to guides with both `publicationStatus === 'published'` and `editorialStatus === 'Approved for publication'`; preview includes all guide records.
- `src/pages/robots.txt.js`: preview emits `Disallow: /`; production emits `Allow: /` and a sitemap URL based on Astro's selected site.
- `src/layouts/Layout.astro`: preview pages receive `noindex, nofollow`; production pages receive `index, follow, max-image-preview:large`; canonical defaults to `Astro.url.href`.
- `.github/workflows/page-launch-qa.yml`: builds and tests preview first, copies the preview smoke report, runs responsive screenshots/axe/Lighthouse, then rebuilds with `DEPLOYMENT_ENV=production`, verifies approved-only guide output and production robots, and runs production smoke. This is a local artifact QA workflow, not a deployment.
- `package.json`: Astro dependency range is `^7.4.12`; do not apply npm audit's suggested Astro 5.15.9 downgrade.

### Artifact #935 — exact findings
- Workflow run: `50804685920`; artifact ID: `17437624838`; downloaded archive: `smartpickhub-quality-reports-935.zip` (52 files).
- Catalogue validation passed: 37 guides / 146 product entries. Catalogue errors: none.
- Smoke test passed: 46 HTML pages scanned, 37 guide routes, zero errors and zero warnings. Its captured `robotsTxtDisallowAll=true` confirms the smoke report is from preview mode, not the later production-mode build.
- axe summary passed on 41 routes, with 0 violations and 39 incomplete findings. All 39 are `color-contrast` incomplete cases where axe could not determine contrast due to gradient backgrounds. This is not a zero-risk accessibility sign-off; visual review remains open.
- Lighthouse covered five local pages. Performance 100, Accessibility 100, Best Practices 100; SEO 66 on four samples and 69 on one guide. The URLs are `http://127.0.0.1:4321`; these scores are local preview evidence, not live production SEO results.
- npm audit: 4 moderate, 0 high, 0 critical; affected packages reported: astro, css-select, css-what and svgo. npm's suggested fix points to Astro 5.15.9 and is a major downgrade relative to this project. No dependency change was made.
- Product image readiness: 146 products have no approved product image; 0 approved and 0 pending. No images were added.
- Audit report's commit field is `837993a24a05a3e7c960ffd264386aed74c9f2e4`, matching PR #44's reported merge-base/merge commit field in this connector snapshot, while PR head is `aff5afed...`. Treat this as workflow-provided `GITHUB_SHA` metadata; do not silently relabel it as the PR head.
- `latest-audit.json.previewSafety` reports `robotsTxtDisallowAll=null` and `noindexVerified=false`, while the root `smoke-test.json` reports preview disallow=true. The ZIP contains no `preview/smoke-test.json`. The report script expects that exact nested file, so the aggregate safety fields are unpopulated. This is an evidence-packaging/report wiring gap; it is not proof that Preview was indexable. Investigate why the copied file is absent from the artifact before relying on those aggregate fields.
- `publicPublicationEnabled=false` remains a safety flag; it is not a deployment confirmation.

### New conclusions / release decision
- No production or Cloudflare changes were made.
- The source-level production sitemap/canonical/robots logic is internally consistent when the workflow explicitly sets `DEPLOYMENT_ENV=production`. This is source inspection only; the Artifact #935 being analysed is not sufficient by itself to certify the production-mode output.
- The isolated workflow #37 was successful in an earlier run, but its success must not be conflated with Artifact #935 or treated as evidence that all current production-mode checks were executed on the exact current PR head.
- Keep PR #44 Draft and do not merge/deploy until production-mode artifact evidence, visual contrast review, dependency disposition, and a practical Cloudflare recovery path are complete.
- No code, dependency, catalogue, Cloudflare, or production changes were made during this follow-up. Only this handoff record is being updated.

### Next actions — no repeated work
1. Resolve the missing `test-reports/preview/smoke-test.json` artifact issue (inspect workflow artifact upload contents / report-generation order); retain both preview and production smoke reports under distinct paths.
2. Obtain and inspect the production-mode QA artifact from the isolated workflow on the current release branch; confirm production canonical host, sitemap URLs, robots and exclusion of all 12 drafts. Do not deploy it.
3. Visually inspect the already-generated responsive screenshots and decide whether the 39 axe incomplete gradient contrast cases need remediation.
4. Review the four moderate npm findings for compatible patched transitive dependency options; no Astro downgrade.
5. Establish Cloudflare recovery/redeploy procedure before any merge or production release.
6. Recheck PR head and CI after any documentation/code commit. Do not rerun completed checks unless their inputs changed.


## 10. Correction and execution simplification — 21 December 2026
- Important correction to section 9: Artifact #935 belongs to the general `Astro Build and Quality Checks` workflow, not `Page Launch QA (isolated)`. Its lack of `preview/smoke-test.json` does **not** establish a defect in the isolated workflow's copy step. The isolated workflow source explicitly copies `test-reports/smoke-test.json` to `test-reports/preview/smoke-test.json` before its production-mode rebuild. Do not spend another cycle investigating this as a confirmed defect.
- Therefore, the `previewSafety=null/false` values in Artifact #935 are simply not usable as isolated-workflow evidence. They do not warrant another general CI run.
- Avoid further broad or repetitive QA. The only remaining pre-release work is a concise owner-facing release decision: (a) confirm the 12 existing draft guides remain excluded, (b) review the current release Preview once, and (c) establish Cloudflare recovery before production deployment. Existing successful catalogue, build, smoke and axe evidence remains accepted unless relevant inputs change.
- No code or production changes were made by this correction. This is a documentation clarification only.


## 11. Latest verified continuation — 21 December 2026 (run #937)
- Re-fetched PR #44: OPEN, DRAFT, NOT MERGED; head remains `d81641b131e46d0cac3dbbf111f3bbb2a9c92571`, base `df225f2baed8cb71a6929d983eb2b4a21d20d12d`, mergeable=true at this query.
- Current-head workflow run #937: run ID `50816804498`, workflow `Astro Build and Quality Checks`, event `pull_request`, completed SUCCESS. All 20 substantive job steps succeeded.
- Artifact `smartpickhub-quality-reports`, ID `17444738162`, downloaded and inspected: 37 guides / 146 products; catalogue errors=[]; UK marketplace link checks=146; correct UK tracking tag `smartpickhubu-21`; 46 HTML pages smoke-tested; 37 guide routes; zero smoke errors; axe 41 routes, zero violations and 39 incomplete gradient contrast findings.
- Lighthouse in this artifact: Performance 100, Accessibility 100, Best Practices 100; SEO 66 on home/mobile/guides/disclosure and 69 on one guide. These are local audit outputs and must not be presented as live-production SEO scores.
- Product image audit remains 0 approved / 0 pending / 146 noImage. No product images were added.
- npm audit remains 4 moderate, 0 high, 0 critical. Do not downgrade Astro to 5.15.9 to satisfy the generic fix suggestion.
- The general workflow artifact's `latest-audit.json` still reports `previewSafety.robotsTxtDisallowAll=null` and `noindexVerified=false`. Do not treat this artifact as proof that preview protection failed or passed; it is not the isolated Page Launch QA artifact. The root smoke report passed, but it is not a substitute for dedicated production-mode QA evidence.
- GitHub PR comments confirm Cloudflare Pages branch preview deployments for commit `d81641b`: project `smartpickhub-preview` preview https://release-candidate-site-launc.smartpickhub-preview.pages.dev/ (alias https://1cab9e59.smartpickhub-preview.pages.dev/); project `smartpickhub` branch preview https://release-candidate-site-launc.smartpickhub.pages.dev/ (alias https://292ecba3.smartpickhub.pages.dev/). These are branch preview deployments, not proof that the production custom domain `https://smartpickhub.pages.dev/` was updated.
- Direct public open attempts for preview and production roots were inaccessible from the web reader in this session. Do not claim a visual browser review was completed.
- Queried current-head workflow runs for both `pull_request` and `push`: only Astro Build and Quality Checks #937 was returned. No Page Launch QA (isolated) run on this exact HEAD is confirmed. No workflow dispatch capability was available through the connected GitHub actions.
- No code, catalogue, Cloudflare Pages settings, PR state, or production deployment was changed in this continuation. Only this handoff document is appended.
- Release decision remains HOLD: do not merge or publish to the production custom domain until dedicated production-mode QA evidence and a Cloudflare recovery procedure are confirmed, and the owner has reviewed the actual preview.
- Next operator should not rerun the successful general workflow. Continue only with obtaining dedicated isolated QA on the current release candidate (without artificial code changes just to trigger it), confirming recovery from the Cloudflare Pages dashboard through an available authorized route, and then owner review. If those controls cannot be verified through available tools, report the exact limitation rather than bypassing it.
