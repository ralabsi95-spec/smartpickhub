# Travel Backpacks — UK Product Evidence Review

**Date:** 1 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Cluster:** `TB` — 30 candidate phrases  
**Draft route:** `travel-backpacks-uk-buying-guide`  
**Status:** Research draft only; no publication approval.

## 1. Intent separation

Travel backpacks and cabin suitcases should remain separate guide intents. The TB cluster concerns backpack form factor, 30L/40L capacity, harness fit, carry modes, access, laptop protection, organisation and loaded comfort. The CB cabin-luggage cluster concerns suitcase/bag dimensions, under-seat vs overhead allowance, wheels, shells and airline-specific measurements. Packing cubes are accessories and should remain subordinate unless separate SERP evidence establishes an independent page.

The current TB seed phrases include broad travel backpacks, 30L and 40L sizes, laptop compartments, carry-on fit and organisation. They are candidate phrases only; no search-volume/KD/CPC metrics or complete phrase-by-phrase SERP map has been collected.

## 2. Product candidates

| Candidate | Manufacturer specifications captured | Decision caveat |
|---|---|---|
| CabinZero Classic 36L | 36L; 45 × 31 × 20 cm; 700g; 15.6-inch laptop sleeve; clamshell opening; lockable sliders; side compression | Lock sold separately. Airline fit depends on current carrier/fare rules; brand airline calculator is not a universal guarantee. Source: https://www.cabinzero.com/products/classic-cabin-backpack-36l |
| Osprey Farpoint 40 | 40L; 55 × 35 × 23 cm; 1.48kg; LightWire frame; AirScape back panel; adjustable sternum strap; stowaway harness/hip belt; laptop sleeve | “Domestic carry-on” is not a universal airline allowance. Source: https://www.osprey.com/gb/farpoint-40-s26 |
| Thule Landmark 40L (TLPM240 / 3205311) | 40L; 55 × 33 × 25 cm; 1.4kg; laptop compartment up to 16-inch MacBook; SafeZone; CashStash; internal compression | External dimensions may exceed some carriers' cabin limits. Confirm lock/accessory inclusions. Source: https://www.thule.com/en-gb/backpacks/backpacking-travel-backpacks/thule-landmark-40l-_-3205311 |
| Patagonia Black Hole Mini MLC 30L (style 49266) | 30L; 51 × 31 × 18 cm; 1.29kg; backpack/shoulder/duffel carry modes; stowaway straps; laptop compartment for most 15-inch devices | Patagonia describes weather-resistant rather than waterproof construction. Source: https://eu.patagonia.com/gb/en/product/black-hole-mini-mlc-convertible-carry-on-backpack-30-liters/49266.html |

These candidates provide a range of compact lightweight, structured 40L and convertible 30L options. They are not ranked by physical comfort or hands-on durability; no physical testing was conducted.

## 3. Components and accessory coverage

The draft covers the product features that affect fit and ownership: shoulder harness, sternum strap, hip belt, adjustable back panel, stowaway strap system, clamshell opening, laptop sleeve/suspended compartment, compression straps, internal mesh pockets, quick-access pockets, trolley pass-through, lockable zip sliders, TSA lock (where separately purchased), rain cover (where optional), packing cubes, toiletry organiser and detachable daypack (only where exact model supports it).

Do not assume any pictured accessory is included. Exact model code and box contents control. A bag's stated dimensions should be compared with the airline's official current limits; a brand's generic “carry-on” label does not guarantee acceptance for every ticket or route.

## 4. Evidence and open items

- Primary manufacturer evidence captured for all four draft candidates.
- No live retailer/Amazon exact listing or ASIN was added. Product-page availability and prices are volatile and not included as catalogue claims.
- Airline policy review is not complete. Before publication, check official current allowance pages for the carriers most relevant to the phrase cluster (including under-seat personal item vs overhead cabin bag, dimensions, weight, and fare-specific inclusions), and date-stamp the evidence.
- Full UK SERP review and query-level overlap between TB and CB remains outstanding. Do not create a separate cabin-luggage guide until its official airline-policy research and SERP grouping are completed.
- US market model parity and airline-specific allowances remain separate work; do not transfer UK conclusions to US travellers.

## 5. Catalogue status

- Added one draft and four candidate products to `src/data/products.json` on the research branch.
- Research branch now contains 31 guide records / 122 product records: 25 approved baseline guides / 100 products plus 6 drafts / 22 candidates.
- Production `main` remains unchanged at 25 guides / 100 products.
- No ASIN, direct Amazon product link, price, rating, stock claim, image or first-hand test statement was added.
- No tests/build were run in this work block by owner instruction; consolidated QA is deferred until the content batch is complete.
