# UK Air Source Heat Pumps — 130-phrase family routing decision

**Date:** 17 December 2026  
**Source family:** `research/BUYER_INTENT_UK_AIR_SOURCE_HEAT_PUMPS_BATCH_01.csv`  
**Baseline:** `docs/BUYER_INTENT_FULL_COVERAGE_REGISTER_BASELINE_2026-12-16.csv`  
**Catalogue inspected:** `src/data/products.json` on the page-launch branch  
**Status:** Research routing proposal only — no content coverage or publication approval.

## Decision summary

The current catalogue has no dedicated domestic air-source-heat-pump guide and no closely related heating-system guide that can safely absorb this family. This is a coherent new topic, but it is not a normal Amazon product-comparison category: the core purchase is a designed, installed heating system, with sizing and compatibility dependent on the property and installer survey. The phrase family also contains separate installation, grant, and service/parts tasks.

**Do not add Amazon product cards, invented ASINs, prices, or affiliate links for complete heating systems.** Consider this family for evidence-led informational coverage and organic search only unless exact, relevant, commercially valid Amazon products are independently verified. Do not imply SmartPickHub has surveyed homes, installed systems, tested equipment, or certified installers.

## Phrase-family allocation

All 130 source IDs are allocated once, with no overlap or omission:

| Source IDs | Count | User task | Proposed treatment |
|---|---:|---|---|
| UK-HP-001–010 | 10 | System selection and property type | Main guide: what air-to-water heat pumps are, property suitability, and why room-by-room heat-loss design matters. Avoid recommending kW from bedroom count alone. |
| UK-HP-011–024 | 14 | Output sizes, monobloc/split, high/low temperature, refrigerants | Main guide: system architecture and rated output. Explain that 5–16 kW labels alone do not establish suitability; compare declared output at relevant outdoor and flow temperatures. |
| UK-HP-025–030 | 6 | Noise, outdoor unit, smart/weather/app controls | Main guide: sound data and controls. Avoid unsupported “quietest” claims; distinguish sound power from sound pressure and check placement context. |
| UK-HP-031–040 | 10 | SCOP/COP, energy label, flow temperature, cold-weather/defrost performance, electricity use | Main guide: performance and efficiency. Compare like-for-like conditions and explain that seasonal performance is not a guaranteed household bill. |
| UK-HP-041–050 | 10 | Running cost, boiler comparison, tariffs, solar and home battery | Main guide: operating-cost methodology and system integration. Use transparent assumptions; avoid universal savings promises or static tariff claims. |
| UK-HP-051–060 | 10 | Existing radiators, microbore, radiator/UFH upgrades and pipework | Main guide: emitter and distribution compatibility. Must make clear that suitability and required upgrades need competent system design and property assessment. |
| UK-HP-061–070 | 10 | Hot-water cylinder, combi replacement, recovery, immersion backup and controls | Main guide: domestic hot-water design. Cylinder coil, volume, recovery and controls are system-design questions, not universal product recommendations. |
| UK-HP-071–080 | 10 | Insulation, wall type, period/listed homes, flats, no-gas homes | Main guide: property suitability and constraints. Listed buildings, flats and conservation areas require careful case-specific checks; do not promise eligibility. |
| UK-HP-081–090 | 10 | Outdoor-unit dimensions, placement, clearances, boundaries, noise and planning | Companion guide: siting and planning checks. Rules differ across England, Wales, Scotland and Northern Ireland; do not present England's permitted-development rules as UK-wide. |
| UK-HP-091–100 | 10 | Installation costs, quotes, installer checks, MCS and commissioning | Companion guide: installation procurement checklist. Do not publish a single “typical price” as a current quote; request comparable itemised surveys/quotes. Explain certification and handover evidence accurately. |
| UK-HP-101–110 | 10 | Boiler Upgrade Scheme, grants and regional eligibility | Companion guide or clearly dated regional section: England/Wales BUS, Scotland Home Energy Scotland and Northern Ireland-specific programmes. Recheck every grant amount, eligibility condition, deadline and funding availability before publication. |
| UK-HP-111–130 | 20 | Service, maintenance, condensate protection, vibration, insulation, filters, tanks, headers, vessels, controllers, thermostats, sensors, frost protection, service plans and warranties | Separate service/parts intent register. Do not force replacement components into the main buyer guide or create thin product pages. Exact system/model compatibility and qualified-person requirements need evidence. Assess only selected, genuinely purchasable accessories for affiliate suitability. |

### Page architecture proposal

1. **Main guide (conditional new page):** “Air Source Heat Pumps UK: Home Suitability, System Design and Running Costs” — source IDs 001–080 (80 phrases).
2. **Companion guide (conditional new page):** “Air Source Heat Pump Installation UK: Siting, Planning, Quotes and Installer Checks” — source IDs 081–100 (20 phrases).
3. **Grant information (conditional support page or maintained section):** “Heat Pump Grants UK: England, Wales, Scotland and Northern Ireland” — source IDs 101–110 (10 phrases). Keep grant information separately maintainable because rules and amounts change.
4. **Unresolved service/parts family:** source IDs 111–130 (20 phrases). No page assignment yet. Validate demand, product compatibility and safe editorial scope before deciding between a useful maintenance resource, selected parts support, or reasoned exclusion.

The architecture is a proposal, not an instruction to create pages. The 100 phrases in groups 1–10 above are not considered content-covered merely because they have been grouped here.

## Regulatory and factual guardrails

- Boiler Upgrade Scheme (BUS) coverage is not UK-wide. Current GOV.UK guidance describes the scheme for England and Wales and requires the owner to meet property/heating-system criteria; installers apply on the owner's behalf. Check current rules before every update.
- The current BUS guidance identifies £7,500 for air-to-water heat pumps and a time-limited £9,000 uplift for eligible off-gas-grid properties replacing oil/LPG heating, subject to the stated dates and detailed conditions. Do not hard-code these figures into evergreen copy.
- Scotland has a separate Home Energy Scotland Grant and Loan programme, with eligibility and funding conditions distinct from BUS.
- Northern Ireland requires its own current scheme research. The former domestic RHI is closed; other programme availability and waiting lists must be checked against current official sources.
- England's permitted-development provisions are not a substitute for checking devolved planning rules or the actual property. Verify location, siting, noise and listed/conservation constraints.
- The GOV.UK consumer guidance recommends checking installers, getting comparable quotes, avoiding pressure-selling, and obtaining the relevant commissioning certificate and handover information.
- Technical content should be reviewed against current MCS standards, manufacturer documentation and competent installer guidance. Do not provide DIY instructions for refrigerant, electrical, hydraulic or safety-critical work.

## Evidence sources checked on 17 December 2026

- GOV.UK — Boiler Upgrade Scheme eligibility: https://www.gov.uk/apply-boiler-upgrade-scheme/check-if-youre-eligible
- GOV.UK — Boiler Upgrade Scheme grant amounts: https://www.gov.uk/apply-boiler-upgrade-scheme/what-you-can-get
- Ofgem — BUS property owner guidance: https://www.ofgem.gov.uk/environmental-and-social-schemes/boiler-upgrade-scheme-bus/property-owners
- GOV.UK — Find a heat pump installer: https://www.gov.uk/guidance/find-a-heat-pump-installer
- Home Energy Scotland — Grant and Loan: https://www.mygov.scot/energy-saving-funding/home-energy-scotland-grant-loan
- Home Energy Scotland — Heat pumps: https://www.homeenergyscotland.org/heat-pumps
- Northern Ireland Department for the Economy — RHI closure: https://www.economy-ni.gov.uk/articles/renewable-heat-incentive-rhi-scheme-closure
- UK legislation — permitted-development Class G: https://www.legislation.gov.uk/uksi/2015/596/schedules/2026-10-21

## Required gates before content creation

1. Decide whether this non-Amazon-led, high-consideration category belongs in SmartPickHub's editorial scope.
2. Obtain a qualified technical review for heat-loss design, sizing, emitter compatibility, performance and safety-related claims.
3. Confirm current official funding and planning rules separately for each UK nation.
4. Decide whether the two proposed guides and grant support page offer enough distinct user value to avoid cannibalisation.
5. Review the 20 service/parts phrases individually; do not create thin accessory pages.
6. Only after approval, draft content and map each exact phrase to a real section. Then perform evidence QA, technical review and editorial approval.

## Non-actions

No catalogue record, page, slug, source register, phrase coverage status, product, price, ASIN, affiliate link, publication status, image, template, production/main branch, research branch, Cloudflare setting, build, QA run, deployment or live site was changed by this proposal.
