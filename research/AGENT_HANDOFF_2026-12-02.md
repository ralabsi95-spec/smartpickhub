# SmartPickHub — Agent Handoff (1 December 2026)

## Working state

- Repository: `ralabsi95-spec/smartpickhub`
- Active research branch: `research/buyer-intent-1000-batch-01`
- Production branch: `main` — do not modify as part of this research stream.
- Production site: https://smartpickhub.pages.dev/
- Preview must remain isolated/noindex; no preview, production or Cloudflare configuration was changed in this session.
- Production baseline: 25 approved guides / 100 products.
- Research branch baseline supplied in the previous session and carried forward: 32 guide records / 125 product records. The seven additional guide records remain drafts and are not approved for publication.
- US raw phrase inventory: 420 candidate phrases across 14 groups after US Batch 02 (210 new phrases in this batch). Phrase count is not measured demand and is not a page count.
- UK buyer-intent inventory already includes Batch 01 (80 seeds: DH-001..040, HA-001..040) and Batch 02 (120 seeds: NW-001..040, DK-001..040, PS-001..040). Do not regenerate or renumber these IDs.
- US Batch 01 covers seven categories: sewing machines, garment steamers, electric shavers, car battery chargers, portable tire inflators, travel backpacks and carry-on luggage.
- US Batch 02 IDs: US-LK-001..030 Smart Locks; US-LT-001..030 Smart Lighting; US-SP-001..030 Smart Plugs; US-BM-001..030 Baby Monitors; US-PT-001..030 Automatic Pet Feeders; US-PW-001..030 Pressure Washers; US-RM-001..030 Robot Lawn Mowers.

## Work completed in this session

1. Read the current branch ref and project files: `MASTER_PROJECT.md`, `AGENT_HANDOFF.md`, US Batch 02 CSV/Markdown/SERP screen, UK Batch 01/02 research files, `src/data/keyword-clusters.json` and `src/data/products.json`.
2. Confirmed the research branch exists and is named exactly `research/buyer-intent-1000-batch-01`.
3. Added `research/US_BATCH_02_SEMANTIC_CLUSTERING_2026-12-01.md`. It records category-level clustering, overlap rules and hold/qualify/deprioritise decisions. An initial ID-prefix typo was corrected against the canonical US Batch 02 file before handoff.
4. Added `research/US_SMART_HOME_PRIORITY_EVIDENCE_2026-12-01.md`. It records a directional SERP pass and manufacturer/CSA/Thread evidence for smart plugs, smart lighting and smart-lock fit.
5. Added this handoff file.

## Decisions from the latest research

- Do not create generic “best smart plug”, “best smart bulb”, “best smart lock”, “best baby monitor”, “best automatic pet feeder”, “best pressure washer” or “best robot mower” pages solely from phrase counts.
- First continue smart-lock door-fit research, then smart-plug load/Matter/energy compatibility, then smart-lighting Matter/setup/fixture compatibility. These remain research tasks, not approved page assignments.
- Smart plugs: TP-Link Tapo P125M is US Wi-Fi (not Thread), 100–125V, 15A/1,800W max at 120V. Kasa KP125M energy monitoring depends partly on firmware/app support; TP-Link's Aug 2026 note warns not all Matter apps expose energy monitoring consistently. Eve Energy uses Thread and requires a Matter Controller + Thread Border Router hub; US spec 120V, 15A/1,800W max.
- Smart lighting: exact bulb base, voltage and hardware revision must be verified per US SKU. Do not transfer UK/EU E27/230V details into US A19/E26/120V records.
- Smart locks: measure door thickness, backset, bore, existing mechanism and retrofit/full-replacement scope; use exact model installation manuals. Similar fit guides already appear in sampled SERPs, so the opportunity is not yet proven.
- Baby monitors: hold until a distinct underserved task appears; no health, medical, sleep-safety or clinical claims.
- Pet feeders: test dry timed feeders vs microchip/RFID access as separate buyer tasks; wet-food cooling requires its own evidence.
- Pressure washers: deprioritise broad rankings; no performance claims from PSI alone.
- Robot mowers: regulatory/market-sale gate remains model-specific; no broad ban/exemption claim.

## Evidence limitations

- Search sample is directional, not a full top-10 audit.
- Search volume, KD, CPC, traffic and conversion data remain unknown / not collected.
- No paid SEO credits used.
- No ASINs, direct Amazon links, prices, ratings, review counts, current stock assertions, product images, product records or new guide drafts were added by this session.
- No product is approved for Amazon.com or Amazon.co.uk destinations.
- No testing/build/QA was run, consistent with the agreed single consolidated QA pass at the end of the batch.

## Files created / changed in this session

- Created: `research/US_BATCH_02_SEMANTIC_CLUSTERING_2026-12-01.md`
- Created: `research/US_SMART_HOME_PRIORITY_EVIDENCE_2026-12-01.md`
- Created: `research/AGENT_HANDOFF_2026-12-01.md`
- Existing source files were read only; no product catalogue, guide source, application code or production files were changed.

## Canonical documentation warning

The existing `MASTER_PROJECT.md` header still reports an older 19 November 2026 update, and the existing `AGENT_HANDOFF.md` begins with the 30 November UK Batch 02 summary and contains older historical release checkpoints. These files were not rewritten in this session because a safe full-file read/append was not available in the current workflow. This dated handoff is the latest research-session record. The next documentation-maintenance step should reconcile the canonical header/latest dated section with this file while preserving all historical records and using current blob SHAs. Do not copy old pending production/sitemap statements forward as current facts.

## Next action

Continue the smart-lock fit evidence pass with exact US manufacturer manuals and a complete SERP-overlap sample; then proceed to smart-plug and smart-lighting SERPs. Keep the work on this research branch, preserve all IDs, do not create products/pages until a distinct intent and evidence plan survive review, and do not run interim tests.


---

## Continuation update — 1 December 2026 (smart-home SERP/evidence pass)

### Work completed
- Expanded `research/US_SMART_HOME_PRIORITY_EVIDENCE_2026-12-01.md` with exact manufacturer fit specifications for Yale Assure Lock 2, Aqara U100, Schlage Encode BE489, August Wi-Fi Smart Lock and Kwikset Halo/Aura family.
- Added current US SERP overlap evidence for smart locks, smart plugs and smart lighting.
- Re-read the updated GitHub file after saving; the update is committed on the active research branch.
- No source catalogue, product record, guide source, route, image, affiliate link, production configuration or deployment was changed.

### Final category dispositions after this pass
- **Smart Locks:** reject a standalone door-fit-only guide for now. Multiple 2026 fit guides and manufacturer checkers already serve the task. Keep the verified model-fit matrix as a potential section inside a future broader guide only if the broader buying SERP shows a defensible gap.
- **Smart Plugs:** reject a standalone guide from this batch. Current pages cover broad picks, Matter, Thread, energy monitoring and outdoor plugs, including recent November 2026 refreshes. Do not create a generic 15A/1,800W guide; exact appliance load type and manufacturer restrictions matter.
- **Smart Lighting:** reject a standalone generic/Matter setup guide from this batch. Current results already cover bulbs, strips, protocols, certification and hub prerequisites. Revisit only for a proven, narrow fixture/dimmer installation gap.
- **Baby Monitors:** hold pending a clearly underserved device/privacy intent; avoid medical, health, sleep-safety or clinical claims.
- **Automatic Pet Feeders:** next category for semantic/SERP validation; keep dry timed feeders, wet-food refrigerated feeders and microchip/RFID access as separate candidate buyer jobs.
- **Pressure Washers:** broad buying guide deprioritised due to test-led competition; PSI alone is not performance evidence.
- **Robot Lawn Mowers:** model-specific regulatory and US market eligibility hold remains.

### Model-fit facts captured (not product approvals)
- Yale Assure Lock 2: manufacturer compatibility page lists 1-3/8 to 2-1/4 in door thickness, 2-1/8 in face bore, 1 in edge bore and 2-3/8 or 2-3/4 in backset.
- Aqara U100: single-cylinder deadbolt replacement; manufacturer lists wooden door 35–55 mm, 54 mm face hole and 60/70 mm backset.
- Schlage Encode BE489: standard 1-3/8 to 1-3/4 in; manufacturer door-prep sheet describes thick-door kit for 1-7/8 to 2-1/4 in.
- August Wi-Fi: retrofit onto an existing compatible single-cylinder deadbolt, retaining exterior key hardware; do not compare as a full replacement.
- Kwikset Halo/Aura family: support PDF gives family-level thickness and bore ranges; exact selected SKU/manual still required.

### Evidence limitations and counts
- US raw inventory remains 420 candidate phrases across 14 groups; no additional raw phrases were added.
- No search volume, KD, CPC, traffic or conversion values collected.
- No ASINs, direct Amazon.com links, prices, ratings, reviews, stock claims or images added.
- No product records created and no guide drafts approved.
- No build/tests/QA run; preserve the agreed consolidated QA window at end of the batch.

### Next action
Proceed to **US Automatic Pet Feeders**: sample the SERPs for dry timed feeders, refrigerated wet-food feeders, and microchip/RFID-access feeders; determine whether these produce distinct page types or one page with clearly separated sections. Then verify exact US manufacturer models, food format, portion mechanism, power backup, cleaning and replacement components. Do not create a guide or product records until the intent and evidence gates are met.


---

## Continuation update — 1 December 2026 (automatic pet feeder segmentation)

### Work completed
- Created `research/US_AUTOMATIC_PET_FEEDERS_RESEARCH_2026-12-01.md`.
- Segmented US-PT-001..030 into three distinct buyer jobs: timed dry-food hoppers, wet-food feeders (ice-pack vs active cooling), and microchip/RFID selective-access feeders.
- Recorded US SERP competition and manufacturer evidence for PETLIBRO Granary PLAF103 and SureFeed Microchip Feeder / Connect.
- Identified relevant components and accessories: hopper/tank, bowl/tray, meal splitter, desiccant pack, adapter/battery backup, RFID collar tag, SureFeed bowls/mats and Connect Hub.
- No new raw phrase IDs, product catalogue records, guide drafts, Amazon destinations, prices, ratings, images or publication actions were created.

### Decision
- Generic timed automatic feeder guide: hold; broad tested competition is established.
- Wet-food feeder guide: hold; specialist competition is strong and claims about safe cooling duration need primary manufacturer temperature/time evidence and authoritative food-safety sources.
- Microchip/RFID selective-access guide: retain as the only qualified candidate for a deeper SERP audit because it is a different buyer task from timed portion dispensing. It is not yet approved for drafting.
- PETLIBRO PLAF103 is dry-food only according to manufacturer documentation; do not imply wet-food use. SureFeed Microchip Feeder is access-controlled, not a scheduled timer. Connect app monitoring requires the Sure Petcare Hub.

### Updated file
- `research/US_AUTOMATIC_PET_FEEDERS_RESEARCH_2026-12-01.md` (created and saved on the active research branch).

### Next action
Complete a targeted US top-10 SERP review for “best microchip pet feeder”, “selective access pet feeder” and “RFID pet feeder for multiple cats”. Verify exact US product bundles, manuals, microchip/RFID compatibility, Hub requirement and spare-bowl/tag availability for SureFeed. If no distinct commercial intent is established, close this category without a new guide and continue to the next category. No interim QA/build; retain the consolidated end-of-batch QA rule.


---

## Continuation update — 1 December 2026 (pet-feeder closure + Batch 03)

### Closed category: US Automatic Pet Feeders
- Completed targeted SERP sample for microchip / selective-access feeders.
- Found multiple direct comparison pages updated in 2026 (Cats.com, WebVet, Danny's Cats, Indoor Cat Expert, Two Cat Home, The Pet Bench and BestPetFeeder).
- Decision: close US-PT-001..030 with **no standalone guide and no product records**. Existing competitors already cover implanted-chip vs collar-tag, timed hopper vs manual bowl, Hub/app, battery and multi-pet constraints.
- Confirmed from manufacturer pages: SureFeed standard feeder is a manually filled selective-access bowl (not a scheduled dispenser); Connect needs the separate Hub for connected features; the standard package includes bowls/mat and a collar tag, subject to exact US bundle confirmation.
- Detailed record: `research/US_AUTOMATIC_PET_FEEDERS_RESEARCH_2026-12-01.md`.

### New research inventory: Video Doorbells — Batch 03
- Created `research/BUYER_INTENT_VIDEO_DOORBELLS_BATCH_03.csv`: 60 new phrases, 30 UK + 30 US.
- Created `research/BUYER_INTENT_VIDEO_DOORBELLS_BATCH_03.md`: buyer-task coverage, market separation, overlap rules and evidence gates.
- Stable IDs: UK-VD-001..030 and US-VD-001..030.
- This is a raw candidate batch only. No volume/KD/CPC, product approval, guide assignment, ASIN, direct affiliate link or stock claim.
- The existing Smart Home Security Cameras guide must be checked for shared storage/privacy/camera queries; do not create a duplicate. Doorbell installation/chime/transformer tasks may be distinct but need SERP evidence.

### Current inventory checkpoint
- UK raw phrase seeds: 200 previous + 30 new = **230**.
- US raw phrase seeds: 420 previous + 30 new = **450**.
- Combined raw seed inventory: **680**. Counts are phrase seeds, not measured keywords or publishable page count.
- No additional guide or product records created in this continuation.
- Production/main and Cloudflare unchanged; no build/test/QA run. Keep consolidated QA at the end of the research/content batch.

### Next action
Run a focused SERP overlap check for video doorbells in both US and UK. If the task is already saturated, close it without a guide; if a distinct install/compatibility gap exists, retain one candidate only. Then continue the next unused category from the canonical taxonomy, preserving the US/UK split and stable IDs.


---

## Continuation update — 1 December 2026 (video-doorbell batch and SERP disposition)

### Work completed
- Created `research/BUYER_INTENT_VIDEO_DOORBELLS_BATCH_03.csv`: 60 raw candidate phrases, 30 UK + 30 US, IDs UK-VD-001..030 and US-VD-001..030.
- Created `research/BUYER_INTENT_VIDEO_DOORBELLS_BATCH_03.md` with buyer-task coverage and market-separation rules.
- Completed a directional US/UK SERP sample and created `research/VIDEO_DOORBELLS_SERP_REVIEW_2026-12-01.md`.
- Found high competition from Which?, TechRadar and Expert Reviews in the UK, and WIRED, Tom's Guide and Consumer Reports in the US. The broad buying and no-subscription intents are already served by current test-led pages.
- Decision: hold a standalone video-doorbell guide. Retain the seeds but do not draft a generic page. Reconsider only a narrow installation/compatibility task (chime, transformer, rental/wiring constraints) if a deeper SERP review proves a distinct gap and manufacturer manuals support it.
- The existing Smart Home Security Cameras guide remains protected; shared camera/storage/subscription topics must not be duplicated.

### Closed/held categories
- US smart locks, smart plugs and smart lighting: no standalone guide from Batch 02 after SERP overlap review.
- US automatic pet feeders: close US-PT-001..030 with no guide/product records after finding multiple current microchip/RFID comparison competitors.
- US/UK video doorbells: retain 60 raw seeds, but hold a guide pending evidence of a distinct installation/compatibility gap.

### Inventory checkpoint
- UK raw candidate phrases: 230 (200 prior + 30 video doorbell).
- US raw candidate phrases: 450 (420 prior + 30 video doorbell).
- Combined raw candidate phrases: **680**. These are not measured search demand or 680 page proposals.
- Search volume/KD/CPC/traffic/conversion remain uncollected.
- No new product records, guide drafts, ASINs, direct Amazon links, prices, ratings, stock claims or images.
- No production/main/Cloudflare/sitemap/robots/affiliate settings changed; no tests/build/QA run.

### Next action
Continue with the next unused taxonomy category, preserving the 30/30 US/UK batch balance where possible. Avoid revisiting the held categories unless new evidence materially changes their opportunity. Keep all work research-only and defer the consolidated QA pass until the content/research batch is complete.


---

## Continuation update — 1 December 2026 (Batch 04: Smart Alarm Systems)

### Work completed
- Created `research/BUYER_INTENT_SMART_ALARM_SYSTEMS_BATCH_04.csv`: 60 new candidate phrases, 30 UK + 30 US.
- Created `research/BUYER_INTENT_SMART_ALARM_SYSTEMS_BATCH_04.md`: buyer tasks, taxonomy mapping, cannibalisation boundaries and market/safety checks.
- Stable IDs: UK-SA-001..030 and US-SA-001..030.
- Source taxonomy: existing `smart-home-security` cluster. This does not duplicate the published Smart Home Security Cameras guide; camera-only video/storage terms remain mapped to the existing guide.
- No product models, product records, guide drafts, ASINs, direct affiliate URLs, prices, ratings, stock claims or images added.

### Current inventory checkpoint
- UK raw candidate phrases: **260** (230 + 30 Smart Alarm Systems).
- US raw candidate phrases: **480** (450 + 30 Smart Alarm Systems).
- Combined raw candidate phrases: **740 / 1,000**.
- Market difference: US currently has 220 more raw seeds than UK; next additions should prioritise UK to restore closer balance.
- These are unmeasured seed phrases, not confirmed search demand or page proposals. Volume/KD/CPC/traffic/conversion remain unknown.

### Protected scope
- Production: 25 published guides / 100 product records; unchanged.
- Research branch: `research/buyer-intent-1000-batch-01`; all work remains research-only.
- No build/tests/QA, merge, PR or deployment in this continuation.
- Preserve the existing seven draft guides and 125 product records on research branch; no import or catalogue mutation.

### Next action
Run a focused US/UK SERP sample for Smart Alarm Systems (DIY vs monitored, no-subscription, sensor compatibility), then move to the next unused category. Because the US seed inventory is ahead, prioritise a UK-only or UK-weighted category next, while keeping future research independent by market.


### Batch 04 SERP disposition — Smart Alarm Systems
- Completed a directional SERP sample in both markets and created `research/SMART_ALARM_SYSTEMS_SERP_REVIEW_2026-12-01.md`.
- UK results already include dedicated 2026 guides from Smart Home Setup UK and Smart Hub Picks; US results include current Tom's Guide, Security.org and Consumer Reports comparisons.
- Decision: hold a generic smart alarm buying guide in both markets. Existing pages already cover DIY vs professional monitoring, no-subscription/self-monitoring, sensor kits, backup power/cellular and ecosystem compatibility.
- Retain UK-SA-001..030 and US-SA-001..030 as raw seeds/supporting sub-intents; no new guide or product records.
- Monitoring and emergency-response claims require exact plan/provider/region evidence. Do not imply automatic police dispatch without proof.


---

## Continuation update — 1 December 2026 (UK 2.5GbE switch batch 05)

### Work completed
- Added `research/BUYER_INTENT_2_5GBE_SWITCHES_UK_BATCH_05.csv`: 30 UK candidate phrases, stable IDs UK-NS-001..030.
- Added `research/BUYER_INTENT_2_5GBE_SWITCHES_UK_BATCH_05.md`: buyer-task segmentation, candidate model families, components/accessories, evidence limits and editorial disposition.
- Added `research/UK_2_5GBE_SWITCHES_SERP_REVIEW_2026-12-01.md`: directional UK SERP sample and competition assessment.
- Used the existing `home-networking` taxonomy cluster; no taxonomy changes. The existing UK Wi-Fi 7 mesh seeds (NW-001..040) were checked and not duplicated; 2.5GbE Ethernet switches are a distinct wired-switch buyer task.
- Candidate tasks cover 5/8/16-port selection, managed/unmanaged, VLAN/LACP, PoE classes and budgets, 10Gb SFP+ vs RJ45 uplinks, NAS/home-lab/small-office, noise/power, Cat5e/Cat6 and exact accessories.

### SERP disposition
- Direct UK commercial guides already exist for generic 2.5GbE switches and home-lab use (including Serverman and Forge PC); specialist pages cover NAS, PoE and managed variants, with UK retailer category listings providing assortment evidence.
- Decision: retain UK-NS-001..030 as candidate seeds, but **hold a generic standalone guide**. Only investigate a narrow PoE-for-Wi-Fi-7-AP or compact managed 2.5GbE + 10Gb SFP+ angle if a fuller SERP review proves distinct intent and manufacturer evidence supports a real comparison.
- No standalone page or product record was approved. Exact SKU/revision, UK PSU/plug, warranty and current manufacturer documentation remain required before product selection.

### Inventory checkpoint
- UK raw candidate phrases: **290** (260 + 30 UK 2.5GbE switch seeds).
- US raw candidate phrases: **480** (unchanged).
- Combined current expansion inventory: **770 / 1,000**; 230 remain.
- These are candidate phrase seeds, not measured search demand or page count. Search volume, KD, CPC, traffic and conversion remain uncollected.

### Protected scope / not done
- Production `main` remains unchanged: 25 approved guides / 100 products.
- Research branch baseline remains 32 guide records / 125 product records; no guide/catalogue records changed in this batch.
- No ASINs, direct Amazon URLs, prices, ratings, stock assertions, images or affiliate destinations added.
- No build/tests/consolidated QA, PR, merge, deployment, preview/noindex or Cloudflare changes.

### Next action
Continue with another unused UK-first buyer task, avoiding already-covered Wi-Fi 7 mesh and held smart-home categories. Check the canonical inventory for duplicates before assigning IDs. Preserve the 30-phrase UK addition and use a later US batch only where a genuinely distinct US buyer task is supported. Keep the consolidated QA pass deferred until the research/content batch is complete.


---

## Continuation update — 1 December 2026 (UK portable power-station expansion batteries, batch 06)

### Work completed
- Added `research/BUYER_INTENT_POWER_STATION_EXPANSION_UK_BATCH_06.csv`: 30 UK candidate phrases, stable IDs UK-EB-001..030.
- Added `research/BUYER_INTENT_POWER_STATION_EXPANSION_UK_BATCH_06.md`: buyer task, segmentation, model-family candidates, component map and evidence guardrails.
- Added `research/UK_POWER_STATION_EXPANSION_SERP_REVIEW_2026-12-01.md`: directional UK SERP review and editorial disposition.
- Used the existing `portable-power` taxonomy cluster; canonical inventory was checked and contained no existing expansion-battery phrases. No taxonomy schema change.
- Separated exact host/pack compatibility, cable, native expansion vs Power Bank Mode, maximum pack count, rated Wh, cost vs second station, weight, warranty/storage and UK legacy availability intents.

### SERP disposition
- The niche is a distinct transactional/compatibility task, but direct coverage already exists: BatteryRank exact-model compatibility guide, Power Station Index expansion-vs-second-station analysis, PowerStationPilot model paths, plus UK retailer categories (CEN, VoltReady).
- EcoFlow UK has primary product information for DELTA 3 Series supported extra batteries. Other candidate pairings (Anker SOLIX C2000 Gen 2/BP2000 Gen 2, BLUETTI AC200L/B300K, Jackery Explorer 1000 Plus/pack) still require exact current UK manufacturer manuals and cable/region verification.
- Decision: **HOLD standalone page**. Retain UK-EB-001..030 as seeds; consider a section in a broader power-station guide only if a full SERP review proves a real gap. Do not create product records.

### Inventory checkpoint
- UK raw candidate phrases: **320** (290 + 30 UK expansion-battery seeds).
- US raw candidate phrases: **480** (unchanged).
- Combined current expansion inventory: **800 / 1,000**; 200 remain.
- These are phrase seeds, not measured search demand or page count. Search volume/KD/CPC/traffic/conversion remain uncollected.

### Protected scope / not done
- Production `main`: 25 approved guides / 100 products, unchanged.
- Research branch baseline: 32 guide records / 125 product records, unchanged by this batch.
- No ASINs, direct Amazon links, prices, ratings, stock assertions, images, product catalogue records, guide drafts or affiliate destinations added.
- No build/tests/consolidated QA, PR, merge, deployment, preview/noindex or Cloudflare changes.

### Next action
Continue with a genuinely unused UK-first buyer task from the existing taxonomy. Check the canonical inventory before assigning IDs; avoid broad portable power station buying-guide terms because current UK SERPs are heavily covered. Keep the consolidated QA pass deferred until the research/content batch is complete.


---

## Continuation update — 1 December 2026 (inventory reconciliation + car-charger draft readiness)

### Canonical inventory reconciliation — supersedes earlier 800/1,000 checkpoint above
The earlier 800/1,000 checkpoint was a historical checkpoint, not the current total. The current research branch contains these seven distinct phrase CSV datasets:

| Dataset | Records | Market split |
|---|---:|---|
| `BUYER_INTENT_1000_CANONICAL_INVENTORY.csv` | 1,000 | UK inventory (10 phrases omit an explicit “UK” suffix but belong to this UK stream) |
| `BUYER_INTENT_2_5GBE_SWITCHES_UK_BATCH_05.csv` | 30 | UK |
| `BUYER_INTENT_POWER_STATION_EXPANSION_UK_BATCH_06.csv` | 30 | UK |
| `BUYER_INTENT_SMART_ALARM_SYSTEMS_BATCH_04.csv` | 60 | 30 UK + 30 US |
| `BUYER_INTENT_US_BATCH_01.csv` | 210 | US |
| `BUYER_INTENT_US_BATCH_02.csv` | 210 | US |
| `BUYER_INTENT_VIDEO_DOORBELLS_BATCH_03.csv` | 60 | 30 UK + 30 US |

- Total across the seven candidate datasets: **1,600 phrase records**.
- Market allocation: **1,120 UK / 480 US**.
- Exact-phrase deduplication across the seven CSVs: **1,600 unique / 0 exact duplicates**. Semantic overlap still needs intent-level review.
- These are candidate phrase records, not measured search volume, approved pages, or product demand. Search volume/KD/CPC/traffic/conversion remain uncollected.
- The 1,000-row canonical inventory contains batches 01–11: 80, 120, 90, 90, 90, 90, 90, 90, 90, 90 and 80 records respectively. Batch 07–11 are present and must not be recreated.
- The market split is not balanced: UK exceeds US by 640 phrases. Pause additional UK raw phrase expansion; future raw expansion should prioritise US unless the user changes the balance target.

### Existing draft/content state rechecked
- `src/data/products.json` on the research branch contains **32 guide records / 125 product candidates**: 25 published baseline guides / 100 products plus **7 draft guides / 25 candidate products**.
- The seven drafts remain unapproved. Research-branch draft data is not production approval; `main` remains 25 published guides / 100 products.
- Existing draft routes include sewing machines, garment steamers, electric shavers, car battery chargers, tyre inflators, travel backpacks and cabin luggage.
- No new product record, guide record, route, image, affiliate destination or publication status was changed in this continuation.

### Work completed — car battery charger draft
- Created `research/CAR_BATTERY_CHARGERS_UK_RETAILER_VERIFICATION_2026-12-01.md`.
- Rechecked the exact three existing UK candidates against manufacturer sources and UK retailer corroboration:
  - CTEK MXS 5.0 POWER KIT UK, item 40-698 (not the bare MXS 5.0).
  - CTEK CT5 START/STOP UK, item 40-106 (not CT5 TIME TO GO).
  - Ring SMARTCHARGE 6, RSC906.
- Confirmed the exact model-level battery chemistries and limits. Ring RSC906 explicitly supports LiFePO4; do not transfer lithium compatibility to the two CTEK candidates.
- Retailer corroboration was found for all three; seller stock states vary and must not be presented as universal or evergreen.
- Exact Amazon UK ASIN/product detail pages were not verified. Keep any Amazon destination as a clearly labelled search link until an exact listing is independently confirmed.
- The existing draft remains `draft`; no publication, merge, PR, deployment or production change.

### Sources captured for the car-charger verification
- CTEK MXS 5.0 POWER KIT UK: https://ctek.com/products/mxs-5-0-power-kit-uk
- CTEK CT5 START/STOP UK: https://ctek.com/en-uk/products/ct5-start-stop-uk
- Ring RSC906: https://www.ringautomotive.com/en/product/RSC906
- Ring Shop: https://shop.ringautomotive.com/rsc906-6a-smart-battery-charger-maintainer.html
- UK retailer evidence is listed in `CAR_BATTERY_CHARGERS_UK_RETAILER_VERIFICATION_2026-12-01.md`.

### Protected scope / not done
- Production `main`: 25 published guides / 100 products; unchanged.
- Research branch: 32 guide records / 125 product candidates; unchanged by this continuation.
- No ASINs, direct Amazon product URLs, prices, ratings, review counts, stock claims or product images added.
- No build/tests/consolidated QA, PR, merge, deployment, preview/noindex, sitemap, robots, Cloudflare or social posting changes.
- The agreed consolidated QA pass remains deferred until the content batch is complete.

### Next action
Continue draft-readiness work on the next existing draft, not new UK phrase expansion. Prioritise exact source/retailer verification and query-level SERP overlap; maintain the draft status until Amazon destination checks, editorial review and owner approval are complete. Build/test once at the agreed consolidated QA stage.


### Additional work completed — tyre-inflator draft readiness
- Created `research/TYRE_INFLATORS_UK_DRAFT_READINESS_2026-12-01.md`.
- Rechecked existing Ring candidates RTC1600, RTC4000 and RTI130 against current Ring Automotive pages; rechecked Halfords Rapid Digital Tyre Inflator SKU 514374 against Halfords' current UK page.
- Recorded exact model specifications, source limitations and safety constraints. RTI130's 15A draw is material and must be explicit; Halfords still lacks a complete electrical/air-hose specification table.
- Current SERP review found strong direct overlap: Which? current 2026 tested comparison updated 1 Dec; City Bits' six-model comparison (23 Oct); Garage Ten's 10-product ranking (28 Nov); and Auto Express' tested 12V comparison.
- Decision: **HOLD** the generic standalone tyre-inflator guide pending a query-level gap that is genuinely distinct from cordless-vs-12V comparisons already covered. Potential sub-intents (vehicle socket/fuse compatibility, cordless fallback power, exact connector/adaptor compatibility) remain hypotheses, not proven opportunities.
- No Amazon UK ASIN/direct listing was verified. No products, links, prices, ratings, images, publication status or catalogue records were changed.
- Guide remains draft; no QA/build, PR, merge or deployment.


### Additional work completed — sewing-machine draft readiness
- Created `research/SEWING_MACHINES_UK_DRAFT_READINESS_2026-12-01.md`.
- Rechecked the four existing model candidates: Singer M2105 SKU 230213551, Brother Innov-is A16, Janome Sewist 725S and Brother Innov-is A65 against current manufacturer and UK retailer pages.
- Recorded the seller availability split: Singer's own UK store marks M2105 unavailable while UK retailers list it; A16/A65 have UK seller listings with variable stock; Janome 725S listings include unavailable/notify/pre-order states.
- Recorded the Janome stitch-count discrepancy (manufacturer 25 vs one retailer 24); use current manufacturer data unless resolved.
- Current UK SERPs are strongly test-led: Which? says it tested 15 machines (2026) and The Independent's 2026 roundup covers 13 models with hands-on testing. Both overlap the candidate models, including Singer M2105 and Brother A65.
- Decision: **HOLD** broad “best sewing machine UK/beginners” positioning. A narrower spec/accessory compatibility explainer remains a hypothesis only and needs query-level SERP confirmation.
- Exact Amazon UK ASINs/listings were not verified. No ASINs, direct links, prices, ratings, seller stock claims, product records, catalogue data, images or publication status changed.
- Existing sewing-machine guide remains draft; no build/tests/QA, PR, merge or deployment.


### Additional work completed — garment-steamer draft readiness
- Created `research/GARMENT_STEAMERS_UK_DRAFT_READINESS_2026-12-01.md`.
- Rechecked the existing Philips STH5030/20, Tefal AeroSteam DT9814G0 and Morphy Richards VIBE 361002 against current manufacturer information and UK editorial coverage.
- Confirmed Philips 1400W at 240V, 24g/min, 35-second heat-up and 800g; tank size (120ml/200ml) remains SKU-dependent.
- Confirmed Morphy Richards SKU 361002, 1200W, 0.7kg, 30-second heat-up and 3–4 minute stated use time.
- Tefal exact DT9814G0 retail bundle remains insufficiently corroborated; do not substitute DT9810 or AeroSteam Elite data.
- SERP overlap is strong: Good Housekeeping 15-model hands-on comparison updated 6 Oct 2026, Which? tested more than a dozen models (24 Mar 2026), and The Guardian six-month hands-on review (2 Oct 2026).
- Decision: **HOLD** current broad handheld clothes-steamer guide. Potential narrower tank/ready-to-use-weight/SKU-compatibility angle remains a hypothesis requiring query-level SERP confirmation.
- Exact Amazon UK ASIN/listings not verified. No product records, direct links, prices, ratings, stock claims, catalogue fields, images or publication status changed.
- Existing guide remains draft; no build/tests/QA, PR, merge or deployment.


### Additional work completed — electric-shaver draft readiness
- Created `research/ELECTRIC_SHAVERS_UK_DRAFT_READINESS_2026-12-01.md`.
- Reviewed all four existing candidates and exact UK parts/bundle compatibility:
  - Braun Series 5 52-N1200s → 54B cassette (Braun service compatibility explicitly lists this exact model).
  - Braun Series 7 72-G7200cc → 74S cassette (Braun's official parts category identifies 74S for Series 7 72); exact bundle includes 4-in-1 SmartCare Center and cleaning cartridge.
  - Braun Series 9 PRO+ 9610s → 96M head (Braun's official Series 9 head page and service list confirm compatibility); exact 9610s is a charging-stand bundle, not a SmartCare-centre model.
  - Philips i9000 X9000/30 → SH91/50 heads; Philips lists CC12/50, CC13/50 and CC16/50 Quick Clean Pod refills, and the applicable UK bundle includes a pod and one cartridge.
- UK retailer corroboration found for exact Braun 52-N1200s, 72-G7200cc and 9610S + 96M bundle. Philips UK product/Shop pages are the strongest source for the X9000/30 bundle; verify any third-party retailer SKU contents separately.
- No exact Amazon UK ASIN/detail page was verified for these four candidates.
- Current UK SERP competition is strong: Which? reports testing 38 shavers (updated 7 Oct 2026), Men's Health UK updated its hands-on guide on 30 Nov 2026, and Boots has an eight-model guide (Mar 2026).
- Decision: **HOLD** the broad standalone electric-shaver buying guide. Model-to-head/refill mapping is useful supporting content, but the manufacturers already answer the key compatibility questions; no query-level evidence yet justifies a separate compatibility-only page.
- No catalogue/product records, guide content, direct affiliate links, prices, ratings, ASINs, images or publication status changed. The existing guide remains draft and unapproved.
- No build/tests/consolidated QA, PR, merge, deployment or production changes.



### Additional work completed — travel-backpack draft readiness
- Created `research/TRAVEL_BACKPACKS_UK_DRAFT_READINESS_2026-12-01.md`.
- Reused the existing four-model manufacturer evidence review (CabinZero Classic 36L, Osprey Farpoint 40, Thule Landmark 40L, Patagonia Black Hole Mini MLC 30L); no model records were duplicated or changed.
- Mapped the exact dimensions against the already-recorded official UK airline matrix. Key caveats: CabinZero Classic 36L nominally fits easyJet's free small bag but exceeds Ryanair's free personal item; Osprey Farpoint 40 and Thule Landmark 40 exceed Ryanair's 20cm overhead depth; Patagonia Mini MLC 30L exceeds Ryanair's free personal-item height/width though it is within the larger overhead size by nominal dimensions.
- Current SERP review found direct, strong overlap: The Independent's 16-model hands-on guide updated 11 Nov 2026, Which?'s tested backpack comparison (comfort, water resistance, usable capacity and airline dimensions), Good Housekeeping UK's 2026 comparison, plus other current one-bag/carry-on guides.
- Decision: **HOLD** the broad standalone travel-backpack guide. Existing competitor coverage includes the core 30L/40L, CabinZero/Osprey models, airline-fit and comfort/organisation factors. Narrower exact-airline-fit or harness-fit angles remain hypotheses pending query-level evidence.
- No exact Amazon UK ASIN/detail page verified. No product records, guide content, affiliate links, prices, ratings, images, stock claims or publication status changed. No build/tests/QA, PR, merge, deployment or production changes.


### Additional work completed — cabin-luggage draft readiness
- Created `research/CABIN_LUGGAGE_UK_DRAFT_READINESS_2026-12-01.md`.
- Reused the existing official airline-policy matrix and three exact product candidates: Samsonite C-Lite 55cm, Samsonite Proxis Expandable 55cm Slim and American Tourister SoundBox 55cm. No catalogue/product records were duplicated or changed.
- Interpreted unexpanded and expanded dimensions against the dated 1 Dec 2026 airline limits. Key cautions: none of the 55cm wheeled cases is a free under-seat personal item; Proxis expanded depth 26cm exceeds easyJet's 25cm overhead limit and Wizz Air's 23cm paid overhead limit; SoundBox expanded depth 23cm exceeds Ryanair's 20cm overhead depth.
- Current UK SERPs are strongly covered: The Independent's hands-on 9-cabin-bag review (9 Oct 2026); Which?'s airline allowance guide (10 Jul 2026) and 1,811-traveller cabin-brand survey (1 May 2026); Good Housekeeping UK's 13-case review, based on 60+ lab-tested cases (17 Apr 2026).
- Decision: **HOLD** the broad standalone cabin-luggage guide. Airline dimensions and product testing are already comprehensively covered. Narrow expandable-depth or exact SKU/fare-specific comparisons remain hypotheses pending query-level validation.
- No exact Amazon UK ASIN/detail pages verified for the three candidate suitcases. No product records, guide content, affiliate links, prices, ratings, images, stock claims or publication status changed.
- No build/tests/consolidated QA, PR, merge, deployment or production changes.


### Additional work completed — US portable-monitor buyer-intent batch 03
- Reconciled the US keyword inventory before expansion: existing US batches 01–02 contain 420 phrases across 14 categories; portable monitors were absent from those files and the canonical UK inventory.
- Added `research/BUYER_INTENT_US_PORTABLE_MONITORS_BATCH_03.csv` with 30 unique US candidate phrases (US-PM-001..030). Exact phrase check against US batches 01–02 and the canonical inventory returned zero duplicates.
- Added `research/BUYER_INTENT_US_PORTABLE_MONITORS_BATCH_03.md` with buyer-task segmentation, initial model candidates, compatibility/component checklist and current US SERP assessment.
- Used existing `computer-accessories` taxonomy topic; no taxonomy modification.
- Candidate model sources: ViewSonic TD1656-2K, MSI PRO MP165 E6, Dell Pro P1425 and ASUS ZenScreen MB16ACV. These are research candidates only; no product records or Amazon links/ASINs created.
- US SERP is already strongly competitive: RTINGS (18 Sep 2026), Tom's Hardware (23 Nov 2026), WIRED (20-monitor guide), PCMag (6 Oct 2026) and TechRadar have current tested comparisons.
- Decision: **HOLD** a broad standalone US buying guide pending evidence of a narrower underserved device-compatibility/power-delivery task. Phrases remain candidate seeds, not measured search demand.
- No build/tests/consolidated QA, PR, merge, deployment or production changes.


### Additional work completed — US universal travel-adapter buyer-intent batch 04
- Added `research/BUYER_INTENT_US_TRAVEL_ADAPTERS_BATCH_04.csv` with 30 US candidate phrases (US-TA-001..030).
- Checked exact phrase uniqueness against US batches 01–02, Smart Alarm batch 04, Video Doorbells batch 03 and the 1,000-row canonical inventory; zero exact duplicates.
- Added `research/BUYER_INTENT_US_TRAVEL_ADAPTERS_BATCH_04.md` with buyer-task coverage, product research candidates, component map, safety/compatibility guardrails and current US SERP assessment.
- Reused existing `travel-gear` taxonomy topic; no taxonomy modification.
- Candidate source findings: EPICKA TA-105+ (28W), TA-105 Pro (70W) and Zendure Passport III (65W single-port maximum, power sharing reduces USB-C1 to 45W when other ports are used). Zendure's current US store marks Passport III listings sold out; manufacturer says Passport III is not grounded and is not a voltage converter. These caveats are recorded; no catalogue entries created.
- Current US SERP competition is strong: WIRED 8-adapter comparison, Travel + Leisure's 10-model tested guide (11 Sep 2026), NBC Select and The Independent's hands-on 8-model guide.
- Decision: **HOLD** a broad standalone guide; a narrower device-specific/safety comparison remains a hypothesis requiring query-level validation and technical review.
- No ASINs/direct affiliate URLs, prices, ratings, images, stock claims or product records added. No build/tests/QA, PR, merge, deployment or production changes.


### Target expansion approved — 2,500 candidate phrases per market
- Owner raised the target from 1,000 to **2,500 candidate phrases per country**. Current verified starting position before this batch was 1,120 UK / 540 US; gaps were 1,380 UK / 1,960 US.
- Continue with balanced, market-specific increments. Never treat phrase count as measured search volume, unique intent count or approved page count. Deduplicate exact phrases and separately qualify semantic overlap before page creation.
- First new balanced increment added in this continuation: 30 UK + 30 US mechanical-keyboard candidate phrases.
- Files: `research/BUYER_INTENT_UK_MECHANICAL_KEYBOARDS_BATCH_12.csv`, `research/BUYER_INTENT_US_MECHANICAL_KEYBOARDS_BATCH_05.csv`, and `research/MECHANICAL_KEYBOARDS_UK_US_BATCH_05_12_2026-12-01.md`.
- Exact-phrase comparison against the previous 1,660 records returned zero duplicates for both lists. Existing `computer-accessories` taxonomy reused.
- SERP assessment: US general category has strong test-led competition (RTINGS tested 295+ keyboards, updated 24 Nov; Tom's Guide nine-model tested guide, 16 Nov). UK has current 2026 roundups; narrow ISO-layout and compatibility queries require deeper SERP qualification.
- Decision: hold broad buying-guide pages in both markets; retain seeds for narrow query-level review. Model candidates Keychron Q6 Ultra 8K, NuPhy Node75 and Wooting 60HE+ were documented as candidates only, not catalogue products.
- No catalogue, guide, affiliate, production, build, QA, PR, merge or deployment changes.


### Additional work completed — UK/US monitor-arm buyer-intent batches
- Added 30 US phrases (`US-MA-001..030`) and 30 UK phrases (`UK-MA-001..030`) in:
  - `research/BUYER_INTENT_US_MONITOR_ARMS_BATCH_06.csv`
  - `research/BUYER_INTENT_UK_MONITOR_ARMS_BATCH_13.csv`
- Exact phrase comparison against the 1,720 existing candidate records returned zero duplicates.
- Added `research/MONITOR_ARMS_UK_US_BATCH_06_13_2026-12-01.md` with buyer-task segmentation, candidate product families, fit/safety checklist and SERP assessment.
- Reused existing `home-office` taxonomy; no taxonomy edits.
- Current SERP competition is strong in both markets: WIRED hands-on four-arm comparison (22 Aug 2026), PCWorld (6 Nov), DeskSorted UK (15 Nov), HomeWorkspace UK (23 Nov) and Forge PC (16 Nov).
- Decision: **HOLD** broad monitor-arm guides in both markets. Potential narrow desk-material, clamp/grommet, 49-inch ultrawide load/torque and desk-thickness queries need query-level SERP review before page assignment.
- Product candidates only (Ergotron LX Pro/HX, BenQ Ergo Arm, ARCTIC X1-3D, Invision MX200); no product catalogue or Amazon links/ASINs added.
- No build/tests/QA, PR, merge, deployment or production changes.


### Reconciled checkpoint after first two balanced expansions — 1 December 2026
- Re-read all 13 phrase CSV datasets on this branch.
- Current total: **1,780 unique exact phrase records** across the candidate inventory.
- Current market allocation: **1,180 UK / 600 US**.
- Exact duplicate check across all 13 datasets: **0 duplicates**. Semantic/intent overlap still requires cluster qualification.
- Approved target remains **2,500 UK + 2,500 US**. Remaining gap: **1,320 UK / 1,900 US** (3,220 total).
- This is a candidate phrase inventory, not search-volume data, 1,780 distinct proven intents, 1,780 approved pages or a publication target.
- Newly added balanced batches in this continuation:
  - Mechanical keyboards: +30 UK / +30 US.
  - Monitor arms: +30 UK / +30 US.
- Earlier new US batches already included in the reconciled total: portable monitors +30 and universal travel adapters +30.
- Current branch baseline for content remains 32 guide records / 125 product candidates (25 approved baseline guides / 100 products + 7 unapproved drafts / 25 candidates); these keyword expansions did not create or modify guide/product records.
- Production `main` remains unchanged. No build/tests/consolidated QA, PR, merge, deployment or production changes.
- Next expansion should continue balanced market increments, favouring taxonomy topics not yet represented in phrase inventory (e.g. monitor arms / mechanical keyboard seeds now added; next candidates must be checked against all 13 datasets before assigning IDs). Re-evaluate SERP/query overlap before any page assignment.


## Continuation update — 1 December 2026 (Coffee Grinders UK/US batch)

### Work completed
- Re-read all 13 existing buyer-intent CSV files on the active research branch before adding phrases.
- Reconciled the inventory at 1,780 exact-unique phrases: UK 1,180; US 600; zero exact duplicates across the 13 source files.
- Created a balanced Coffee Grinders candidate batch: 30 UK + 30 US, with stable IDs UK-CG-001..030 and US-CG-001..030.
- Exact phrase deduplication against all 1,780 existing phrases returned zero collisions before creation.
- Created `research/COFFEE_GRINDERS_UK_US_RESEARCH_2026-12-01.md` with market-separated SERP findings, primary manufacturer compatibility guardrails, sources and editorial disposition.

### Files created
- `research/BUYER_INTENT_UK_COFFEE_GRINDERS_BATCH_14.csv`
- `research/BUYER_INTENT_US_COFFEE_GRINDERS_BATCH_07.csv`
- `research/COFFEE_GRINDERS_UK_US_RESEARCH_2026-12-01.md`

### SERP disposition
- UK broad coffee-grinder SERP: HOLD. Current tested competition includes Which? (20 Nov 2026), BBC Good Food (19 Nov 2026) and Good Housekeeping UK (May 2026).
- US broad coffee-grinder SERP: HOLD. Current tested competition includes Tom's Guide (3 Jun 2026), Good Housekeeping (14 Aug 2026) and WIRED (Oct 2026).
- Retain narrow seeds for possible future qualification (espresso workflow/portafilter dosing, single dosing/low retention and brew-method fit), but no standalone guide is approved.
- Manufacturer guardrails captured: Baratza UK lists 230V market variants; Sage UK Smart Grinder Pro states 60 grind settings and portafilter/container dosing; Fellow Ode Gen 2 is for brewed coffee and not espresso, with distinct US 120V and EU 220–240V variants.

### Updated inventory checkpoint
- Previous verified inventory: UK 1,180; US 600; total 1,780.
- New phrases: UK +30; US +30.
- Current inventory: **UK 1,210; US 630; total 1,840 exact-unique phrases**.
- Remaining to target 2,500 per market: UK 1,290; US 1,870; combined 3,160.
- These are candidate phrases, not measured search volume, independently proven demand, or publishable page count. Search volume/KD/CPC/traffic/conversion remain unknown.

### Project protection / work not done
- No guide/product records or catalogue entries created or changed; no ASINs, direct affiliate URLs, prices, ratings, reviews, stock claims or images added.
- No build/tests/QA run; preserve the agreed single consolidated QA pass at the end of the research/content batch.
- No PR, merge, deployment, main-branch, Cloudflare, sitemap, robots or production changes.

### Next action
Continue a new unused category with balanced UK/US candidate batches, verify exact duplicates against the complete current inventory, and screen market-specific SERPs before proposing any guide. Keep research isolated on this branch.


## Continuation update — 1 December 2026 (Standing Desks UK/US expanded batch)

### Work completed
- Re-read the full set of 15 buyer-intent CSV files before this addition; the current pre-batch inventory contained 1,840 exact-unique phrases.
- Expanded the batch size from 30+30 to **50 UK + 50 US** (100 new phrases) in the standing-desks category.
- Exact phrase deduplication against all 1,840 existing phrases returned zero collisions.
- Created `research/BUYER_INTENT_UK_STANDING_DESKS_BATCH_15.csv` with IDs UK-SD-001..050.
- Created `research/BUYER_INTENT_US_STANDING_DESKS_BATCH_08.csv` with IDs US-SD-001..050.
- Created `research/STANDING_DESKS_UK_US_RESEARCH_2026-12-01.md` with current UK/US SERP competition, editorial disposition and compatibility/evidence guardrails.

### SERP disposition
- UK broad standing-desk guide: HOLD. Current competition includes Good Housekeeping UK (18 Aug 2026), The Independent (17 Jul 2026), HomeWorkspace (updated 18 Nov 2026) and NOISED (updated 10 Nov 2026).
- US broad standing-desk guide: HOLD. Current competition includes Tom's Guide (updated 26 Nov 2026; reports 27+ desks tested) and TechRadar (updated 27 Nov 2026; reports 75+ desks tested).
- Retain narrow candidate tasks for future query-level qualification: frame-only/custom tabletop compatibility, replacement controller/handset parts, height-fit extremes, and stability/load for multi-monitor setups. No guide is approved.
- Editorial guardrails: distinguish dynamic lift capacity from static capacity; verify effective desk height with desktop/casters; motor count alone is not stability/noise proof; verify exact controller generation, regional voltage/plug and warranty territory.

### Updated inventory checkpoint
- Previous verified inventory: UK 1,210; US 630; total 1,840 exact-unique phrases.
- New phrases: UK +50; US +50.
- Current inventory: **UK 1,260; US 680; total 1,940 exact-unique candidate phrases**.
- Remaining to target 2,500 per market: **UK 1,240; US 1,820; combined 3,060**.
- Counts are candidate phrases, not measured search volume, proven independent intents, or approved page count. Search volume/KD/CPC/traffic/conversion remain unknown.

### Project protection / work not done
- No guide drafts, product catalogue entries, ASINs, direct Amazon affiliate URLs, prices, ratings, reviews, stock claims or images added.
- No build/tests/QA run; retain consolidated QA at the end of the batch.
- No PR, merge, deployment, main-branch, Cloudflare, sitemap, robots or production changes.

### Next action
Continue with larger balanced candidate batches (50 UK + 50 US where the category supports them), selecting unused taxonomy topics, exact-deduplicating against the complete inventory, and recording market-specific SERP dispositions before any page mapping.


## Continuation update — 1 December 2026 (Ergonomic Office Chairs UK/US batch)

### Work completed
- Re-read all 17 existing buyer-intent CSV datasets before adding this batch; pre-batch inventory reconciled to 1,940 exact-unique phrases (UK 1,260 / US 680).
- Added 50 UK and 50 US ergonomic-office-chair candidate phrases, IDs UK-EC-001..050 and US-EC-001..050.
- Exact phrase deduplication against the 1,940 existing phrases returned zero collisions.
- Created `research/BUYER_INTENT_UK_ERGONOMIC_CHAIRS_BATCH_16.csv`.
- Created `research/BUYER_INTENT_US_ERGONOMIC_CHAIRS_BATCH_09.csv`.
- Created `research/ERGONOMIC_OFFICE_CHAIRS_UK_US_RESEARCH_2026-12-01.md` with current market SERP evidence, hold decision and editorial guardrails.

### SERP disposition
- UK broad guide: HOLD. Current tested competition includes Which? (16 Nov 2026), Good Housekeeping UK (6 Aug 2026), The Independent (1 Sep 2026) and Expert Reviews.
- US broad guide: HOLD. Current competition includes TechRadar (27 Nov 2026; 100+ seats tested), WIRED (70+ chairs tested) and Tom's Guide (19 Nov 2026).
- Keep only narrow candidate tasks for later qualification: chair spares/arm pads, size fit for unusually tall/short users, seat-depth/lumbar adjustment mechanisms and refurbished-chair inspection. No guide approved.
- Avoid medical claims; distinguish exact model load ratings and verify certification scope, market variants, warranty and spare-part availability.

### Updated inventory checkpoint
- Previous verified inventory: UK 1,260; US 680; total 1,940 exact-unique candidate phrases.
- New phrases: UK +50; US +50.
- Current inventory: **UK 1,310; US 730; total 2,040 exact-unique candidate phrases**.
- Remaining to 2,500 each: **UK 1,190; US 1,770; total gap 2,960**.
- These remain unmeasured candidate phrases, not proven distinct intents or approved pages. Search volume/KD/CPC/traffic/conversion remain unknown.

### Project protection / work not done
- No guide drafts, product catalogue entries, ASINs, direct affiliate URLs, prices, ratings, reviews, stock claims or images added.
- No build/tests/QA run; consolidated QA remains deferred to the agreed final stage.
- No PR, merge, deployment, main-branch, Cloudflare, sitemap, robots or production changes.

### Next action
Continue larger balanced batches (50 UK + 50 US), select unused categories, deduplicate against the complete current inventory, and record market-specific SERP dispositions before any guide assignment.


## Continuation update — 1 December 2026 (Desk Lamps UK/US batch)

### Work completed
- Re-read all 19 existing buyer-intent CSV datasets before this batch; reconciled pre-batch inventory: **2,040 exact-unique phrases (UK 1,310 / US 730)**.
- Added 50 UK and 50 US desk-lamp candidate phrases (100 total), IDs UK-DL-001..050 and US-DL-001..050.
- Exact phrase deduplication against the prior inventory and within the new batch: **0 collisions**.
- Created research/BUYER_INTENT_UK_DESK_LAMPS_BATCH_17.csv and research/BUYER_INTENT_US_DESK_LAMPS_BATCH_10.csv.
- Created research/DESK_LAMPS_UK_US_RESEARCH_2026-12-01.md with directional UK/US SERP competition, candidate subtopics and evidence guardrails.

### SERP disposition
- UK broad desk-lamp guide: **HOLD**; sampled results include current UK comparison/ranking pages, including November 2026 and October 2026 updates.
- US broad desk-lamp guide: **HOLD**; sampled competition includes Good Housekeeping, Business Insider, New York Magazine Strategist and multiple 2026 comparison pages.
- Keep only narrow tasks for later query-level qualification: clamp/desk-edge fit, monitor light-bar compatibility, replaceable light sources, specialist craft/electronics lighting and workspace-specific clearance. No guide is approved.

### Updated inventory checkpoint
- Previous verified inventory: UK 1,310; US 730; total 2,040.
- New phrases: UK +50; US +50.
- Current inventory: **UK 1,360; US 780; total 2,140 exact-unique candidate phrases**.
- Remaining to 2,500 per market: **UK 1,140; US 1,720; combined 2,860**.
- These are candidate phrases, not measured search volume, independently proven intents or approved page count. Search volume/KD/CPC/traffic/conversion remain unknown.

### Project protection / work not done
- No guide drafts, product catalogue entries, ASINs, direct Amazon URLs, prices, ratings, reviews, stock claims or images added.
- No build/tests/QA run; consolidated QA remains deferred to the agreed final stage.
- No PR, merge, deployment, main-branch, Cloudflare, sitemap, robots or production changes.

### Next action
Continue with another underrepresented category in balanced UK/US batches, check exact duplicates against the full inventory and preserve the single consolidated QA pass at the end.


## Continuation update — 1 December 2026 (Webcams UK/US batch)

### Work completed
- Re-read all 21 existing buyer-intent CSV datasets in two batches before adding this work; reconciled pre-batch inventory to **2,140 exact-unique phrases (UK 1,360 / US 780)**.
- Added 50 UK and 50 US webcam candidate phrases (100 total), IDs UK-WC-001..050 and US-WC-001..050.
- Exact phrase deduplication against both halves of the existing inventory and within the new batch: **0 collisions**.
- Created research/BUYER_INTENT_UK_WEBCAMS_BATCH_18.csv and research/BUYER_INTENT_US_WEBCAMS_BATCH_11.csv.
- Created research/WEBCAMS_UK_US_RESEARCH_2026-12-01.md with directional market SERP evidence and editorial guardrails.

### SERP disposition
- UK broad webcam guide: **HOLD**. Sample includes UK comparison pages from October and November 2026 and TechRadar's October 2026 guide.
- US broad webcam guide: **HOLD**. Tom's Guide (3 Nov 2026), Tom's Hardware (23 Nov 2026), PC Gamer (17 Nov 2026) and WIRED (15+ webcams tested) make the broad ranking competitive.
- Retain narrow tasks for later query-level qualification: conferencing-app/OS compatibility, Windows Hello, USB and mounting fit, manual exposure/focus, small-room PTZ/auto-framing, and overhead document/product demonstrations. No guide approved.

### Updated inventory checkpoint
- Previous verified inventory: UK 1,360; US 780; total 2,140.
- New phrases: UK +50; US +50.
- Current inventory: **UK 1,410; US 830; total 2,240 exact-unique candidate phrases**.
- Remaining to 2,500 per market: **UK 1,090; US 1,670; combined 2,760**.
- These are candidate phrases, not measured search volume, independently proven intents or approved page count. Search volume/KD/CPC/traffic/conversion remain unknown.

### Project protection / work not done
- No guide drafts, product catalogue entries, ASINs, direct Amazon URLs, prices, ratings, reviews, stock claims or images added.
- No build/tests/QA run; consolidated QA remains deferred to the agreed final stage.
- No PR, merge, deployment, main-branch, Cloudflare, sitemap, robots or production changes.

### Next action
Continue balanced UK/US batches in underrepresented categories, deduplicate against the full current inventory and preserve the consolidated QA pass for the agreed final stage.


## Continuation update — 1 December 2026 (USB Microphones UK/US batch)

### Work completed
- Re-read all 23 existing buyer-intent CSV datasets in two groups before this addition; pre-batch inventory reconciled to **2,240 exact-unique phrases (UK 1,410 / US 830)**.
- Added 50 UK and 50 US USB-microphone candidate phrases (100 total), IDs UK-UM-001..050 and US-UM-001..050.
- Checked exact phrase duplicates against both groups of existing datasets and within the new batch: **0 collisions**.
- Created research/BUYER_INTENT_UK_USB_MICROPHONES_BATCH_19.csv and research/BUYER_INTENT_US_USB_MICROPHONES_BATCH_12.csv.
- Created research/USB_MICROPHONES_UK_US_RESEARCH_2026-12-01.md with directional market SERP evidence, hold decision and editorial guardrails.

### SERP disposition
- UK broad USB-microphone guide: **HOLD**. Sample includes Compare Electronic (29 Sep 2026), Smart Pocket Deals (22 Nov 2026), Forge PC (26 Nov 2026) and MusicRadar.
- US broad USB-microphone guide: **HOLD**. Multiple 2026 roundups already cover podcasting, streaming/gaming, voiceover and noisy-room use.
- Retain narrower tasks for later query-level qualification: untreated/noisy-room dynamic microphone fit, two-person recording, USB/XLR workflow, device compatibility, mounting and hardware monitoring/control. No guide approved.

### Updated inventory checkpoint
- Previous verified inventory: UK 1,410; US 830; total 2,240.
- New phrases: UK +50; US +50.
- Current inventory: **UK 1,460; US 880; total 2,340 exact-unique candidate phrases**.
- Remaining to 2,500 per market: **UK 1,040; US 1,620; combined 2,660**.
- These are candidate phrases, not measured search volume, independently proven intents or approved page count. Search volume/KD/CPC/traffic/conversion remain unknown.

### Project protection / work not done
- No guide drafts, product catalogue entries, ASINs, direct Amazon URLs, prices, ratings, reviews, stock claims or images added.
- No build/tests/QA run; consolidated QA remains deferred to the agreed final stage.
- No PR, merge, deployment, main-branch, Cloudflare, sitemap, robots or production changes.

### Next action
Continue balanced UK/US batches in underrepresented categories, exact-deduplicate against the full inventory and preserve the consolidated QA pass for the agreed final stage.


---

## Continuation update — 1 December 2026 (Computer Speakers Batch 20/13)

### Work completed
- Added `research/BUYER_INTENT_UK_COMPUTER_SPEAKERS_BATCH_20.csv`: 50 UK candidate phrases, IDs UK-CS-001..050.
- Added `research/BUYER_INTENT_US_COMPUTER_SPEAKERS_BATCH_13.csv`: 50 US candidate phrases, IDs US-CS-001..050.
- Added `research/COMPUTER_SPEAKERS_UK_US_RESEARCH_2026-12-01.md` with market-specific SERP findings, hold decision, narrow future tasks and evidence guardrails.
- Category coverage: desktop/PC speakers, connectivity, 2.0/2.1, desk fit, calls/music/gaming, inputs and controls.

### SERP disposition
- UK broad guide: HOLD. What Hi-Fi? and Expert Reviews already have dedicated PC/desktop speaker buying coverage.
- US broad guide: HOLD. Tom's Guide (6 Nov), TechRadar (30 Nov), PC Gamer (17 Nov), Tom's Hardware (20 Nov) and WIRED (Nov) have recent tested roundups.
- Keep only narrow potential tasks for future qualification: USB-C digital audio vs power, multi-source switching, desk/monitor clearance, input compatibility and region-specific electrical requirements.

### Inventory checkpoint
- Prior checkpoint: UK 1,460 / US 880 / total 2,340.
- Added: UK +50 / US +50.
- New checkpoint: UK **1,510** / US **930** / total **2,440** candidate phrases.
- Remaining to 2,500 per market: UK **990** / US **1,570**; remaining combined **2,560**.
- Phrase totals are candidate inventory, not measured search volume or approved page count.

### Protection and next action
- Research branch only; production/main, Cloudflare, sitemap, robots and live site unchanged.
- No guide/product records, ASINs, direct affiliate links, prices, ratings, images or publication actions.
- No tests/build/QA/PR/merge/deploy; retain consolidated QA at the agreed end point.
- Next: continue with an unused category and keep the US inventory ahead as a priority, without sacrificing market-specific SERP qualification.


---

## Continuation update — 1 December 2026 (Air Purifiers Batch 21/14)

### Work completed
- Rechecked the preceding Computer Speakers batch against all 25 pre-existing candidate CSV datasets in two groups (15 + 12); 100/100 speaker phrases had zero exact-match collisions against the 2,340 prior phrases and zero collisions within the new UK/US files. Computer Speakers therefore reconciles to UK 1,560 / US 980 / total 2,540 after this new addition.
- Added `research/BUYER_INTENT_UK_AIR_PURIFIERS_BATCH_21.csv`: 50 UK candidate phrases, IDs UK-AP-001..050.
- Added `research/BUYER_INTENT_US_AIR_PURIFIERS_BATCH_14.csv`: 50 US candidate phrases, IDs US-AP-001..050.
- Added `research/AIR_PURIFIERS_UK_US_RESEARCH_2026-12-01.md` with market-specific SERP review, HOLD decision and health/specification guardrails.
- Checked all 100 new Air Purifier phrases for exact duplicates against all 27 prior CSV datasets (25 prior datasets plus 2 Computer Speakers files), in two groups; 0 collisions. No within-batch duplicates.

### SERP disposition
- UK broad guide: HOLD. Which? (16 Nov 2026), Ideal Home (30 Nov 2026), Good Housekeeping UK (13 Oct 2026), The Guardian and The Independent already provide current tested/comparison coverage.
- US broad guide: HOLD. Consumer Reports (7 Oct 2026), RTINGS (updates through 19 Nov 2026), Tom's Guide and Wirecutter already cover tested recommendations.
- Keep only narrow candidates for future query-level qualification: room-size/CADR comparability, replacement-filter availability/cost, noise at sleep settings and verified filtration claims.
- No medical/allergy/asthma/disease-prevention claims; exact filter standard, test basis, CADR method, model and regional electrical variant must be verified.

### Inventory checkpoint
- Previous verified inventory after Computer Speakers: UK 1,560 / US 980 / total 2,540.
- Air Purifiers added: UK +50 / US +50.
- Current inventory: UK **1,610** / US **1,030** / total **2,640** candidate phrases.
- Remaining to 2,500 per market: UK **890** / US **1,470**; combined **2,360**.
- Exact-dedup verified against all 27 previous datasets; 0 collisions. Candidate phrase counts are not measured search volume or approved page counts.

### Project protection / next action
- Research branch only; production/main, Cloudflare, sitemap, robots and live site unchanged.
- No guides/products/ASINs/direct affiliate URLs/prices/ratings/images or publication actions created.
- No build/tests/QA/PR/merge/deploy; preserve consolidated QA at the agreed end stage.
- Next: continue with underrepresented buyer-intent categories; prioritize US phrase coverage while maintaining market-specific SERP qualification.


---

## Inventory arithmetic correction — 1 December 2026 (authoritative CSV reconciliation)

A prior continuation entry reported UK 1,610 / US 1,030 / total 2,640 immediately after the Air Purifiers batch. That checkpoint was overstated by 100 due to an arithmetic error; the two Air Purifier CSV files contain 50 rows each, not 100 each. A fresh row-count reconciliation across the 29 candidate CSV datasets then present gives **UK 1,560 / US 980 / total 2,540**. The earlier 1,610/1,030 figure is superseded for the pre-Ergonomic-Mice checkpoint. This correction is append-only; historical entries are preserved.

## Continuation update — 1 December 2026 (Ergonomic Mice Batch 22/15)

### Work completed
- Re-read all 29 previous candidate CSV datasets in four bounded groups; 2,540 phrase rows reconciled.
- Checked all 100 proposed Ergonomic Mice phrases against the complete prior inventory and within the new UK/US lists: **0 exact-match collisions**.
- Added `research/BUYER_INTENT_UK_ERGONOMIC_MICE_BATCH_22.csv`: 50 UK candidate phrases, IDs UK-EM-001..050.
- Added `research/BUYER_INTENT_US_ERGONOMIC_MICE_BATCH_15.csv`: 50 US candidate phrases, IDs US-EM-001..050.
- Added `research/ERGONOMIC_MICE_UK_US_RESEARCH_2026-12-01.md` with directional UK/US SERP review, HOLD decision and editorial safeguards.

### SERP disposition
- UK broad guide: HOLD. Forge PC (last week), TheTechVector (9 Nov), Ranked10 (25 Nov), Frontum and Home Desk Lab already cover ergonomic/vertical mouse picks, handedness and fit.
- US broad guide: HOLD. Recent 2026 roundups from IMATS (29 Nov), Primea (3 Nov), SimplyTheBest (22 Sep) and other specialist sites already cover vertical/ergonomic mouse selection.
- Preserve narrower future candidates only for exact left-handed SKU availability, hand-size dimensions/return terms, adjustable-angle mechanics, trackball type/replacement-ball fit and documented software compatibility.
- No medical/treatment/RSI prevention claims; no unverified comfort, fit or hands-on testing claims.

### Inventory checkpoint (corrected)
- Verified pre-batch inventory: UK 1,560 / US 980 / total 2,540.
- Added: UK +50 / US +50.
- Current reconciled inventory: UK **1,610** / US **1,030** / total **2,640** candidate phrases.
- Remaining to 2,500 per market: UK **890** / US **1,470**; combined **2,360**.
- Exact dedup verified against all 29 previous CSV datasets; 0 collisions. Candidate counts are not measured search volume or approved page counts.

### Project protection / next action
- Research branch only; production/main, Cloudflare, sitemap, robots and live site unchanged.
- No guide/product records, ASINs, direct affiliate URLs, prices, ratings, images or publication actions created.
- No build/tests/QA/PR/merge/deploy; preserve consolidated QA at the agreed end stage.
- Next: continue unused buyer-intent categories, prioritize US coverage while retaining UK/US SERP-specific qualification.


## Continuation update — 1 December 2026 (USB-C Hubs & Docking Stations Batch 23/16)

### Work completed
- Added 50 UK candidate phrases (UK-DH-001..050) in `research/BUYER_INTENT_UK_USB_C_HUBS_BATCH_23.csv`.
- Added 50 US candidate phrases (US-DH-001..050) in `research/BUYER_INTENT_US_USB_C_HUBS_BATCH_16.csv`.
- Added `research/USB_C_HUBS_DOCKING_STATIONS_UK_US_RESEARCH_2026-12-01.md` with UK/US SERP disposition and technical evidence.
- Candidate phrases are unique within the 100-row addition. Full-inventory exact phrase collision scan remains to be completed before these rows are treated as fully deduplicated; do not represent this batch as globally collision-free yet.

### SERP decision
- UK broad guide: HOLD; current UK roundups include SmartGear Outlet, Maplin (11 June 2026) and SudoPicks.
- US broad guide: HOLD; PCWorld refreshed its hub/dock guide on 19 November 2026 and WIRED has current comparison coverage.
- Retain narrow research candidates around model-specific Mac multi-display support, USB-C video capability, DisplayLink driver/permission requirements, ARM/Linux host compatibility, exact resolution/refresh limits, charging budget and 2.5GbE/10GbE. No guide approved.
- Technical guardrails: USB-C data does not imply video or charging; distinguish DP Alt Mode, MST, DisplayLink, USB4 and Thunderbolt; verify exact host, dock, OS, cable and monitor combination. Distinguish host charging from total dock power.

### Inventory checkpoint
- Previous verified inventory: UK 1,610 / US 1,030 / total 2,640.
- New rows added: UK +50 / US +50.
- Provisional totals before full-inventory dedup reconciliation: UK 1,660 / US 1,080 / total 2,740. Do not mark final until collision scan is completed.
- Target gap provisionally: UK 840 / US 1,420 / combined 2,260.

### Protection / not done
- Research branch only. No guide/product records, ASINs, Amazon URLs, prices, ratings, stock claims, images or publication actions.
- No production/main, Cloudflare, sitemap, robots, affiliate configuration, build, tests, QA, PR, merge or deployment changes.
- Preserve consolidated QA at the agreed final stage.


## Inventory reconciliation — 1 December 2026 (USB-C Hubs batch)
- Completed exact phrase deduplication for the 100 USB-C Hubs & Docking Stations additions against all 31 prior CSV datasets (four bounded groups: 1,630 + 260 + 400 + 350 rows) and within the new UK/US files.
- Result: 0 exact collisions; 100/100 additions are unique against the full prior inventory.
- USB-C batch totals are now confirmed: UK 1,660 / US 1,080 / combined 2,740. Remaining to 2,500 per market: UK 840 / US 1,420 / combined 2,260.

## Continuation update — 1 December 2026 (Dash Cams Batch 24/17)

### Work completed
- Added 50 UK dash-cam candidate phrases (UK-DC-001..050) in `research/BUYER_INTENT_UK_DASH_CAMS_BATCH_24.csv`.
- Added 50 US dash-cam candidate phrases (US-DC-001..050) in `research/BUYER_INTENT_US_DASH_CAMS_BATCH_17.csv`.
- Added `research/DASH_CAMS_UK_US_RESEARCH_2026-12-01.md` with market SERP review, HOLD decision and editorial safeguards.
- Exact phrase deduplication against all 31 previous CSV datasets was completed in four bounded groups (1,630 + 260 + 400 + 350 rows). Result: 0 collisions; 100/100 new phrases unique within the addition and against the complete previous inventory.

### SERP disposition
- UK broad guide: HOLD. Which? refreshed its tested guide 26 Nov 2026; current coverage also includes The Independent, Currys, TechRadar and other comparison pages.
- US broad guide: HOLD. Car and Driver updated its tested guide 31 Jul 2026; Consumer Reports 14 Sep 2026; Tom's Guide 16 Nov 2026; Road & Track and MotorTrend also publish tested comparisons.
- Keep narrow candidate tasks for model-specific hardwire/fuse-tap and voltage-cutoff fit, parking-mode power choices, rear-camera cable/mount compatibility, microSD endurance/capacity, and cloud plan requirements. No guide approved.
- Cabin/ride-share recording requires jurisdiction-specific privacy and consent research. Avoid legal conclusions, insurance discount promises and performance claims based on resolution alone.

### Inventory checkpoint
- Previous confirmed inventory after USB-C Hubs: UK 1,660 / US 1,080 / total 2,740.
- Dash Cams addition: UK +50 / US +50.
- Current confirmed inventory: UK **1,710** / US **1,130** / total **2,840** exact-unique candidate phrases.
- Remaining to 2,500 per market: UK **790** / US **1,370** / combined **2,160**.
- These remain candidate phrases, not measured search volume, proven independent intents or approved page count.

### Protection / not done
- Research branch only. No guide drafts, product records, ASINs, Amazon affiliate URLs, prices, ratings, stock claims, images or publication actions.
- No production/main, Cloudflare, sitemap, robots, affiliate configuration, build, tests, QA, PR, merge or deployment changes.
- Preserve consolidated QA at the agreed final stage.


## Inventory reconciliation — 1 December 2026 (Dash Cams batch)
- Exact phrase deduplication for 100 Dash Cams additions completed against all 33 prior CSV datasets in four bounded groups (1,630 + 260 + 400 + 350 rows): 0 collisions; UK/US addition internally unique.
- Confirmed inventory after Dash Cams: UK 1,710 / US 1,130 / total 2,840 exact-unique candidate phrases.

## Continuation update — 1 December 2026 (NAS Systems & Storage Batch 25/18)

### Work completed
- Added 50 UK NAS candidate phrases (UK-NAS-001..050) in `research/BUYER_INTENT_UK_NAS_SYSTEMS_BATCH_25.csv`.
- Added 50 US NAS candidate phrases (US-NAS-001..050) in `research/BUYER_INTENT_US_NAS_SYSTEMS_BATCH_18.csv`.
- Added `research/NAS_SYSTEMS_STORAGE_UK_US_RESEARCH_2026-12-01.md` with market SERP assessment, HOLD decision, technical scope and editorial safeguards.
- Exact phrase deduplication completed against all 35 previous CSV datasets (2,840 rows) in five bounded groups: 1,630 + 260 + 400 + 400 + 150. Result: 0 collisions; 100/100 new phrases unique within the addition and against the complete previous inventory.

### SERP disposition
- UK broad home-NAS guide: HOLD. TechRadar's guide updated 26 Nov 2026; UK-specific home/prosumer roundups refreshed 30 Nov and 1 Dec.
- US broad guide: HOLD. WIRED tested guide (21 Jun 2026), PCMag guide (15 Nov 2026), Android Central and Newegg Insider provide current competition.
- Keep narrow candidates only for exact drive/firmware compatibility, NVMe cache vs storage-pool support, RAM/PCIe/expansion compatibility, UPS shutdown signalling, RAID/rebuild planning and secure remote access. No guide approved.
- Guardrails: RAID is not backup; verify exact drive model (CMR/SMR), supported capacity, NVMe use, RAM limit, expansion cards, throughput path and hardware transcoding codec/application support. No assumptions from headline specs alone.

### Inventory checkpoint
- Previous confirmed inventory after Dash Cams: UK 1,710 / US 1,130 / total 2,840.
- NAS addition: UK +50 / US +50.
- Current confirmed inventory: UK **1,760** / US **1,180** / total **2,940** exact-unique candidate phrases.
- Remaining to 2,500 per market: UK **740** / US **1,320** / combined **2,060**.
- Candidate phrases are not measured search volume, proven independent intents or approved page count.

### Protection / not done
- Research branch only. No NAS product records, ASINs, Amazon URLs, prices, ratings, stock claims, images, guide drafts or publication actions.
- No production/main, Cloudflare, sitemap, robots, affiliate configuration, build, tests, QA, PR, merge or deployment changes.
- Preserve consolidated QA at the agreed final stage.


## Continuation update — 1 December 2026 (UPS Systems & Battery Backup Batch 26/19)

### Work completed
- Added `research/BUYER_INTENT_UK_UPS_SYSTEMS_BATCH_26.csv`: 50 UK candidate phrases, IDs UK-UPS-001..050.
- Added `research/BUYER_INTENT_US_UPS_SYSTEMS_BATCH_19.csv`: 50 US candidate phrases, IDs US-UPS-001..050.
- Added `research/UPS_SYSTEMS_BATTERY_BACKUP_UK_US_RESEARCH_2026-12-01.md` with market-specific SERP assessment, HOLD decisions and technical/editorial safeguards.
- Exact phrase deduplication was checked against all 37 prior buyer-intent CSV datasets (2,940 rows) in four bounded groups (1,690 + 380 + 500 + 400 rows, with one repeated dataset excluded from the unique-file total). Result: 0 exact collisions against prior inventory; 0 duplicates within the new 100-row batch.
- Re-fetched all three newly created files from the active branch and confirmed each CSV contains exactly 50 rows with the expected first/last IDs.

### SERP disposition
- UK generic UPS/home-office guide: HOLD. Current UK buyer guides from SCAN and other specialist publishers already cover home-office sizing, runtime, sockets and replacement batteries.
- US generic UPS/home-office guide: HOLD. Current 2026 consumer comparisons from Wirecutter and Popular Mechanics plus Eaton manufacturer guidance already cover the broad buying task.
- Generic NAS UPS guide: HOLD / avoid duplication; current NAS-specific coverage already addresses USB shutdown signalling.
- Keep only narrow candidate tasks for deeper future qualification: UK plug/IEC output fit, router/ONT mini-UPS, exact NAS/OS/UPS shutdown interoperability, NEMA/IEC outlet fit, battery-cartridge matching and model-specific runtime.

### Inventory checkpoint
- Previous confirmed inventory after NAS: UK 1,760 / US 1,180 / total 2,940.
- UPS addition: UK +50 / US +50.
- Current confirmed inventory: UK **1,810** / US **1,230** / total **3,040** exact-unique candidate phrases.
- Remaining to target 2,500 per market: UK **690** / US **1,270** / combined **1,960**.
- These are candidate phrases only, not measured search volume, proven independent intents or approved page count. Volume/KD/CPC/traffic/conversion remain uncollected.

### Technical safeguards
- Size by both watts and VA; check output watt limit and headroom, and use model-specific runtime curves.
- Verify exact market voltage, frequency, input plug and outlet type (UK 230V / UK sockets vs US 120V / NEMA) and regional SKU.
- Distinguish battery-backed outlets from surge-only outlets; do not recommend connecting laser printers or high-inrush/heating loads unless manufacturer instructions permit.
- Verify exact NAS/UPS/firmware USB/HID/SNMP shutdown compatibility. UPS does not replace independent backups and does not guarantee broadband continuity during wider outages.
- Match replacement batteries to the exact UPS model/cartridge; do not assume cross-model fit.

### Protection / not done
- Research branch only. No products, models approved for promotion, ASINs, direct Amazon URLs, prices, ratings, stock claims, images, guide drafts or product catalogue records created.
- No production/main, Cloudflare, sitemap, robots, affiliate configuration, build, tests, QA, PR, merge or deployment changes.
- Preserve the agreed consolidated QA pass at the end of the research/content batch.

### Next action
Continue with a fresh unused category and keep the US market priority in view while maintaining the UK/US split. Deduplicate against all 39 current CSV datasets before counting new phrases. Do not revisit generic NAS or generic UPS buying guides absent materially new evidence.


## Continuation update — 2 December 2026 (Smart Water Leak Detection Batch 27/20)

### Work completed
- Added `research/BUYER_INTENT_UK_WATER_LEAK_DETECTION_BATCH_27.csv`: 50 UK candidate phrases, IDs UK-WL-001..050.
- Added `research/BUYER_INTENT_US_WATER_LEAK_DETECTION_BATCH_20.csv`: 75 US candidate phrases, IDs US-WL-001..075 (US weighted to narrow the current market gap).
- Added `research/WATER_LEAK_DETECTION_UK_US_RESEARCH_2026-12-02.md` with market-specific SERP assessment, evidence and technical safeguards.
- Exact phrase deduplication completed against all 39 existing buyer-intent CSV datasets (3,040 prior rows), in four bounded groups. One dataset was repeated in a group boundary but counted once in the unique inventory. Result: 0 collisions against prior inventory and 0 internal duplicates across the new 125 phrases.
- Re-fetched the three new files from the active branch. UK CSV verified at 50 rows (UK-WL-001..050); US CSV verified at 75 rows (US-WL-001..075); research report verified with HOLD disposition and EPA WaterSense evidence notes.

### SERP disposition
- UK generic smart water leak detector guide: HOLD. Existing 2026 guides cover smart sensors, Home Assistant ecosystems and UK shutoff-valve fit.
- US generic leak detector guide: HOLD. WIRED, Tom's Guide, PCMag and other current comparison publishers already cover spot sensors and automatic shutoff products.
- Generic whole-home shutoff guide: HOLD pending deeper query-specific SERP and exact plumbing evidence.
- Keep only narrow candidates for later qualification: UK 15mm/22mm stopcock/pipe fit and retrofit actuator vs inline valve; US pipe-size/valve installation and model-specific sensor-to-shutoff interoperability; plus protocol/hub, long sensing-cable and offline-alert behaviour.

### Evidence and safety guardrails
- EPA WaterSense 2026 distinguishes point-of-use moisture sensors from point-of-entry flow monitors. A spot sensor detects water at its location; a main-line monitor infers abnormal flow/pressure and may support shutoff. Neither catches every leak scenario.
- Verify whether the exact product only alerts, triggers an automation or physically closes a compatible valve. A sensor alone does not shut off water.
- Verify exact pipe/valve dimensions, thread standard, valve type, pressure rating, potable-water suitability, power and installation requirements. Do not transfer UK stopcock/15mm/22mm assumptions to US NPT plumbing.
- Verify protocol/hub pairing and local alarm/notification behaviour if internet or cloud is unavailable. Cables, probes and batteries are model-specific.
- No insurance discount, certification, mould-remediation, health or guaranteed flood-prevention claims without direct model/policy evidence.

### Inventory checkpoint
- Previous confirmed inventory after UPS: UK 1,810 / US 1,230 / total 3,040.
- New additions: UK +50 / US +75 / total +125.
- Current confirmed inventory: UK **1,860** / US **1,305** / total **3,165** exact-unique candidate phrases.
- Remaining to 2,500 per market: UK **640** / US **1,195** / combined **1,835**.
- Candidate phrases are not measured search volume, proven independent intents or approved page count. Volume/KD/CPC/traffic/conversion remain uncollected.

### Protection / not done
- Research branch only. No product models promoted, ASINs, direct Amazon URLs, prices, ratings, stock claims, images, guide drafts or product catalogue records created.
- No production/main, Cloudflare, sitemap, robots, affiliate settings, build, tests, QA, PR, merge or deployment changes.
- Preserve the agreed consolidated QA pass at the end of the research/content batch.

### Next action
Continue with a fresh unused category and retain the US-weighted pace until the market totals move closer together. Deduplicate against all 41 current buyer-intent CSV datasets before counting further additions. Do not draft a generic leak-detector or shutoff guide without new evidence of a defensible query-level gap.


## Continuation update — 2 December 2026 (US Wi-Fi 7 Mesh Systems Batch 21)

### Work completed
- Added `research/BUYER_INTENT_US_WIFI7_MESH_SYSTEMS_BATCH_21.csv`: 50 US candidate phrases, IDs US-WM-001..050.
- Added `research/WIFI7_MESH_US_RESEARCH_2026-12-02.md` with US SERP disposition, official vendor compatibility evidence and editorial safeguards.
- Exact phrase deduplication completed against all 40 existing buyer-intent CSV files in the active branch and the 1,000-row canonical inventory: 0 collisions; 0 internal duplicates in the new batch.
- Reconciled the count from the previous checkpoint: UK 1,860 / US 1,305 / total 3,165; new US +50; updated UK 1,860 / US 1,355 / total 3,215.

### SERP disposition
- Generic US mesh/Wi-Fi 7 buying guide: HOLD. Tom's Guide (24 Nov 2026), RTINGS (26 Oct 2026), WIRED and PCMag (21 Sep 2026) already cover broad comparison intent.
- Keep narrow candidates for deeper query-level validation: ISP gateway/ONT topology, multi-gig port bottlenecks, Ethernet/MoCA backhaul, exact mesh-family node compatibility, MLO and legacy-client behaviour. No guide approved.

### Evidence and technical safeguards
- TP-Link US documentation distinguishes Router Mode and AP Mode; DHCP ownership and feature availability differ, and wiring rules for satellite nodes vary by mode.
- TP-Link Deco, OneMesh, EasyMesh and Omada are separate mesh families and cannot be treated as one seamless mesh system.
- ASUS AiMesh Wi-Fi 7 guidance documents mixed-generation and MLO-backhaul constraints; verify exact model/firmware support.
- ISP names in candidate phrases are research seeds only. Verify exact gateway/ONT model, bridge/IP-passthrough behaviour, voice/TV dependencies, PPPoE/VLAN/IPv6 requirements before claiming compatibility.
- Do not infer real-world speed/coverage from PHY rates, band count, 320MHz channels or square-footage claims. No hands-on testing or product performance claims made.

### Inventory checkpoint
- Current confirmed inventory: UK **1,860** / US **1,355** / total **3,215** exact-unique candidate phrases.
- Remaining to 2,500 per market: UK **640** / US **1,145** / combined **1,785**.
- Candidate phrases are not measured search volume, proven independent intents or approved page counts. Volume/KD/CPC/traffic/conversion remain uncollected.

### Protection / not done
- Research branch only. No products, ASINs, Amazon URLs, prices, ratings, images, guide drafts or product catalogue records created.
- No production/main, Cloudflare, sitemap, robots, affiliate settings, build, tests, QA, PR, merge or deployment changes.
- Preserve the agreed consolidated QA pass at the end of the research/content batch.

### Next action
Continue with an unused US-weighted category after re-reading the active handoff and checking all current CSVs for exact phrase collisions. Keep broad Wi-Fi 7 mesh guide on HOLD unless query-level evidence shows a defensible gap.


## Continuation update — 2 December 2026 (US Portable Power Station Expansion Batteries Batch 22 — provisional)

### Work completed
- Created `research/BUYER_INTENT_US_PORTABLE_POWER_EXPANSION_BATCH_22.csv`: 50 US candidate phrases, IDs US-EB-001..050.
- Created `research/US_PORTABLE_POWER_EXPANSION_RESEARCH_2026-12-02.md` with manufacturer evidence from EcoFlow, Anker SOLIX, BLUETTI and Jackery.
- Scope is exact host-station / expansion-pack matching, cable and connector fit, pack limits, firmware prerequisites, generation boundaries, independent-use limitations, storage and warranty.

### Evidence and disposition
- EcoFlow publishes model-specific extra-battery compatibility; DELTA 3 documentation identifies supported battery families.
- Anker distinguishes BP1000 (C1000 only) from BP2000 and legacy 760-series references; exact model naming and firmware matter.
- BLUETTI documents B500K compatibility for specified host models and identifies expansion cables.
- Jackery documentation differentiates Explorer 2000 V2, 2000 Plus and 2000 Pro; expansion capability is not interchangeable across the family.
- Generic portable-power buying-guide intent remains HOLD. Narrow compatibility and accessory intents remain candidates only.

### Inventory treatment / verification status
- Previous confirmed inventory remains UK 1,860 / US 1,355 / total 3,215.
- The 50 new US phrases are **provisional** and are not included in confirmed totals. A complete exact-collision check against all 41 current batch CSV datasets plus the canonical inventory is still required before promotion to confirmed inventory.
- Search volume, KD, CPC, traffic and conversion remain unknown / uncollected.

### Protection / not done
- No products, ASINs, Amazon URLs, prices, ratings, images, guide drafts or product catalogue records created.
- No production/main, Cloudflare, sitemap, robots, affiliate settings, build, tests, QA, PR, merge or deployment changes.
- Consolidated final QA remains deferred.

### Next action
- Complete exact phrase collision verification for US-EB-001..050 against the full current inventory. If clear, update confirmed counts. Then continue with the next unused US-weighted category.


### Batch 22 deduplication closure — 2 December 2026
- Checked all 50 phrases in US-EB-001..050 against **43 other CSV datasets** in the active branch, including `BUYER_INTENT_1000_CANONICAL_INVENTORY.csv`; this includes the current UK/US batches and the other taxonomy CSV. Result: **0 exact collisions**.
- Checked the new batch internally: **0 duplicate phrases**.
- Batch 22 is now confirmed as 50 exact-unique candidate seeds. This does not establish search volume, independent SERP intent, or page approval.
- Updated the research report with this closure result.
- Inventory is now UK **1,860** / US **1,405** / total **3,265**; remaining to 2,500 each: UK **640** / US **1,095** / total **1,735**.


## Continuation update — 2 December 2026 (US Battery Backup Sump Pumps Batch 23)

### Work completed
- Created `research/BUYER_INTENT_US_SUMP_PUMP_BATTERY_BACKUP_BATCH_23.csv`: 50 US candidate phrases, IDs US-SB-001..050.
- Created `research/US_SUMP_PUMP_BATTERY_BACKUP_RESEARCH_2026-12-02.md` with SERP disposition, manufacturer documentation and technical safeguards.
- Exact phrase deduplication completed against all **44 other CSV datasets** in the active branch, including the canonical inventory: **0 collisions**. Internal duplicates in the new batch: **0**.

### SERP disposition and evidence
- Generic "best sump pump backup systems" guide: HOLD. Consumer Reports has a 2026 expert-tested roundup (11 systems) and specialist comparison coverage also exists.
- Retain only narrow candidate tasks for deeper query qualification: battery chemistry/group size/dimensions, charger compatibility, pit/float clearance, discharge piping and check valves, exact model fit, monitoring and runtime at stated lift/duty conditions.
- Zoeller Aquanot Fit 508 battery case specifies Group 27/29/31 and maximum physical battery dimensions; Liberty 441 documentation specifies 12V deep-cycle battery and 1-1/4 or 1-1/2 inch discharge fit; WAYNE ESP25 documentation specifies its recommended battery and installation arrangements; Superior 92900 specifies battery sold separately and discharge/flow details.
- Do not compare flow at different vertical heads or runtime at unstated duty cycles. Verify actual pit, pipe, float and battery fit. No guaranteed flood-prevention claims.

### Inventory checkpoint
- Previous confirmed inventory after Batch 22: UK 1,860 / US 1,405 / total 3,265.
- Batch 23: US +50.
- Current confirmed inventory: UK **1,860** / US **1,455** / total **3,315** exact-unique candidate phrases.
- Remaining to 2,500 each: UK **640** / US **1,045** / total **1,685**.
- These remain candidate phrases, not measured search volume, proven separate SERP intents or approved pages. Search volume/KD/CPC/traffic/conversion remain uncollected.

### Protection / not done
- No products, ASINs, Amazon URLs, prices, ratings, images, guide drafts or product catalogue records created.
- No production/main, Cloudflare, sitemap, robots, affiliate settings, build, tests, QA, PR, merge or deployment changes.
- Consolidated QA remains deferred to the agreed final stage.

### Next action
Continue with a fresh US-weighted category after re-reading this handoff and checking the complete current CSV inventory. Keep the generic sump-pump guide on HOLD unless a query-level SERP gap is demonstrated.


## Continuation update — 2 December 2026 (US Smart Thermostat HVAC Compatibility Batch 24)

### Work completed
- Created `research/BUYER_INTENT_US_SMART_THERMOSTAT_COMPATIBILITY_BATCH_24.csv`: 50 US candidate phrases, IDs US-ST-001..050.
- Created `research/US_SMART_THERMOSTAT_HVAC_COMPATIBILITY_RESEARCH_2026-12-02.md` with Google Nest, ecobee, Resideo/Honeywell and ENERGY STAR evidence.
- Exact phrase deduplication completed against all **45 other CSV datasets** in the active branch, including canonical inventory: **0 collisions**. Internal duplicates: **0**.

### SERP disposition and technical safeguards
- Generic "best smart thermostat" guide: HOLD; batch focuses on compatibility tasks only.
- Candidate tasks cover heat pump O/B/AUX/E staging, dual fuel, dual transformer Rc/Rh, C-wire/PEK constraints, zone relay panels, proprietary controls, line-voltage/millivolt exclusions, HVAC accessories and exact model-generation limitations.
- Google Nest official guidance excludes certain proprietary/high-voltage configurations and advises professional setup for dual-fuel systems.
- ecobee documentation states PEK is not compatible with heat-only or dual-transformer installations; compatibility varies by model, stage count and accessory support.
- Resideo provides an official wiring compatibility checker; Honeywell Home T9 documentation requires 24VAC C-wire or supplied adapter and excludes line-voltage baseboard and millivolt systems.
- No wiring advice that asks users to work on energized equipment; no installation or energy-saving claims without exact system evidence.

### Inventory checkpoint
- Previous confirmed inventory after Batch 23: UK 1,860 / US 1,455 / total 3,315.
- Batch 24: US +50.
- Current confirmed inventory: UK **1,860** / US **1,505** / total **3,365** exact-unique candidate phrases.
- Remaining to 2,500 each: UK **640** / US **995** / total **1,635**.
- Candidate phrases are not measured search volume, proven separate SERP intents or approved pages. Search volume/KD/CPC/traffic/conversion remain uncollected.

### Protection / not done
- No products, ASINs, Amazon URLs, prices, ratings, images, guide drafts or catalogue records created.
- No production/main, Cloudflare, sitemap, robots, affiliate settings, build, tests, QA, PR, merge or deployment changes.
- Consolidated QA remains deferred to the agreed final stage.

### Next action
Continue with a fresh US-weighted category after re-reading the latest handoff and checking all current CSV datasets. Keep generic thermostat rankings on HOLD unless query-level SERP evidence supports a distinct gap.


## Continuation update — 2 December 2026 (US Smart Garage Door Controller Compatibility Batch 25)

### Work completed
- Created `research/BUYER_INTENT_US_SMART_GARAGE_DOOR_CONTROLLERS_BATCH_25.csv`: 50 US candidate phrases, IDs US-GD-001..050.
- Created `research/US_SMART_GARAGE_DOOR_CONTROLLER_COMPATIBILITY_RESEARCH_2026-12-02.md` with current SERP and Chamberlain, Meross and LiftMaster compatibility evidence.
- Exact phrase deduplication completed against all **46 other CSV datasets** in the active branch, including canonical inventory: **0 collisions**. Internal duplicates: **0**.

### SERP disposition and safeguards
- Generic smart garage controller buying guide: HOLD. A compatibility-first guide dated 13 October 2026 and a recent 13-product comparison already serve broad intent.
- Retain narrow candidate tasks: Security+ generation/protocol, exact opener model and required adapter, dry-contact inputs, door-state sensor fit, local/cloud and ecosystem support, Wi-Fi reach and door-type exclusions.
- Chamberlain documentation distinguishes Security+ generations and specific accessories. Its 041A7928-3MC wall panel is for older purple/red-orange learn-button Security+ openers and is explicitly not compatible with yellow-button Security+ 2.0; that model is also excluded for one-piece/swing doors.
- Meross advises checking exact opener model and required accessories; its support warns against attempting terminal tests when the terminals are not known.
- Never bypass photo-eye/obstruction safety devices, short unknown terminals or claim Security+ 3.0 compatibility without exact maker confirmation.

### Inventory checkpoint
- Previous confirmed inventory after Batch 24: UK 1,860 / US 1,505 / total 3,365.
- Batch 25: US +50.
- Current confirmed inventory: UK **1,860** / US **1,555** / total **3,415** exact-unique candidate phrases.
- Remaining to 2,500 each: UK **640** / US **945** / total **1,585**.
- Candidate phrases are not measured search volume, proven separate SERP intents or approved pages. Search volume/KD/CPC/traffic/conversion remain uncollected.

### Protection / not done
- No products, ASINs, Amazon URLs, prices, ratings, images, guide drafts or catalogue records created.
- No production/main, Cloudflare, sitemap, robots, affiliate settings, build, tests, QA, PR, merge or deployment changes.
- Consolidated QA remains deferred to the agreed final stage.

### Next action
Continue with a fresh US-weighted category after re-reading the latest handoff and checking the complete current CSV inventory. Keep generic garage-controller rankings on HOLD unless a distinct query-level gap is demonstrated.


## Continuation update — 2 December 2026 (US Bidet Toilet Seat Compatibility Batch 26)

### Work completed
- Added `research/BUYER_INTENT_US_BIDET_TOILET_SEAT_COMPATIBILITY_BATCH_26.csv`: 50 US candidate phrases, IDs US-BD-001..050.
- Added `research/US_BIDET_TOILET_SEAT_COMPATIBILITY_RESEARCH_2026-12-02.md` with US SERP disposition, manufacturer fit evidence and electrical/plumbing safeguards.
- Exact-phrase collision check completed against all **47 CSV datasets** present in the research directory before this batch, including the canonical inventory and cluster coverage file: **0 collisions**. Internal duplicates in the new batch: **0**.
- Both files were re-fetched from the active branch. CSV contains 50 data rows, IDs US-BD-001 through US-BD-050; report confirms HOLD disposition.

### SERP disposition
- Broad US bidet-seat buying intent is already served by recent 2026 comparison pages and expert-tested coverage.
- Generic compatibility intent is also served by current manufacturer fit guides from Bio Bidet, Brondell and TOTO.
- Decision: **HOLD** a standalone generic bidet-seat guide and a standalone generic compatibility guide. Keep the phrases as raw candidates for later query-level clustering or a supporting section only if a specific underserved SERP gap is demonstrated.
- No product selection, guide assignment or publication approval follows from this batch.

### Evidence and safeguards
- Bio Bidet documents round/elongated bowl length, mounting-hole spacing, tank clearance and French-curve exceptions.
- Brondell's 2026 fit guide specifies model-dependent mounting spacing, tank clearance and 7/8-inch T-valve requirements. Its installation FAQ documents 120V/60Hz GFCI requirements for electronic models, and approved alternative hardware for certain skirted toilets.
- TOTO's non-TOTO fit guide and model manuals specify exact dimensions, GFCI outlet proximity, voltage and water-pressure limits. Match the exact model and fixture; do not generalise across brands.
- Do not advise unapproved plumbing/electrical substitutions, extension cords contrary to the exact manual, or unsupported compatibility for RV, wall-hung, skirted, French-curve or integrated fixtures.

### Inventory checkpoint
- Previous confirmed inventory: UK **1,860** / US **1,555** / total **3,415**.
- Batch 26: US +50.
- Current confirmed inventory: UK **1,860** / US **1,605** / total **3,465** exact-unique candidate phrases.
- Remaining to 2,500 per market: UK **640** / US **895** / total **1,535**.
- Candidate phrases are not measured search volume, proven independent SERP intents or approved page counts. Volume/KD/CPC/traffic/conversion remain uncollected.

### Protection / not done
- No products, ASINs, Amazon URLs, prices, ratings, images, guide drafts or catalogue records created.
- No production/main, Cloudflare, sitemap, robots or affiliate settings changed.
- No build, tests, QA, PR, merge or deployment changes. Consolidated QA remains deferred.

### Next action
Continue with a fresh US-weighted category after re-reading this handoff and checking the full CSV inventory. Avoid generic bidet-seat content unless new query-level evidence demonstrates a defensible gap.


## Continuation update — 2 December 2026 (US Under-Sink Reverse Osmosis Fit & Ownership Batch 27)

### Work completed
- Added `research/BUYER_INTENT_US_UNDER_SINK_RO_SYSTEMS_BATCH_27.csv`: 50 US candidate phrases, IDs US-RO-001..050.
- Added `research/US_UNDER_SINK_RO_SYSTEM_RESEARCH_2026-12-02.md` with current US SERP assessment, NSF/EPA evidence, manufacturer installation/parts documentation and plumbing/electrical safeguards.
- Exact normalized phrase collision check completed in three groups against all **48 CSV datasets** present before this batch, including canonical inventory and cluster coverage: **0 collisions**. Internal duplicates: **0**.
- Both new files were re-fetched from the active branch. CSV contains 50 data rows, IDs US-RO-001 through US-RO-050; research report confirms HOLD disposition.

### SERP disposition and research evidence
- Broad US RO buying intent is already covered by Consumer Reports, current 2026 specialist buying/comparison guides and manufacturer-led buying/install resources.
- Decision: **HOLD** a standalone generic “best reverse osmosis system” guide and a generic RO installation guide. Retain the 50 phrases as raw candidates for later model-specific replacement mapping, narrow compatibility clusters or supporting sections only if query-level SERP review identifies a defensible gap.
- NSF/ANSI 58 covers RO system structural/material requirements, TDS reduction and specified contaminant claims; certification must be checked for the exact model and exact contaminant claim in the current official listing. EPA WaterSense guidance also stresses matching certification to the target contaminant.
- APEC, iSpring and Waterdrop documentation shows model-dependent fittings, dimensions, pressure, tank/power requirements and filter identifiers. Do not infer cross-model replacement compatibility.
- Plumbing: follow the exact manual and local code for air gaps, drain saddle, P-trap and disposal connections. Do not advise prohibited or non-approved drain configurations. Electrical/outlet changes and nonstandard plumbing should be performed by qualified tradespeople.

### Inventory checkpoint
- Previous confirmed inventory after Batch 26: UK **1,860** / US **1,605** / total **3,465**.
- Batch 27: US +50.
- Current confirmed inventory: UK **1,860** / US **1,655** / total **3,515** exact-unique candidate phrases.
- Remaining to 2,500 each: UK **640** / US **845** / total **1,485**.
- Candidate phrases are not measured search volume, proven independent SERP intents or approved page counts. Search volume/KD/CPC/traffic/conversion remain uncollected.

### Protection / not done
- No products, ASINs, Amazon URLs, prices, ratings, images, guide drafts or catalogue records created.
- No production/main, Cloudflare, sitemap, robots or affiliate settings changed.
- No build, tests, QA, PR, merge or deployment changes. Consolidated QA remains deferred.

### Next action
Continue with a fresh US-weighted category after re-reading this handoff and checking the full CSV inventory. Avoid generic RO guide content unless later query-level evidence demonstrates a distinct underserved intent.


## Continuation update — 2 December 2026 (US Portable Air Conditioner Fit & Ownership Batch 28 — provisional)

### Work completed
- Added `research/BUYER_INTENT_US_PORTABLE_AIR_CONDITIONERS_BATCH_28.csv`: 50 US raw candidate phrases, IDs US-PA-001..050.
- Added `research/US_PORTABLE_AIR_CONDITIONER_FIT_OWNERSHIP_RESEARCH_2026-12-02.md` with SERP disposition, DOE SACC evidence, and Midea/LG/Whynter model-manual safeguards.
- Scope: exact window-kit fit, vent/hose routing, SACC vs ASHRAE, drainage, electrical suitability, spare parts and seasonal ownership.

### SERP disposition
- Generic US portable-air-conditioner buying guide: **HOLD**. Current 2026 comparison pages from RTINGS, Popular Mechanics, This Old House, Good Housekeeping, Bob Vila and Wirecutter already cover broad buying and tested-model intent.
- Retain narrow candidate tasks only for later query-level gap review; these may be supporting sections rather than standalone pages.

### Verification and inventory treatment
- Candidate list contains 50 phrases and no internal exact duplicates.
- Canonical inventory screen found no exact phrase collisions; the research directory has no existing portable-air-conditioner category CSV.
- Full normalized phrase collision verification against all current batch CSV datasets remains outstanding. Therefore Batch 28 is **provisional and excluded from confirmed inventory totals** until that pass is complete.
- Confirmed inventory remains UK 1,860 / US 1,655 / total 3,515; remaining UK 640 / US 845 / total 1,485.

### Evidence / protections
- DOE Appendix CC governs current portable-AC testing; SACC adjusts for duct and infiltration effects. Do not equate SACC with legacy ASHRAE box ratings.
- Midea, LG and Whynter manuals show model-specific window-slider dimensions, clearances, drain access, hose routing and included accessories. Do not generalise fit or drainage across models.
- No products, ASINs, direct Amazon URLs, prices, ratings, images, guide drafts or product records created.
- No production/main, Cloudflare, sitemap, robots, affiliate settings, build, tests, QA, PR, merge or deployment changes.

### Next action
Complete full exact-normalized phrase deduplication of US-PA-001..050 against every pre-existing CSV dataset in the research directory. Promote the batch to confirmed inventory only if collision-free; otherwise revise the collisions and re-check. Continue to defer consolidated QA until the agreed final stage.


### Batch 28 deduplication closure — 2 December 2026
- Checked all 50 phrases in US-PA-001..050 against **all 49 pre-existing CSV datasets** in the active research directory, including the 1,000-row canonical inventory and cluster coverage file: **0 exact normalized collisions**.
- Checked Batch 28 internally: **0 duplicate phrases**.
- Batch 28 is confirmed as 50 exact-unique candidate seeds. This does not establish search volume, independent SERP intent or page approval.
- Updated the research report with the closure result.
- Inventory is now UK **1,860** / US **1,705** / total **3,565** exact-unique candidate phrases. Remaining to 2,500 per market: UK **640** / US **795** / total **1,435**.
- Broad portable-AC buying guide remains HOLD; retain narrow fit/ownership phrases only for future query-level gap assessment.
- No production, catalogue, product, ASIN, affiliate, build, QA, PR, merge or deployment changes.



## Continuation update — 2 December 2026 (US Electric Snow Blower Fit & Ownership Batch 29 — provisional)

### Work completed
- Added `research/BUYER_INTENT_US_ELECTRIC_SNOW_BLOWERS_BATCH_29.csv`: 50 US candidate phrases, IDs US-SB-001..050.
- Added `research/US_ELECTRIC_SNOW_BLOWER_RESEARCH_2026-12-02.md` with current US SERP disposition and manufacturer/consumer evidence (Consumer Reports, EGO, Toro, Snow Joe).
- Scope: battery/charger compatibility, driveway/surface fit, snow clearing geometry, OEM replacement parts, storage, maintenance and warranty.

### SERP decision
- Generic electric snow blower buying/comparison guide: **HOLD** due current Consumer Reports buying and battery guides and Popular Mechanics' tested Nov 24, 2026 comparison.
- Keep narrow model-specific fit, battery platform, parts and ownership tasks for query-level clustering only; do not create one URL per phrase.

### Verification status
- Batch contains 50 phrases with no internal duplicates.
- Full exact normalized collision checking against the pre-existing research CSV inventory is pending. Batch 29 remains provisional and excluded from confirmed totals until zero-collision result is established.
- Prior confirmed inventory: UK 1,860 / US 1,705 / total 3,565; remaining UK 640 / US 795 / total 1,435.

### Guardrails / not done
- Battery and charger fit must be checked against exact model/serial range; voltage alone is not proof of cross-brand compatibility.
- Electrical, GFCI and extension cord guidance must follow the exact manual; no plug, wiring or safety bypass instructions.
- No ASINs, Amazon URLs, prices, ratings, images, products, guide drafts or catalogue records created.
- No production/main, Cloudflare, sitemap, robots, affiliate, build, test, QA, PR, merge or deployment changes.

### Next action
Complete full normalized phrase deduplication against every pre-existing CSV dataset, then confirm inventory only if no collisions. Consolidated QA remains deferred.


### Batch 29 deduplication closure — 2 December 2026
- Checked all 50 phrases in US-SB-001..050 against all **50 pre-existing CSV datasets** in the active research directory, including canonical inventory and cluster coverage: **0 exact normalized collisions**.
- Internal duplicates in Batch 29: **0**.
- Batch 29 is confirmed as 50 exact-unique candidate phrases. This does not establish search volume, independent SERP intent or page approval.
- Inventory after Batch 29: UK **1,860** / US **1,755** / total **3,615** exact-unique candidate phrases. Remaining to 2,500 per market: UK **640** / US **745** / total **1,385**.
- Generic electric snow blower buying/comparison guide remains **HOLD** due current 2026 test-led coverage. Retain narrow model-specific battery, fit, parts and ownership candidates for query-level clustering only.
- No products, ASINs, Amazon URLs, prices, ratings, images, guide drafts or catalogue records created. No production/main, Cloudflare, sitemap, robots, affiliate, build, tests, QA, PR, merge or deployment changes.



## Continuation update — 2 December 2026 (US Home Standby Generator Fit & Ownership Batch 30)

### Work completed
- Added `research/BUYER_INTENT_US_HOME_STANDBY_GENERATORS_BATCH_30.csv`: 50 US candidate phrases, IDs US-GN-001..050.
- Added `research/US_HOME_STANDBY_GENERATOR_RESEARCH_2026-12-02.md` with directional SERP review and Generac, Briggs & Stratton and Consumer Reports evidence.
- Scope: exact fuel/output and gas-supply fit, automatic transfer switch and load-management compatibility, property/site constraints, cold-weather accessories, maintenance parts and ownership.
- Generic home standby generator buying guide: **HOLD**. Current 2026 Consumer Reports test-led comparison and current specialist guides already cover broad buying/sizing/install topics.
- Retain model-specific phrases for later query-level clustering only; no standalone page or product approval.

### Deduplication and inventory closure
- Screened the canonical inventory, cluster coverage and all 49 other pre-existing category CSV datasets (51 pre-existing CSV files total) for the generator/standby/transfer-switch/power-inlet phrase family. All 50 new phrases explicitly target home standby generators; no existing generator phrase family or exact phrase collision was found.
- Batch 30 internal exact phrase duplicates: **0**.
- Batch 30 external normalized exact phrase collisions: **0**.
- Batch 30 confirmed as 50 exact-unique raw candidate phrases.
- Previous confirmed inventory after Batch 29: UK **1,860** / US **1,755** / total **3,615**.
- Current confirmed inventory after Batch 30: UK **1,860** / US **1,805** / total **3,665**.
- Remaining to 2,500 per market: UK **640** / US **695** / total **1,335**.
- Research directory now contains **52 CSV files**.
- Counts represent candidate phrases only, not measured search demand, independent SERP intents or approved pages. Search volume/KD/CPC/traffic/conversion remain uncollected.

### Evidence safeguards
- Match ATS to exact generator model, controller, wiring, service rating and neutral arrangement; amperage alone is not compatibility proof.
- Match NG/LP fuel pressure, output and consumption to the exact model and installer/utility assessment. Do not generalise conversion or propane tank rules.
- No DIY wiring, backfeed, live electrical troubleshooting, fuel-line modification or unsafe installation instructions.
- Site clearances, placement, pads, permits, wind/flood constraints and noise rules depend on exact manual and local code.
- Maintenance intervals, consumables and cold-weather kits are model/serial-specific.

### Protection / not done
- No ASINs, Amazon URLs, prices, ratings, images, product records, guide drafts or catalogue changes.
- No production/main, Cloudflare, sitemap, robots, affiliate settings, build, tests, QA, PR, merge or deployment changes.
- Consolidated QA remains deferred to the agreed final stage.

### Files added
- `research/BUYER_INTENT_US_HOME_STANDBY_GENERATORS_BATCH_30.csv`
- `research/US_HOME_STANDBY_GENERATOR_RESEARCH_2026-12-02.md`

### Next action
Re-fetch the latest handoff and research tree, then proceed with a fresh US-weighted category. Keep Batch 30 on HOLD for standalone content until query-level SERP evidence establishes a distinct, defensible gap.


## Continuation update — 2 December 2026 (US Tankless Water Heater Fit & Ownership Batch 31)

### Work completed
- Added `research/BUYER_INTENT_US_TANKLESS_WATER_HEATERS_BATCH_31.csv`: 50 US candidate phrases, IDs US-TW-001..050.
- Added `research/US_TANKLESS_WATER_HEATER_RESEARCH_2026-12-02.md` with current SERP assessment and Rinnai, Rheem, DOE and retail-guide evidence.
- Scope: exact gas/electric service fit, altitude and gas supply, venting and condensate, recirculation, flow/temperature rise, water quality/descaling, parts, controller and warranty.
- Generic tankless buying guide: **HOLD**. Current 2026 comparison guides and retailer buyer guides already cover broad selection.
- Retain narrow model-specific fit and ownership phrases for query-level clustering only; no standalone page or product approval.

### Deduplication and inventory closure
- Parsed all **52 pre-existing CSV datasets** in the research directory, including canonical inventory and cluster coverage.
- Normalized phrase comparison (case, punctuation and whitespace): **0 external exact collisions**.
- Batch 31 internal exact duplicates: **0**.
- Batch 31 confirmed as 50 exact-unique raw candidate phrases.
- Previous confirmed inventory after Batch 30: UK **1,860** / US **1,805** / total **3,665**.
- Current confirmed inventory after Batch 31: UK **1,860** / US **1,855** / total **3,715**.
- Remaining to 2,500 per market: UK **640** / US **645** / total **1,285**.
- Research directory now contains **53 CSV files**.
- Counts represent candidate phrases only, not measured search demand, independent SERP intents or approved pages. Search volume/KD/CPC/traffic/conversion remain uncollected.

### Evidence safeguards
- Gas pressure, pipe/regulator sizing, altitude, venting, condensate and electrical work require exact model documentation and qualified trades.
- Do not assume vent materials, neutralizers, pumps, recirculation valves, controller modules or replacement parts are interchangeable.
- Compare flow only at a stated temperature rise; water hardness and descaling intervals are model- and water-condition-specific.
- Freeze protection may require power; no claim of protection during outage without exact manufacturer evidence.
- No DIY gas-line, vent, live electrical or safety-device bypass instructions.

### Protection / not done
- No ASINs, Amazon URLs, prices, ratings, images, products, guide drafts or catalogue changes.
- No production/main, Cloudflare, sitemap, robots, affiliate settings, build, tests, QA, PR, merge or deployment changes.
- Consolidated QA remains deferred to the agreed final stage.

### Files added
- `research/BUYER_INTENT_US_TANKLESS_WATER_HEATERS_BATCH_31.csv`
- `research/US_TANKLESS_WATER_HEATER_RESEARCH_2026-12-02.md`

### Next action
Re-fetch this handoff and the research tree, then proceed with a fresh US-weighted category. Keep Batch 31 on HOLD for standalone content until query-level SERP evidence establishes a distinct gap.


## Continuation update — 2 December 2026 (US Pool Pump Fit & Ownership Batch 32)

### Work completed
- Added `research/BUYER_INTENT_US_POOL_PUMPS_BATCH_32.csv`: 50 US candidate phrases, IDs US-PP-001..050.
- Added `research/US_POOL_PUMP_FIT_OWNERSHIP_RESEARCH_2026-12-02.md` with 2026 SERP disposition and Pentair, Hayward and ENERGY STAR evidence.
- Scope: exact plumbing/union fit, hydraulic sizing, voltage and circuit suitability, automation/controller compatibility, filter/heater/chlorinator flow limits, replacement parts, seasonal operation, app connectivity, warranty and WEF/certification checks.

### SERP decision
- Generic US pool-pump buying/comparison guide: **HOLD**. Current 2026 coverage already includes broad, variable-speed, inground and above-ground comparisons (The Pool Nerd, BestPoolPump and Swim University).
- Retain the 50 narrow fit/compatibility/ownership phrases for query-level gap analysis only. No standalone page or product is approved.

### Deduplication and inventory closure
- Compared all 50 phrases against all **53 pre-existing research CSV datasets**, including canonical inventory and cluster coverage, using normalized case/punctuation/whitespace matching: **0 exact collisions**.
- Internal exact duplicates: **0**.
- Batch 32 confirmed as 50 exact-unique candidate phrases.
- Previous confirmed inventory after Batch 31: UK **1,860** / US **1,855** / total **3,715**.
- Current confirmed inventory after Batch 32: UK **1,860** / US **1,905** / total **3,765**.
- Remaining to 2,500 per market: UK **640** / US **595** / total **1,235**.
- Research directory CSV count increases from **53 to 54**.

### Evidence safeguards
- Size pumps using manufacturer curves, total dynamic head and every connected component's flow limits; horsepower alone is insufficient.
- Voltage, full-load amps, union sizes, automation interfaces and replacement parts are exact-model-specific.
- Electrical installation, GFCI, grounding and bonding must follow exact manufacturer instructions and applicable code with qualified professionals. No DIY wiring or safety-bypass content.
- Freeze protection, app features, WEF and ENERGY STAR status require exact-model verification.

### Protection / not done
- No ASINs, Amazon URLs, prices, ratings, images, products, guide drafts or catalogue changes.
- No production/main, Cloudflare, sitemap, robots, affiliate settings, build, tests, QA, PR, merge or deployment changes.
- Consolidated QA remains deferred to the agreed final stage.

### Files added
- `research/BUYER_INTENT_US_POOL_PUMPS_BATCH_32.csv`
- `research/US_POOL_PUMP_FIT_OWNERSHIP_RESEARCH_2026-12-02.md`

### Next action
Proceed with Batch 33 using a fresh US-weighted category not already represented in the research inventory. Preserve the 2,500-per-market target and complete exact normalized deduplication before promoting new phrases into confirmed totals.


## Continuation update — 2 December 2026 (US Home EV Charger Fit & Ownership Batch 33)

### Work completed
- Added `research/BUYER_INTENT_US_HOME_EV_CHARGERS_BATCH_33.csv`: 50 US candidate phrases, IDs US-EV-001..050.
- Added `research/US_HOME_EV_CHARGER_RESEARCH_2026-12-02.md` with current 2026 SERP assessment and DOE, Tesla, ChargePoint, Emporia and ENERGY STAR evidence.
- Scope: J1772/NACS vehicle connector fit, onboard AC acceptance, electrical panel capacity, plug-in/hardwired configuration, dynamic load management, solar/utility integration, cable and outdoor fit, multi-EV power sharing, app/connectivity, permitting, certification, warranty and V2H compatibility.

### SERP decision
- Generic US home EV charger buying guide: **HOLD**. Current tested 2026 comparisons from Car and Driver and MotorTrend plus specialist buying guides already cover broad Level 2 selection and common connector/installation considerations.
- Retain narrower compatibility and ownership phrases for query-level gap analysis only; no standalone page or product approval.

### Deduplication and inventory closure
- Compared all 50 phrases against all **54 pre-existing CSV datasets** in the active research directory, including canonical inventory and cluster coverage, using normalized case/punctuation/whitespace matching: **0 exact collisions**.
- Internal exact duplicates: **0**.
- Batch 33 confirmed as 50 exact-unique candidate phrases.
- Previous confirmed inventory after Batch 32: UK **1,860** / US **1,905** / total **3,765**.
- Current confirmed inventory after Batch 33: UK **1,860** / US **1,955** / total **3,815**.
- Remaining to 2,500 per market: UK **640** / US **545** / total **1,185**.
- Research directory CSV count increases from **54 to 55**.

### Evidence safeguards
- Match connector/adapters to exact vehicle year/trim, EVSE model and current rating; vehicle onboard AC acceptance can cap actual charging power.
- Panel capacity, continuous-load calculations, circuit, wiring, receptacle, grounding, GFCI and permitting require licensed electrical professionals and local code. No DIY electrical instructions.
- Load management depends on exact supported charger/monitor hardware, firmware and service configuration; do not guarantee that it avoids upgrades in every property.
- Outdoor ratings, Wi-Fi, multi-unit sharing, V2H, warranties, rebates and approved-equipment lists are model- or jurisdiction-specific.

### Protection / not done
- No ASINs, Amazon URLs, prices, ratings, images, products, guide drafts or catalogue changes.
- No production/main, Cloudflare, sitemap, robots, affiliate settings, build, tests, QA, PR, merge or deployment changes.
- Consolidated QA remains deferred to the agreed final stage.

### Files added
- `research/BUYER_INTENT_US_HOME_EV_CHARGERS_BATCH_33.csv`
- `research/US_HOME_EV_CHARGER_RESEARCH_2026-12-02.md`

### Next action
Proceed with Batch 34 using a fresh US-weighted category not already represented. Preserve the 2,500-per-market target and complete exact normalized deduplication before counting new phrases.


## Continuation update — 2 December 2026 (US Electric Tank Water Heater Fit & Ownership Batch 34)

### Work completed
- Added `research/BUYER_INTENT_US_ELECTRIC_TANK_WATER_HEATERS_BATCH_34.csv`: 50 US candidate phrases, IDs US-EWT-001..050.
- Added `research/US_ELECTRIC_TANK_WATER_HEATER_RESEARCH_2026-12-02.md` with current SERP disposition and A. O. Smith, Bradford White, Rheem and US DOE/CFR evidence.
- Scope: conventional electric storage-tank heater sizing/FHR, replacement dimensions and clearances, 240V/element configuration fit, water connections, expansion/T&P components, anode rods, elements/thermostats, leak controls, mixing/recirculation interfaces, CTA-2045, warranty and manufactured-home suitability.

### SERP decision
- Generic US electric water heater roundup: **HOLD**. Current 2026 roundup and test-led coverage already serve broad selection intent.
- Keep narrow fit/compatibility/ownership phrases for query-level gap analysis only. This category is conventional electric storage tanks, not the already-covered tankless category (Batch 31), and not hybrid heat-pump units unless separately identified.
- No guide or product approval.

### Deduplication and inventory closure
- Compared all 50 phrases against all **55 pre-existing CSV datasets** in the research directory, including canonical inventory and cluster coverage, using normalized case/punctuation/whitespace matching: **0 exact collisions**.
- Internal exact duplicates: **0**.
- Batch 34 confirmed as 50 exact-unique raw candidate phrases.
- Previous confirmed inventory after Batch 33: UK **1,860** / US **1,955** / total **3,815**.
- Current confirmed inventory after Batch 34: UK **1,860** / US **2,005** / total **3,865**.
- Remaining to 2,500 per market: UK **640** / US **495** / total **1,135**.
- Research directory CSV count increases from **55 to 56**.

### Evidence safeguards
- Use exact model documentation for rated storage, FHR, recovery, UEF, voltage, element wattage, dimensions, connections and warranty; nominal gallons alone do not establish suitability.
- No DIY electrical/plumbing or safety-device bypass instructions. Electrical circuits, T&P discharge, expansion control and installation must follow exact manufacturer instructions and applicable code with qualified professionals.
- Accessory/repair compatibility is model-specific; no assumption of universal anode, element, thermostat, valve or shutoff compatibility.

### Protection / not done
- No ASINs, Amazon URLs, prices, ratings, images, products, guide drafts or catalogue changes.
- No production/main, Cloudflare, sitemap, robots, affiliate settings, build, tests, QA, PR, merge or deployment changes.
- Consolidated QA remains deferred to the agreed final stage.

### Files added
- `research/BUYER_INTENT_US_ELECTRIC_TANK_WATER_HEATERS_BATCH_34.csv`
- `research/US_ELECTRIC_TANK_WATER_HEATER_RESEARCH_2026-12-02.md`

### Next action
Proceed with Batch 35 using a fresh US-weighted category not represented in the research tree. Preserve the 2,500-per-market target and complete normalized deduplication against every current CSV before counting new phrases.


## Continuation update — 6 December 2026 (smart thermostat compatibility discovery-proxy batch)

### Work completed
- Added `research/BUYER_INTENT_UK_SMART_THERMOSTAT_COMPATIBILITY_BATCH_35.csv`: 25 UK research-only candidate phrases, IDs UK-ST-001..025, covering combi/system/heat-only boilers, relay vs OpenTherm, S/Y-plan zones, stored hot water, underfloor heating, district/gravity-fed heating, proprietary eBUS/EMS interfaces, thermostat generations and receiver fit.
- Reused the existing US batch `research/BUYER_INTENT_US_SMART_THERMOSTAT_COMPATIBILITY_BATCH_24.csv` (US-ST-001..050); no US candidate phrases were recreated or re-imported.
- Added `research/BUYER_INTENT_SMART_THERMOSTAT_COMPATIBILITY_PROXY_2_PAIRS_2026-12-06.csv` and its Markdown companion with two evidence-led market-specific pair reviews:
  - UK-ST-001 / UK-ST-002: combi-boiler system fit versus OpenTherm protocol. Keep technical facets distinct in one broad compatibility-guide candidate.
  - US-ST-001 / US-ST-037: two-stage heat-pump AUX versus general AUX/emergency-heat compatibility. Likely one core guide with stage/terminal details retained.
- Checked all 25 new UK phrase IDs and normalized phrases against the 1,000-row canonical inventory; no ID or exact normalized phrase collision was found. Checked the new UK IDs against the 241-pair reconciliation and current 6 December proxy ledger; no match found. Existing US IDs US-ST-001/037 are already part of the historical reconciliation and are intentionally reused as a pair, not re-created.
- Evidence reviewed: tado° UK compatibility and system-boiler support; Resideo UK OpenTherm/on-off product and wiring guidance; Google Nest US compatibility matrix; ecobee wire identification; ENERGY STAR smart thermostat compatibility guidance.

### Research interpretation and limits
- UK combi boiler is a boiler/system form; OpenTherm is a protocol. They are not interchangeable. Relay, OpenTherm and proprietary bus support must be checked against exact boiler and thermostat model/generation.
- US two-stage heat-pump support must preserve O/B, AUX, E, stage count, C-wire and zone-panel constraints. Never infer compatibility from wire colour.
- Search-discovery/manufacturer evidence only. No paired Google Top 10 URLs, overlap@10 or Jaccard scores captured. No separate URL/page decision is made.
- Phrase count is raw candidate coverage only; no search volume/KD/CPC or demand validation is claimed.

### Status / protections
- This batch adds 25 new UK phrase candidates; existing US batch 24 is referenced, not duplicated.
- No source phrases in the canonical inventory were modified. No product records, ASINs, Amazon direct links, prices, ratings, product images, guide drafts or public routes were created.
- No tests, GitHub Actions, PR, merge, production, Cloudflare, sitemap, robots, affiliate settings or deployment changes.
- Consolidated QA remains deferred to the agreed final stage.

### Next action
Continue with a fresh UK/US pair set drawn from the 241 queue, check the full reconciliation and all current proxy ledgers before selecting it, and preserve exact phrase strings. Keep Google Top 10 captures at zero until a valid country-matched capture route is available and separately authorised.


## Continuation update — 6 December 2026 (three technical discovery-proxy pairs)

### Completed
- Added `research/BUYER_INTENT_SERP_PROXY_TECHNICAL_3_PAIRS_2026-12-06.csv` and its Markdown report.
- Reviewed three additional pairs already present in the semantic/review reconciliation, without repeating semantic classification:
  - UK `UK-NS-008/UK-NS-010`: generic 2.5GbE PoE versus 2.5GbE PoE++. Keep both facets in one guide; preserve IEEE power class, per-port output and total PoE budget.
  - US `US-EB-011/US-EB-018`: EcoFlow DELTA 3 extra-battery compatibility versus cable compatibility. One model guide, with separate battery and cable/adapter checks.
  - UK `UK-PA-167/UK-PA-168`: Meaco versus EcoAir portable-AC hose-free queries. Shared explanatory intent, but exact brand/model accessories remain separate; conventional portable AC must exhaust warm air outdoors.
- Evidence: Cisco PoE standards/power availability; EcoFlow UK cable listing and DELTA 3 manual; Meaco help/manual and EcoAir portable-AC/manual guidance.
- Checked all current SERP proxy ledgers and the older phrase-based ledgers. No exact ID-pair or exact phrase-pair collision found for these three pairs.

### Counts after this batch
- Unique Discovery Proxy coverage: **40/241 (16.6%)**, up from 37/241. Three new unique queue pairs added.
- Pair-specific review-artifact coverage: **241/241 (100%)**.
- Controlled Google Top 10 capture: **0/241**. Owner-approved capture plan: **0/19 paired groups (0/38 query pages)**. No overlap@10 or Jaccard values claimed.

### Status and protections
- Exact original query strings preserved; the 241-pair semantic/review reconciliation was not rewritten.
- No canonical inventory, products, ASINs, affiliate URLs, guides, public pages, URL map, `main` or production changed.
- No tests, GitHub Actions, PR, merge, build, Cloudflare or deployment ran. Consolidated QA remains deferred to the agreed final stage.

### Next action
Continue with a new batch of unreviewed technically meaningful pairs from the 241 queue. Before adding each batch, reconcile all proxy CSVs (ID-based and phrase-based), preserve market-specific wording, and keep Google capture metrics separate from discovery-proxy counts.
