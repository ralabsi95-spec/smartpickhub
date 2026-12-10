# Page Launch visual and accessibility review — 9 December 2026

## Scope and evidence
- Reviewed the actual GitHub Actions artifact ZIP from run 48302858734, artifact ID 16284137074, created 2026-12-09 12:35:42 UTC.
- Opened the mobile and desktop contact sheets and inspected individual top-of-page screenshots for the homepage, Sewing Machines, Garment Steamers, Electric Shavers, Car Battery Chargers and Tyre Inflators.
- This is a visual/accessibility review of the QA artifact, not a production-site review. No page was published and no production deployment occurred.

## Visual findings

### Positive observations
- Desktop top-fold layouts are consistent across the five draft guides: readable hierarchy, title/summary/meta, clear Draft warning, editorial cover and contents navigation.
- The inspected mobile top-fold layouts keep the title, summary and Draft warning readable without apparent text clipping.
- Homepage mobile layout stacks its hero and approach content cleanly.
- The mobile navigation intentionally uses a horizontal scroll region; this is not the same as page-level horizontal scrolling.
- Guide cover artwork is labelled as original editorial illustration, not a product photograph.

### Capture limitations found
- The earlier workflow saved mobile screenshots with `fullPage: true`. Resulting PNG widths were not consistently the 390px viewport width: Car Battery Chargers 755px, Electric Shavers 463px, Garment Steamers 469px and Tyre Inflators 657px; Home and Sewing Machines were 390px. The corresponding desktop screenshots were 1440px wide.
- The wider mobile full-page images are consistent with horizontally scrollable table content affecting full-page screenshot capture. The previous responsive check asserted only `documentElement.scrollWidth`; it logged off-viewport element diagnostics but did not fail on them. Therefore the earlier "no horizontal overflow" result was narrower than a full off-viewport element check.
- Garment Steamers mobile screenshot showed a blank cover-image area while its desktop screenshot showed the cover. The guide template uses an async-decoded image; the previous test did not wait for all image decode promises before capture. This is a capture-timing limitation, not proof that the source image is broken.
- To improve evidence quality, the Page Launch workflow was updated to: wait for fonts and all image decode attempts; fail on image-load failures; fail on visible non-table/non-navigation elements outside the viewport; save four viewport-sized mobile slices at 0%, 33%, 66% and 100% scroll; and keep full-page desktop captures. A new run is required to validate these stronger checks.

## Accessibility review

### axe artifact result
- 36 routes audited; 0 confirmed axe violations.
- 34 route-level incomplete result groups, containing 866 nodes in total:
  - 828 nodes: axe could not determine the background because of CSS gradients.
  - 37 nodes: decorative/non-text-only content (mostly arrows/icons marked `aria-hidden`).
  - 1 node: short text content (the decorative "S" mark in the home approach panel).
- These are incomplete/manual-review results, not 866 confirmed failures. Most guide-route incompletes are caused by the gradient background on `.buyer-checklist`.

### Manual palette calculations
Ratios below are calculated from the exact CSS hex colours in `src/styles/global.css`, using WCAG relative luminance. They are palette-endpoint calculations, not a browser pixel-sampling audit of every gradient location.

| Foreground / background | Ratio | Interpretation |
|---|---:|---|
| White on primary button start `#087f78` | 4.86:1 | Pass for normal text |
| White on primary button end `#15998e` | 3.51:1 | **Below 4.5:1** for normal button text |
| White on secondary button start `#334f62` | 8.62:1 | Pass |
| White on secondary button end `#496779` | 6.00:1 | Pass |
| White on brand mark end `#27a99a` | 2.91:1 | Below 3:1 non-text/large-text threshold |
| White on panel mark end `#2ba99a` | 2.90:1 | Below 3:1 non-text/large-text threshold |
| Home hero gradient heading `#269a8e` against `#f5f8fb` | 3.23:1 | Pass for large bold text (3:1) |
| Home hero gradient heading `#d66e50` against `#fff8f3` | 3.22:1 | Pass for large bold text (3:1) |
| Body ink `#172b3a` on checklist gradient endpoints `#eff9f6` / `#f6fbff` | 13.55:1 / 13.97:1 | Pass |
| Link teal `#06665f` on checklist gradient endpoints `#eff9f6` / `#f6fbff` | 6.36:1 / 6.56:1 | Pass |

### Required design decision — not changed
- Primary CTA text is white at the normal text size. The lighter end of the primary button gradient `#15998e` gives only 3.51:1. Darken that gradient endpoint to at least a colour such as `#117d75` (white contrast 4.98:1) before design/accessibility sign-off.
- Brand and panel marks use white on `#27a99a` / `#2ba99a` (2.91:1 / 2.90:1). Darken those endpoints to at least `#117d75` (4.98:1) or use a sufficiently dark foreground.
- No CSS design colours were changed in this review. The owner should approve the visual adjustment before it is applied.

## Other QA findings retained
- Lighthouse/performance audit was not run.
- Product-image readiness: 0 approved product images, 125 products without image records, 70 identical US/UK search phrases flagged for manual regional review. Editorial guide covers are not product photos.
- Production-mode eligibility test in the isolated runner emitted 25 approved guides and excluded all 7 drafts. It did not deploy.
- Tyre Inflators remains Draft pending the RTC1600 manufacturer electrical-spec conflict and exact-SKU Halfords 514374 technical evidence.
- All five Page Launch guides remain Draft. No catalogue data, editorial approval state, production branch, deployment, Cloudflare, DNS or Search Console settings were changed.

## Workflow update
The isolated Page Launch workflow was strengthened in commit `f3653dd75237d81a8c2c78e4fd56066da4b7349f`. It now waits for image decoding, asserts image success and off-viewport elements (excluding intentional scroll containers), and creates viewport-sized mobile scroll slices. Its new run must pass before treating responsive visual QA as complete.

## Next exact actions
1. Verify the new Page Launch workflow run passes the stronger responsive checks and inspect its fresh screenshots.
2. Apply the two contrast palette corrections only after owner approval, then rerun axe.
3. Run Lighthouse/performance QA.
4. Review the 70 US/UK identical search phrases for regional suitability and continue exact-model evidence closure, starting with Tyre Inflators.
5. Keep all five current guides in Draft until evidence review and owner approval. No publication or merge without explicit approval.


## Follow-up confirmation — 9 December 2026, 13:00 UTC

The strengthened workflow completed successfully in run https://github.com/ralabsi95-spec/smartpickhub/actions/runs/48307203334 (commit `dff25829a0b0e6e4bbfa2702a7b922433d93d562`). The new artifact is ID `16287760705`.

- All 30 screenshots were inspected by dimensions: 6 desktop full-page captures at 1440px and 24 mobile viewport slices at exactly 390×844. Mobile captures are at 0%, 33%, 66% and 100% scroll positions for each of the six routes.
- The new browser check waits for fonts and image decoding, asserts all images loaded, and asserts no visible non-table/non-navigation element extends outside the viewport. The workflow passed, so no image-load failures or off-viewport element failures were recorded.
- Preview smoke evidence is now preserved separately: 38 HTML pages, 32 guides, `robots.txt` disallow-all true, noindex verified, publication disabled.
- Production smoke is separately recorded: 31 HTML pages, 25 approved guides, `robots.txt` disallow-all false as expected in production-mode output.
- Fixed audit-report route arithmetic: 36 expected axe routes (32 guides + 4 static routes), 36 audited, 0 violations, 34 incomplete route-level groups. Axe status now correctly reports passed when the test ran on a push. Lighthouse remains deferred (0/5).
- Manual contrast findings remain unchanged: primary button white text 3.51:1 at the light gradient endpoint; brand/panel marks 2.91:1 and 2.90:1. Palette correction is not applied pending owner approval.
- No site CSS, page content, product records, publication status or production settings were changed in this follow-up.

The earlier artifact reference in the previous handoff should be read as artifact ID `16284137074` for run `48302858734`; the current authoritative artifact is `16287760705` for run `48307203334`.


## Owner-approved contrast correction and Lighthouse rollout — 10 December 2026

### Owner approval
The owner explicitly approved the two contrast adjustments on 10 December 2026. Implemented only on the Page Launch branch:
- Primary CTA gradient endpoint: `#15998e` → `#117d75`.
- Brand mark gradient endpoint: `#27a99a` → `#117d75`.
- Panel mark gradient endpoint: `#2ba99a` → `#117d75`.

Relative-luminance calculation for white foreground:
- Old primary endpoint #15998e: 3.51:1 (below 4.5:1 normal-text requirement).
- New #117d75: 4.98:1 (passes 4.5:1).
- Brand/panel new endpoint #117d75: 4.98:1 (passes 3:1 non-text graphical threshold and 4.5:1 normal-text threshold).
- The darker starting teal #087f78 remains at 4.86:1.

### Automated safeguards added
- Workflow now checks the approved CSS gradient declarations and rejects reintroduction of #15998e, #27a99a or #2ba99a.
- It calculates white-on-#117d75 contrast from WCAG relative luminance and asserts at least 4.5:1.
- Consolidated audit report now requires axe to pass and five Lighthouse JSON reports to be present; Lighthouse is no longer marked deferred for push runs.

### Lighthouse scope
The workflow now runs Lighthouse 12.8.2 against five representative preview routes (mobile preset/default): homepage, /guides/, /about/, Sewing Machines guide and Tyre Inflators guide. It records Performance, Accessibility, Best Practices and SEO categories as JSON under `test-reports/lighthouse/`. This is preview-only; no deployment.

### Latest workflow status at handoff
- Run: https://github.com/ralabsi95-spec/smartpickhub/actions/runs/48472980172
- Tested commit: `7870d754708548cb1400dd6fec60694fdb33f8ed`.
- Confirmed passed so far: npm ci, Astro check, product intake self-test/integration test, catalogue/affiliate validation, preview build, distribution validation, preview smoke and preview evidence preservation.
- At last status check, job was still running at **Install Chromium**. Responsive browser, axe, approved-palette assertion, Lighthouse, production-mode build/smoke and final report had not yet been observed to complete. Do not claim these steps passed until the run is rechecked.
- Several earlier intermediate commits were cancelled by the workflow concurrency group as subsequent sequential file changes triggered newer runs. The current run is the latest authoritative one.

### No other state changed
- No guide or product records changed; all five page-workstream guides remain Draft.
- No catalogue status, Amazon identifiers, affiliate settings, production branch, main branch, deployment, Cloudflare, DNS or Search Console changed.
- Research branch was not accessed or edited.

### Exact next actions
1. Recheck run 48472980172. If successful, inspect its five Lighthouse reports and responsive screenshots; record actual category scores and any failures.
2. If Lighthouse/Chrome setup fails, inspect logs and correct only the workflow/tool invocation; do not alter page content to hide performance issues.
3. If all checks pass, update the handoff with final run/artifact IDs, actual scores, and remaining content/evidence gates. Keep drafts unpublished.


## Completed comprehensive Page Launch QA and visual review — 10 December 2026

### Workflow execution
- Run: https://github.com/ralabsi95-spec/smartpickhub/actions/runs/48472980172
- Result: **success**; all 22 workflow steps completed successfully.
- Tested source commit: `7870d754708548cb1400dd6fec60694fdb33f8ed`.
- Artifact: `smartpickhub-page-launch-qa`, ID `16366942437`, 18.36 MB; expires 24 Dec 2026.
- Artifact includes responsive screenshots, axe JSON, five Lighthouse JSON reports, smoke reports and catalogue/image audit reports.

### Confirmed automated outcomes
- `npm ci`: passed.
- Astro check: passed.
- Product intake self-test and integration test: passed.
- Catalogue/affiliate validation: passed.
- Preview build and distribution validation: passed.
- Preview smoke: passed.
- Responsive browser smoke: passed on six routes at 390×844 and 1440×900; no page-level horizontal overflow; preview noindex and product CTA placement/affiliate rel assertions passed.
- axe: passed on 36 routes, **0 violations**, **34 incomplete color-contrast rule records**. These incomplete records are not violations; axe could not calculate some gradient-backed backgrounds and also reported decorative/non-text arrow nodes. Keep manual contrast review open; do not convert incomplete into a clean contrast claim.
- Approved palette assertion: passed; white on #117d75 = 4.98:1, and the three retired endpoints are absent from the CSS assertions.
- Lighthouse: all five pages completed. Performance 100, Accessibility 100 and Best Practices 100 on all five. SEO scores: homepage 66, guides index 66, About 66, Sewing Machines 69, Tyre Inflators 69. The Lighthouse `is-crawlable` audit is deliberately failing because this is a preview build with `noindex`; this is expected and must not be “fixed” by removing preview protection. Re-run SEO checks against the intended production configuration only after explicit publication approval.
- Production-mode build and eligibility assertions: passed; exactly 25 approved guides emitted and all 7 drafts excluded.
- Production-mode smoke: passed. This is a local build-mode verification only, not a production deployment.

### Visual screenshot review
Manually inspected the artifact contact sheets for all 24 mobile captures and all 6 desktop full-page captures (homepage plus five draft guides). No obvious clipping, overlap, broken card layout or CTA-order regression was visible. This complements the browser assertions; it is not a replacement for the remaining contrast checks or a real-device test.

### Important audit caveats / remaining work
- Consolidated report overall: `quality-passed-manual-accessibility-review-required`.
- The 34 axe incomplete records still need manual contrast verification for gradient-backed text/components. The targeted #117d75 CTA/brand endpoint is numerically verified; other gradient combinations and text over gradients remain to be checked.
- Lighthouse SEO 66/69 is explained by intentional preview noindex; not a production SEO score.
- npm audit report was **missing/not run** in this workflow; do not describe dependency security as audited or clean based on this run. Add a distinct npm audit capture in a later QA change if dependency-security status is required.
- Product image audit: 0 approved product images and 125 products without approved product-image records. Do not confuse original guide-cover artwork with product imagery.
- Regional phrase audit previously flagged 70 identical US/UK search phrases; resolve in coordination with the research stream, without editing its branch from this workstream.
- All five current Page Launch drafts remain Draft and unapproved. Tyre Inflators retains unresolved exact-model evidence: RTC1600 official electrical-spec conflict and Halfords 514374 missing exact-SKU technical documentation.

### State protection
- No guide/product records changed during this QA run.
- No publication status changed; no PR, merge, deployment, DNS, Cloudflare, Search Console or Amazon configuration action.
- Research branch was observed by SHA only and not opened or modified.

### Next work sequence
1. Perform manual contrast checks for the remaining gradient-backed text/components and document pass/fail by selector; avoid changing palette without evidence.
2. Add/execute a dependency audit capture if security status is to be included in the consolidated QA report.
3. Resolve the Tyre Inflators evidence gaps and the 70 regional phrase flags through coordinated, non-overlapping work.
4. Only after those gates, prepare the five-draft owner review pack. Keep all drafts unpublished pending explicit approval.


## Targeted manual contrast calculations after axe review — 10 December 2026

A targeted CSS review was performed for the major text-on-gradient combinations that axe could not fully calculate. Ratios below are WCAG relative-luminance calculations using the documented CSS endpoint colours; where radial overlays can intersect text, treat the base-gradient result as provisional until the rendered position is confirmed.

- Homepage eyebrow #06665f on the pale hero gradient endpoints #f2fbf8 / #f5f8fb / #fff8f3: minimum 6.41:1 (passes normal text).
- Homepage main heading #173342 on those endpoints: minimum 12.40:1 (passes).
- Homepage intro #4d6470: minimum 5.84:1 (passes).
- Homepage headline gradient endpoints #269a8e and #d66e50 on the base hero gradient: minimum 3.23:1 and 3.18:1 respectively. The headline is large text, so these base-gradient checks exceed 3:1; however, radial pastel overlays can lower the endpoint contrast to about 2.7:1 if they overlap the text. Keep this specific headline gradient as a **manual-review item**, not a confirmed pass.
- Approach-section body #526176 on gradient endpoints #edf8f5 / #f2f6fb / #fff4ed: minimum 5.81:1 (passes normal text).
- Affiliate disclosure body #64748b on #fff / #fff8f4: minimum 4.53:1 (passes narrowly; preserve this pairing).
- Buyer-checklist body #172b3a on #eff9f6 / #f6fbff: minimum 13.55:1 (passes).
- Pending-product-image text #334155 on #f4f8fc / #eef6f4: minimum 9.43:1 (passes).
- Primary CTA, logo mark and panel mark white-on-#117d75: 4.98:1 (passes normal text).

Potential correction if the headline's radial overlay is confirmed to intersect the text: use darker headline-gradient endpoints, e.g. teal #06665f and coral #a9442b; calculated contrast against the two radial pastel colours #ffdecf / #caefe6 is at least 4.68:1 for #a9442b and 5.40:1 for #06665f. **No change was made** because this is a new visual change beyond the previously approved CTA/brand contrast correction. Obtain owner approval before changing the homepage headline gradient.
