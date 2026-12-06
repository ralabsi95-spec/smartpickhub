# 19-group Google SERP capture priority and query-quality review

**Prepared:** 6 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Inputs:** `BUYER_INTENT_SERP_OVERLAP_TRIAGE_19_GROUPS_2026-12-03.csv`, `BUYER_INTENT_GOOGLE_SERP_CAPTURE_PROTOCOL_2026-12-06.md`, and the 38-row capture ledger.  
**Status:** Desk review complete; no Google results captured and no source phrases edited.

## Purpose and guardrails

This review orders the 19 already owner-approved planning pairs for efficient controlled capture. It does not add phrases, decide canonical URLs, or replace paired Google evidence. The order prioritises model-specific compatibility, technical/product-fit constraints, and query-construction risks before near-synonym wording. All 38 exact query strings in the capture ledger remain authoritative and unchanged.

## Recommended capture sequence

| Priority | Group | Market | Why capture early | Required human check after capture |
|---:|---:|---|---|---|
| 1 | 07 | US | Exact EcoFlow DELTA 2 Max model compatibility; model-specific accessory intent can be materially different from generic battery queries. | Confirm the same station model and compatible extra-battery product set dominate both SERPs; preserve exact model naming. |
| 2 | 16 | UK | BLUETTI AC200L expansion-battery compatibility; model and battery SKU are hard constraints. | Compare exact compatible battery SKUs and page types; do not generalise across AC200 family models. |
| 3 | 04 | UK | 3.0 kW portable AC capacity is an explicit performance facet; wording adds “high capacity”. | Verify the same 3.0 kW class and cooling-capacity interpretation; exclude different kW classes. |
| 4 | 05 | UK | Non-plumbed dispenser is a purchase-critical installation constraint; one source phrase has visibly duplicated wording. | Check non-plumbed models and water-dispenser meaning. Treat the duplicated phrase as a source-quality warning, not permission to rewrite it. |
| 5 | 06 | UK | Expansion-battery maximum count is a compatibility/capacity question that varies by power-station model. | Confirm whether results answer maximum supported quantity versus general expansion options; retain model-specific caveat. |
| 6 | 09 | US | Cold-weather kit compatibility is accessory/model dependent for standby generators. | Verify generator model families and kit fit; do not infer universal compatibility from broad generator guides. |
| 7 | 14 | UK | ThinkPad USB-C docking is sensitive to USB-C/Thunderbolt generation, power delivery and display requirements. | Compare supported ThinkPad models, dock generation, wattage and display outputs. |
| 8 | 17 | US | 200-amp electrical service is a sizing/installation constraint, not merely a generic standby-generator attribute. | Inspect whether results address service rating, load calculation and installation; avoid implying 200A service alone determines generator size. |
| 9 | 19 | US | “Short” and “low clearance” can refer to different water-heater form factors and dimensional constraints. | Compare tank height, diameter, capacity and lowboy/short form factor. Keep separate if result intent or product sets diverge. |
| 10 | 10 | US | 40-gallon electric tank water heaters; capacity is a hard facet. | Confirm residential tank products and same 40-gallon capacity. |
| 11 | 11 | US | 50-gallon electric tank water heaters; capacity is a hard facet. | Confirm residential tank products and same 50-gallon capacity. |
| 12 | 12 | US | 55-gallon electric tank water heaters; capacity is a hard facet and product availability needs checking. | Confirm exact 55-gallon products and avoid substituting 50/60-gallon models without explicit labelling. |
| 13 | 13 | US | 80-gallon electric water heaters; possible residential/commercial intent split. | Identify residential versus commercial/light-duty product mix before interpreting overlap. |
| 14 | 18 | US | Replacement-filter running cost is a total-cost purchase criterion. | Check whether results compare filter replacement price, frequency, availability and proprietary filter systems. |
| 15 | 15 | UK | Smart alarm system queries may mix self-monitored and professionally monitored/subscription products. | Classify subscription/monitoring model and installation type among top results. |
| 16 | 01 | UK | Near-synonym desk-speaker wording; relatively low semantic ambiguity. | Compare actual speaker form factor, desk-space constraint and dominant editorial/listing result types. |
| 17 | 03 | US | Same desk-speaker wording issue as Group 01, but US evidence must be captured independently. | Do not transfer UK results or conclusions to US. |
| 18 | 02 | US | Minor article/preposition variation in home-office air-purifier wording. | Confirm both result sets target home-office room use rather than general-room or whole-home purification. |
| 19 | 08 | US | The two recorded phrases are identical apart from the explicit “USA” suffix. | Capture both exact strings as recorded; note whether Google ignores the suffix. Do not silently collapse the ledger rows. |

## Query-quality flags (derivative notes only)

1. **Group 05 — duplicated wording:** “American fridge freezer with water dispenser with non plumbed water dispenser UK” repeats the dispenser concept. Keep the exact source query for the controlled capture so the test remains reproducible. If editorially useful, propose a cleaned variant only in a separate, owner-reviewed derivative register; do not overwrite source data or the current capture ledger.
2. **Group 19 — possible facet ambiguity:** “short” and “low clearance” are not guaranteed synonyms. Height, width/depth, capacity and lowboy construction can define different product sets. A shared topic alone is insufficient for consolidation.
3. **Groups 10–13 — capacity boundaries:** 40/50/55/80 US-gallon targets must remain distinct facets. Similar SERP domains do not erase a capacity difference; inspect the exact products and page intent.
4. **Group 08 — suffix-only variation:** preserve both rows and capture both exact strings. A high overlap would show how Google handles the market suffix, not prove that all market-modified phrases can be deduplicated.
5. **Groups 07 and 16 — model-specific compatibility:** exact model and accessory SKU are essential. A broad family-level guide may be suitable, but compatibility tables must remain explicit and must not imply cross-model support without manufacturer evidence.
6. **Group 14 — “USB-C” is underspecified technically:** compare dock protocol/generation, host compatibility, charging wattage and display capability; do not treat all USB-C docks as interchangeable.
7. **Groups 09 and 17 — generator constraints differ:** cold-weather accessory fit (Group 09) and 200A service/load sizing (Group 17) are separate technical tasks even though both concern standby generators.
8. **Group 18 — cost wording:** filter cost is not equivalent to purifier purchase price. Results should be checked for replacement frequency and filter availability, not only the price of the appliance.

## Capture execution rules

- Capture all 38 exact strings from the existing ledger, not rewritten alternatives.
- Execute A/B for each group in one valid market-local session within 30 minutes, with country-matched exit IP, signed-out/incognito desktop, and visible Google location confirmation.
- Save screenshot/archive evidence for each query. A blocked, captcha, or location-mismatched page is not a valid capture.
- Record only the first ten organic web URLs in displayed order; log SERP features separately.
- Run the existing calculator only after paired rows satisfy the protocol's validation gates. Calculator output is triage, not an automatic merge decision.
- If paid/metered country-proxy automation is required, obtain explicit owner approval before launching it.

## Current measured status

- Planning pairs: **19**.
- Exact-query rows prepared: **38**.
- Valid Google Top 10 captures: **0/38**.
- Paired planning groups with valid captures: **0/19**.
- Source phrases changed: **0**.
- Owner consolidation decisions made by this review: **0**.
- Production, `main`, products, guides, affiliate links and canonical URL map changed: **No**.

## Next action

When an approved, non-metered or explicitly authorised UK/US-local capture environment is available, execute the sequence above. Until then, retain the ledger's `NOT_CAPTURED` state and do not claim Google overlap.
