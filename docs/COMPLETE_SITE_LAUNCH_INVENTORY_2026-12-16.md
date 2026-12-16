# SmartPickHub — complete-site launch inventory
**Audit date:** 16 December 2026  
**Repository:** `ralabsi95-spec/smartpickhub`  
**Working branch:** `launch/page-pipeline-parallel-20261209`  
**Catalogue source:** `src/data/products.json` (blob `14c8b8560d4741e38e09c45d656b2607673e5d42`)  
**Prior reconciliation checkpoint:** `5100847ed0b9d496f723a26709d45e7fc2030cac`

## 1. Catalogue inventory

Verified directly from the current branch catalogue:
- **37 guide records**
- **146 product records**
- **25 approved/published guides / 100 products**
- **12 draft guides / 46 products**

The approved guide baseline is retained as-is. Drafts remain excluded from production until both publication status and editorial status pass the catalogue gate.

| Guide slug | Guide | Products | Current state |
|---|---|---:|---|
| `home-office-ergonomics-us-uk` | Home Office Ergonomics: Practical Keyboard and Mouse Options for US & UK Buyers | 4 | Approved / published |
| `portable-power-travel-tech-us-uk` | Portable Power & Travel Tech: Power Banks and Compact Power Stations | 4 | Approved / published |
| `smart-home-security-cameras-us-uk` | Smart Home Security Cameras: Battery, Solar and Wi-Fi Options | 4 | Approved / published |
| `wifi-7-home-mesh-routers-us-uk` | Wi-Fi 7 Home Routers & Mesh Systems: Options for US and UK Homes | 4 | Approved / published |
| `usb-c-gan-chargers-us-uk` | USB-C GaN Chargers: Multi-Port Laptop and Phone Charging for US & UK | 4 | Approved / published |
| `webcams-video-calls-streaming-us-uk` | Best Webcams for Video Calls and Streaming: 4K and 1080p Options for US & UK | 4 | Approved / published |
| `4k-usb-c-monitors-home-office-us-uk` | 4K USB-C Monitors for Home Offices and Creators: US & UK Buying Guide | 4 | Approved / published |
| `thunderbolt-usb-c-docking-stations-us-uk` | Best Thunderbolt and USB-C Docking Stations for Laptop Setups: US & UK Guide | 4 | Approved / published |
| `portable-ssd-external-storage-us-uk` | Best Portable SSDs for Fast External Storage: US & UK Buying Guide | 4 | Approved / published |
| `air-fryers-us-uk` | Air Fryers for US & UK Kitchens: Single-Basket, Dual-Zone and Steam Models | 4 | Approved / published |
| `cordless-vacuum-cleaners-us-uk` | Cordless Vacuum Cleaners: Comparing Stick Vacuums for US & UK Homes | 4 | Approved / published |
| `cordless-drills-us-uk` | Cordless Drills for DIY and Home Projects: US & UK Buying Guide | 4 | Approved / published |
| `robot-vacuum-mops-us-uk` | Robot Vacuum and Mop Combos: Navigation, Docking and Floor-Care Choices | 4 | Approved / published |
| `noise-cancelling-headphones-us-uk` | Noise-Cancelling Over-Ear Headphones: Comfort, Calls and Battery Choices | 4 | Approved / published |
| `wireless-earbuds-us-uk` | Wireless Earbuds: ANC, Fit, Battery and Phone Compatibility | 4 | Approved / published |
| `home-air-purifiers-us-uk` | Home Air Purifiers: Room Size, Filters and Smart Features | 4 | Approved / published |
| `espresso-coffee-machines-us-uk` | Home Espresso Machines: UK Sage Models Compared (US Breville Equivalents) | 4 | Approved / published |
| `tablets-for-work-study-us-uk` | Tablets for Work, Study and Everyday Use: iPad Models Compared | 4 | Approved / published |
| `dash-cams-us-uk` | Dash Cameras: Resolution, Field of View and Parking Features | 4 | Approved / published |
| `portable-projectors-us-uk` | Portable Projectors: Brightness, Battery and Streaming Features | 4 | Approved / published |
| `home-nas-storage-us-uk` | Home and Small-Business NAS: Drive Bays, Network Ports and Expansion | 4 | Approved / published |
| `electric-toothbrushes-us-uk` | Electric Toothbrushes: Pressure Sensors, Modes and App Guidance | 4 | Approved / published |
| `gaming-mice-us-uk` | Wireless Gaming Mice: Shape, Weight, Sensor and Connection | 4 | Approved / published |
| `smartwatches-us-uk` | Smartwatches for Everyday Use and Sport: Apple and Garmin Compared | 4 | Approved / published |
| `home-printers-us-uk` | Home and Small-Office Printers: UK Buying Guide to Colour and Mono Laser Models | 4 | Approved / published |
| `sewing-machines-uk-buying-guide` | Sewing Machines UK: Mechanical and Computerised Models Compared | 4 | Draft / incomplete |
| `garment-steamers-uk-buying-guide` | Handheld Garment Steamers UK: Tank Size, Steam Output and Model Comparison | 3 | Draft / incomplete |
| `electric-shavers-uk-buying-guide` | Electric Shavers UK: Foil vs Rotary, Replacement Heads and Cleaning Systems | 4 | Draft / incomplete |
| `car-battery-chargers-uk-buying-guide` | Car Battery Chargers UK: Smart Chargers, AGM Support and Battery Maintenance | 3 | Draft / incomplete |
| `tyre-inflators-uk-buying-guide` | Portable Tyre Inflators UK: Cordless vs 12V, Auto-Stop and Duty Cycle | 4 | Draft / incomplete |
| `travel-backpacks-uk-buying-guide` | Travel Backpacks UK: 30L vs 40L, Carry-On Dimensions and Harness Design | 4 | Draft / incomplete |
| `cabin-luggage-uk-airline-size-buying-guide` | Cabin Luggage UK: Airline Size Rules, Underseat Bags and 55cm Suitcases | 3 | Draft / incomplete |
| `dehumidifiers-uk-buying-guide` | Best Dehumidifiers UK: Practical Buying Guide for Damp, Condensation and Laundry | 5 | Draft / incomplete |
| `heated-clothes-airers-uk-buying-guide` | Best Heated Clothes Airers UK: Compare Tower, Mini and Drying Pod Designs | 4 | Draft / incomplete |
| `water-flossers-uk-buying-guide` | Water Flossers UK: Cordless and Countertop Models Compared | 4 | Draft / incomplete |
| `portable-air-conditioners-uk-buying-guide` | Portable Air Conditioners UK: BTU, Room Size and Inverter Models Compared | 4 | Draft / incomplete |
| `food-dehydrators-uk-buying-guide` | Food Dehydrators UK: Stackable Trays vs Shelf-Style Machines | 4 | Draft / incomplete |

## 2. Existing site routes and support surface

| Route / asset | Source file | State | Release action |
|---|---|---|---|
| `/` | `src/pages/index.astro` | Exists | Verify production guide/product counts, featured guides, metadata and responsive layout. |
| `/guides/` | `src/pages/guides/index.astro` | Exists | Verify filters/search and production-only approved-guide filtering. |
| `/guides/{slug}/` | `src/pages/guides/[slug].astro` | Exists | Verify all approved routes, product cards, upper/lower CTA placement, schema, metadata and mobile rendering. |
| `/about/` | `src/pages/about.astro` | Exists | Review consistency with actual operator and editorial practice; no invented identity. |
| `/how-we-research/` | `src/pages/how-we-research.astro` | Exists | Verify statements match actual source and testing workflow. |
| `/affiliate-disclosure/` | `src/pages/affiliate-disclosure.astro` | Exists | Verify Amazon US/UK disclosures and link labelling. |
| `/404/` | `src/pages/404.astro` | Exists | Include in route and accessibility checks. |
| `/rss.xml` | `src/pages/rss.xml.js` | Exists | Confirm approved-only filtering and correct URLs/images/dates. |
| `/sitemap.xml` | `src/pages/sitemap.xml.js` | Exists | Confirm only production-approved guides and all required support routes; source currently prefers `updatedAt` then `publishedAt` for guide lastmod. |
| `/robots.txt` | `src/pages/robots.txt.js` | Exists | Confirm preview disallow and production allow + sitemap URL in built and live outputs. |
| `/contact/` | No route found | **Blocked** | Needs verified public contact address and owner decision on email-only vs form and message handling. |
| `/privacy/` | No route found | **Blocked** | Needs actual analytics, cookies, logs, processors, data flows, retention and consent facts. |
| `/terms/` | No route found | **Blocked** | Needs public operator identity and intended governing-law jurisdiction; must describe only services actually offered. |

## 3. Product and content readiness

**Incomplete:** all 12 draft guides and their 46 product records remain in Draft. The current catalogue has family-level phrase alignments for 10 drafts (464 phrases), plus 29 UK water-flosser and 30 UK food-dehydrator phrases that can be routed into their corresponding UK drafts. This is routing only, not content coverage or QA.

Known recent work:
- Dehumidifiers UK received a source correction on 16 December. The unsupported 10°C DD8L Pro extraction table was removed and manufacturer-manual facts were corrected. The guide remains Draft; exact Amazon destination and query-specific SERP checks remain open.
- The other draft guides still require their recorded exact-model, seller/bundle, regional, source and technical checks. Do not repeat already documented source work without a specific gap.
- Verify all 46 draft product records for model identity, regional SKU, manufacturer source, marketplace destination, seller/bundle caveats and supported claims. Never invent ASINs, direct URLs, prices, ratings, stock, warranties or accessories.

## 4. Phrase coverage dependency

- Current unique phrase inventory: **8,876 / 12,527**; **3,651** are not yet collected.
- The 8,876 baseline has four routing states: 1,937 existing-guide suggestions (not content verified), 3,092 new-category candidates (67 provisional clusters), 634 adjacent-intent reviews, and 3,213 unmapped phrases (79 source families).
- A first-pass catalogue reconciliation is recorded in `docs/PHRASE_FAMILY_TO_CATALOGUE_RECONCILIATION_2026-12-16.md`.
- Do not create one page per phrase. Every available phrase must eventually map to a canonical guide and a specific section/FAQ/comparison, or a reasoned distinct-guide/review disposition. No phrase may be marked content-covered or QA-passed merely because a route is suggested.
- Preserve UK/US distinctions. The UK-first catalogue policy does not justify copying UK models, specifications or links into US pages.

## 5. Technical and release dependencies

| Dependency | State | Evidence / next action |
|---|---|---|
| Catalogue validation | Not run for the full release candidate in this audit | Run `npm run validate` in an isolated checkout after content freeze. |
| Astro type/content check | Not run for the full release candidate in this audit | Run `npm run check`. |
| Build | Not run | `npm run build` triggers prebuild image audit/generation and postbuild social snippets/deployment marker/distribution checks; use an isolated checkout and inspect side effects first. |
| Distribution validation | Not run on a new full-site candidate | Run `npm run distribution:check` after build. |
| Smoke tests | Not run on a new full-site candidate | Run `npm run smoke` against the built output. |
| Accessibility | Not run on a new full-site candidate | Run `npm run accessibility`; existing workflow notes an incomplete route list for 404/how-we-research. |
| Browser/mobile/desktop | Unknown for the current full candidate | Inspect actual rendered pages at narrow and wide viewports. |
| Image provenance/rights/alt text | Not closed for all 37 guides | Audit every generated/used image and its provenance/alt text. |
| Links / Amazon UK tag | Requires full catalogue validation | Check destinations and `smartpickhubu-21`; distinguish marketplace search links from verified direct product links. |
| Sitemap / robots / canonical / JSON-LD | Source exists; release-wide output not verified | Validate built and live files and structured data. |
| Preview access restriction | **Unknown / unresolved** | noindex and robots disallow are not access control; do not treat preview as private. |
| Deployment mechanism | **Unknown** | The GitHub QA workflow has no Cloudflare deployment step; confirm external Pages integration and branch mapping. |
| Backup / rollback | **Unknown** | Establish current production backup/release rollback path before deploying. |
| Current-domain live verification | Pending | Deploy only after gates pass; verify `https://smartpickhub.pages.dev/` with owner. |
| .com migration | Deferred | Only after current-domain deployment is stable and verified. |

## 6. Release blockers and owner-dependent facts

1. Twelve Draft guides / 46 products are not release-ready yet.
2. The full 8,876 phrase coverage map is not yet integrated into actual guide sections; another 3,651 phrases remain uncollected.
3. Contact, Privacy and Terms routes are absent and depend on verified owner facts in `docs/SITE_SUPPORT_PAGES_OWNER_FACTS_2026-12-16.md`. No fake contact details, operator identity, analytics/cookie statements, data retention, legal jurisdiction or company address may be supplied.
4. Preview access protection is not confirmed.
5. Cloudflare Pages deployment path, production branch mapping, backup and rollback are not confirmed.
6. Release-wide QA must be rerun after final content changes in an isolated environment; source inspection is not a passing build or browser test.

## 7. Safeguards and non-actions

- Work only on `launch/page-pipeline-parallel-20261209`; do not alter `main`, the research branch, production, Cloudflare, DNS, Amazon account settings or domain registration.
- Keep the 25 approved guides unchanged unless a specific defect is evidenced and separately scoped.
- Keep incomplete guides in Draft and out of production output.
- Do not trigger a production deployment from this audit.
- No build, test suite, publication-status change, deployment, Cloudflare/DNS, Search Console, Amazon Associates or .com action occurred in this inventory pass.

## 8. Next execution order

1. Complete phrase-level routing for the existing 8,876 inventory, correcting false historical mappings and attaching specific guide sections.
2. Finish and validate the 12 draft guides / 46 product records, prioritising documented factual/model gaps.
3. Make defensible guide-vs-section decisions for the 67 + 79 families; only create pages for distinct, supported buyer tasks.
4. Collect and integrate the remaining 3,651 unique phrases as the research workstream supplies them.
5. Obtain the owner facts needed for Contact / Privacy / Terms.
6. Freeze the full site scope; run full QA, browser/accessibility/performance/image/SEO checks in isolation.
7. Confirm preview protection, deployment mapping and rollback; then deploy to the existing domain and verify live with the owner.
8. Plan the .com migration only after current-domain stability is confirmed.

**Audit conclusion:** the catalogue baseline is real and verified, but the complete site is not yet launch-ready. The 25 approved guides are protected; the 12 drafts, phrase-to-content coverage, legal/support routes and release dependencies remain open.