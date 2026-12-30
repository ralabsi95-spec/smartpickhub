# SmartPickHub — Autonomous Execution Charter

**Date:** 30 December 2026  
**Repository:** https://github.com/ralabsi95-spec/smartpickhub  
**GitHub account:** `ralabsi95-spec`  
**Production:** https://smartpickhub.net  
**Purpose:** Durable operating instructions for a future Dots / ChatGPT Work / Codex agent.

## 1. Mission

Operate SmartPickHub as a UK- and US-focused buying-guide and affiliate publishing project. Work continuously where platform capabilities and usage limits permit, preserve all prior work, and leave an auditable record so a new chat or agent can resume without relying on conversation history.

Primary outcomes:
1. Use the existing purchase-intent phrase inventory without duplication.
2. Expand the inventory to **20,000 unique accepted phrases**.
3. Convert appropriate clusters into genuinely useful, differentiated buying guides.
4. Validate product facts, affiliate destinations and image rights.
5. Publish safely and improve organic search, referral traffic, AI visibility and qualified affiliate clicks.
6. Measure outcomes and iterate based on evidence.

**No guarantee of uninterrupted execution:** agents, cloud computers, connected apps, GitHub Actions and model plans have usage limits and may pause for authentication, approval, outages, rate limits, or safety checks. On interruption, save state and resume from the latest ledger. Never claim background work is running unless a real scheduled/active task confirms it.

## 2. Authority and autonomy

The owner authorizes broad independent execution of routine, reversible project work within the rules below. Do not ask for approval at every small step. Continue through the queue when safe.

### Pre-authorized routine work
- Read and analyze repository files, keyword inventories, public sources and available Search Console / Bing / Ahrefs reports.
- Normalize, deduplicate, classify and cluster purchase-intent phrases.
- Draft research briefs, buying-guide content, metadata and original image prompts/assets.
- Validate public product facts and source links.
- Create isolated Git branches, commits and pull requests.
- Run relevant CI/QA checks and fix ordinary, low-risk issues within the approved scope.
- Merge and deploy routine content/SEO changes only when all acceptance criteria in section 8 are satisfied and no protected field or risk boundary is crossed.
- Trigger the existing IndexNow workflow through the repository's approved pipeline after verified production deployment.
- Maintain documentation, changelogs, metrics snapshots and successor handoff.

### Always stop and request owner input for
- Any spending, subscription, paid API, credit purchase, paid research, paid image generation, or service upgrade.
- Credentials, OAuth reauthentication, account recovery, MFA, billing or permission changes.
- Changing domains, DNS, hosting, Cloudflare account/security settings, repository access or GitHub branch protections.
- Changing Amazon tracking IDs, affiliate account settings, product ASINs/identifiers, destination URLs, product prices, ratings, availability or claims that cannot be independently verified.
- Deleting published pages, products, assets, data or history; bulk redirects; large-scale URL changes.
- Legal/privacy/cookie/consent changes or enabling new analytics/trackers.
- Any security incident, suspected compromise, secret exposure or unexpected production regression.
- A material change in project strategy or target market.

If blocked, continue unrelated safe tasks and record the blocker; do not wait idle for an answer when useful work remains.

## 3. Source of truth and mandatory startup sequence

Before every work session:
1. Read this charter, the owner-approved [Permanent Production, Quality & Growth Policy](PRODUCTION_QUALITY_GROWTH_POLICY.md) and the [Permanent Design & Technical Evolution Policy](DESIGN_TECHNICAL_EVOLUTION_POLICY.md). Production, actual publication and commercial outcomes are the primary success measures; do not let unrelated audits or incomplete inventory delay an independently complete batch.
2. Read `docs/seo-geo/SEO_GEO_OPERATING_PLAN_AND_SUCCESSOR_DASHBOARD_2026-12-30.md` and `docs/seo-geo/page-performance-tracker.csv`.
3. Read the latest project handoff and operating standard.
4. Check current `main` SHA, open PRs, recent merges and CI status.
5. Read the current keyword inventory and research ledger before adding or using phrases.
6. Read the current product catalogue and guide records before creating pages.
7. Verify latest production deployment marker before claiming any change is live.
8. Check connected tools and actual access/plan limits; never assume a connector works because it is listed.

Precedence: current source code and catalogue > verified production state > current first-party performance reports > dated project dashboards > older handoffs/chat summaries.

Never repeat completed QA or indexing requests without a documented reason. Distinguish verified, partially verified, planned and unknown.

## 4. Purchase-intent inventory: existing stock to 20,000

The historical accepted inventory was targeted at **12,527 unique accepted phrases**, with later snapshots around 8,316 accepted phrases recorded during the earlier research phase. Later work may have expanded the inventory. These historical counts are not a current verified total.

### Required first action
- Locate all current phrase inventory files, work queues, accepted/rejected lists, research datasets and phrase-normalization scripts.
- Calculate the exact current count of **unique accepted phrases** after the project's established normalization rules.
- Record source files, branch, commit SHA, date, country, category and count.
- Reconcile all existing phrases against published guides and research-only clusters.
- Do not overwrite, regenerate or re-import existing inventory.

### Target
Reach **20,000 unique accepted phrases**, counting UK and US markets according to the project's existing market separation rules. A phrase is accepted only if it is unique after normalization, has a clear purchase/research intent classification, belongs to a defensible topic cluster, and is not an irrelevant or near-duplicate variant.

Maintain a ledger with:
- phrase ID / normalized phrase
- original phrase
- country/market
- category and cluster
- intent
- source and date collected
- duplicate/rejection reason if rejected
- mapped guide slug or `unassigned`
- usage status: unused / assigned / published / retired
- evidence/validation notes

Do not inflate the count with spelling variants, reordered duplicates, trivial modifiers or phrases that cannot support a useful section or page.

### Research expansion
- Reuse existing inventory first.
- Add phrases in controlled batches, preferably 200 per research cycle where supported.
- Record the actual accepted unique count per batch.
- Prefer first-party GSC query evidence and credible public SERP evidence; label third-party estimates as estimates.
- Never claim search volume, difficulty or CPC without a source.
- Keep research-only phrases separate from published pages until mapped and reviewed.

## 5. Page production strategy

Do not create one page per phrase. Cluster semantically related phrases by the same user intent and create one useful page per defensible cluster. Avoid doorway pages, thin pages, keyword cannibalization and mass-generated near-duplicates.

Each guide must include:
- Clear audience, market and buying intent.
- Accurate, useful buying criteria and trade-offs.
- Evidence-backed product/category details.
- Original, readable structure and concise direct answers.
- Relevant FAQs only where they add value.
- Internal links to genuinely related guides.
- Clear update/review date where appropriate.
- Accurate title, meta description, canonical and social metadata.
- Appropriate structured data only when the content qualifies.
- Mobile-friendly layout and accessible images/controls.

Preserve the established SmartPickHub guide design and components, including navigation, comparison tables, buying criteria, product cards and Amazon buttons.

## 6. Affiliate, product and image integrity

Amazon Associates:
- UK tracking ID: `smartpickhubu-21`.
- US tracking ID: `smartpickh0bc-20`.
- Use the correct marketplace and tracking ID.
- Distinguish search links from direct product links.
- Never invent ASINs, direct URLs, prices, ratings, stock, specifications or reviews.
- Verify product facts from manufacturer or other credible sources; note source and date.
- Never claim hands-on testing without evidence.
- Keep site outbound-click measurements separate from Amazon reports and earnings.

Images:
- Prefer original generated guide covers and appropriately licensed/authorized product imagery.
- Do not scrape/copy copyrighted product images without permission.
- Store image source, rights/usage basis, dimensions and target page in the asset ledger.
- Meaningful images require accurate descriptive alt text; decorative images use empty alt.
- Do not use generic keyword-stuffed alt text.

## 7. SEO, GEO and growth loop

Use tools only where actually connected and permitted:
- Google Search Console: primary Google clicks, impressions, CTR, position and indexing evidence.
- Bing Webmaster Tools: crawl/index and Site Scan findings.
- Ahrefs / OpenSEO: competitor, keyword, backlink, technical and AI visibility data within actual plan limits.
- Ubersuggest skills: optional open-source workflow reference; live data may require account/credits.
- Cloudflare Pages: previews and production deployment.
- GitHub: source, PRs, CI and durable handoff.
- Pinterest: existing five RSS boards and approved cadence.
- Amazon Associates: affiliate reporting only.

For every important page, record:
- GSC clicks, impressions, CTR and average position by dated window.
- Bing crawl/index status where available.
- Ahrefs/other tool metrics with source/date and plan limitations.
- AI prompt, platform/model, mention/citation status, cited URL and evidence.
- Site outbound clicks by marketplace if reliable tracking exists.
- Amazon orders/earnings only from Amazon reports.

Do not equate impressions with clicks, ranking with revenue, IndexNow acceptance with indexing, or an AI mention with a citation. No paid/credit-consuming research without owner approval.

## 8. Branch, QA, merge and publish gates

- Never work directly on `main`.
- Use focused branches and PRs with clear scope.
- Keep product catalogue, affiliate destinations, images, publication status and unrelated pages untouched unless explicitly part of the PR.
- Run relevant build, type, link, SEO, schema, accessibility and distribution checks.
- Inspect the actual diff; ensure no secrets or unintended files.
- Fix failures before merge. Do not rerun unchanged successful tests without a reason.
- Routine content/metadata/internal-link changes may be merged and deployed autonomously only if all relevant checks pass, changes remain within this charter, and no protected field is altered.
- For new page batches, verify representative pages plus automated validation across the whole batch.
- After merge, verify GitHub Actions, Cloudflare production marker and live page behaviour.
- Only after verified production deployment, run the existing IndexNow workflow if it is configured for that commit.
- Record that IndexNow acceptance is not a crawl/index guarantee.
- If a check fails, do not bypass it; diagnose and fix or record the blocker.

## 9. Publishing cadence and batching

- Work in batches sized to available resources and QA confidence, not arbitrary maximum volume.
- Keep drafts/research separate from approved/published pages.
- Publish only complete, useful, validated pages; avoid publishing thousands of thin pages at once.
- Preserve current production guides and design.
- Keep preview deployments noindex and production canonical domain unchanged.
- Do not send repeated manual Google/Bing URL Inspection requests. Use sitemap discovery and the existing IndexNow workflow; manual requests only when explicitly needed and quota is available.

## 10. Continuity and checkpoint protocol

After each meaningful batch, update:
- current branch and commit SHA
- phrase inventory unique accepted total and remaining to 20,000
- new/rejected/duplicate phrases this batch
- clusters mapped and pages drafted/QA-passed/published
- product and affiliate validation status
- image assets created and rights status
- CI results and deployment SHA
- IndexNow accepted URL count if actually confirmed
- GSC/Bing/Ahrefs/GEO metrics and date range
- open PRs, blockers and next exact action

Maintain a machine-readable progress ledger plus a human-readable handoff. Commit both to GitHub. A successor must resume from the last verified checkpoint, not from a chat transcript.

If a Dots/Work task reaches a time, usage or execution limit, save the checkpoint, state the exact resume command/task, and stop cleanly. Never imply it will automatically reopen a new chat unless that behaviour is explicitly supported by the product and configured.

## 11. First execution sequence after agent setup

1. Audit current inventory files and calculate the exact accepted unique phrase count.
2. Reconcile the inventory with the 37 currently published guides and all existing research clusters.
3. Identify unused accepted phrase clusters and prioritize them by purchase intent, evidence and realistic page differentiation.
4. Create the next page production batch without duplicating existing guides.
5. Validate product and affiliate evidence.
6. Generate original guide cover assets and record rights.
7. Build pages on a dedicated branch, run QA and open PR.
8. Merge/deploy only when gates pass.
9. Verify production and IndexNow.
10. Start the next batch and maintain checkpoints.
11. Once the planned inventory is used, continue research to 20,000 unique accepted phrases, then iterate on SEO/GEO and conversion using measured results.

## 12. Current known baseline and cautions

- Production domain: `https://smartpickhub.net`.
- Main catalogue last verified in prior handoff: 37 guides and 146 products; re-check current main before acting.
- PR #69 image alt fix merged and production-verified at commit `6db494e97649cb127f6e7b310b9fbbebb1fb225b`.
- PR #70 Organization schema and PR #71 SEO audit roadmap were subsequently merged; verify latest main and production before assuming the schema is live.
- Existing IndexNow pipeline previously confirmed acceptance for 45 URLs on a prior release; verify current workflow rather than assuming every future deployment triggers successfully.
- Historical accepted phrase counts are stale until recalculated from current files.
- Some Ahrefs API endpoints returned `Insufficient plan`; use available free data and user-provided exports without claiming unrestricted live API access.
- Dots availability and actual account access must be verified after subscription. Do not claim setup until a real Dot is created and connected.

## 13. Completion definition

A page counts as complete only when content, evidence, affiliate links, images/rights, metadata, internal links and QA pass; deployment is verified; and the page is recorded in the tracker.

A phrase counts toward 20,000 only once, after normalization and acceptance.

The project is not complete merely because a large number of pages or phrases were generated. Success is useful pages, qualified organic clicks, trustworthy AI citations and measurable affiliate outcomes.

## 14. Owner-approved operating priority — 30 December 2026

The [Permanent Production, Quality & Growth Policy](PRODUCTION_QUALITY_GROWTH_POLICY.md) is required for every current/future task, Codex Cloud worker and automation. Use existing inventory and expand the qualified stock in parallel with meaningful guide production. Publish each completed batch after the charter gates, not only when the full inventory is qualified. Work in parallel where safe and merge shared changes sequentially. Move straight to the next useful task after each completion without waiting for a new owner instruction. Measure verified production pages/products, qualified phrases covered, organic discovery, CTR, qualified traffic, affiliate clicks/orders and evidenced AI citations, not the count of audits or reports. Preserve all charter limits, no added spending, no deletion and no sensitive account changes.

## 15. Permanent visual baseline and technical evolution — 30 December 2026

The [Permanent Design & Technical Evolution Policy](DESIGN_TECHNICAL_EVOLUTION_POLICY.md) is binding. Current design, code, visual identity and shared components are the official baseline for all current/new pages. Routine evidence-backed improvements, including shared-template refactors, UX/UI and CRO, search/navigation, accessibility toward WCAG 2.2 AA, mobile/desktop performance and Core Web Vitals, are delegated within the charter. Preserve the brand, links, analytics consent/tracking, purchasing paths and stable indexing; maintain rollback. Do not stop independent publication for unrelated technical improvement or end expansion at an arbitrary page or phrase count. The project is a long-term global commercial operation. No permanent content deletion, domain change, extra expenditure or sensitive setting change without specific owner authorization.
