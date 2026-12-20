# UK Dehumidifiers — 100-phrase routing to existing draft (20 December 2026)

## Source and integrity
- Exact source: `research/BUYER_INTENT_UK_DEHUMIDIFIERS_BATCH_01.csv`
- Source blob SHA: `9a4dbf9f6170b284997802496b735dff8faee8bc`
- 100 UK data rows; programmatic CSV parse confirms 100 unique IDs UK-DH-001 through UK-DH-100.
- Source-family register baseline listed 100 unique phrases as `ROUTING_REQUIRED`.
- Existing draft cluster alignment already records a separate 40-phrase UK dehumidifier family matching `dehumidifiers-uk-buying-guide`. Reuse that prior decision; do not redo its work or conflate its 40 rows with this exact 100-row source batch.
- Catalogue contains the existing draft `dehumidifiers-uk-buying-guide` with five products and six substantive decision sections. No new guide is proposed.

## Canonical destination and decision
**Canonical existing guide:** `dehumidifiers-uk-buying-guide`  
**Title:** Best Dehumidifiers UK: Practical Buying Guide for Damp, Condensation and Laundry  
**Disposition:** route this 100-phrase family to the existing draft, not a new page.

This is an alignment decision only. The existing broad guide received a documented **HOLD** for release consideration on 16 December 2026 because the broad UK SERP is strongly served by established reviewers. Preserve the guide's Draft state and the HOLD. Phrase routing does not reverse the editorial decision or make the page publishable.

## One-to-one phrase allocation

| Existing guide section / content destination | Phrase IDs | Count |
|---|---|---:|
| Compressor vs desiccant; room temperature and cold-space suitability | UK-DH-001–020 | 20 |
| Indoor laundry, drying modes and dedicated drying rooms | UK-DH-021–030 | 10 |
| Extraction capacity, tank size, handling and physical fit | UK-DH-031–040 | 10 |
| Humidistat, display, automation, app, timer, noise and safety controls | UK-DH-041–050 | 10 |
| Continuous drainage, tanks, hoses and condensate pumps | UK-DH-051–060 | 10 |
| Damp basements, garages, conservatories, caravans, boats and other rooms | UK-DH-061–070 | 10 |
| HEPA, dust, carbon and combined air-filtration features | UK-DH-071–080 | 10 |
| Repair parts, maintenance, efficiency, running cost and final selection | UK-DH-081–100 | 20 |
| **Total** | **UK-DH-001–100** | **100** |

All 100 source IDs are allocated once with no overlap or omissions. This is a route-to-existing-content register; it does not claim that every phrase is already present verbatim in the current page.

## Existing content fit and specific gaps to preserve
- The draft already explains compressor vs desiccant selection, extraction under matching temperature/RH conditions, wattage and running-cost calculation, tank/hose/filter/noise checks, room/moisture-source matching and exact-model replacement-part compatibility.
- The five existing product records cover MeacoDry Arete Two 12L, 20L and 25L, Meaco DD8L Pro and EcoAir DD1 Simple MK3. Do not import or duplicate products.
- The 100 phrases expose useful subtopics for future editorial alignment: cold conservatories/garages, indoor drying rooms, continuous-drain pumps, automatic restart/child lock, filter-plus-dehumidifier combinations and specific replacement parts.
- The guide already warns that dehumidifiers do not repair leaks or building defects; preserve this distinction. Do not suggest using a dehumidifier as a substitute for resolving the underlying moisture source.
- Spare parts such as compressors, fan motors, control boards, sensors and power cables are model-specific service components. Do not imply homeowner replacement or generic cross-model fit. Keep electrical and sealed refrigeration repairs with qualified service personnel.
- Filter claims require exact model evidence. A dust filter, washable pre-filter, HEPA filter and activated-carbon filter are not interchangeable.
- No additional product card, ASIN, price, rating, stock, Amazon direct URL or affiliate link is warranted by phrase routing.

## Release status and non-actions
- Existing guide remains `publicationStatus: draft`; editorial HOLD remains in force.
- This routing does not satisfy query-level SERP differentiation, final Amazon destination checks, exact retailer/bundle rechecks, technical QA, image provenance, accessibility, or owner approval.
- No catalogue/product/page content, slug, phrase coverage overlay, image, affiliate destination or publication status changed.
- No build, QA, preview, deployment, Cloudflare, DNS, Search Console, production/main or research-branch operation occurred.

## Next
Continue with the next untouched UK-first family only after refreshing the family register and confirming its exact CSV. Keep full-site launch blockers moving; do not reopen the completed dehumidifier model/spec work or the 16 December broad-SERP HOLD.
