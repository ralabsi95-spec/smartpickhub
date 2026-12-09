# UK/US Document Scanners — Batch 01

Date: 9 December 2026  
Branch: `research/buyer-intent-1000-batch-01`  
Pre-batch HEAD: `8de0be38e1932f05b6bb55aad93ff3fe6af08e41`  
Status: research candidates only; not semantically approved or publishable.

## Gap verification

The full source working index and canonical inventory were checked for dedicated document-scanner coverage. The scan included document scanner, sheet-fed scanner, portable scanner, receipt scanner, ADF, duplex, OCR, TWAIN, WIA, searchable PDF, document capture and model-family terms.

- Dedicated document-scanner phrase matches in the pre-batch source index: **0**.
- Dedicated document-scanner phrase matches in the canonical inventory: **0**.
- Existing multifunction-printer scan capability and photo-only/film scanners were not assumed to constitute a dedicated document-scanner category.
- The category is independently supported by current UK and US buying guides and product comparisons.

## Candidate and collision QA

- Candidates: **60** (UK 30, US 30).
- IDs: `UK-DS-001..030`, `US-DS-001..030`.
- Exact-normalized unique: **60/60**.
- Pre-existing source collisions: **0**.
- Canonical inventory collisions: **0**.
- Intra-batch duplicates: **0**.
- Rejected candidates: **0**; all 60 passed category and buyer-intent screening.

Coverage includes home office/small business, sheet-fed versus flatbed, ADF capacity, duplex, speed, portability, Wi-Fi/USB/battery, OCR/searchable PDFs, receipt/invoice workflows, Mac/Windows, computer-free scanning, touchscreen, A3, budget/premium tiers, cloud upload and grounded model comparisons.

## Evidence reviewed

### UK
- Testix, *Best Document Scanner 2026 — Top UK Picks for Home & Office*, dated 3 December 2026: https://testix.co.uk/test/best-document-scanner . It compares nine scanners across sheet-fed, flatbed, portable, duplex and wireless functions, based on its described review of products and retailer reviews.
- UniDoc Solutions, *Best Portable Document Scanner UK 2026*, updated 9 November 2026: https://www.unidocsolutions.co.uk/guides/best-portable-scanners-uk/ . It covers portable ADF/feed scanners and handheld wand scanners for travel/field use.
- Epson UK, *Scanner buying guide*: https://www.epson.co.uk/en_GB/buying-guides/scanner-buying-guide . Manufacturer source for scanner classes and current business scanner range.

### US
- The Printer Review, *The best document scanners*, 26 November 2026: https://theprinterreview.com/buying-guides/best-document-scanners . It compares sheet-fed, portable and flatbed models, feeder capacity, duplex, connectivity and software.
- PCMag article syndicated by Yahoo, *The Best Sheetfed Document Scanners for 2026*, 25 August 2026: https://tech.yahoo.com/computing/articles/best-sheetfed-document-scanners-2026-152231316.html . It describes formal repeatable speed tests and desktop/portable scanner comparisons.
- iTechGuides, *Best Scanners of April 2026: Tested Picks by Use*: https://www.itechguides.com/the-best-scanners-weve-tested-april-2026-picks-for-documents-photos-books-and-film/ . It distinguishes dedicated sheet-fed document scanners, flatbeds, high-volume scanners and photo scanners.

Evidence supports category existence and commercial comparison dimensions, not keyword search volume, CPC, difficulty, current stock/prices, or Amazon ASINs. Scanner software/driver support and OS compatibility must be verified at model level. No claim is made that we personally tested products.

## Post-append accounting

- Source before batch: **7,570 rows / 7,563 unique** (UK 3,378; US 4,185).
- New candidates: **60** (UK 30; US 30), all unique and non-colliding.
- Source after batch: **7,630 rows / 7,623 unique** (UK **3,408**; US **4,215**).
- Canonical inventory: **1,000 unique**, unchanged.
- Cross-layer overlap: **7**, unchanged.
- Combined unique inventory: **7,623 + 1,000 - 7 = 8,616 / 12,527 (68.78%)**.
- Remaining: **3,911**.
- Existing duplicate excess rows, cross-layer overlap phrases and historical ledger rows remain unchanged and distinct.

## Limitations and non-actions

Candidate acceptance is not semantic approval, measured demand, full SERP qualification, product/ASIN validation, page QA or publication approval. Closed 241/241 semantic-pair and 19/19 SERP-proxy checks were not rerun. No build, CI, PR, merge, deployment, production, website, Cloudflare, DNS, indexing or Amazon changes were made.
