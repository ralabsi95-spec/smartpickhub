# SmartPickHub Release Candidate Handoff — 21 December 2026

## Purpose
Operational continuation note for the site-launch release candidate. This note is additive; retain earlier project history and do not treat historical checkpoints as current when they conflict with this dated entry.

## Repository and protected production state
- Repository: https://github.com/ralabsi95-spec/smartpickhub
- Release branch: `release-candidate/site-launch-20261221`
- Branch HEAD at this checkpoint: `c146dbfbc2eef5255a3044729407104fafd12a5a`
- Base production branch: `main`
- Base SHA: `df225f2baed8cb71a6929d983eb2b4a21d20d12d`
- PR #44: https://github.com/ralabsi95-spec/smartpickhub/pull/44
- PR #44 is OPEN and DRAFT, mergeable, NOT merged.
- Production `main`, Cloudflare Pages settings, and the live production deployment were not changed in this session.

## Verified QA
- Full build-and-audit workflow run: https://github.com/ralabsi95-spec/smartpickhub/actions/runs/50792600438
- Run ID: `50792600438`
- Event: `pull_request`
- Tested SHA: `c146dbfbc2eef5255a3044729407104fafd12a5a`
- Conclusion: SUCCESS.
- The single `build-and-audit` job completed successfully. All 20 substantive steps passed, including dependency installation/audit capture, Astro checks, importer dry-runs, catalogue and affiliate validation, keyword generation, static build, distribution validation, smoke tests, Chromium installation, axe accessibility audit across catalogue routes, Lighthouse homepage desktop/mobile, representative-template Lighthouse, consolidated report generation, and artifact upload.
- QA report artifact: `smartpickhub-quality-reports`, artifact ID `17435010040`, available until 4 January 2027 11:43 UTC. It was not downloaded/independently inspected in this checkpoint.
- Earlier run `50792539798` was CANCELLED when a subsequent PR update superseded it. Do not describe that run as a QA failure. The later run above is the completed successful run on the current branch HEAD.
- Earlier failed run `50789307400` was from the prior workflow conditions before the audit steps were correctly enabled. It is superseded by the successful full run above.

## Catalogue and editorial state
- 37 guide records; 146 product entries.
- 25 guides / 100 products are approved and published in catalogue status.
- 12 guides / 46 products remain drafts/unapproved.
- Draft statuses were preserved. QA does not constitute editorial approval and must not be used to publish drafts.
- Do not re-import existing products or reopen completed QA without a relevant source/code change.

## Preview and implementation status
- Cloudflare Preview previously verified at: https://release-candidate-site-launc.smartpickhub-preview.pages.dev/
- Verified routes include homepage, /guides/, /contact/, /privacy/, and /terms/.
- Preview /robots.txt is noindex/disallow as expected. Preview sitemap contained 45 entries including draft routes; it is a preview artifact only. Before production release, confirm the production sitemap filters to approved/published guides only.
- Preview canonical hostname was observed as the default preview host rather than the exact deployment hostname. Verify canonical URLs on the final production build before release.
- About, Contact, Privacy and Terms pages were added; contact email is currently `ralabsi95@gmail.com` and can be replaced later when the branded domain/email is available.
- Amazon UK tracking ID must remain `smartpickhubu-21`. Search links must not be represented as direct verified product links. Do not invent ASINs, prices, ratings, stock or hands-on testing.

## Next actions — in order
1. Inspect QA artifact `17435010040` and record the actual Lighthouse scores and npm audit findings. Do not infer them from a successful workflow conclusion.
2. Recheck the current PR head, all checks, and preview deployment after any subsequent commit.
3. Verify production-build sitemap filtering (25 approved guides only plus intended static routes), robots.txt, canonical host, noindex removal only in production, affiliate tracking IDs, and legacy sitemap path behavior.
4. Confirm a practical production rollback/recovery procedure. Cloudflare deployment menu previously showed Retry and Delete but no confirmed Rollback action. Do not deploy until recovery is understood.
5. Present final owner review of the preview and release diff. PR #44 remains draft until release gates are satisfied.
6. Only after checks above and explicit owner release approval, move PR #44 out of draft/merge and verify the Cloudflare production deployment. Do not merge the research branch or unrelated research commits.
7. After production verification, monitor GSC indexing and site analytics; do not submit repeated indexing requests.

## Safety rules
- Never merge/deploy just because QA passed; verify preview, sitemap, canonical, approved-only output and rollback first.
- Never change draft guide approval states without explicit editorial approval.
- Never change Cloudflare production settings or publish outside the release branch without owner authorization.
- Keep research branch work separate from this release candidate.
