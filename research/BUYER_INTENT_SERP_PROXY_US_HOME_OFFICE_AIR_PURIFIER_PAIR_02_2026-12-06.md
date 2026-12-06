# Pair 02 — US home-office air purifier: discovery proxy review

**Review date:** 6 December 2026  
**Pair:** 02  
**Market:** US  
**Exact query A:** `best air purifier for a home office USA`  
**Exact query B:** `best air purifier for home office USA`

## Status

**Discovery-proxy only; not Google SERP capture.** The two search-provider searches surfaced different pages in the visible result sets. No Google Top 10, organic rank, validated US location, overlap@10 or Jaccard is claimed. Canonical template rows remain `NOT_CAPTURED`.

## Proxy observations

Query A surfaced:
- Mr Healthy Life — office-focused purifier roundup: https://www.mrhealthylife.com/best-air-purifiers-for-offices/
- AirVerdict — general air-purifier guide with a home-office use case: https://air-verdict.com/guides/best-air-purifier/
- Mizaan Home — US air-purifier buying guide: https://mizaanhome.com/en-us/best/best-air-purifier/

Query B surfaced:
- CleanThrust — office/home-studio air purifier roundup: https://cleanthrust.com/vetted/best-air-purifier-for-office-or-home-studio/
- Comstock Interactive Data — home-office air-purifier guide: https://www.comstock-interactivedata.com/best-air-purifiers-for-home-offices/

No identical URL was visible in both returned proxy result sets. This is not evidence of zero Google SERP overlap: result sets are provider-generated, limited, and not controlled Google organic result pages.

## Interpretation

- The two phrases differ only by the article “a”; both explicitly target choosing an air purifier for a home office.
- The proxy result sets differ, but their visible divergence is not reliable evidence of distinct search intent.
- Keep `LIKELY_SAME_INTENT` as a provisional intent classification.
- Treat “home office” as the target room/use case. Editorial content should distinguish room-size/CADR matching, noise during calls, filter replacement cost and footprint, rather than create separate pages for the article variation.
- Search-provider results include pages with varying evidence quality; do not treat their claims, product recommendations, prices or ratings as validated product data.

## Decision

**Keep pair 02 as LIKELY_SAME_INTENT — PROVISIONAL.** Do not split URLs based on this proxy evidence. Obtain a genuine Google US desktop signed-out capture for both exact queries before computing overlap or making final routing decisions.

## Evidence files

- This report: `research/BUYER_INTENT_SERP_PROXY_US_HOME_OFFICE_AIR_PURIFIER_PAIR_02_2026-12-06.md`
- Ledger: `research/BUYER_INTENT_SERP_PROXY_US_HOME_OFFICE_AIR_PURIFIER_PAIR_02_2026-12-06.csv`
