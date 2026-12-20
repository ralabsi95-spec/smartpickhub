# UK Garden Sprayers — 30-phrase routing (20 December 2026)

## Evidence and scope
- Exact source: `research/BUYER_INTENT_UK_GARDEN_SPRAYERS_BATCH_01.csv`
- Source blob SHA: `9103fe25c70369ef2a0ebbef93a42f4135e71eb4`
- 30 source rows, UK only, IDs UK-GSP-001–030, 30 unique normalized phrases.
- Exact-source baseline: 30 matching records, all `ROUTING_REQUIRED`.
- Catalogue/workstream review found no existing garden-sprayer guide or matching product records.
- The source contains garden spraying equipment purchase intents; it is distinct from pressure washers and from garden tillers/rotavators.

## Proposed canonical guide
**Garden Sprayers UK: Manual, Pressure, Knapsack and Battery Sprayer Buying Guide.** One substantial guide with six sections:

| Guide section | Phrase IDs | Count |
|---|---|---:|
| Sprayer types and formats | UK-GSP-001–004 | 4 |
| Capacity and knapsack selection | UK-GSP-005–010 | 6 |
| Battery and electric sprayers | UK-GSP-011–014 | 4 |
| Application and garden use cases | UK-GSP-015–021 | 7 |
| Coverage, ergonomics and controls | UK-GSP-022–027 | 6 |
| Maintenance, comparisons and replacement parts | UK-GSP-028–030 | 3 |

Total: 30/30 IDs allocated exactly once; no unallocated IDs and no overlap.

## Editorial and evidence controls
- Distinguish handheld trigger sprayers, pump-action pressure sprayers, knapsack units and powered/battery models; do not treat these form factors as interchangeable.
- Capacity is nominal tank volume, not proof of practical coverage. Compare filled weight, usable volume, pressure retention, pump effort, lance reach and nozzle adjustment where manufacturer data supports it.
- Battery claims require exact model/platform, battery voltage and capacity, runtime test conditions, charger/battery inclusion and spare-part availability. Do not assume compatibility across brand generations.
- Weedkiller, pesticide, pest-control and fertiliser applications must follow the exact chemical product label and applicable UK rules. The guide must not imply one sprayer is suitable for every chemical. Check chemical compatibility of tank, seals, hose, lance and nozzle with the manufacturer's documentation.
- Avoid mixing chemicals, modifying pressure components or giving unsupported dilution/application advice. Emphasise label instructions, PPE, drift prevention, storage, cleaning and protection of people, pets, pollinators and watercourses.
- Nozzle patterns, pressure gauges and lance reach must be verified for exact models; avoid unsubstantiated coverage or precision claims.
- Replacement seals and service parts require exact make/model and part-number confirmation. UK-GSP-028 is a buyer-intent phrase, not evidence that a generic seal kit fits.
- Comparisons (manual vs battery; 5L vs 8L) should explain trade-offs such as weight, refilling, operating effort and task size, not assert a universal winner.

## State and non-actions
This is routing documentation only. It does not approve a new guide or change any draft HOLD decision. No phrase coverage status/overlay, catalogue, page content, slug, product record, image, ASIN, price, rating, stock, affiliate link or publication state was changed. No build, QA, preview, deployment, Cloudflare, DNS, Search Console, production/main or research-branch operation occurred.

## Next
Refresh the page-branch register and source files; select the next untouched UK-first family with an exact source CSV present. Continue approved page preparation and release readiness in parallel without reopening closed QA.
