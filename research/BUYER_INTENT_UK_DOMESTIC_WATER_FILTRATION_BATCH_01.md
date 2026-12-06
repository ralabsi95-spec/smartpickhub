# UK Domestic Drinking Water Filtration — Buyer-Intent Candidate Batch 01

**Date:** 6 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Records:** 96 UK candidate phrases (`UK-WF-001`–`UK-WF-096`)  
**Status:** Research-only candidates; not approved page URLs, products, measured search demand or validated search intents.

## Scope
Domestic drinking-water filtration only. Covers point-of-use and whole-home filtration as separate contexts without treating them as interchangeable:
- Under-sink drinking-water filters and dedicated filter taps.
- Countertop drinking-water filtration and countertop RO systems.
- Reverse-osmosis stages, membrane capacity, tankless vs storage designs and waste-water considerations.
- Sediment, activated-carbon, ceramic and multi-stage filtration.
- UV-C add-on treatment where a valid system and water-quality context require it.
- Cartridge changes, membrane replacements, housings, taps, tubing and model-compatible service parts.
- Certification, flow-rate, water-pressure, plumbing connection, maintenance interval and ownership-cost buyer checks.

This batch intentionally excludes residential water softeners/conditioners (covered by the separate UK/US water-softener batch) and water-leak detection. Product-specific claims require independent model evidence.

## UK evidence reviewed
- Drinking Water Inspectorate (DWI), *Domestic water filters and softeners*: explains common filter technologies and claims, says consumers should consult their local water-company quality report, warns against unsupported contaminant claims, and advises checking Water Supply (Water Fittings) Regulations 1999 compliance and qualified installation. It also notes that RO can produce a waste stream and materially change water chemistry.
  https://www.dwi.gov.uk/consumers/learn-more-about-your-water/domestic-water-filters-and-softeners/
- DWI, *Manual on Treatment for Small Water Supply Systems*: point-of-use UV devices are best considered with low turbidity/colour water and correct maximum flow, maintenance, lamp replacement and monitoring; filtration may be needed upstream.
  https://www.dwi.gov.uk/private-water-supplies/pws-installations/manual-on-treatment-for-small-water-supply-systems/
- UK Water Filters, home and kitchen filtration range: under-sink, three-way tap, reverse-osmosis and replacement product families.
  https://www.uk-water-filters.co.uk/collections/homes-kitchen-water-filters-for-homes-and-offices
- Hommix UK, drinking-water filtration: under-sink, RO and countertop product families.
  https://www.hommix.co.uk/collections/filtration
- Waterdrop UK, under-sink reverse-osmosis range: model-specific RO systems and replacement filter ecosystem.
  https://www.waterdropfilter.co.uk/collections/undersink-reverse-osmosis
- Fountain Filters, water-filter cartridges and replacements: RO, UV and branded replacement cartridge categories.
  https://www.fountain-filters.co.uk/Water-Filter-Cartridges/0-CAAA007.htm
- Aquacure UK, water-filter systems: domestic and commercial filtration categories.
  https://www.aquacure.co.uk/products/water-filter-systems

## Coverage design
The phrases are divided by product/buyer task, not just superficial wording. Distinguish:
- under-sink vs countertop vs whole-home location;
- carbon/sediment/ceramic vs RO vs UV functions;
- tankless vs tank-based RO;
- replacement consumable compatibility by exact model and part number;
- plumbing fit and installation constraints;
- filtration claims and third-party certification evidence;
- maintenance, filter life and lifecycle cost.

## Exclusions and safety/editorial rules
- Do not imply UK mains water is unsafe or that an extra home filter is medically necessary. DWI says public water supplies in England and Wales are required to be wholesome and regularly tested; treatment may be optional or targeted to a specific aesthetic/private-supply requirement.
- Do not claim a filter removes lead, PFAS, nitrate, bacteria, microplastics or other contaminants without independent evidence for the exact model, certification, operating conditions and replacement interval.
- Do not equate a nominal micron rating with a validated contaminant reduction claim.
- Do not present UV as a substitute for appropriate pre-filtration or validated system design.
- Keep public mains supply and private water supply contexts separate.
- For RO, record recovery ratio, reject-water stream, pressure requirements, drain connection and any remineralisation stage; avoid blanket claims that RO water is inherently healthier.
- Check UK Water Supply (Water Fittings) Regulations 1999 / applicable national rules and manufacturer instructions before discussing installation.

## Exact-normalized collision screening

**Status: pending full repository-wide validation; not counted toward the 10,000 target.**

- CSV read-back confirmed 96 records, IDs UK-WF-001..UK-WF-096.
- A selected comparison against the nine audit chunks plus selected later candidate files showed no exact collisions for these 96 phrases in that limited subset.
- The selected comparison is not yet complete: 87 candidate source CSV paths were identified from the repository tree, but the GitHub connector's call quota prevented fetching and parsing all of them in this session.
- A source-integrity issue was also discovered: `BUYER_INTENT_UK_WATER_LEAK_DETECTION_BATCH_27.csv` contains at least 50 phrases already present in audit chunk 03. Some earlier audit-chunk duplicates were also found. These records were not changed or deleted.
- Therefore no repository-wide zero-collision claim is made, and the 96 water-filtration rows remain **unverified / not counted** until the complete phrase-source set is compared.
- Do not interpret the 1,000-row canonical inventory as 1,000 additive candidates; it overlaps the audit chunks.

## Status
All 96 phrases are research candidates only. No product records, ASINs, URLs, prices, ratings, pages, editorial publication states or website routes are created by this batch. A subsequent dedupe report must state the exact screened file set and source-row count, unique-normalized source count, rejected collisions and accepted additions. Search-volume and SERP qualification remain separate gates.
