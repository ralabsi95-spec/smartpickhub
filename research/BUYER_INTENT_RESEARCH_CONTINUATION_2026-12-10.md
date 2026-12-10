# Buyer-intent research continuation — 10 December 2026

## Scope
This is the research-track handoff only. The separate conversation handles page building. Do not modify site pages, main/production, Cloudflare, DNS, noindex, GitHub Actions, PRs, merges, deployments or published content from this track.

## Verified inventory arithmetic
Recomputed from the complete live source index and canonical inventory using the same raw-field normalization on both sides:
- Source census: 7,890 rows / 7,883 exact-normalized unique.
- UK source uniques: 3,538.
- US source uniques: 4,345.
- Canonical inventory: 1,000 rows / 1,000 unique.
- Cross-layer exact-normalized overlap: 7.
- Combined count: 8,876 / 12,527; remaining 3,651.
- The seven cross-layer overlaps are five UK sewing-machine phrases and two UK microwave phrases; do not confuse with duplicate-row and historical duplicate-decision counts.

Normalization: Unicode NFKC, lowercase, normalize curly apostrophes, replace ampersand with "and", replace punctuation/non-alphanumeric separators with spaces, collapse whitespace. Normalize the raw phrase from each layer; do not compare precomputed normalized values from one layer against raw values from another.

## Existing candidate QA
- Portable Fridges: 200 rows (100 UK / 100 US).
- Label Printers: 60 rows (30 UK / 30 US).
- Unified decision register: 260 rows = 22 KEEP / 235 MERGE / 3 REJECT.
- All 260 final_serp_qa values remain PENDING. These are preliminary semantic/cluster dispositions, not final SERP approvals.
- Probe ledger: 34 rows / 30 unique source IDs; four duplicate IDs are supplemental chronological evidence, not new candidates.
- Three rejected portable-fridge rows remain in the audit register and are excluded from consumer affiliate scope; do not delete them.

## Additional targeted evidence — truck / sleeper-cab fridges
Searches in UK/English and US result contexts surfaced dedicated truck-driver / semi-truck buying-guide families:
- https://nexdaro.com/best-fridge-for-semi-truck
- https://fridgeroute.com/best/portable-fridges-for-truck-drivers
- https://portablefridgeguide.com/posts/portable-fridge-for-truck-drivers
- https://finzcw.com/best-12-volt-refrigerator-for-semi-truck
- https://aheartynomad.com/semi-truck-refrigerators-12-volt
- https://campingpowerlab.com/12-volt-refrigerator-trucks
- https://truckfridge.com/blogs/news/ultimate-guide-to-portable-truck-refrigerators-for-long-hauls

This supports keeping UK-PF-017 and US-PF-017 provisionally distinct under PF-TRUCK. Both remain PENDING because this evidence is discovery/search-result level, not comparable complete Google organic top-10 sets.

## Electric coolbox boundary
Electric-coolbox searches show a mix of compressor and thermoelectric devices. UK-PF-007 remains ambiguous and PENDING; do not promote or merge without comparable same-surface organic result sets for UK-PF-001, UK-PF-006 and UK-PF-007.

## What changed in this session
- Re-read latest source/canonical inventories, decision register, probes, crosswalk and project handoff.
- Recomputed the 8,876 inventory arithmetic independently.
- Ran supplemental localized discovery searches for truck/sleeper-cab refrigerators and electric coolbox/core camping-fridge intent.
- No census, canonical inventory, decision register, probe ledger, page content or production files were modified.
- No Amazon UK/US product-fit gate or exact ASIN validation was completed.
- A documentation update was attempted through Git data APIs but was not verified on the live research branch. Do not claim a successful commit.

## Next steps
1. Verify the live branch HEAD and exact file tree before each write.
2. Complete comparable exact-query SERP evidence for the remaining rows in the 260-row register: same country/device context, top organic titles/domains, dominant product class, overlaps to representative queries, service/B2B/no-buy intent, final decision. Retain PENDING wherever evidence is incomplete.
3. After SERP disposition, perform Amazon UK and US product-fit checks. Record exact ASINs only where verified; no invented product IDs or availability.
4. Prepare a proposed canonical-ready subset for owner approval. Do not modify the canonical inventory without explicit permission.
5. Only after all 260 candidates clear SERP and product-fit gates, resume gap discovery and build the next 200-candidate set (100 UK / 100 US) after checking both full layers.

## Status labels
- Verified: exact source/canonical counts and 260-row register counts as stated above.
- Partially complete: semantic triage and broad/category SERP discovery; all final exact-query SERP fields still PENDING.
- Not done: complete 260 phrase-level SERP matrix, Amazon product fit, canonical approval, next batch discovery and addition.
