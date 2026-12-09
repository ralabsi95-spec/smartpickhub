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
