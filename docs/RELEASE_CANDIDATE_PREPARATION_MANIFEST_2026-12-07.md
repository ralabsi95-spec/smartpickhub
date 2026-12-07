# SmartPickHub — Release Candidate Preparation Manifest
**Date:** 7 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Purpose:** Prepare the complete existing catalogue and website for owner review; this document does not authorise publication, deployment, indexing, domain purchase or production changes.

## 1. Owner priority decision
The immediate priority is now to prepare the existing material for release. The 10,000-candidate milestone is no longer a prerequisite for completing the release candidate or preparing an owner-review build. Keyword expansion is paused while the existing catalogue and site are brought to a reviewable state; expansion can resume after owner review and launch.

## 2. Exact catalogue inventory
Read directly from `src/data/products.json` on this branch:
- **25 approved guides / 100 products** already approved and present in the existing production baseline.
- **7 draft guides / 25 candidate products** remain research-only.
- **32 guides / 125 product records** total in the research-branch catalogue.
- Do not re-import or rewrite the existing 25 approved guides / 100 products.

### Existing approved guides — preserve unchanged
| Slug | Guide | Products | State | Editorial state |
|---|---|---:|---|---|
| `home-office-ergonomics-us-uk` | Home Office Ergonomics: Practical Keyboard and Mouse Options for US & UK Buyers | 4 | published | Approved for publication |
| `portable-power-travel-tech-us-uk` | Portable Power & Travel Tech: Power Banks and Compact Power Stations | 4 | published | Approved for publication |
| `smart-home-security-cameras-us-uk` | Smart Home Security Cameras: Battery, Solar and Wi-Fi Options | 4 | published | Approved for publication |
| `wifi-7-home-mesh-routers-us-uk` | Wi-Fi 7 Home Routers & Mesh Systems: Options for US and UK Homes | 4 | published | Approved for publication |
| `usb-c-gan-chargers-us-uk` | USB-C GaN Chargers: Multi-Port Laptop and Phone Charging for US & UK | 4 | published | Approved for publication |
| `webcams-video-calls-streaming-us-uk` | Best Webcams for Video Calls and Streaming: 4K and 1080p Options for US & UK | 4 | published | Approved for publication |
| `4k-usb-c-monitors-home-office-us-uk` | 4K USB-C Monitors for Home Offices and Creators: US & UK Buying Guide | 4 | published | Approved for publication |
| `thunderbolt-usb-c-docking-stations-us-uk` | Best Thunderbolt and USB-C Docking Stations for Laptop Setups: US & UK Guide | 4 | published | Approved for publication |
| `portable-ssd-external-storage-us-uk` | Best Portable SSDs for Fast External Storage: US & UK Buying Guide | 4 | published | Approved for publication |
| `air-fryers-us-uk` | Air Fryers for US & UK Kitchens: Single-Basket, Dual-Zone and Steam Models | 4 | published | Approved for publication |
| `cordless-vacuum-cleaners-us-uk` | Cordless Vacuum Cleaners: Comparing Stick Vacuums for US & UK Homes | 4 | published | Approved for publication |
| `cordless-drills-us-uk` | Cordless Drills for DIY and Home Projects: US & UK Buying Guide | 4 | published | Approved for publication |
| `robot-vacuum-mops-us-uk` | Robot Vacuum and Mop Combos: Navigation, Docking and Floor-Care Choices | 4 | published | Approved for publication |
| `noise-cancelling-headphones-us-uk` | Noise-Cancelling Over-Ear Headphones: Comfort, Calls and Battery Choices | 4 | published | Approved for publication |
| `wireless-earbuds-us-uk` | Wireless Earbuds: ANC, Fit, Battery and Phone Compatibility | 4 | published | Approved for publication |
| `home-air-purifiers-us-uk` | Home Air Purifiers: Room Size, Filters and Smart Features | 4 | published | Approved for publication |
| `espresso-coffee-machines-us-uk` | Home Espresso Machines: UK Sage Models Compared (US Breville Equivalents) | 4 | published | Approved for publication |
| `tablets-for-work-study-us-uk` | Tablets for Work, Study and Everyday Use: iPad Models Compared | 4 | published | Approved for publication |
| `dash-cams-us-uk` | Dash Cameras: Resolution, Field of View and Parking Features | 4 | published | Approved for publication |
| `portable-projectors-us-uk` | Portable Projectors: Brightness, Battery and Streaming Features | 4 | published | Approved for publication |
| `home-nas-storage-us-uk` | Home and Small-Business NAS: Drive Bays, Network Ports and Expansion | 4 | published | Approved for publication |
| `electric-toothbrushes-us-uk` | Electric Toothbrushes: Pressure Sensors, Modes and App Guidance | 4 | published | Approved for publication |
| `gaming-mice-us-uk` | Wireless Gaming Mice: Shape, Weight, Sensor and Connection | 4 | published | Approved for publication |
| `smartwatches-us-uk` | Smartwatches for Everyday Use and Sport: Apple and Garmin Compared | 4 | published | Approved for publication |
| `home-printers-us-uk` | Home and Small-Office Printers: UK Buying Guide to Colour and Mono Laser Models | 4 | published | Approved for publication |

### Draft guides — not approved for publication
| Slug | Guide | Products | State | Editorial state |
|---|---|---:|---|---|
| `sewing-machines-uk-buying-guide` | Sewing Machines UK: Mechanical and Computerised Models Compared | 4 | draft | Draft — pending final SERP, availability and owner approval |
| `garment-steamers-uk-buying-guide` | Handheld Garment Steamers UK: Tank Size, Steam Output and Model Comparison | 3 | draft | Draft — pending final SERP, availability and owner approval |
| `electric-shavers-uk-buying-guide` | Electric Shavers UK: Foil vs Rotary, Replacement Heads and Cleaning Systems | 4 | draft | Draft — pending final SERP, availability and owner approval |
| `car-battery-chargers-uk-buying-guide` | Car Battery Chargers UK: Smart Chargers, AGM Support and Battery Maintenance | 3 | draft | Draft — pending full validation, retailer checks and owner approval |
| `tyre-inflators-uk-buying-guide` | Portable Tyre Inflators UK: Cordless vs 12V, Auto-Stop and Duty Cycle | 4 | draft | Draft — pending full SERP review, retailer/Amazon verification and owner approval |
| `travel-backpacks-uk-buying-guide` | Travel Backpacks UK: 30L vs 40L, Carry-On Dimensions and Harness Design | 4 | draft | Draft — pending full SERP review, airline policy checks, retailer/Amazon verification and owner approval |
| `cabin-luggage-uk-airline-size-buying-guide` | Cabin Luggage UK: Airline Size Rules, Underseat Bags and 55cm Suitcases | 3 | draft | Draft — airline-policy matrix dated 1 December 2026; pending repeat policy check, retailer/Amazon verification and owner approval |

## 3. Draft release gates
All seven drafts have complete structural fields in the 6 December preflight (25/25 product source fields, source notes, UK/US marketplace search identifiers and pros/cons; zero ASIN-shaped identifiers; zero product image metadata). This is schema presence, not content accuracy or retailer verification.

| Draft | Required remaining work |
|---|---|
| Sewing Machines UK | Final query-level SERP grouping; verify exact UK retailer/Amazon listing and bundle; final editorial review |
| Garment Steamers UK | Recheck exact tank/bundle configuration and all product claims; verify retailer/Amazon listings; final SERP/editorial review |
| Electric Shavers UK | Verify replacement-head and cleaning-station compatibility by exact type number; retailer/Amazon bundle verification; final SERP/editorial review |
| Car Battery Chargers UK | Recheck exact UK CTEK MXS 5.0 POWER KIT variant/item 40-698, manual and battery capacity; verify retailer/Amazon listings; safety/editorial review |
| Portable Tyre Inflators UK | Verify exact retail bundle, manual duty-cycle/cooling limits and electrical/socket compatibility; retailer/Amazon check; final query-level SERP review |
| Travel Backpacks UK | Recheck official airline allowance matrix and fare/under-seat distinctions; retailer/Amazon checks; finish SERP overlap review with cabin luggage |
| Cabin Luggage UK | Recheck all airline policies immediately before publication; confirm exact model/SKU dimensions and bundles; retailer/Amazon checks; final SERP/editorial review |

Do not create ASINs, direct product URLs, current prices, ratings, stock claims, or hands-on test statements. Marketplace identifiers remain search phrases, not verified product links. Do not add product images without exact-model identity and documented commercial-use rights.

## 4. Site implementation readiness
Source inspection confirms these safeguards are already implemented on this branch:
- Preview builds include all 32 guide records and visibly label drafts; meta robots is noindex/nofollow and preview robots.txt disallows crawling.
- Production builds, home, guide index, direct guide routes and sitemap include only guides with `publicationStatus=published` and `editorialStatus=Approved for publication`.
- `scripts/validate-distribution.mjs` checks the generated route set against the environment-specific eligibility rule.
- About page is present and linked; Affiliate Disclosure and How We Research pages are present.

**Critical preview caveat:** the preview URL is explicitly not access-restricted. noindex and robots.txt are not access control. Do not deploy drafts to this public preview until access protection is confirmed or enabled by the owner/Cloudflare administrator. Do not claim a preview is live.

## 5. Public trust/legal pages and owner inputs
Still missing:
- Contact page and a real public contact email.
- Privacy/data-use disclosure based on actual Cloudflare logs, analytics, cookies, consent tools and third-party services.
- Terms page with accurate operator/business and jurisdiction details where applicable.

Do not invent an email, postal address, legal entity, analytics/cookie behaviour, privacy contact or terms. The owner must provide/confirm these facts before finalising the pages.

## 6. Consolidated QA — run once on a frozen release candidate
Not run yet. After editorial decisions and owner inputs are complete, freeze a release SHA and run one consolidated pass:
1. `npm ci`, `npm run check`, `npm run validate`, `npm run build`.
2. Confirm production output contains exactly the approved route set and no draft URLs.
3. Confirm preview output contains the intended review set, with noindex/nofollow and robots disallow; separately verify access protection before any draft preview is shared.
4. Run smoke, internal/external link, affiliate rel/sponsored and tracking-ID checks, sitemap/canonical/robots/JSON-LD/RSS checks.
5. Run image/distribution, accessibility, mobile/desktop, security/dependency and performance checks.
6. Save the complete test report/artifacts and inspect the actual preview on desktop and mobile.
7. Do not merge or deploy production until explicit owner approval.

## 7. Keyword inventory — keep counts distinct
- Source-level candidate baseline after the 7 December addition: **5,790 batch-source rows**, **5,783 exact-normalized unique batch-source phrases**, plus **1,000 canonical inventory phrases** with zero exact overlap = **6,783 exact-normalized unique candidates**.
- Market totals: UK **3,533**; US **3,250**.
- Historical audit chunks contain 5,677 rows and overlap 4,677 source records plus the 1,000 canonical inventory; they are audit mirrors, not additional candidate phrases.
- The combined raw appearance count across current source rows, canonical inventory and historical audit chunks is **12,467**, not 12,467 unique opportunities.
- 241/241 semantic review remains closed. The 19 proxy SERP groups remain reviewed; controlled Google capture is still 0/19 pairs and 0/38 query captures.
- None of these keyword counts is measured search volume or a count of publishable pages.

## 8. Current action boundary
No catalogue publication status, production branch, production site, Cloudflare settings, DNS, domain, sitemap submission, indexing request, Pinterest post, IndexNow request, PR, merge, build, test, CI or deployment was changed/run in this preparation update. Work remains research-only on this branch.


## 9. Internal draft-guide audit update — 7 December 2026
The seven draft guides / 25 product records have now received an internal content/schema review. See `docs/DRAFT_GUIDE_CONTENT_AUDIT_2026-12-07.md`.

- All seven draft records contain title, summary, introduction and checklist.
- All 25 products contain the expected model name, best-for text, `uk_identifier`, `us_identifier`, pros, cons, verdict, HTTPS source URL and source note.
- The guide template consumes the expected marketplace identifier and evidence fields. No schema mismatch was found.
- This review did not verify live source pages, exact retail bundles, Amazon results, airline policy currency or Google SERP overlap. No draft is approved for publication by this audit.
- Internal completeness review is closed; do not repeat it unless source data changes.

### Outstanding evidence gates
- Sewing machines: exact retailer bundle and query-level SERP grouping.
- Garment steamers: Philips STH5030/20 tank/accessory SKU and exact retailer bundles.
- Electric shavers: replacement-head/cleaning-station compatibility by exact type number and Philips X9000/30 bundle.
- Battery chargers: exact CTEK 40-698 manual/accessory/capacity limits and model-specific chemistry/capacity confirmation.
- Tyre inflators: manual duty-cycle/cooling limits, supplied accessories and electrical/socket compatibility; Halfords specifications where available.
- Travel backpacks and cabin luggage: refresh official airline policies immediately before publication and complete cross-guide SERP overlap checks.
