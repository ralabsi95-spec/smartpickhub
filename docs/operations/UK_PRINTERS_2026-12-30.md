# UK A4 printer comparison · 30 December 2026

## Live baseline

[Production marker](https://smartpickhub.net/deployment.json) on main was `635cf1341450a7cc4625a6984f556e84afbb777e`, generated 12:54:57.288 UTC. 41 guides and 161 products. The manager confirmed stand mixers, microwaves, steam irons and US floor cleaners live at this marker. The tracker leaves search metrics empty pending a first 28-day window. [IndexNow run 52754244367, job 163278619108](https://github.com/ralabsi95-spec/smartpickhub/actions/runs/52754244367/job/163278619108) accepted 49 URLs at 12:55:36 UTC. Crawl and indexing remain unknown.

## Candidate on editorial/uk-printer-workflows

41 guides and 163 products. No new route. The only changed guide is `home-printers-us-uk`. Its existing comparison uses a model-specific A4 column. Common tray, print and network features appear once below it. Other guides retain their usual decision column. The original cover inputs, old product records, tags and both purchase placements remain intact.

[Office ledger](reserve-office-01.csv) has 20 accepted decisions across all categories, including 5 already addressed, 14 extensions and 1 US opportunity. The UK printer subset contains two existing answers (general laser and mono documents) and nine extensions. Candidate coverage by CSV line including the header follows.

- 67, 70, 71 (P) — opening print-only versus multifunction choice, shared network setup and the two-sided document example.
- 79, 87, 90 (C) — colour laser versus LED, shared feeder use and wired versus wireless access.
- 91, 92, 95 (C) — duplex originals, A4 letterhead feeds and copying from glass versus feeder.

No additional accepted keys or published coverage claimed. UK evidence reviewed 30 December 2026.

- [HL-L2445DW](https://store.brother.co.uk/devices/laser/hl/hll2445dw) and [DCP-L2660DW](https://store.brother.co.uk/devices/laser/dcp/dcpl2660dw) share automatic duplex output and a 250-sheet main tray. Only the DCP of this pair copies and scans.
- [HP 3302fdw UK](https://support.hp.com/gb-en/product/product-specs/hp-color-laserjet-pro-mfp-3301-3304-3388-printer-series/model/2101440361) and [data sheet](https://www8.hp.com/h20195/V2/GetPDF.aspx/c08908653#page=3) support 499Q8F, duplex ADF, single-sheet priority input and 250-sheet main tray. Compare [MFC-L8390CDW](https://store.brother.co.uk/devices/laser/mfc/mfcl8390cdw) with 30-sheet multipurpose input. [MFC-L3740CDW](https://store.brother.co.uk/devices/laser/mfc/mfcl3740cdw) and [HL-L3240CDW](https://store.brother.co.uk/devices/laser/hl/hll3240cdw) round out the colour LED choices.
- Both additions use UK model searches only. No direct listing, price, availability or running cost verified.

## Release and next work

Manager to check CI and preview, merge if green, verify live marker, guide and guarded IndexNow outcome. Revert this focused change via PR if needed. For [brief U](RESERVE_OFFICE_01.md), verify US HP 3301fdw and Brother HL-L2460DW tray changes and automatic duplex for Letter and Legal separately, check flatbed, feeder and long-original copying where applicable, and qualify another US colour option before deciding on a separate route.

Local QA passed with DEPLOYMENT_ENV=production and PUBLIC_SITE_URL=https://smartpickhub.net. An initial smoke run omitted the latter and expected a legacy host. Build, catalogue, distribution and smoke passed (50 HTML pages). Astro check returned one unrelated hint and no errors or warnings. Chromium at 320 and 1280 CSS pixels showed six comparison rows, no page overflow, two correctly tagged UK search links per addition and zero axe violations under the selected WCAG A/AA tags. Automated checks cannot establish full conformance.
