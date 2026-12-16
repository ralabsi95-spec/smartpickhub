# Phrase-family to catalogue reconciliation — first pass
**Date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Verified checkpoint commit before this note:** `6e27ce3204424d9a237d034eef289c11b37b7f47`

## Purpose and scope

Reconcile the two current family registers against the actual guide catalogue before creating more pages or claiming phrase coverage. This is a conservative, catalogue-level routing pass. It does not mark any phrase as content-covered, QA-passed, editorially approved or published.

Source inputs:
- `docs/NEW_CATEGORY_CANDIDATE_CLUSTER_REGISTER_2026-12-16.csv` — 67 provisional clusters / 3,092 phrases.
- `docs/UNMAPPED_PHRASE_SOURCE_FAMILY_REGISTER_2026-12-16.csv` — 79 source families / 3,213 phrases.
- `docs/EXISTING_DRAFT_CLUSTER_ALIGNMENT_2026-12-16.csv` and `docs/EXISTING_DRAFT_PHRASE_ALIGNMENT_2026-12-16.md`.
- `src/data/products.json` — live branch catalogue.

## Catalogue baseline verified

The catalogue contains **37 guides / 146 product records**:
- **25** guides have `publicationStatus=published` and `editorialStatus=Approved for publication`.
- **12** guides remain Draft, containing **46** product records.
- The 25 approved guides are protected; this pass does not rewrite them.
- The 12 draft guides must be completed and validated before release; draft status is unchanged.

The current catalogue's policy is UK-first, with US support only where product, electrical, compatibility and marketplace facts can be established. Do not copy UK models, links or specifications into US coverage by assumption.

## Confirmed reuse candidates — existing drafts

The existing draft alignment identifies ten UK draft families matching 464 provisional-cluster phrases:

| Existing UK draft | Matched phrases |
|---|---:|
| Portable air conditioners | 190 |
| Dehumidifiers | 40 |
| Heated clothes airers | 40 |
| Car battery chargers | 30 |
| Cabin luggage | 30 |
| Travel backpacks | 30 |
| Portable tyre inflators | 29 |
| Garment steamers | 27 |
| Electric shavers | 26 |
| Sewing machines | 22 |
| **Total** | **464** |

The 79-family register also identifies:
- UK water flossers: **29** phrases — route into the existing UK Water Flossers draft after phrase-level section mapping.
- UK food dehydrators: **30** phrases — route into the existing UK Food Dehydrators draft after phrase-level section mapping.
- US water flossers: **29** phrases — no US guide exists; make a separate US product/evidence decision.
- US food dehydrators: **30** phrases — no US guide exists; make a separate US product/evidence decision.

Therefore, **523 UK phrases** have a defensible existing-draft reuse destination at family level (464 + 29 + 30). The 59 US water-flosser/dehydrator phrases are not covered by the UK drafts and remain market-specific decisions. Family-level matches are not yet verified against the exact content sections, product models, affiliate destinations or QA.

## Strong direct matches to approved guides

These are the only clear category-level matches from the two current family registers based on the approved guide titles, summaries and buying checklists inspected in this pass:

| Approved guide | Market families | Phrases | Treatment |
|---|---|---:|---|
| Air Fryers US & UK | UK and US air fryers | 80 | Reuse the existing guide; map each phrase to a relevant capacity, basket, cooking-mode or use-case section. |
| Electric Toothbrushes US & UK | UK and US electric toothbrushes | 60 | Reuse the existing guide; map to brush-head, pressure-feedback, mode and regional model sections. |
| Robot Vacuum and Mop Combos | UK and US robot vacuums | 60 | Reuse only where the phrase is genuinely about robot vacuum purchase decisions; map mop/robot variants carefully. |
| **Total** | | **200** | Candidate reuse only; exact section/content audit remains required. |

Do not force the following into superficially related approved guides:
- Indoor air-quality monitors are not air purifiers.
- Whole-home MVHR/ERV ventilation is not an air-purifier buying task.
- Desktop UPS systems are not portable power banks or compact power stations.
- Label printers and document scanners are not automatically covered by home/office printer comparisons.
- Steam irons and steam-generator irons are not garment steamers.
- Portable camping/car fridges are not automatically covered by domestic fridge-freezer content.
- Garage-door controllers, water-leak detectors, smart lighting and smart plugs are not security-camera products.
- USB microphones are not webcam products; portable monitors are not 27-inch 4K desktop monitors.
- 2.5GbE switches are not automatically covered by Wi-Fi mesh routers or NAS guides.

## New-guide or separate market-family decisions

The remaining groups must be assessed as genuine buyer tasks, not automatically converted one-to-one into pages. High-priority candidates for market-specific page decisions include:
- UK/US residential water heaters; sump pumps and backup systems; washing machines and washer-dryers; domestic refrigeration; standby generators; EV chargers; water filtration and water softeners.
- UK/US solar PV, home battery storage, air-source heat pumps and domestic ventilation.
- UK/US portable fridges; UK/US UPS systems; UK/US water flossers and food dehydrators (US market decisions only).
- UK/US dishwashers, microwaves, ovens/hobs/cooktops and cooker/range hoods.
- UK/US lawn mowers, robotic lawn mowers, pressure washers, garden tillers, sprayers, chainsaws and other garden equipment.
- UK/US baby monitors, pet feeders/fountains, bidet seats, ice makers, treadmills and electric bikes.
- UK/US label printers, document scanners, window-cleaning robots, indoor air-quality monitors, home weather stations, vacuum sealers and electric kettles.

This list is a triage queue, not an approval to create every listed guide. Some smaller clusters may belong in a well-supported guide section or FAQ; others may be too narrow, poorly evidenced or unsuitable for affiliate retail coverage. Combine only where the buyer task and regional product facts genuinely align.

## Release and accounting safeguards

- The 67 + 79 family groups account for **6,305 phrases** (3,092 + 3,213). The separate baseline also contains 1,937 existing-guide suggestions and 634 adjacent-intent rows; do not double-count these groups.
- The overall current phrase inventory remains **8,876 / 12,527**, with **3,651** not yet collected. The family registers do not represent the full inventory and do not mean all 8,876 are routed.
- No phrase is marked content-covered or QA-passed by this first pass.
- No page content, product data, publication status, route, template, research inventory, production/main, Cloudflare, DNS, build, CI or deployment was changed by this reconciliation.
- Do not re-import products, invent ASINs/direct URLs/prices/ratings/stock, or claim hands-on testing.
- Preserve the 25 approved guides and all existing phrase/source provenance.
- Keep the research and page-launch branches separate.

## Exact next actions

1. Build a row-level route overlay for the 8,876-phrase baseline. For every phrase, record a canonical guide/section/FAQ/comparison destination or a reasoned new-guide/review disposition; preserve source ID, market and original phrase.
2. Reconcile the 523 UK draft-reuse phrases and 200 clear approved-guide reuse candidates against the actual page sections. Only then can any phrase be marked content-covered.
3. Recheck the 1,937 existing-guide suggestions and 634 adjacent-intent recommendations against the same canonical guide map; correct false routes rather than retaining historical slugs.
4. Resolve the remaining 3,092 + 3,213 family groups, prioritising UK-first pages and genuinely distinct buyer tasks. Do not generate thin pages or equate one family with one URL.
5. Complete the 12 draft guides, verify all 46 draft product records and their marketplace destinations, then inspect missing static/support pages and the full release dependency inventory.
6. Run the release-wide QA pipeline only after content and scope are stable. Keep all unapproved/incomplete pages out of production output. Deployment to `https://smartpickhub.pages.dev/` remains gated by successful QA and confirmation of deployment mechanism, preview protection and rollback.

## Session result

This is a documentation-only first-pass reconciliation. It identifies defensible reuse targets and prevents obvious category conflation; it does not claim that the 8,876 phrases have been integrated into finished pages. No production or external settings were changed.
