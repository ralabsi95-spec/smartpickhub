# US home standby generators — 5 semantic pairs — 3 December 2026

## Scope
Reviewed all five US home-generator pairs currently assigned in the semantic human-review queue. Source phrases remain unchanged in `research/BUYER_INTENT_US_BATCH_09.csv`; the queue and canonical inventory were not edited.

## Results
- 5/5 pairs reviewed.
- 5 retained as distinct semantic records pending SERP evidence; this is not a declaration that five separate URLs are required.
- Two pairs flagged for priority paired-SERP/cannibalisation review: load-management wording (US-HG-046 / US-HG-059) and service-entrance ATS system-vs-component wording (US-HG-050 / US-HG-084).
- No exact paired Google top-10 comparison, search volume, KD or CPC verification was completed.

## Pair decisions
1. **Cold-weather standby generator vs cold-weather generator battery** — distinct system-selection vs component-purchase intent. Generac documents battery warmers, oil-filter warmers and other cold-weather accessories with model/series-specific fit; battery replacement/warming should not be treated as the whole cold-weather system.
2. **Smart load management vs generator load management** — likely high overlap: both can refer to standby-generator load-control modules and load shedding. Keep both records temporarily; compare paired US SERPs and module/product sets before merging or assigning one canonical target.
3. **Standby generator with 200A ATS vs 200A ATS for standby generator** — distinguish complete system/package selection from a component-led ATS purchase. Shared amperage does not prove identical result sets.
4. **Standby generator for a home with a well pump vs sump pump** — distinct household loads and use cases. Pump motor starting demand, electrical characteristics and backup duty must be assessed from actual equipment data; do not infer generator size from query wording.
5. **Standby generator with service-entrance-rated ATS vs service-entrance-rated generator ATS** — likely overlap, but the first is system-level and the second component-led. Keep provisionally distinct until SERP/product-set comparison confirms whether the same page can satisfy both.

## Editorial and safety constraints
- Generator sizing must use a qualified load assessment, including starting demand, HVAC/motor loads, priorities and load-management configuration; square footage alone is insufficient.
- ATS selection depends on service rating, poles/phase, service-entrance configuration, utility/panel arrangement, generator compatibility and local code.
- Generator, fuel, transfer-switch and electrical installation must be handled by qualified licensed professionals. No DIY wiring or installation guidance is implied.
- Cold-weather accessory and replacement-part compatibility is model-, production-year- and controller-specific. Verify current manuals and manufacturer part data before any product intake.

## Evidence reviewed
- Generac generator sizing guidance: actual connected loads, starting vs running watts, load management and professional assessment.
- Generac cold-weather accessory guidance (18 Sep 2026): battery pad/wrap-around warmers, oil-filter warmers and breather warmers; compatibility varies by series, battery configuration and model.
- Generac ATS troubleshooting/operation guidance: ATS role in home standby systems and warning against untrained users modifying internal wiring.
- Generac 20–24kW Guardian specification sheet: Smart Management Modules manage large loads at startup and shed loads to aid generator recovery; accessory fit is model-specific.

These manufacturer materials support the technical distinctions but do not replace pair-by-pair Google SERP verification.

## Status and safeguards
- 5/5 category-reviewed; 5/5 retained as distinct semantic records pending SERP comparison.
- Decisions are provisional editorial routing, not final canonical URL decisions or validated keyword metrics.
- No source phrase, source inventory row, queue row, product record, guide, page or affiliate link was changed or created.
- No ASINs, direct Amazon links, prices, ratings, stock claims or product recommendations were added.
- Research branch only; no main/production change, PR, deployment, tests or GitHub Actions run.

## Sources
- https://www.generac.com/resources/home-management/what-size-generator-do-i-need/
- https://support.generac.com/s/article/What-is-a-Generac-Cold-Weather-Kit
- https://support.generac.com/s/article/Home-standby-generator-power-transfer-issues-Troubleshooting-the-Automatic-Transfer-Switch
- https://www.generac.com/globalassets/products/residential/standby-generators/spec-sheets/20-24kw-guardian-standby-generator-specsheet.pdf
