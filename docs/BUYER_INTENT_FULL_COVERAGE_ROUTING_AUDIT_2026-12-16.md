# Full buyer-intent phrase coverage — baseline routing audit

**Date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Research source:** `research/buyer-intent-1000-batch-01`  
**Register:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv`

## Purpose

Start the owner's newly approved full-coverage requirement by reconciling every currently available unique phrase against the existing UK/US phrase-routing exports. This is a baseline routing ledger, not a claim that every phrase is already covered by published content.

## Reconciled inventory

- Source working index: 7,890 rows, 7,883 exact-normalized unique phrases.
- Separate canonical inventory: 1,000 rows.
- Cross-layer exact-normalized overlap: 7.
- **Combined unique inventory: 8,876 phrases.**
- Owner target: **12,527 unique phrases**.
- Remaining to collect: **3,651**.

Normalization applied consistently to both source layers: Unicode NFKC, lowercase, curly-apostrophe normalization, ampersand expansion to “and”, punctuation/non-alphanumeric separators converted to spaces, then whitespace collapsed.

## Current route status

Each of the 8,876 unique phrases now has one row in the coverage register. Existing route suggestions were joined using both stable source ID and normalized phrase; the seven cross-layer overlaps were retained once.

| Status | UK | US | Total |
|---|---:|---:|---:|
| Existing guide route suggested — content not yet verified | 907 | 1,030 | **1,937** |
| New category candidate — cluster and validate | 1,516 | 1,576 | **3,092** |
| Adjacent intent review — parent/section decision needed | 180 | 454 | **634** |
| No prior route — routing required | 1,928 | 1,285 | **3,213** |
| **Total** | **4,531** | **4,345** | **8,876** |

The earlier route exports contain 5,677 rows and are not a full coverage map for the current 8,876-phrase inventory. The routing labels are planning suggestions and must not be mistaken for SERP validation or verified on-page coverage.

## Existing-guide routes identified

The 1,937 existing-guide suggestions point to 15 current guide slugs:
- `home-office-ergonomics-us-uk`
- `smart-home-security-cameras-us-uk`
- `portable-power-travel-tech-us-uk`
- `webcams-video-calls-streaming-us-uk`
- `espresso-coffee-machines-us-uk`
- `home-air-purifiers-us-uk`
- `thunderbolt-usb-c-docking-stations-us-uk`
- `wifi-7-home-mesh-routers-us-uk`
- `home-nas-storage-us-uk`
- `dash-cams-us-uk`
- `portable-ssd-external-storage-us-uk`
- `4k-usb-c-monitors-home-office-us-uk`
- `home-printers-us-uk`
- `tablets-for-work-study-us-uk`
- `air-fryers-us-uk`

This list does not mean the other existing guides are obsolete or should be removed. It means the historical routing export did not assign current phrases to them in the same way; those guides still need to be preserved and their phrase coverage reviewed.

## Register fields and interpretation

The register contains phrase ID, phrase, market, source type/file, buyer task and intent where available, prior route type/slug/reason, a conservative coverage status, and the next page action.

Important distinctions:
- `ROUTED_EXISTING_GUIDE_NOT_CONTENT_VERIFIED` means a prior route points to an existing guide; the guide text has not yet been checked against the exact phrase.
- `NEW_GUIDE_CLUSTER_REVIEW` does not mean one new page per phrase. Similar phrases must be clustered into coherent guide families.
- `ADJACENT_INTENT_REVIEW` needs a parent/section vs distinct-page decision.
- `ROUTING_REQUIRED` means no prior route was found; it must be assigned or given a reasoned disposition.
- No phrase is marked content-complete or QA-passed by this baseline.

## Next work

1. Cluster the 3,092 new-category candidates by distinct buyer task and market, reusing existing source/evidence reports.
2. Resolve the 634 adjacent-intent phrases into parent guides, sections or distinct page families.
3. Route the 3,213 currently unmapped phrases; prioritise source-file/category families to avoid one-by-one guesswork.
4. Audit the 1,937 existing-guide routes against actual page headings, sections, comparisons and FAQs; upgrade a row to covered only after the content is present and QA'd.
5. Extend the register as the research branch supplies the remaining 3,651 unique phrases.
6. Preserve UK/US model, voltage, plug, warranty, marketplace and terminology distinctions.

## Non-actions

No guide content, product records, publication state, page routes, template, affiliate links, images, production/main, Cloudflare, DNS, Search Console, build, QA, deployment or domain settings changed in this pass. The work created a planning register and report only.
