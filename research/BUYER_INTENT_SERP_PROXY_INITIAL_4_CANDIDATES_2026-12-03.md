# Paired-SERP validation — initial 4 consolidation candidates
**Date:** 3 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Status:** preliminary search-result proxy review; Google top-10 overlap not measured.

## Scope
Started the post-triage validation phase with the four pairs marked `LIKELY_SAME_INTENT` in the final 26-pair semantic report. The web search results are useful discovery evidence but are **not** a controlled capture of Google top-10 organic results for each exact query, market, device and location. Therefore no overlap percentage, SERP-based merge approval or URL decision is claimed.

## Findings
1. **UK expansion-battery weight — likely one comparison task (medium confidence).** EcoFlow UK surfaces a single Extra Batteries comparison page with battery weights and model-specific FAQs. The unresolved ambiguity is whether the intended weight is the battery alone or the combined station-plus-battery setup. Keep both phrases in inventory and plan one comparison table pending query clarification via SERP/product evidence.
2. **US large living room vs large room purifier — strong shared-intent proxy (high confidence).** Large-room guides explicitly cover living rooms and size by room area/CADR. A single large-room guide with living-room examples is the best provisional architecture.
3. **US Alexa-compatible vs Wi-Fi Alexa-compatible purifier — likely shared feature bundle (medium confidence).** Smart-purifier guides present Wi-Fi/app/voice control together and repeat overlapping models. But Wi-Fi alone does not prove Alexa compatibility; keep both records and require US-region Alexa certification/setup evidence.
4. **UK cat GPS vs lightweight cat GPS — strong shared-intent proxy (high confidence).** Current UK cat-GPS guides place lightweight models inside the general tracker shortlist and compare weight as a buying criterion. A single guide with weight/fit filters is appropriate provisionally. Distinguish GPS from Bluetooth and RF tags.

## Machine-readable log
See `research/BUYER_INTENT_SERP_PROXY_INITIAL_4_CANDIDATES_2026-12-03.csv` for exact phrase pairs, source provenance, observations, assessment, confidence, limitations and source URLs.

## Mandatory limitations
- No exact Google UK/US top-10 result pages were captured for both queries in any pair.
- No organic URL intersection counts or overlap percentages were calculated.
- Search results may be personalized, localized, volatile or non-Google; treat them as discovery evidence only.
- These findings do not alter source phrases, canonical inventory, queue dispositions, product records or URL map.
- Keep all four candidates provisional until a reproducible Google SERP capture is available (same market, language, device, date/window and organic-result depth).

## Change control
Only this CSV and this Markdown validation note were added. No original sources, queue, canonical inventory, pages, products, affiliate links, main branch, production configuration, tests, Actions or deployments were changed.
