# Cabin Luggage — Official UK Airline Policy Matrix and Product Review

**Checked:** 1 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Cluster:** `CB` — 30 candidate phrases  
**Draft route:** `cabin-luggage-uk-airline-size-buying-guide`  
**Status:** Research-only draft. Airline policy is a dated snapshot and must be rechecked before publication.

## 1. Official airline policy snapshot

| Airline | Free personal / under-seat item | Larger overhead cabin bag | Conditions |
|---|---|---|---|
| Ryanair | 40 × 30 × 20 cm | 55 × 40 × 20 cm, 10kg | Larger bag requires Priority & 2 Cabin Bags. |
| easyJet | 45 × 36 × 20 cm | 56 × 45 × 25 cm, up to 15kg | Large bag requires the relevant paid add-on, eligible seat/fare or membership. Published dimensions include handles and wheels. |
| British Airways | Handbag 40 × 30 × 15 cm | 56 × 45 × 25 cm | Cabin bag must be liftable into overhead locker; partner airlines can differ. |
| Jet2 | Small under-seat bag 40 × 30 × 20 cm | 56 × 45 × 25 cm, 10kg | Standard hand-luggage allowance includes the larger bag; operational capacity may result in gate-checking. Dimensions include wheels/handles. |
| Wizz Air | 40 × 30 × 20 cm, 10kg | 55 × 40 × 23 cm, 10kg | Larger trolley bag requires WIZZ Priority; Wizz policy states wheels may protrude by no more than 5cm. |

Official sources (accessed 1 December 2026):
- Ryanair: https://help.ryanair.com/hc/en-gb/articles/12888036565521-Ryanair-s-Bag-Policy
- easyJet: https://www.easyjet.com/en/help/baggage/cabin-bags
- British Airways: https://www.britishairways.com/content/information/baggage-essentials
- Jet2: https://www.jet2.com/en/faqs?category=hand-luggage&topic=baggage-and-sports-equipment and https://www.jet2.com/en/baggage
- Wizz Air: https://ssr-weu2.wizzair.com/en-gb/help-centre/booking-information-and-services/baggage/baggage-allowance

**Editorial rule:** Do not state that a suitcase or backpack is “airline approved” in general. Compare exact external dimensions against the specific booked allowance. Distinguish under-seat personal item from overhead cabin bag. Recheck policy immediately before publication and before travel; fare, route, partner carrier and operational rules can alter the allowance.

## 2. Product shortlist added

| Model | Standard dimensions | Expanded dimensions | Capacity | Empty weight | Key trade-off |
|---|---:|---:|---:|---:|---|
| Samsonite C-Lite Spinner 55cm SKU 159481-1041 | 55 × 40 × 20 cm | — | 36L | 1.9kg | Lowest listed weight among this draft shortlist; 55 × 40 × 20 does not fit small personal-item allowances. |
| Samsonite Proxis Spinner Expandable 55cm Slim SKU 159484-1041 | 55 × 35 × 23 cm | 55 × 35 × 26 cm | 38/44L | 2.2kg | Narrower width, but 23cm depth may exceed airline limits; expansion worsens fit. |
| American Tourister SoundBox 55cm SKU 88472-1027 | 55 × 40 × 20 cm | 55 × 40 × 23 cm | 35.5/41L | 2.6kg | TSA combination lock and expandable volume, but heavier than C-Lite and expanded depth may exceed limits. |

Primary product sources:
- Samsonite C-Lite: https://www.samsonite.co.uk/c-lite-spinner-55cm-black/159481-1041.html
- Samsonite Proxis Slim: https://www.samsonite.co.uk/proxis-spinner--4-wheels--55cm-slim-black/159484-1041.html
- American Tourister SoundBox: https://www.americantourister.co.uk/soundbox-spinner-4-wheels-55cm-bass-black/88472-1027.html

The comparison focuses on exact model/SKU dimensions, expanded depth, empty weight, capacity, shell material, wheels, TSA lock, dividers and warranty. No retailer/Amazon price, live stock, ASIN or review score has been inserted into the draft.

## 3. Components and ownership details covered

- Shell material and construction (Curv/PP/polypropylene), zips and expansion gusset.
- Spinner wheels, wheel housings, telescopic trolley handle, top/side grab handles.
- TSA combination lock, zipper pulls, integrated ID/address tag where present.
- Internal divider pads, compression ribbons, zipped apron pockets and packing cubes.
- Wet pouch, removable lining, repairable wheels and warranty (only where the exact model page confirms these features).
- External dimensions including wheels/handles, plus expanded dimensions; never compare nominal case height alone.

## 4. Relation to the travel-backpack draft

The airline policy matrix has also been added to the `travel-backpacks-uk-buying-guide` checklist. This keeps the distinction clear: CB covers suitcase/under-seat/overhead case dimensions and wheels; TB covers backpack capacity, harness, carry modes, laptop access and organisation. They remain separate draft intents.

## 5. Catalogue and release status

- Added `cabin-luggage-uk-airline-size-buying-guide` with three model candidates to `src/data/products.json` on the research branch.
- Added the dated airline-policy snapshot to the travel-backpack draft checklist.
- Research branch now contains **32 guide records / 125 products**: 25 approved baseline guides / 100 products plus 7 drafts / 25 candidates.
- Production `main` remains unchanged at 25 guides / 100 products.
- All seven drafts remain unapproved. No merge, publication, production deployment, indexing or social posting occurred.
- Exact Amazon UK listing/ASIN verification, current retailer SKU/stock checks, full SERP query grouping and US airline/model parity remain open.
- No tests/build were run in this work block by owner instruction; consolidate all validation/build/smoke/accessibility checks once after the current research/content batch is complete.
