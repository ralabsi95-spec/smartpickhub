# UK Smart Thermostats — 25-phrase section routing (20 December 2026)

## Scope and evidence
- Source: `research/BUYER_INTENT_UK_SMART_THERMOSTAT_COMPATIBILITY_BATCH_35.csv`
- Source blob SHA: `c2d4a10faddda4ffc2a2734a279fda2140c355e3`
- Exact source: 25 rows, UK only, IDs UK-ST-001–025, 25 distinct candidate phrases.
- Exact-source coverage baseline: 25 matching rows; every row is `ROUTING_REQUIRED`.
- These are raw candidates, explicitly not volume-verified and not page-approved. This routing does not validate search volume or approve a page.
- No existing dedicated smart-thermostat guide or product records were found in the current catalogue/workstream review. The prior handoff identifies 50 US smart-thermostat phrases, but that is a separate US family and is not merged into this UK-only route.

## Proposed canonical destination
One substantial UK guide, provisionally titled **Smart Thermostats UK: Boiler, Heating-System and Wiring Compatibility Guide**. Keep it distinct from security cameras, heat pumps, domestic ventilation and generic smart-home hubs. The intent is specialist compatibility and control selection, not a broad smart-home roundup.

| Proposed guide section | Phrase IDs | Count | Coverage intent |
|---|---:|---:|---|
| Boiler types, heating layouts and hot-water control | UK-ST-001–006, UK-ST-012, UK-ST-016–018 | 10 | Combi/system/heat-only/gravity-fed arrangements, existing room controls, wireless receiver and stored hot water |
| S-plan, Y-plan, zoning and valve/wiring-centre integration | UK-ST-003–004, UK-ST-008–009, UK-ST-023, UK-ST-025 | 6 | Multi-zone and valve/receiver wiring compatibility; installer verification required |
| Underfloor heating and specialist heat sources | UK-ST-007, UK-ST-010–011, UK-ST-024 | 4 | Hydronic vs electric UFH, floor probes/load limits, district heating and heat-pump UFH |
| Modulation and proprietary boiler interfaces | UK-ST-002, UK-ST-013–015, UK-ST-022 | 5 | OpenTherm vs proprietary eBUS/EMS; model- and gateway-specific support, including DHW control |
| Existing controls and platform-generation comparison | UK-ST-019–021 | 3 | Honeywell/Drayton replacement compatibility and tado X vs V3+ generation/ecosystem differences |

**Correction to table totals:** the IDs above are allocated once by the detailed mapping below; the first two sections share IDs UK-ST-003/004 in the broad grouping only as cross-reference. Canonical ownership is the detailed mapping below, which is authoritative.

## Canonical one-to-one allocation
- Boiler types and hot-water: UK-ST-001, 005, 006, 012, 016, 017, 018.
- OpenTherm and proprietary modulation: UK-ST-002, 013, 014, 015, 022.
- S-plan/Y-plan, zones and valves: UK-ST-003, 004, 008, 009, 023, 025.
- Underfloor heating and specialist systems: UK-ST-007, 010, 011, 024.
- Existing control replacement and generation comparison: UK-ST-019, 020, 021.

Total: 25/25 IDs allocated exactly once; 0 unallocated; 0 product/parts phrases held.

## Editorial and safety boundaries
- Never infer compatibility from brand alone. Confirm exact boiler model, thermostat generation, receiver/gateway, wiring terminals, protocol and region.
- Distinguish relay on/off control from OpenTherm modulation and proprietary digital buses (eBUS/EMS); do not imply interchangeability.
- S-plan/Y-plan, zone valves, wiring centres and stored hot-water control require system-specific checks. Avoid DIY mains-wiring instructions; direct readers to a qualified heating engineer where wiring or boiler controls are involved.
- Hydronic underfloor heating is not the same as electric underfloor heating. Electric systems require floor-sensor and electrical-load/rating verification; heat-pump UFH needs control-system compatibility.
- District heating and gravity-fed installations are specialist cases; do not recommend a product without evidence for the exact setup.
- tado X and V3+ are distinct product generations/ecosystems; do not imply accessories, bridges or receivers are interchangeable.
- Product recommendations, exact models, prices, ratings, stock and Amazon UK destinations remain out of scope until individually verified. No ASINs or links are inferred.

## State and non-actions
This is a documentation-only routing proposal. It does not change phrase status, coverage overlay, catalogue, page content, slug, product records, images, affiliate links or publication state. It does not approve the proposed guide or change any draft HOLD decision. No build, QA, preview, deployment, Cloudflare, DNS, Search Console, production/main or research-branch action was performed.

## Next action
Continue selecting the next untouched UK-first source family from the current page-branch register and available source CSVs. In parallel, move existing approved page content/release readiness forward without reopening closed QA.