# Buyer-intent research continuation — 10 December 2026 (checkpoint 02)

## Ownership and guardrails
- Repository: `ralabsi95-spec/smartpickhub`.
- Work only on `research/buyer-intent-1000-batch-01`.
- This track owns phrase gap research, UK/US evidence, semantic/SERP QA and research handoff notes.
- The parallel chat owns page construction. Do not create/edit product pages, publish, deploy, or modify main/production, Cloudflare, DNS, noindex, CI/CD, PRs, merges or site settings.
- Do not promote any candidate phrase to page-ready or canonical-ready before its required gates. Do not edit the canonical inventory without owner approval.
- Before each write, verify current branch HEAD and fetch the target file's current blob SHA. After writing, fetch the file and branch again.

## Verified inventory baseline (unchanged)
- Source census: 7,890 rows / 7,883 exact-normalized unique.
- UK source uniques: 3,538; US source uniques: 4,345.
- Canonical inventory: 1,000 unique.
- Exact-normalized source/canonical overlap: 7.
- Combined: **8,876 / 12,527 (70.87%)**, remaining **3,651**.
- Normalize raw phrase fields on both layers using Unicode NFKC, lowercase, curly apostrophe normalization, ampersand to “and”, punctuation/non-alphanumeric separators to spaces, and collapsed whitespace. Do not mix precomputed normalized keys with raw phrases.
- Do not conflate seven cross-layer overlaps with duplicate rows or historical duplicate-decision records.

## Existing 260-candidate QA state
- Portable Fridges: 200 candidates (100 UK / 100 US).
- Label Printers: 60 candidates (30 UK / 30 US).
- Unified decision register: 260 rows = 22 provisional KEEP / 235 MERGE / 3 REJECT.
- All 260 `final_serp_qa` values remain PENDING. The dispositions are preliminary semantic/cluster suggestions, not final approvals.
- Probe ledger: 34 evidence rows / 30 unique source IDs; repeated IDs are supplemental chronology, not extra candidates.
- No Amazon UK/US product-fit or ASIN validation has been completed.
- No candidate has been promoted to canonical or page-ready.

## Work added in this checkpoint
Two supplemental evidence notes were committed and fetched back successfully:
1. `research/BUYER_INTENT_EXACT_SERP_EVIDENCE_PASS_2026-12-10_05.md` — twelve localized exact-query searches:
   - UK electric camping fridge vs portable camping fridge vs compressor coolbox.
   - US electric camping fridge vs portable car refrigerator vs compressor electric cooler.
   - UK/US retail price-tag label printers, small-business product-label printers and waterproof product-label printers.
   - Directional observations: UK electric-camping fridge overlaps core camping-fridge guide family; explicit compressor query has a more hardware-specific family. US electric/camping/car/compressor sets overlap on the same portable cooling hardware, so avoid creating pages based only on wording.
   - Retail price-tag intent is visible in both markets but device mix differs. Small-business product-label and waterproof queries are broad/mixed or B2B; waterproof is a durability/media attribute across printer technologies.
2. `research/BUYER_INTENT_EXACT_SERP_EVIDENCE_PASS_2026-12-10_06.md` — eight localized exact-query searches:
   - UK/US truck-cab/semi-truck portable refrigerators.
   - US fishing-trip portable refrigerator.
   - UK 4x6 thermal shipping printer.
   - UK/US barcode label printers for small business.
   - UK/US address-label printers for home office.
   - Directional observations: truck-specific buying intent exists while the underlying device class remains portable 12V fridge; fishing intent has a dedicated editorial angle but overlaps camping/boat use; 4x6 shipping is a coherent hardware/task cluster; barcode is narrower than general small-business label printing; UK address-label query is contaminated by label stock/media rather than printer hardware, while US is more printer-oriented.
   - The pass-06 next-probe note was corrected: UK-PF-021 was already searched in pass 02; US-LP-022 was already searched in pass 05. Do not repeat those searches.

## Evidence limitations
All new captures are provider-returned localized web-search result sets. They are not certified Google organic top-10 exports, not Search Console evidence, and not stable rankings. They are useful for directional intent/result-family comparisons only. Do not claim that 14 additional exact queries close the 260-candidate SERP audit.

## Latest verified branch state
- Branch HEAD after pass 06 correction: `a72d20b5473c869d623c6d102d780d7ca0a10a02`.
- Pass 06 file blob after correction: `860c89d26ae50e00fc32a97a8cfd9717e09bf388`.
- Prior pass 05 file was created and fetched back; pass 06 file was created, corrected and fetched back. Do not rely on the stale pre-write head `013c4881...` or intermediate commit SHAs.

## Exact next route
1. Re-fetch current branch HEAD before any write.
2. Reconcile candidate IDs in the provisional register against the crosswalk and evidence passes. In particular, ensure the UK-PF-021 dual-zone capture from pass 02 is mapped to its register ID, and US-LP-022 retail price-tag capture from pass 05 is mapped correctly. Do not repeat either exact query.
3. Continue the remaining high-risk sibling comparisons: UK-LP-016 address labels vs UK office-label/shipping siblings; UK/US barcode vs 4x6 shipping and broad small-business label queries; and UK/US truck/fishing fridge candidates vs their exact core representative sets.
4. Where evidence is inconclusive, add a separate recommendation note; do not change register status or `final_serp_qa` based on weak evidence.
5. Only after phrase-level SERP adjudication of the 260 rows, begin Amazon UK/US product-fit research. Verify exact product identity and ASIN only from reliable product pages; do not invent ASINs, prices or ratings.
6. Prepare a canonical-ready proposal for owner review; do not edit canonical inventory without approval.
7. Only after the current candidate gates are closed, inspect the full two-layer inventory for genuine gaps and prepare the next 200-candidate batch (100 UK + 100 US).

## Session closure
- Reviewed: current handoff, continuation note, 260-row decision register, 34-row probe ledger, evidence passes 02/03/04 and current branch listing.
- Completed: 20 new exact-query searches documented across passes 05/06; pass 06 cross-reference correction committed and verified.
- Not completed: final SERP adjudication, Amazon product-fit/ASIN gate, canonical promotion, next 200 batch, page creation or publishing.
- New decisions: none. All existing candidate decisions remain provisional/PENDING.


## Additional work — evidence pass 07 (10 December 2026)
- Added `research/BUYER_INTENT_EXACT_SERP_EVIDENCE_PASS_2026-12-10_07.md` and fetched it back successfully.
- Eight localized exact-query searches compared UK/US office/address vs postage/shipping, and UK/US thermal-transfer barcode queries.
- Directional outcome: cleaner address-printer queries show dedicated desktop hardware while home-office phrasing is broad; postage queries overlap 4x6 shipping but also include smaller address/postage devices; thermal-transfer barcode results are professional hardware across desktop/industrial duty, a meaningful technology filter but not automatically a separate page.
- Existing provisional KEEP decisions for UK-LP-016 / US-LP-016 and UK-LP-013 / US-LP-013 were not changed. No `final_serp_qa` values changed.
- Evidence remains provider-returned search results, not verified Google organic top-10 exports.
- Pass 07 branch HEAD after file verification: `7b473b5df112c764b914f000f370ee94c53b1c2c`.

## Next checkpoint route
1. Re-fetch branch HEAD before further writes.
2. Reconcile all 22 KEEP IDs against the full decision register, crosswalk and evidence passes 02–07; avoid repeating exact queries already captured.
3. Continue targeted MERGE-boundary comparisons, prioritizing printer workload/technology splits (desktop vs industrial thermal transfer), retail price-tag vs barcode/shelf-label hardware, and portable-fridge vehicle/truck/fishing/boat vs core.
4. Keep provisional and final QA separate. Do not edit the register until the evidence is sufficiently comparative and candidate-level mapping is unambiguous.
5. Once all 260 phrase-level SERP gates are closed, begin Amazon UK/US product-fit and exact ASIN validation; then prepare a canonical-ready proposal for owner approval.


## Additional work — boundary comparison pass 08 (10 December 2026)
- Added and fetched back `research/BUYER_INTENT_BOUNDARY_COMPARISON_PASS_2026-12-10_08.md`.
- Six localized comparative probes covered: UK/US desktop vs industrial thermal-transfer barcode printing; UK/US retail price-tag printing vs barcode/shelf-label workflows; UK truck-cab vs camping fridge use; and US fishing vs portable car-fridge use.
- Directional result: desktop vs industrial thermal transfer is a real workload/hardware boundary (width, duty cycle, capacity and environment); retail price-tag language spans powered label printers and manual price guns, while electronic shelf-label systems need separate clarification; truck and fishing are recognizable use-case lenses but largely share portable 12V fridge hardware.
- Candidate IDs requiring future phrase-level comparison are listed in pass 08. This was a comparative query pass, not six candidate-level final SERP adjudications.
- No decision-register row or `final_serp_qa` value changed. All 260 candidates remain provisional/PENDING; no Amazon product-fit/ASIN validation, canonical promotion, page creation or publishing was performed.
- Inventory arithmetic remains the last verified baseline: 8,876 / 12,527 (70.87%), 3,651 remaining. No source census or canonical file was changed.
- Pass 08 evidence file blob: `2929e3c404bea5def4f516d6e48c58bc443824ef`.
- Branch HEAD immediately before continuation update: `c47970d4327c2612758932e13de5e993c4ee10de`.

- Pass 08 mapping correction: `UK-LP-022` is provisional MERGE, not KEEP; `US-LP-022` is provisional KEEP. The evidence note was corrected and fetched back. No decision-register values changed.
- Latest verified branch HEAD after pass 08 evidence and mapping correction: `09e63c183f475e6e8ee2538d9c7832cb040c4c68`.


## Additional work — Label Printers exact boundary pass 09 (10 December 2026)
- Added and fetched back `research/BUYER_INTENT_LABEL_PRINTERS_EXACT_BOUNDARY_PASS_2026-12-10_09.md`.
- Four new localized exact queries covered UK/US portable Bluetooth product-label printers (UK-LP-021 / US-LP-021) and UK/US high-volume warehouse label printers (UK-LP-030 / US-LP-030).
- Directional outcome: Bluetooth spans narrow-media tape/portable label makers, compact product-label devices, and some 4x6 shipping devices; it is a connectivity/portability attribute, not a clean standalone hardware class. Existing MERGE decisions retained.
- High-volume warehouse results overlap industrial printer hardware and workload categories; treat warehouse throughput/duty as a segment within industrial printer comparisons. Existing MERGE decisions retained.
- Comparator exact queries for UK/US barcode small-business and industrial thermal-transfer had already been captured in passes 02/03. They were accidentally re-requested during this session but are excluded from pass 09 and not counted as new evidence. Do not repeat them.
- No decision-register rows or `final_serp_qa` values changed. No Amazon fit/ASIN validation, canonical promotion, source census update, page creation or publishing was performed.
- Pass 09 evidence blob: `db5e0cb89387cbc0b6fac0286b065b2552796c98`.
- Branch HEAD before continuation update: `e4e01029e7bb065b36c03514ad97146144503e14`.


## Additional work — KEEP evidence coverage reconciliation (10 December 2026)
- Added and fetched back `research/BUYER_INTENT_KEEP_CANDIDATE_EVIDENCE_COVERAGE_RECONCILIATION_2026-12-10.md`.
- Reconciled all 22 provisional KEEP IDs against the register, 9 Dec probe ledger and evidence passes 02–09. Each of the 22 has at least one candidate-specific exact-query capture in the existing evidence set.
- Important qualification: capture coverage is not final SERP approval. All 260 register rows remain PENDING; result sets are directional provider captures, not certified Google organic top-10 or Search Console evidence.
- The reconciliation identifies unresolved candidate-level boundaries: core/electric/dual-zone/truck/boat/fishing portable fridges; shipping/address-postage; barcode/Bluetooth portable; thermal-transfer/industrial; address-label hardware; colour-roll; and retail price-tag intent.
- No decision-register rows, `final_serp_qa`, canonical inventory or source census changed. No Amazon fit/ASIN validation or page/production work performed.
- Pass 09 and KEEP coverage audit are committed and fetched back. Coverage file blob: `9213e84f25b6d0ecdb9616d44b44edb9cfbaab88`; pass 09 blob: `db5e0cb89387cbc0b6fac0286b065b2552796c98`.
- Branch HEAD before continuation update: `fdc6819d2914a65e0bcd6827d9f376dac0f8c560`.


## Additional work — Portable Fridges dual-zone boundary pass 10 (10 December 2026)
- Added and fetched back `research/BUYER_INTENT_PORTABLE_FRIDGES_DUAL_ZONE_BOUNDARY_PASS_2026-12-10_10.md`.
- Four new exact localized searches covered UK/US single-zone and freezer-compartment siblings (UK-PF-022/023 and US-PF-022/023). Existing dual-zone exact queries UK-PF-021 / US-PF-021 from pass 02 were not repeated.
- Directional result: single-zone is a configuration filter within portable 12V fridges, not a distinct buying-guide class. “Freezer compartment” is ambiguous between switchable fridge/freezer mode and two independently controlled zones; the latter maps more precisely to the dual-zone candidates.
- Existing MERGE dispositions for PF-022/023 in both markets retained. UK-PF-021 / US-PF-021 remain KEEP/PENDING pending exact result-set overlap and product breadth.
- No decision-register rows or `final_serp_qa` values changed. No Amazon product-fit/ASIN work, canonical promotion, inventory edit, page creation or production work performed.
- Pass 10 evidence blob: `ea58e9b5a0d9a7091ac5088c75c2dcbb5edcafde`.
- Branch HEAD before continuation update: `7c56ef3edc2e4571e5a7423776e3ec585693551a`.


## Additional work — KEEP 22 candidate-level overlap adjudication (13 December 2026)

- Verified starting branch HEAD: `8cc9840df3b92f3f64a846eef413c4d9f15cd5bc`; it matched the live research branch before this session's write.
- Re-read the 260-row provisional decision register, SERP crosswalk, 34-row probe ledger, KEEP evidence coverage reconciliation and evidence passes 02–10. No exact phrase search was repeated.
- Added `research/BUYER_INTENT_KEEP_22_CANDIDATE_LEVEL_OVERLAP_ADJUDICATION_2026-12-13.md`, which maps all 22 KEEP candidates to nearest MERGE siblings and states current directional evidence plus the exact unresolved comparison gate for each candidate.
- The matrix confirms that all 22 KEEP candidates have existing exact-query capture coverage, but none has complete final phrase-level SERP overlap adjudication. The provider-returned results are directional and are not certified Google organic top-10 exports or Search Console evidence.
- Consolidated next evidence queue: portable fridge core/electric/dual-zone/truck/boat/fishing boundaries; shipping/address/postage vs barcode; barcode vs portable Bluetooth; thermal-transfer vs industrial/warehouse; address hardware; colour-roll; and US retail price-tag mechanism boundaries.
- No decision-register row or `final_serp_qa` value changed. All 260 candidates remain PENDING. No Amazon UK/US product-fit or exact ASIN validation, canonical promotion, source census/inventory edit, page work, production, Cloudflare, DNS, noindex, CI, PR, merge or deployment action occurred.
- Matrix file blob SHA after fetch-back: `f24f6f99413cd3350679366636bff24b9201ca42`; matrix commit: `3eb6a7b526cd7a10696de47cab489981b7af9bd4`.
- Programme inventory remains at the last verified baseline of 8,876 / 12,527 (70.87%), 3,651 remaining. No new recount was performed.
- Next: close only the evidence gaps in the matrix using existing captures first; do not repeat prior exact queries. Keep SERP final decisions separate from directional evidence. After all 260 SERP gates are closed, begin Amazon product-fit/ASIN validation, then prepare canonical proposal for owner review.


## Additional work — Label Printers address/barcode sibling evidence pass 11 (13 December 2026)

- Added and fetched back `research/BUYER_INTENT_LABEL_PRINTERS_ADDRESS_BARCODE_SIBLING_EVIDENCE_PASS_2026-12-13_11.md`.
- Four new localized provider searches compared UK/US wide-format address-label siblings (UK-LP-018 / US-LP-017) and stock/inventory barcode siblings (UK-LP-012 / US-LP-012) against the relevant KEEP candidates.
- Directional findings: UK wide-format address results include actual Brother/DYMO desktop address devices but also 4×6 shipping/barcode printers; US wide-format results lean more strongly to shipping and large-label workflows. Stock/inventory barcode results in both markets overlap the small-business barcode family and shared desktop/industrial hardware; treat stock/inventory as a task segment unless stronger distinct result-family evidence appears.
- These are provider-returned localized search results, not certified Google organic top-10 exports or Search Console data. Provider display positions are not Google rank. No search volume, traffic, CPC, conversion or Amazon availability is inferred.
- No exact KEEP phrase was re-run. Do not repeat the four exact sibling queries captured in pass 11.
- No decision-register row or `final_serp_qa` value changed; all 260 remain PENDING. No Amazon fit/ASIN, canonical promotion, source census, inventory, page, production, Cloudflare, DNS, noindex, CI, PR, merge or deployment work occurred.
- Pass 11 evidence file blob after fetch-back: `40110a4fb0b2159bec7147dace18836c70d2b8e5`; commit: `bf3267924468e2deb0119f5778a84426b8c6102d`.
- Next: continue with genuinely missing portable-fridge and colour-roll/retail-price-tag comparisons from the 13 December KEEP matrix. Reuse all prior captures and do not repeat exact queries in passes 02–11.


## Additional work — Portable Fridges + retail price-tag mechanism pass 12 (13 December 2026)

- Added and fetched back `research/BUYER_INTENT_PORTABLE_FRIDGES_RETAIL_PRICE_TAG_MECHANISM_PASS_2026-12-13_12.md`.
- Four new localized provider searches compared UK campervan sibling UK-PF-008 with truck/camping intent; US RV sibling US-PF-009 with semi-truck/portable intent; UK electronic shelf-label systems; and US manual retail price guns.
- Directional findings: campervan/RV searches return dedicated audience-specific guides but share portable 12V compressor products with camping, truck and overlanding. Exclude installed RV refrigerators from portable-only product comparisons. Electronic shelf labels are digital display/infrastructure systems, not paper-label printers; manual price guns are mechanical/ink-stamp tools, not powered label printers. These mechanisms should be excluded from the powered printer product set while retained as query-contamination evidence for US-LP-022.
- Results are provider-returned localized search sets, not certified Google organic top-10 exports or Search Console data. Provider positions are not Google rank; no demand, volume, CPC, traffic, conversion or Amazon availability is inferred.
- No prior exact KEEP query was repeated. Do not repeat the four exact queries in pass 12.
- No decision-register row or `final_serp_qa` value changed; all 260 remain PENDING. No Amazon product-fit/ASIN, canonical promotion, source census, inventory, page, production, Cloudflare, DNS, noindex, CI, PR, merge or deployment work occurred.
- Pass 12 evidence blob after fetch-back: `523e23ffebb130418f82e2dc5d0863ab1c40f39e`; commit: `293f92c598d81a6293672aad64437805e77c38c8`.
- Next: focus on unresolved colour-roll boundaries and isolate US-LP-022 powered printer intent from adjacent mechanisms; reuse all prior captures and do not repeat exact queries in passes 02–12.


## Matrix maintenance — pass 11/12 evidence integrated (13 December 2026)

- Updated `research/BUYER_INTENT_KEEP_22_CANDIDATE_LEVEL_OVERLAP_ADJUDICATION_2026-12-13.md` with pass 11/12 evidence deltas and revised gate notes.
- Matrix blob SHA after update: `89679bd03fb1dafe4af9db7cd86b62c568decd5c`; matrix update commit: `af2f135b79ebe64de8472ce39c968341e2bfb305`.
- Eight new localized sibling/mechanism searches have now been documented across passes 11 and 12. Do not repeat them.
- No final adjudication was assigned. All 260 `final_serp_qa` remain PENDING; no register changes, Amazon fit/ASIN, canonical promotion, inventory recount or page/production work.


## Additional work — Colour-roll and retail price-tag boundary pass 13 (13 December 2026)

- Added and fetched back `research/BUYER_INTENT_COLOUR_ROLL_AND_RETAIL_PRICE_TAG_BOUNDARY_PASS_2026-12-13_13.md`.
- Five new localized provider searches: roll-fed colour label printers UK/US; digital colour product-packaging label printers UK/US; electronic-paper price-tag printer US.
- Colour-roll evidence in both markets returns coherent roll-fed digital colour hardware (Epson ColorWorks, Primera, Afinia, DTM, Formax, Colordyne, etc.), distinct from monochrome 4×6 shipping/barcode. Food, bottle and packaging appear as applications across the same family; LP-026/027/028 do not yet justify separate architecture/page clusters.
- US price-tag mechanism comparator mixes physical Edikio/card-tag printers and compact thermal printers with e-paper ESL infrastructure and manual guns. Exclude ESL and manual guns from powered physical paper/card tag printers; US-LP-022 exact candidate mechanism dominance remains unresolved.
- Matrix updated with pass 13: `research/BUYER_INTENT_KEEP_22_CANDIDATE_LEVEL_OVERLAP_ADJUDICATION_2026-12-13.md`, blob SHA `8cbd59bfa3c49c865d24e94d1e145a2233bdce80`; matrix update commit `49378419e1a97d645fddda27f506bd107c319102`.
- Pass 13 evidence blob SHA `b0ff1bfdc7e27193f3af7a3ebfbecb52927d33c9`; evidence commit `5d2a8298ab8c01c8f94d2a8c885e5ab49e302bee`.
- Do not repeat the five exact queries in pass 13.
- No register dispositions or `final_serp_qa` values changed; all 260 remain PENDING. No Amazon fit/ASIN, canonical promotion, inventory recount, page or production work.


## Additional work — portable-fridge and retail price-tag pass 14 (15 December 2026)

- Added and fetched back `research/BUYER_INTENT_PORTABLE_FRIDGES_RETAIL_PRICE_TAG_BOUNDARY_PASS_2026-12-15_14.md`; blob SHA `2a0fa7679e8db131e7e3ba2f3a8aa89e6ffd75e9`; evidence commit `24125d7601748f0919a1aa58b534e39ff6eb00b7`.
- Seven new localized comparisons captured: UK thermoelectric vs compressor electric cooling; UK/US independent dual-zone portable product breadth; US portable vs built-in boat refrigeration; US powered physical price-tag printers; UK/US truck sleeper-cab portable vs fitted fridge results.
- UK electric cooling evidence shows thermoelectric coolboxes and compressor portable fridges are different mechanisms. UK-PF-007 must not be auto-merged into a compressor-only guide; exact candidate gate remains PENDING.
- UK/US dual-zone product breadth is supported by multiple brands and capacities; this does not alone prove exact SERP separation from generic portable-fridge guides. UK-PF-021 / US-PF-021 remain PENDING.
- US marine results mix removable portable units and installed galley/drawer refrigerators. US-PF-018 remains PENDING; portable-only scope excludes installed systems.
- UK/US truck sleeper-cab results mix portable chests, truck-specific fitted/under-bunk appliances and different cooling mechanisms. UK-PF-017 / US-PF-017 remain PENDING; exclude fitted units from portable-only shortlist.
- US powered retail price-tag evidence includes Edikio card/PVC printers, HPRT, Brother thermal and VERSAtag. Exclude e-paper ESL and manual guns. US-LP-022 exact phrase dominance remains unresolved.
- Matrix integrated pass 14: `research/BUYER_INTENT_KEEP_22_CANDIDATE_LEVEL_OVERLAP_ADJUDICATION_2026-12-13.md`, blob SHA `07a7b8ae141473a0fcb55430646b4a32aa9c0b51`; matrix update commit `edb62037672c7843803f6397df6148b03f783d95`.
- Do not repeat the seven exact pass-14 queries.
- No register dispositions or `final_serp_qa` values changed; all 260 remain PENDING. No Amazon fit/ASIN, canonical promotion, inventory recount, new 200-phrase batch, page or production work.

 
## Additional work — candidate-vs-core comparison pass 15 (15 December 2026)
 
- Added and fetched back `research/BUYER_INTENT_DUAL_ZONE_AND_PORTABLE_MARINE_CANDIDATE_CORE_COMPARISON_PASS_2026-12-15_15.md`; blob SHA `f8e7ea5db98469e7905986806b298ba21a3a1a52`; evidence commit `69549dd6b9e3bac0b47fd9ec8eadd9883bd35ee2`.
- Three new localized comparison searches (not exact candidate phrase repeats): UK dual-zone vs generic camping-fridge guides; US portable boat fridge vs portable 12V/car-fridge guides; US dual-zone vs general portable 12V guides.
- UK/US dual-zone evidence is mixed: dedicated dual-zone guides coexist with broad camping/12V fridge guides that include dual-zone as a configuration. Product breadth is real, but separate-page SERP separation is not proven. UK-PF-021 / US-PF-021 remain PENDING. Require independently controlled zones; a removable divider alone is insufficient.
- US portable boat evidence includes dedicated portable boat roundups and portable marine testing, but generic 12V content and marine guides mixing portable, drawer and built-in appliances also appear. US-PF-018 remains PENDING; exclude fixed galley/drawer systems from portable-only product fit.
- Updated KEEP overlap matrix with pass 15; matrix update commit `5173b60b0eb3ea38e1bd3d3bce2c2daded65b2e7`.
- Do not repeat the three pass-15 comparison queries. Provider positions are not Google rankings or certified organic top-10 captures.
- All 260 candidate `final_serp_qa` values remain PENDING. No decision register, Amazon fit/ASIN, canonical promotion, inventory recount, new 200-phrase batch, page or production work.
- Next: continue unresolved truck sleeper-cab/fishing use-case boundaries, then label-printer shipping/address/barcode and desktop/industrial overlap. Use existing evidence first and do not repeat exact queries.


## Additional work — truck sleeper-cab and fishing comparison pass 16 (15 December 2026)

- Added `research/BUYER_INTENT_TRUCK_FISHING_USE_CASE_COMPARISON_PASS_2026-12-15_16.md`; blob SHA `3d47a73bfe3bde1bd3492d9006134f3c6cdcb375`; evidence commit `c4f9b7573837745eb517cb588faa847026399263`.
- Integrated the findings into the KEEP 22 overlap matrix; update commit `bd255d63cf3c313f977a7a3960cff53428c9936c`.
- UK/US truck sleeper-cab comparisons show genuine audience needs but repeated general 12V/24V portable compressor products, general camping/overlanding guides and fitted truck appliances. UK-PF-017 / US-PF-017 remain PENDING; exclude fitted/cabinet/under-bunk units from portable-only shortlist.
- US fishing comparison surfaces dedicated bait/catch/drinks editorial roundups, but the same portable fridge hardware recurs in boat and general portable-fridge guides. US-PF-020 remains PENDING; treat fishing as a use-case section unless exact candidate SERP evidence later demonstrates a distinct result family.
- Three comparison searches were new and did not repeat exact candidate phrases or pass-15 queries. Provider ordering is not Google rank or certified organic top-10 evidence.
- All 260 `final_serp_qa` remain PENDING. No register, Amazon fit/ASIN, canonical inventory, inventory recount, new 200-phrase batch, page or production changes.
- Do not repeat the three pass-16 comparison queries.
- Next: move to remaining label-printer comparisons: 4x6 shipping vs address/postage/barcode; small-business barcode vs stock/Bluetooth; thermal-transfer desktop vs industrial/warehouse; exact home-office address. Reuse existing captures first.
