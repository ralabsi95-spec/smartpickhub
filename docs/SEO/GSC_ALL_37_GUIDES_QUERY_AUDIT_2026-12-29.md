# Google Search Console Query Audit — All 37 Buying Guides

**Audit date:** 2026-12-29  
**Property:** https://smartpickhub.net/  
**Window:** Last 3 months (Google Search Console; recent days may be incomplete)  
**Method:** For each of the 37 published guide URLs, request query-dimension performance filtered to that exact page. Do not infer queries where GSC returns no query rows.

## Executive result

- Audited all 37 published guide URLs individually.
- Query rows were returned for 13 guide URLs; these are the pages with observed query-level evidence in this extraction.
- Those 13 guides are already covered by the query-led content work in PR #59 (Cabin Luggage), PR #60 (Electric Shavers), and PR #61 (11-guide FAQ batch).
- The other 24 guides returned no query rows in this query-level extraction. This does **not** mean they have zero impressions: page-level GSC data shows impressions for some of them, but no query rows were returned for those pages in this report.
- No further keyword or FAQ changes are recommended for the 24 pages without query evidence. Wait for more query data rather than inventing intent.

## Query-evidence pages and completed work

| Guide | Query evidence observed | Work status |
|---|---|---|
| Cabin Luggage | airline luggage size; cabin case size; carry-on dimensions; suitcase sizes and related variants | PR #59 merged |
| Electric Shavers | foil vs rotary shaver; electric shaver rotary vs foil; choosing a shaver | PR #60 merged |
| Food Dehydrators | best industrial dehydrator; multi-tier dehydrator for herbs, fruit and beef jerky | PR #61 merged |
| Gaming Mice | mouse shape; wireless mouse comparison | PR #61 merged |
| Tablets for Work & Study | iPad for work; iPads for work | PR #61 merged |
| Portable SSD | how to choose a portable SSD UK; most reliable portable SSD | PR #61 merged |
| Sewing Machines | how to choose a sewing machine UK; sewing machine mechanical | PR #61 merged |
| Wi-Fi 7 Mesh | best Wi-Fi 7 mesh UK; Wi-Fi 7 mesh; Wi-Fi 7 mesh system | PR #61 merged |
| Webcams | how to choose a webcam UK; webcam vs alternatives UK | PR #61 merged |
| 4K USB-C Monitors | USB-C 4K monitor; USB-C monitor 4K | PR #61 merged |
| Dehumidifiers | how to choose a dehumidifier; UK variant; which dehumidifier | PR #61 merged |
| Car Battery Chargers | how to choose a car battery charger; battery charger warranty | PR #61 merged |
| Portable Air Conditioners | portable AC BTU | PR #61 merged |

## Pages with no query rows in this extraction

These URLs were queried individually; no query rows were returned. Keep their current content unchanged until Search Console exposes query evidence.

- Home Office Ergonomics
- Portable Power & Travel Tech
- Smart Home Security Cameras
- USB-C GaN Chargers
- Thunderbolt / USB-C Docking Stations
- Air Fryers
- Cordless Vacuum Cleaners
- Cordless Drills
- Robot Vacuum & Mop Combos
- Noise-Cancelling Headphones
- Wireless Earbuds
- Home Air Purifiers
- Espresso Coffee Machines
- Dash Cameras
- Portable Projectors
- Home NAS Storage
- Electric Toothbrushes
- Smartwatches
- Home Printers
- Garment Steamers
- Tyre Inflators
- Travel Backpacks
- Heated Clothes Airers
- Water Flossers

## Guardrails

1. A query row is evidence of a search phrase, not proof of search volume or future ranking.
2. Small impression counts are directional only; do not claim statistically meaningful improvement.
3. Do not add generic FAQs to pages without query evidence merely to increase word count.
4. Preserve product records, affiliate destinations and tracking IDs, images, page layout and internal links.
5. Do not submit repeat URL Inspection or IndexNow requests as part of this content audit.
6. Measure clicks, impressions, CTR and average position again after enough time has elapsed; do not rerun audits without a new decision point.

## Completed related changes

- PR #59: Cabin Luggage targeted content correction and related smoke-test fix; merged.
- PR #60: Electric Shavers foil-vs-rotary intent; merged.
- PR #61: 22 query-led FAQs across 11 guides; merged.
- Post-merge GitHub Actions run #996 for PR #61 merge commit completed successfully. Scheduled accessibility and Lighthouse steps were skipped in that push-triggered run; do not misreport them as having run in #996.

## Next action

Wait for additional Search Console query data on the 24 pages without query rows. In the meantime, continue non-content work only where there is a separate, evidence-backed technical issue. Reassess the query data after a meaningful reporting interval rather than repeatedly polling the same low-volume window.
