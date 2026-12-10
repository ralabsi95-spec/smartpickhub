# KEEP candidate evidence coverage reconciliation — 10 December 2026

## Purpose and scope
This is a coverage audit of the 22 provisional KEEP rows in the 260-candidate Portable Fridges + Label Printers decision register. It reconciles exact-query captures already recorded in the 9 December probe ledger and evidence passes 02–09. It adds no new search evidence and does not assign final SERP PASS/FAIL.

**Key distinction:** all 22 KEEP rows have at least one candidate-specific exact-query capture in the existing evidence set. That does not mean the final SERP gate is closed. The existing captures are provider-returned directional results, not verified Google organic top-10 exports or Search Console data; exact sibling overlap, hardware purity and Amazon fit remain open.

## Candidate-level evidence coverage

| Candidate | Market | Exact phrase | Existing direct evidence |
|---|---|---|---|
| UK-PF-001 | UK | best portable camping fridge UK | 9 Dec probe ledger; pass 05 core comparison |
| UK-PF-007 | UK | best electric camping fridge UK | pass 05 |
| UK-PF-017 | UK | best portable fridge for truck cab UK | pass 06 |
| UK-PF-021 | UK | best dual zone portable fridge freezer UK | pass 02 |
| US-PF-001 | US | best portable car refrigerator US | 9 Dec probe ledger; pass 04 core representative |
| US-PF-017 | US | best portable refrigerator for semi truck US | pass 06 |
| US-PF-018 | US | best portable refrigerator for boat US | pass 02; pass 04 boat/fishing comparison |
| US-PF-020 | US | best portable refrigerator for fishing trips US | pass 02 and pass 06 |
| US-PF-021 | US | best dual zone portable refrigerator US | pass 02 |
| UK-LP-001 | UK | best 4x6 thermal shipping label printer UK | 9 Dec probe ledger; passes 02, 03 carrier refinement, 06 and 07 |
| UK-LP-011 | UK | best barcode label printer for small business UK | passes 02 and 06 |
| UK-LP-013 | UK | best thermal transfer barcode printer UK | pass 07; pass 08 desktop/industrial boundary comparison |
| UK-LP-016 | UK | best address label printer for home office UK | passes 02, 06 and 07 |
| UK-LP-025 | UK | best colour inkjet label printer for products UK | pass 03; pass 05 broader product-label/waterproof context |
| UK-LP-029 | UK | best industrial thermal transfer label printer UK | pass 03; pass 08 desktop/industrial boundary comparison |
| US-LP-001 | US | best 4x6 thermal shipping label printer US | 9 Dec probe ledger; passes 02 and 03 carrier refinement |
| US-LP-011 | US | best barcode label printer for small business US | passes 02 and 06 |
| US-LP-013 | US | best thermal transfer barcode printer US | pass 07; pass 08 desktop/industrial boundary comparison |
| US-LP-016 | US | best address label printer for home office US | passes 02, 06 and 07 |
| US-LP-022 | US | best price tag label printer for retail US | pass 05; pass 08 retail mechanism boundary comparison |
| US-LP-025 | US | best colour inkjet label printer for products US | pass 03; pass 05 broader product-label/waterproof context |
| US-LP-029 | US | best industrial thermal transfer label printer US | pass 03; pass 08 desktop/industrial boundary comparison |

## Boundary reconciliation — remaining work

### Portable Fridges
- **Core vs electric/coolbox:** UK-PF-001 vs UK-PF-007 and UK-PF-006. Pass 05 indicates broad overlap with the camping-fridge family; explicit compressor wording narrows hardware, but exact result-set overlap is still not measured with a stable SERP export.
- **Core vs dual-zone:** UK-PF-021 and US-PF-021 have dedicated dual-zone results, but broad portable-fridge/overlanding guides also appear. Need a consistent same-surface overlap calculation before deciding whether this is a separate guide or a comparison section.
- **Truck:** UK-PF-017 and US-PF-017 have truck-specific content, but the device class overlaps car/campervan/camping portable compressor refrigerators. Treat as audience lens until stronger separation.
- **Boat/fishing:** US-PF-018 and US-PF-020 show dedicated marine/fishing content mixed with general portable fridges and fixed marine appliances. Keep portable-vs-built-in marine boundary explicit.

### Label Printers
- **Shipping vs address/postage:** UK/US-LP-001 are coherent 4x6 parcel hardware clusters. Address/postage result sets also contain Brother QL/DYMO desktop devices, so do not collapse all postage language into 4x6.
- **Barcode vs Bluetooth portable:** UK/US-LP-011 show dedicated barcode/stock hardware; UK/US-LP-021 Bluetooth candidates (pass 09) span tape, narrow-media, product-label and 4x6 shipping devices. Bluetooth is a feature, not a standalone class; the MERGE decision remains.
- **Thermal transfer vs industrial:** UK/US-LP-013 and UK/US-LP-029 have different technology/workload emphasis. Pass 08 confirms desktop and industrial hardware boundaries but does not establish a separate page for every thermal-transfer phrase. Compare duty cycle, media width, roll capacity and use environment.
- **Address label printers:** UK/US-LP-016 exact phrase with home-office modifier is mixed; cleaner adjacent address-printer queries are more hardware-specific, but overlap with small-format postage/shipping persists.
- **Colour roll:** UK/US-LP-025 and US-LP-025 show dedicated full-colour roll-label hardware and manufacturer/reseller families. Broader small-business/product-label queries are mixed; colour-roll remains a meaningful technology boundary.
- **Retail price tags:** US-LP-022 is KEEP; UK-LP-022 is MERGE. The broad retail phrase mixes powered printers, manual price guns, POS devices and possible shelf-label systems. Keep the UK/US difference; do not assume symmetric disposition.

## Gate status and next sequence
1. Candidate-specific exact-query capture coverage exists for 22/22 KEEP rows.
2. Phrase-level final SERP adjudication is **not** complete. All 260 rows remain PENDING in the decision register.
3. The next work is a candidate-level overlap adjudication table for all 22 KEEP rows against their closest MERGE siblings, using existing captures first and new queries only for genuine evidence gaps. Do not rerun exact queries already present.
4. Do not start Amazon UK/US product-fit or exact ASIN validation until the phrase-level SERP gate for all 260 candidates is closed, per owner-approved workflow.
5. Do not edit the decision register, canonical inventory, source census, page content or production without the applicable approval.

## Files reconciled
- `research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_PROVISIONAL_DECISION_REGISTER_2026-12-09.csv`
- `research/BUYER_INTENT_PORTABLE_FRIDGES_LABEL_PRINTERS_SERP_PROBES_2026-12-09.csv`
- `research/BUYER_INTENT_EXACT_SERP_EVIDENCE_PASS_2026-12-10_02.md`
- `research/BUYER_INTENT_EXACT_SERP_EVIDENCE_PASS_2026-12-10_03.md`
- `research/BUYER_INTENT_REPRESENTATIVE_SERP_COMPARISON_2026-12-10_04.md`
- `research/BUYER_INTENT_EXACT_SERP_EVIDENCE_PASS_2026-12-10_05.md`
- `research/BUYER_INTENT_EXACT_SERP_EVIDENCE_PASS_2026-12-10_06.md`
- `research/BUYER_INTENT_EXACT_SERP_EVIDENCE_PASS_2026-12-10_07.md`
- `research/BUYER_INTENT_BOUNDARY_COMPARISON_PASS_2026-12-10_08.md`
- `research/BUYER_INTENT_LABEL_PRINTERS_EXACT_BOUNDARY_PASS_2026-12-10_09.md`

## Inventory boundary
This reconciliation does not re-count the complete two-layer inventory. The last verified programme baseline remains 8,876 / 12,527 (70.87%), 3,651 remaining. No source/canonical data changed.
