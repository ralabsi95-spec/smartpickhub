# UK Residential Solar PV — 100-phrase routing decision

**Date:** 17 December 2026  
**Source family:** `research/BUYER_INTENT_UK_SOLAR_PV_BATCH_01.csv`  
**Baseline:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv`  
**Catalogue reviewed:** `src/data/products.json` on `launch/page-pipeline-parallel-20261209`  
**Status:** Routing proposal only — not content integration, QA, publication approval or verified search demand.

## Decision

The current 37-guide catalogue contains no dedicated residential rooftop solar-PV system guide. Existing portable-power stations and the proposed fixed home-battery guide are not substitutes: solar PV generation, roof suitability, inverters, installation, warranties, export arrangements and system economics form a distinct buyer journey.

Recommend **one substantial UK-first residential solar-PV buying guide** covering the whole installed-system decision journey. Do not split panels, inverters, installation and costs into thin pages at this stage. Reconsider separate inverter or installer pages only after query-level SERP review demonstrates genuinely distinct intent and enough independent evidence.

**Working title:** “Solar Panels UK: Home System Design, Inverters, Roof Suitability, Installation Costs and Payback”  
**Conditional slug:** `solar-panels-uk-buying-guide`

This is primarily an installer-led, high-consideration purchase, not a conventional Amazon product category. Do not add speculative panel kits, complete systems, installers, ASINs, prices, savings or affiliate links. The page may have informational SEO value, but commercial fit and any referral model must be established separately.

## Phrase allocation — every source ID accounted for once

| Source IDs | Count | Proposed section | Treatment |
|---|---:|---|---|
| UK-SPV-001–020 | 20 | Panel and system selection: residential system types, roof/property scenarios, panel efficiency/appearance/technology, bifacial/lightweight panels and weather suitability | Main guide. Avoid “best panel” rankings without comparable, current manufacturer evidence and a clearly defined use case. |
| UK-SPV-021–030 | 10 | System sizing and generation: 3–6 kW comparisons, panel counts by dwelling/roof type, output per kW | Main guide. Do not size from bedroom count alone; explain roof area, orientation, shading, usable generation and household load. |
| UK-SPV-031–044 | 14 | Inverters and power electronics: hybrid/string/microinverters, system matching, battery compatibility, monitoring apps, optimisers and generation monitoring | Main guide. Compatibility must be exact-model and topology-specific; do not treat inverter brands or product generations as interchangeable. |
| UK-SPV-045–050 | 6 | Electrical isolation and roof mounting: isolator switches, mounting kits/brackets, slate/tile/flat-roof mounting | Main guide as professional system-design considerations only. No DIY electrical, roof fixing, structural or cable instructions; no accessory product cards without qualified compatibility/safety evidence. |
| UK-SPV-051–060 | 10 | Roof orientation, shading, low-light/winter/cloud performance, coastal conditions, conservation areas and listed buildings | Main guide. Planning/building constraints vary by location and property; do not imply universal permission or guarantee output in UK weather. |
| UK-SPV-061–070 | 10 | Installer selection, MCS, quote/package comparison, panel/inverter/workmanship warranties and maintenance plans | Main guide procurement section. Do not fabricate installer rankings, quote comparisons, certification status or current service availability. |
| UK-SPV-071–080 | 10 | Installed system costs, per-panel installed costs, finance, payback and return on investment | Main guide economics section. Any calculator needs explicit assumptions for generation, self-consumption, export, tariffs, degradation, financing and maintenance. No guaranteed savings/payback. |
| UK-SPV-081–090 | 10 | Battery/no-battery configurations, existing inverter compatibility, system expansion, extensions/outbuildings, self-consumption and export tariffs | Main guide system configurations. Link conceptually to the separate home-battery guide without merging the two phrase families or claiming compatibility. |
| UK-SPV-091–098 | 8 | EV-charger and heat-pump integration, immersion diverters, high/low usage profiles and household load timing | Main guide energy-use/integration section. Verify inverter, charger, diverter and control compatibility; avoid universal savings claims. |
| UK-SPV-099–100 | 2 | Solar PV vs solar roof tiles and solar PV vs solar thermal | Main guide decision section. Explain that solar PV generates electricity while solar thermal supplies heat; avoid presenting them as interchangeable technologies. |

**Reconciliation:** 20 + 10 + 20 + 10 + 10 + 10 + 10 + 8 + 2 = **100**. IDs UK-SPV-001 through UK-SPV-100 are assigned exactly once. The source file contains 100 unique normalized phrases. Baseline rows for this exact source file were all `ROUTING_REQUIRED`; no row is being promoted to content-covered by this proposal.

## Relationship to Home Battery Storage

Keep the Solar PV and Home Battery Storage families as separate canonical page concepts:
- Solar PV guide: generation system, roof/panel selection, inverter, installation, export and household load.
- Home Battery guide: storage capacity, charge/discharge power, retrofit topology, backup behaviour, tariffs and storage-specific compatibility.

Solar PV phrases about battery compatibility or adding storage remain in the Solar PV guide's integration section; home-battery phrases about existing solar remain in the Home Battery guide's retrofit/integration section. Cross-link the pages only after both have evidence-backed content. Do not duplicate whole sections or merge the two inventories.

## Commercial and editorial boundaries

1. A complete domestic PV system is normally surveyed, designed and installed as a package. Do not imply that buying a panel or generic kit online is equivalent to a complete, compliant home installation.
2. Do not create Amazon product cards for complete PV systems or installer services by default. Any individual component/accessory would require exact UK model, technical fit, safety role, legitimate retail destination and a clear reason it belongs in the guide.
3. Do not give DIY instructions for roof work, structural attachment, DC wiring, isolators, inverter connections, consumer units, DNO applications or commissioning. Direct readers to competent installers and current manufacturer instructions.
4. Avoid guaranteed annual generation, bill savings, payback or ROI. Roof orientation, shading, location, system design, usage, export terms, degradation and finance materially affect outcomes.
5. Do not state that MCS certification, planning permission, permitted development or building-control rules apply identically across all four UK nations. Verify England, Scotland, Wales and Northern Ireland separately.
6. For listed buildings, conservation areas, flats, leasehold properties and shared roofs, require property-specific planning/ownership checks rather than a blanket yes/no answer.
7. Treat warranties separately: panel product warranty, performance warranty, inverter warranty, workmanship cover and installer/insurance-backed guarantees are not the same thing.
8. Keep the page research-led and transparent. No hands-on testing, installed-system experience, installer audits or real customer savings claims without evidence.

## Evidence gates before drafting

- Query-level UK SERP review for the 100 phrases; check whether installer/quote and inverter sub-intents merit any future separate page. This routing alone is not evidence of demand or SERP equivalence.
- Build an evidence matrix from current UK manufacturer datasheets for panels, inverters, optimisers/microinverters and monitoring systems. Record exact model/generation and warranty terms.
- Obtain qualified technical review for roof loading, mounting, DC isolation, inverter sizing, export limits, DNO processes and system integration.
- Verify current MCS requirements and installer/consumer-code guidance; do not make blanket certification claims.
- Verify current DNO connection and export-limitation process (including G98/G99/G100 where applicable) and confirm how Northern Ireland differs before UK-wide wording.
- Recheck planning/building rules separately for England, Wales, Scotland and Northern Ireland, including listed/conservation-area and flat/leasehold cases.
- Recheck current SEG supplier eligibility, export metering and tariff terms immediately before publication.
- If a savings/payback calculator is proposed, specify its inputs, assumptions, date, limitations and scenario outputs; do not embed static tariff or installation prices as current facts.
- Decide whether this category belongs in SmartPickHub's commercial scope given the installer-led purchase path. Do not assume affiliate monetisation.

## Non-actions

No page content, catalogue record, product, slug, phrase status, coverage overlay, publication state, image, affiliate link, template, research branch, `main`, Cloudflare, DNS, Search Console, build, QA, deployment, PR or merge was changed by this routing proposal. All 100 source phrases remain unverified for content coverage.

## Next action

Recheck the source-family register and select the next untouched family by size. Keep the US Solar PV family separate from this UK routing and do not repeat the completed Home Battery, Heat Pump, Dehumidifier or Domestic Ventilation analyses.
