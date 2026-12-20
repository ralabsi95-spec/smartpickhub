# UK Home Battery Storage — 130-phrase routing (20 December 2026)

## Source and integrity
- Exact source: `research/BUYER_INTENT_UK_HOME_BATTERY_STORAGE_BATCH_01.csv`
- Source blob SHA: `1eedc63adf98a06bb3b2a84960e1bbc85777d5b0`
- 130 UK data rows; programmatic CSV parse confirms 130 non-empty, unique IDs UK-HB-001 through UK-HB-130.
- The source-family register baseline lists 130 unique phrases as `ROUTING_REQUIRED`.
- Catalogue read-back on the page-launch branch: 37 guide records / 146 product records. No dedicated home-battery-storage guide or matching home-battery product family exists. Existing solar/security/portable-power guides are not substitutes for a fixed domestic electrical-storage system.
- This is a phrase-routing exercise, not search-volume validation, a product audit or permission to create/publish a new page.

## Proposed canonical destination
**Proposed guide:** Home Battery Storage UK: Capacity, Solar Compatibility, Backup and Installation  
**Proposed slug:** `home-battery-storage-uk-buying-guide`  
**Disposition:** one substantial guide candidate for query-level SERP and commercial-fit review. Do not create or publish it from routing alone.

All 130 phrases concern a connected domestic battery-storage system and its configuration, compatibility, installation and ownership. Keep distinct system-design tasks in separate sections. Do not split into thin pages by capacity, inverter brand or property type.

## One-to-one phrase allocation

| Proposed guide section | Phrase IDs | Count |
|---|---|---:|
| System architectures, retrofit and modular configurations | UK-HB-001–010 | 10 |
| Capacity, power, efficiency, warranties, chemistry and safety | UK-HB-011–040 | 30 |
| Household fit, solar/EV/heat-pump loads, tariffs and smart operation | UK-HB-041–060 | 20 |
| Backup power, EPS, islanding and generator integration | UK-HB-061–070 | 10 |
| Inverter compatibility, expansion, phase and charge/export power | UK-HB-071–090 | 20 |
| Siting, installation, installer, DNO and grid-connection requirements | UK-HB-091–110 | 20 |
| VAT, export arrangements, bill savings and financial evaluation | UK-HB-111–118 | 8 |
| End-of-life, maintenance, warranty claims, replacement parts and accessories | UK-HB-119–130 | 12 |
| **Total** | **UK-HB-001–130** | **130** |

All 130 IDs are assigned exactly once in contiguous, non-overlapping ranges. No IDs are duplicated or omitted.

## Technical, safety and editorial gates

### Capacity and performance
- Separate nominal capacity (kWh), usable capacity, continuous/peak power (kW), charge/discharge limits, round-trip efficiency, depth of discharge and standby consumption. Do not compare a kWh capacity figure with a kW output figure.
- Warranty comparisons must include years, throughput/energy throughput, cycle or capacity-retention conditions, operating temperature, installation/registration requirements and exclusions. Do not reduce warranty quality to headline years alone.
- LFP and other lithium-ion chemistries must be described using exact model documentation. Do not imply one chemistry is universally safest or best without a defined, evidence-backed comparison.
- Battery management, thermal controls, enclosure/IP ratings and temperature limits require exact product manuals and installation conditions. Do not make blanket indoor/outdoor or fire-resistance claims.
- “Expandable” requires proof of supported module generation, maximum stack/tower size, firmware/inverter compatibility and whether the added module can be mixed with an older battery.

### Household, solar and tariff fit
- Size from interval consumption, solar generation/export, import/export tariff, desired backup loads, inverter power, usable capacity and expected cycling. Property bedroom count is not a valid standalone sizing method.
- A battery can be used without solar on some systems, but grid-charging capability and permitted operating modes must be verified for the exact inverter, tariff and supplier arrangement.
- Tariff compatibility is not established by a generic app or “smart” label. Verify supported supplier APIs, half-hourly meter requirements, control mode, import/export restrictions and whether automation is genuinely available in the UK.
- Model savings with explicit assumptions and dated unit rates/standing charges/export rates. Do not promise a bill reduction or payback period; show sensitivity to tariff changes, round-trip losses, degradation, finance, installation cost and usage patterns.
- EV charging and heat-pump integration need load and inverter power checks. A battery's kWh capacity alone does not prove it can supply a high-power appliance or whole-home load.

### Backup and inverter compatibility
- Distinguish grid-connected self-consumption from backup/EPS operation. Backup during an outage requires compatible islanding/changeover equipment, correct circuits, protection and commissioning; a battery alone does not guarantee power during a grid outage.
- “Whole-house backup” must be supported by continuous/peak output, phase design, surge handling, essential-load assessment and the exact installation topology.
- Inverter brand compatibility requires an approved model list, communication protocol, firmware, voltage window and battery-management interface. Do not infer compatibility from brand names or generic CAN/RS485 claims.
- Single-phase and three-phase systems, export limits and inverter power are separate design constraints. Do not recommend a system without checking the property's supply and DNO connection conditions.
- Black-start, generator input and off-grid capability are specialist functions. Verify the exact system diagram and operating limits; do not suggest improvised generator or island-mode wiring.

### Installation, fire safety and grid connection
- Battery installation is fixed electrical work. Do not provide DIY wiring, consumer-unit modification, isolator selection or commissioning instructions. Require a suitably qualified and experienced installer and exact manufacturer instructions.
- Siting must follow current standards, manufacturer clearances, structural loading, access, temperature, ventilation and fire-safety requirements. Loft, garage, utility-room and external-wall suitability cannot be generalised.
- Treat PAS 63100, MCS MIS 3012, current IET Code of Practice and BS 7671 as standards to verify in their latest applicable editions at publication. Never copy old standard editions or imply a standard alone proves an individual installation is safe.
- DNO notification/approval is not optional. The installer must determine the applicable G98/G99 route, aggregate generation/storage capacity, export limitation (where relevant), type-test evidence and any prior approval requirement. Island-mode/backup designs can affect the application route.
- Owners should receive the relevant installation, electrical, commissioning, certification and DNO records. Explain what documents to request without claiming every system follows an identical certification path.
- “MCS certified installer near me” is local service intent. Do not invent local installer listings, quotes or availability. Explain how to check current certification and compare written scopes.

### Financial, export and regulatory claims
- Smart Export Guarantee (SEG) is an export-payment arrangement, not a guaranteed saving on stored electricity. Eligibility and export rates depend on the generation/installation, metering, supplier and current scheme rules. Recheck Ofgem and supplier requirements before publication.
- Do not claim a battery is automatically SEG-eligible by itself or that every tariff can export stored grid electricity for payment.
- VAT 2027 queries require current HMRC/GOV.UK verification and clear distinction between supply-only, installation and mixed works. Do not provide tax advice or reuse expired rates.
- Savings and payback calculators must show inputs, assumptions and date; they are estimates, not a guarantee or personalised financial recommendation.

### Product and affiliate suitability
- The phrases include high-value fixed systems, installer services and regulated electrical work; these are not automatically Amazon retail product opportunities.
- “Supply only” does not mean a system is suitable for homeowner installation. Do not encourage unqualified installation.
- Replacement modules, gateways, inverter parts, isolators, cable kits, mounting brackets and cabinets require exact model compatibility and safety documentation. Do not create generic “fits most systems” recommendations.
- No ASINs, Amazon direct links, prices, ratings, review counts, stock claims, product records or affiliate destinations were added.

## Official references to recheck before any page draft/publication
- GOV.UK — energy device registration and DNO notification/approval process: https://www.gov.uk/government/publications/register-energy-devices-in-homes-or-small-businesses-guidance-for-device-owners-and-installation-contractors/register-energy-devices-in-homes-or-small-businesses-guidance-for-device-owners-and-installation-contractors
- GOV.UK — domestic battery safety and standards context: https://www.gov.uk/government/calls-for-evidence/assessing-the-case-for-community-batteries/assessing-the-case-for-community-batteries-call-for-evidence-accessible-webpage
- MCS — Battery Standard (MIS 3012): https://mcscertified.com/wp-content/uploads/2021/11/MIS-3012_Battery-Storage-Systems-V1.0.pdf
- Energy Networks Association / DNO connection guide (March 2026 copy): https://www.enwl.co.uk/globalassets/get-connected/apply-for-a-new-connection/generation/micro-generation/ena-g98--g99-connection-guide.pdf
- Historic England — electrical energy storage systems and historic buildings: https://historicengland.org.uk/advice/technical-advice/building-services-engineering/electrical-energy-storage-systems
- Ofgem — Smart Export Guarantee guidance and current supplier requirements: https://www.ofgem.gov.uk/environmental-and-social-schemes/smart-export-guarantee-seg

## State and non-actions
Routing documentation only. It does not approve a new guide, product family or publication candidate. No phrase coverage overlay/status, catalogue, page content, slug, product record, image, ASIN, price, rating, stock, affiliate destination or publication state was changed. No build, QA, preview, deployment, Cloudflare, DNS, Search Console, production/main or research-branch operation occurred.

## Next
Refresh the page-branch head, workstream, handoff and source-family register. Continue with the next untouched UK-first source family only after confirming its exact CSV and catalogue fit. Keep full-site launch readiness moving in parallel; routing is not content coverage or QA.
