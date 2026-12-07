# Controlled Google SERP capture protocol — SmartPickHub

**Prepared:** 6 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Initial scope:** 19 owner-approved planning pairs = 38 exact-query captures  
**Status:** Protocol and blank capture ledger prepared; **0 captures completed**.

## Why this is a separate workstream
The existing 19-group triage is preliminary intent research. The 241-pair queue has pair-specific review artifacts, but that does not mean Google SERPs were captured. Existing discovery-proxy notes (30/241) are not Google rank-result evidence. Keep all three counters separate.

## Capture ledger
File: `research/BUYER_INTENT_GOOGLE_SERP_CAPTURE_19_GROUPS_TEMPLATE_2026-12-06.csv`

- One row per exact query: 19 groups × two variants = **38 query rows**.
- Ten dedicated organic URL fields per query; blank by design until observed.
- Each row includes market targeting, Google domain, language, personalization setting, proxy country, device, timestamp, observed Google location, SERP features, evidence reference and capture state.
- `NOT_CAPTURED` is the initial state. Never populate URLs from search snippets, retailer pages, or a non-Google search provider.

## Required capture environment
| Control | UK | US |
|---|---|---|
| Google host | `google.co.uk` | `google.com` |
| Country parameter | `gl=uk` | `gl=us` |
| Language | `hl=en` | `hl=en` |
| Personalisation | `pws=0`; signed-out/incognito session | Same |
| Results requested | `num=10` | `num=10` |
| Device | Desktop, fixed viewport | Desktop, fixed viewport |
| Network location | UK exit IP required | US exit IP required |

The country parameter is not a substitute for a country-local IP. Record the actual Google location shown on the results page. If the visible location does not match the target market, mark the capture invalid and repeat from the correct country context. Do not use the user's Jordan IP as a proxy for UK or US search behaviour.

## Capture procedure
1. Open a fresh signed-out/incognito browser session through the correct country exit IP.
2. Use the exact query text in the ledger without rewriting, adding operators, or changing punctuation.
3. Apply the listed Google host and parameters. Keep desktop viewport and browser language consistent.
4. Record the capture timestamp in UTC, visible Google location, proxy country, device and any observed SERP features.
5. Record the first ten **organic web result URLs** in displayed order. Exclude ads, Shopping units, local/map packs, AI Overview citations, People Also Ask, video/image modules and other non-organic blocks from the ten URLs. Record those features separately in `serp_features_present`.
6. Capture query A and B for the same pair within 30 minutes, same session settings, same location, same device and same date. If the session/location changes, recapture both variants.
7. Save a screenshot or immutable archive reference for each result page. Do not record only titles/snippets.
8. Repeat for all 19 pairs. Randomise whether A or B is searched first across pairs to reduce systematic order effects.

## URL normalization and comparison
Retain the raw observed URLs in the capture evidence. Create a separate normalized URL set using these rules:
- lowercase scheme and hostname;
- remove URL fragments;
- remove known tracking parameters (`utm_*`, `gclid`, `fbclid`, `msclkid`) only;
- normalize a trailing slash consistently;
- retain meaningful path segments, pagination, product identifiers and non-tracking query parameters;
- do not collapse different domains, product pages, category pages or editorial URLs to a common root.

For each pair calculate:
- **Shared URLs** = intersection size of the two top-10 normalized URL sets.
- **Overlap@10** = shared URLs ÷ 10.
- **Jaccard** = shared URLs ÷ union size.
- **Page-type agreement** = share of matched URLs with the same page type (editorial guide, category/listing, product detail, manufacturer/support, forum/community, other).

Use these as internal evidence, not universal Google SEO thresholds. Initial operational interpretation:
- 6–10 shared URLs with compatible page types: strong same-SERP signal; consider one canonical page with sections.
- 3–5 shared URLs or mixed page types: manual review; inspect dominant page intent and product sets.
- 0–2 shared URLs plus materially different page types: strong separate-SERP signal.
- A high overlap does not override a material technical/compatibility distinction; a low overlap from unstable or location-mismatched capture is invalid, not a separation decision.

## Decision rules
- `CONSOLIDATE_CANDIDATE`: strong same-SERP signal and compatible buyer task; still requires owner disposition.
- `KEEP_SEPARATE_CANDIDATE`: low overlap and distinct result/page intent, or materially different buyer task.
- `HUMAN_REVIEW`: mixed/unstable evidence, noisy query, or conflicting technical and SERP evidence.
- Never delete source phrases. Store the decision in a derivative register with references to both source rows and capture evidence.
- No URL creation, redirects, guide changes, publishing or production updates without explicit owner approval.

## Current execution constraint
A direct fetch of the exact Group 01 query on Google UK returned Google's unusual-traffic/sorry page (rather than the results page). No organic result URLs were captured. A metered live-browser run with a UK/US country proxy could attempt the capture, but it was not launched; no paid automation or wallet spend was initiated. This is an access constraint, not evidence of zero search results.

## Completion gates
- [ ] 38/38 exact-query captures recorded with valid market-local context.
- [ ] 19/19 paired captures pass same-session/location checks.
- [ ] URL normalization and overlap calculations independently checked.
- [ ] Page types and SERP features classified.
- [ ] Owner decisions recorded for all candidate consolidations.
- [ ] Canonical URL map prepared as a proposal only; production remains untouched.

## Capture ledger field requirements and calculator
- For each rank, record the visible organic result title, raw URL and one page type: `EDITORIAL_GUIDE`, `CATEGORY_LISTING`, `PRODUCT_DETAIL`, `MANUFACTURER_SUPPORT`, `FORUM_COMMUNITY`, `RETAILER_LISTING` or `OTHER`.
- Mark a query row `CAPTURED_VALID` only after the target country exit IP, observed Google location, signed-out/incognito state, device, date and evidence screenshot have been checked. Use `INVALID_LOCATION` or `BLOCKED` where appropriate; never mark a partial/captcha page valid.
- After both A/B rows for a group are valid, run `research/scripts/compare_google_serp_pairs.py` against the completed ledger. It writes one pair result per group, including shared URL count, overlap@10, Jaccard and page-type agreement. It does not fetch Google or approve a consolidation.
- The calculator's thresholds are triage signals only. Manual review and owner disposition remain required. The script was added but intentionally not executed or tested in this session.


## Status addendum — 7 December 2026
- Discovery-proxy assessment is now complete for all 19 planned pairs (01–19). This does not change any Google capture status.
- Canonical template remains **0/19 pairs captured (0/38 query pages)**; every exact-query row remains `NOT_CAPTURED`.
- The existing country-local requirements remain mandatory: UK/US exit IP, observed Google location matching the target market, signed-out/incognito desktop, same session/device/location, paired captures within 30 minutes, ten organic URLs per query, and screenshot/archive evidence.
- Direct Google fetch for Group 01 previously returned an unusual-traffic/sorry page. No metered live-browser run or paid service was started. Do not substitute a Jordan IP, generic search-provider results or AI search summaries for Google captures.
- Next: find a reproducible free country-local capture route. If no valid route is available without paid credits or owner approval, retain 0/19 and continue with another project task; do not claim overlap metrics.
