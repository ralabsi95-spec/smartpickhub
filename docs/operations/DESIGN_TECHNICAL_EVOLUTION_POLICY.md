# SmartPickHub — Permanent Design & Technical Evolution Policy

**Owner-approved:** 30 December 2026, Rami Absi.  
**Applies to:** all current and future guides, products, existing pages, reusable layouts and components, Codex Cloud workers, scheduled jobs and successors.  
**Companion policies:** [Autonomous Execution Charter](AUTONOMOUS_EXECUTION_CHARTER.md) and [Production, Quality & Growth Policy](PRODUCTION_QUALITY_GROWTH_POLICY.md).

## Official baseline and delegated authority

The current published SmartPickHub identity, visual design, established page templates, content architecture and working software are the official baseline, not a temporary prototype. Current main source and the verified production deployment establish the implementation reference; older screenshots or handoffs must not override current source. Preserve brand consistency, clear editorial hierarchy, working navigation and recognizable purchasing features on every current and new page.

The owner delegates broad routine technical, design and code improvement authority within the charter, including evolving layouts, shared components, information architecture and refactoring when evidence shows long-term benefit. This is not a design freeze. It is also not permission to change the domain, spend additional money, permanently delete content, expose credentials, change sensitive account settings, or bypass release and recovery gates. Work on dedicated branches; merge tested improvements autonomously when the charter permits.

## Design and technical quality

1. Use established template, component and styling patterns for new pages and product cards by default. Consistent navigation, typography, spacing, brand, responsive layout, metadata, disclosures, comparison and purchasing affordances matter more than novelty.
2. Make shared improvements at the template/component/data-contract layer where feasible so hundreds or thousands of pages benefit; avoid duplicate one-off implementations and incompatible designs. Refactor deliberately when it improves maintainability, performance or scalability.
3. Follow strong global SEO, GEO, AEO, UX/UI and CRO practices. Use semantic, supported markup, clear buyer information, consistent routes and canonicals, meaningful links and direct answers. Improve information architecture, categories, filters, navigation, search, comparisons and relevant product suggestions when genuine user needs warrant it.
4. Target **WCAG 2.2 AA** for all current/new pages. Preserve semantic landmarks/headings, keyboard navigation and usable visible focus, appropriately named controls, accessible links and form inputs, relevant image alternatives, contrast, responsive reflow and touch targets. Use proportionate automated and representative manual checks. Do not claim full conformance from an automated test alone; record known limitations and fix material regressions.
5. Improve Core Web Vitals and real page speed across mobile and desktop; consider asset weight, image formats/sizes, progressive loading, layout stability, responsiveness, keyboard and touch usability. Establish baseline and comparable post-change results where practical; do not claim improvement without evidence.
6. Preserve existing affiliate destinations, configured marketplace tracking IDs, lawful analytics/consent behavior and prior improvements. Do not remove, bury or make inaccessible purchase buttons; preserve the two existing button placements where useful, test CTA changes based on buyer experience and measurable evidence, and avoid manipulative UI.
7. Study strong competitor patterns and global best practices without copying their design or text, implying endorsement or importing unauthorized assets. Adapt ideas to SmartPickHub's identity.
8. Prioritize improvements based on demonstrable gaps, realistic commercial or usability benefit, measured signals and maintenance value; avoid visual churn or indiscriminate tests for their own sake. Do not invent measurements.
9. Maintain stable production routes, indexing, data and deployment/recovery behavior. Keep the last verified good source/deployment reference, PR scope, tests, preview, rollout and recovery plan; use non-destructive version-controlled fixes/reverts when necessary. No permanent deletion, domain change, paid services or protected settings changes without separate explicit approval.
10. Do not block publishing independently complete guide batches for unrelated redesign or engineering tasks. Parallelize isolated development and editorial work, then coordinate shared-file integration and deploy after relevant quality gates.

## Scale and continuity

SmartPickHub is a global long-term commercial project, not a fixed-page-count or fixed-keyword-count project. After the 20,000-qualified-phrase milestone, continue discovering legitimate opportunities, building distinct valuable pages, improving existing pages and technical foundations, and measuring qualified traffic/affiliate performance. Optimize reusable infrastructure so scale remains sustainable.

Every PR affecting templates, shared components, search, navigation or the catalogue should identify impacted page families and protected baseline behavior, the user/business reason, targeted quality checks, any measured performance results, and rollback point. At completion, record actual outcomes and proceed to the next highest-value task according to resources. Do not repeat closed checks unless a new change affects them.
