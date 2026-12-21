# Production vs Launch Branch Comparison
**Date:** 21 December 2026  
**Launch branch:** `launch/page-pipeline-parallel-20261209`  
**Launch HEAD checked:** `97070306184697586efa1188d928860710ad8b5a`  
**Production branch:** `main`  
**Production HEAD checked:** `df225f2baed8cb71a6929d983eb2b4a21d20d12d`

## Confirmed differences explaining the live-site gap

1. **About page:** `src/pages/about.astro` exists on the launch branch but does not exist on `main`. This directly explains why the current production site returns 404 for `/about/`.
2. **Sitemap:** launch branch includes `/about/` in its base URLs and uses environment-aware approved/draft filtering. Main omits About and uses the older published-only filtering. The live sitemap's 29 URLs are consistent with the older main implementation and 25 currently published guides (4 base URLs + 25 guides).
3. **Navigation and metadata:** launch `Layout.astro` adds About navigation, preview-specific title treatment, OG URL and Twitter title/description/card metadata, and a visible preview warning. Main lacks these launch-branch changes.
4. **Catalogue size:** main catalogue metadata records 100 products and last researched 2026-11-19. Launch branch records 146 products and last researched 2026-12-15. The launch branch contains 37 guides total; 25 published/approved and 12 drafts/held. The 12 held guides must not become production pages merely because the branch is merged.
5. **Build integrity:** launch `package.json` runs distribution validation as part of `postbuild`; main's `postbuild` does not. Preserve the newer QA/distribution gate.
6. **Astro configuration:** main and launch use different preview/production environment detection logic. This is material: Cloudflare build environment variables must be checked before deployment to ensure preview builds remain noindex and production builds use the production canonical origin.

## Release implications
- The live site is running an older main-line state, not the current QA-passed launch branch.
- Merging the launch branch wholesale would update more than the About page: it would also bring the 146-product catalogue (including 12 held draft guides), newer layout/configuration, and QA/distribution checks.
- Existing launch-branch production eligibility rules are intended to keep drafts out of production, but this must be confirmed by a fresh QA run against the exact merge candidate and by checking the Cloudflare build environment.
- No merge, PR, main update, Cloudflare configuration change or deployment was made in this comparison.

## Required checks before a production release
1. Confirm Cloudflare Pages production branch is `main`, build command is `npm run build`, output directory is `dist`, and inspect environment variables for production and preview.
2. Confirm an accessible prior production deployment/rollback path and retain the current production deployment as the rollback point.
3. Create a merge candidate from the exact launch HEAD, rerun the full Page Launch QA against that candidate, and inspect the generated distribution: expected 25 published guide pages plus approved static pages; no 12 held drafts; noindex absent on production pages; correct canonical host; sitemap includes About and only approved guides.
4. Preview the candidate on a non-production URL and verify key routes, sitemap, robots, affiliate destinations and mobile layout.
5. Only then merge/deploy with explicit production release approval and verify the live site.

**Current decision:** Hold production deployment pending Cloudflare settings/rollback verification and candidate QA. The user has authorised preparing and publishing once ready, but this comparison alone is not a safe release gate.
