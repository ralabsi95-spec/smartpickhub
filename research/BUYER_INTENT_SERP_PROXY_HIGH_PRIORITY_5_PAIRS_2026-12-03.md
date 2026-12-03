# SERP discovery-proxy review — five additional high-priority pairs (3 December 2026)

Repository: ralabsi95-spec/smartpickhub
Branch: research/buyer-intent-1000-batch-01
Queue: research/BUYER_INTENT_SEMANTIC_HUMAN_REVIEW_CATEGORY_QUEUE_2026-12-03.csv

## Scope and result

Reviewed five previously unreviewed pairs selected from the completed 241-pair semantic queue: narrow-pit battery backup sump pumps, UK washer/dryer installation kits, condensing vs non-condensing tankless water heaters, municipal-water-powered sump backup, and fridge-freezer spare parts.

- 3 likely-same-intent candidates: US-SU-090/US-SB-001; UK-WM-204/UK-WM-248; US-SU-151/US-SU-152.
- 2 keep-distinct semantic pairs: US-WH-061/US-WH-062; UK-RF-234/UK-RF-248.
- Discovery-proxy dispositions only. These are not Google top-10 overlap measurements, keyword-demand validation, final URL decisions or permission to merge/delete source records.

## Findings

### 1. US-SU-090 vs US-SB-001 — likely same intent (high confidence)
Both ask for a battery-backup sump pump suitable for a narrow pit. Compact is best treated as a physical-fit descriptor, not a different backup technology. Liberty Pumps PC441 literature specifies a minimum 15-inch pit diameter; installation guidance also calls out pit depth, float clearance and installation configuration. Treat this as one narrow-pit fit task with a compatibility table.

### 2. UK-WM-204 vs UK-WM-248 — likely same intent (medium confidence)
The phrases differ between stacking kit and installation kit for a new washer installation. Bosch UK categorises its relevant washer/dryer accessory as a stacking/connection set and asks users to check the exact E-Nr appliance model. This supports a shared stacking-kit task, but installation kit is ambiguous and could refer to other accessories. Keep one stacking-kit compatibility guide/lookup and explicitly separate unrelated installation accessories.

### 3. US-WH-061 vs US-WH-062 — keep distinct (high confidence)
Condensing and non-condensing tankless gas heaters are different technical architectures. Heat recovery, exhaust temperature, vent material, condensate drainage and installation requirements differ. They can be compared within one tankless guide, but must remain separate technology choices/filters. No separate URL is approved.

### 4. US-SU-151 vs US-SU-152 — likely same intent (high confidence)
Water powered and municipal water powered describe the same backup-pump energy source; the second phrase clarifies that the supply is municipal/city water. Liberty SJ10A and Zoeller 540 FLEX documentation both describe municipal/city-water-powered backup systems and inlet-pressure requirements. Important fit caveat: a water-powered pump needs an uninterrupted municipal supply; a private well pump may fail during a power outage, defeating the backup purpose.

### 5. UK-RF-234 vs UK-RF-248 — keep distinct (medium confidence)
A replacement shelf and a replacement hinge are different spare-part tasks, even when both relate to the same fridge-freezer. Keep them as separate part types within a shared spare-parts hub, not necessarily separate SEO pages. Both source phrases include the unrelated wording "with annual kWh shown on the energy label"; this is a data-quality warning and must be cleaned only in a future owner-approved derivative, never by altering the original source rows.

## Evidence reviewed

- Liberty Pumps PC441 product literature: https://www.libertypumps.com/wholesale/wp-content/uploads/sites/3/PC441-Series.pdf
- Liberty Pumps Model 441-10A: https://www.libertypumps.com/wholesale/product/model-441-10a/
- Liberty Pumps SJ10A SumpJet: https://www.libertypumps.com/wp/int/Products/60-Hz-Products/sj10a-sumpjet
- Zoeller 540 FLEX: https://zoellerpumps.com/product/540-flex-water-powered-backup/
- Bosch UK stacking/connection set 00244024: https://www.bosch-home.co.uk/en/product/laundry/accessories-for-installation-and-built-in/stacking-kits-for-washing-machines-and-dryers/00244024
- PNNL Building America, gas-fired tankless water heaters: https://basc.pnnl.gov/resource-guides/gas-fired-tankless-water-heaters
- Rinnai US, condensing vs non-condensing: https://www.rinnai.us/tankless-101
- A. O. Smith, condensing vs non-condensing: https://www.hotwater.com/info-center/condensing-vs-non-condensing-tankless-water-heater.html
- UK Whitegoods spare-parts guidance: https://www.ukwhitegoods.co.uk/help/spare-parts/254-fridge-and-freezer-spare-parts

## Updated proxy counter

Previous proxy notes: 14/241. This batch adds five new pairs, bringing discovery-proxy coverage to 19/241 (7.9%). Controlled paired Google top-10 captures remain 0/241 verified. The 241/241 semantic triage count is unchanged and complete.

## Change control

- Added this Markdown report and its companion CSV only.
- Original phrase-source files, canonical inventory, exact-duplicate register, semantic queue and owner disposition records were not changed.
- No source rows were merged/deleted; no final URLs or pages were approved.
- No products, ASINs, prices, affiliate links, guides, redirects, production settings or main-branch changes.
- No tests, GitHub Actions, PR, merge or deployment.
