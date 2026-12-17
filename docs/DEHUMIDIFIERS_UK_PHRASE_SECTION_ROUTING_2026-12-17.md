# Dehumidifiers UK — phrase-to-section routing proposal

**Date:** 17 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Source register:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv`  
**Source family:** `research/BUYER_INTENT_UK_DEHUMIDIFIERS_BATCH_01.csv`  
**Catalogue target:** `dehumidifiers-uk-buying-guide`

## Purpose and limits

This is a phrase-level routing proposal for the 100 UK dehumidifier phrases already present in the page-branch baseline register. It reuses the existing guide and its current section headings; it does not create a new page or change catalogue content.

The ordinal IDs below refer to the phrase order in the named 100-row source family, not to new permanent phrase IDs. The exact phrase text remains in the master coverage register.

**Important:** the guide is still Draft and is under the 16 December HOLD decision. These proposed routes do not mean the phrases are present in published content, content-verified, QA-passed or approved. No coverage status is upgraded by this document.

## Proposed routing

| Source ordinals | Count | Proposed destination / section | Treatment |
|---|---:|---|---|
| 1–10, 31–37, 92–94, 97–98 | 22 | `dehumidifiers-uk-buying-guide` — “Compare capacity using matching test conditions”; “Calculate running cost from power and your tariff”; “Match the dehumidifier to the room and moisture source” | Relevant compressor selection, room sizing, extraction, efficiency and capacity intent. Confirm that the final copy answers the exact capacity/use-case wording without promising a universal room-size fit. |
| 11–20, 62–66, 70, 99 | 17 | Same guide — “Choose compressor or desiccant around room temperature”; “Match the dehumidifier to the room and moisture source” | Relevant cold-space/desiccant intent. Caravan, motorhome, boat and outbuilding suitability must remain model-specific and subject to manufacturer permitted-use, temperature and warranty instructions. |
| 21–30, 49 | 11 | Same guide — “Match the dehumidifier to the room and moisture source”; “Check tank, hose, filters and noise before ordering” | Relevant indoor-laundry and laundry-mode intent. Do not imply a dehumidifier replaces ventilation or a tumble dryer; verify louvre, night-noise and mode claims per model. |
| 41–48, 50, 100 | 10 | Same guide — “Check controls, filters and replacement parts by exact model” | Relevant controls, timer, humidistat, app, restart, child-lock, defrost and tank-alert intent. Each feature must be checked against the exact model/manual. |
| 38–40, 51–56, 61, 96 | 11 | Same guide — “Check tank, hose, filters and noise before ordering”; “Match the dehumidifier to the room and moisture source” | Relevant tank, portability, drainage and unattended-use intent. Hose inclusion, hose diameter, gravity route and pump availability must be exact-model facts. |
| 71–74, 77, 95 | 6 | Same guide — “Check controls, filters and replacement parts by exact model” | Potentially relevant filter intent, but distinguish included washable dust filters from optional/replacement HEPA or carbon filters. Confirm exact compatibility and avoid implying HEPA filtration is standard across the range. |
| 75–76 | 2 | Adjacent product-type review — air-purifier combination / air-quality sensor | Do not automatically count as dehumidifier coverage. Check whether these represent a distinct air-purifier product task or a verified feature in an exact dehumidifier model. Keep unresolved pending that decision. |
| 57–60, 78–90 | 17 | Separate replacement-parts / service intent register | Replacement hoses, tanks, float switches, pumps, filters, compressors, motors, control boards, sensors, wheels, panels, grilles, cables and maintenance kits are not ordinary dehumidifier buying-guide comparisons. Do not force them into the guide. Route to a distinct parts/help resource only if commercially useful, evidence-supported and compatible with the site's editorial scope; otherwise record a reasoned exclusion. |
| 67–69, 91 | 4 | Same guide — “Match the dehumidifier to the room and moisture source”; noise comparison subsection | Relevant damp spare-bedroom, Victorian-house condensation, bathroom-without-extractor and home-office noise use cases. Add cautions: the appliance does not repair leaks/building defects or replace adequate extraction/ventilation. |

**Reconciliation:** 100 source phrases accounted for once across the groups above. The 2 adjacent-product-type phrases and 17 replacement-parts phrases remain unresolved for this guide and must not be counted as covered. The remaining 81 phrases have a proposed section destination only; actual text verification and editorial approval are still required.

## Checks against the current draft

The current draft already has sections covering:
- compressor versus desiccant and temperature-dependent extraction;
- extraction comparisons under matching temperature/RH test conditions;
- power consumption and running-cost calculations;
- tank capacity, drainage hose, pump and noise;
- room/moisture-source matching, including cold spaces and indoor laundry;
- exact-model controls, filters, replacement parts and maintenance cautions.

This is a strong structural fit for the 81 proposed guide phrases, but it is not proof of phrase-level content coverage. The guide's exact claims, model specifications and supporting manufacturer sources still need final review. The 16 December source correction to the Meaco DD8L Pro 10°C extraction figures must be preserved; do not reintroduce the removed unsupported table.

## Next validation gates

1. Reconcile these source ordinals to the exact phrase rows and stable phrase IDs in the baseline register.
2. Verify each of the 81 proposed guide phrases against the actual rendered page copy, not just section headings.
3. Review the 2 air-purifier/air-quality phrases separately and record a reasoned route or exclusion.
4. Decide whether the 17 spare-parts phrases belong in a distinct future support/resource family; do not create thin replacement-part pages.
5. Complete query-specific SERP and Amazon UK destination checks, exact-model evidence, technical QA and owner review.
6. Keep the guide Draft and on HOLD until the editorial gate is explicitly cleared.

## Non-actions

No source phrase register, catalogue, guide text, product record, page route, publication state, affiliate link, image, production branch, Cloudflare setting, build, QA run, deployment or live website was changed by this routing proposal.
