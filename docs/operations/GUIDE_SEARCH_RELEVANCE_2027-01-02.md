# Guide library search relevance — 2 January 2027

At the 491-guide snapshot, the existing local contains-all query matching was deliberately broad: partial/reordered/punctuation-normalized terms and model names still matched, but publisher order could put incidental matches first. This is especially visible after expanding the catalogue. Preserve filtering semantics, category fragments, default static links/order (including no-JavaScript), canonical routes, tracking and existing product anchors; add an ordering step only for already-visible matching cards.

Local exact catalogue examples (same complete matching set before and after):

- tablet: old first webcams; now tablets for work/study, drawing tablets, then tablet stands (25 matches).
- headphone dac: old noise-cancelling headphones then DACs; now DAC/amp guide first (2 matches).
- 24C: old ice coolers and other incidental substrings; now document file organizers (exact 24C regional model token) first (8 matches).
- S11: old Thunderbolt docks before tablets; now the tablets guide first (20 matches).
- USB hub: relevant docking/hub guides ahead of generic monitor and doorbell results (9 matches).
- printer: primary printer topics above an incidental subtitle about printer profiling.

Ranking uses normalized main title topic (before colon), exact multiword topic phrase and whole title words including simple plural variants, then exact code-shaped tokens from actual catalogue product names/identifiers, then whole-word coverage. Broad substring matches still remain available and may appear below exact matches. Stable original index breaks ties; empty/punctuation-only and one-character queries restore or retain original order. Existing visible DOM nodes are reordered (not cloned or given conflicting CSS visual order); hidden cards remain hidden. Focus is captured before filtering: an originally focused visible result anchor that moves is refocused with preventScroll if needed; a result hidden by query returns to search, one hidden solely by category returns to the category select. Typing and external focus are left unchanged. Browser assertions cover each case. No query URL, remote request, input transmission, analytics event, changed product anchor or new route.

The separate relevance helper has no effect on shared guide-navigation anchors or matching. Approximate local 491-card sorting-only benchmark (20 repetitions, not a web performance metric): tablet ~0.4 ms, USB C ~2.5 ms, one-character a ~0.1 ms, 24C ~0.1 ms, broad us ~6 ms; actual low-end client timings may differ. Metadata only uses title text, topic length and short product-code tokens; no full product descriptions are duplicated. Four isolated Node tests passed against the actual catalogue and synthetic token/tie/category/no-result cases. CI includes a scoped mobile/keyboard/no-JS/card ordering/clear/category/privacy and axe browser test; full Astro build and browser verification are still required. No ranking, traffic, conversion or CWV improvement is claimed from these checks. IndexNow retains its conservative shared-source logic.
