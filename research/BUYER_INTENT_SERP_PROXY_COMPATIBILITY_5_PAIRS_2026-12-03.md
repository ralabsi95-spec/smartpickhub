# SERP proxy review — 5 model compatibility and door-fit pairs
**Date:** 3 December 2026  
**Repository:** `ralabsi95-spec/smartpickhub`  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Queue:** `research/BUYER_INTENT_SEMANTIC_HUMAN_REVIEW_CATEGORY_QUEUE_2026-12-03.csv`

## Scope
Reviewed five previously unreviewed pairs from the existing 241-pair queue. This is a category/manufacturer evidence pass to sharpen page-treatment hypotheses. It is **not** a controlled Google organic top-10 capture and does not establish SERP URL overlap, search volume, KD, CPC, or final URL approval.

## Results

| Pair | Market | Provisional disposition | Confidence | Page treatment |
|---|---|---|---|---|
| UK-EB-001 / UK-EB-002 | UK | KEEP_DISTINCT | High | One EcoFlow compatibility guide; separate model rows |
| UK-EB-012 / UK-EB-013 | UK | KEEP_DISTINCT | High | One comparison table; distinct expansion limits |
| US-EB-011 / US-EB-012 | US | KEEP_DISTINCT | High | DELTA 3-series model compatibility matrix |
| US-EB-013 / US-EB-014 | US | KEEP_DISTINCT | High | One compatibility matrix; exact battery/station SKU matching |
| US-LK-001 / US-LK-009 | US | LIKELY_SAME_INTENT | High | One front-door smart-lock guide with metal-door fit section |

## Technical findings

### EcoFlow DELTA 2 vs DELTA 2 Max compatibility
The exact station model matters. EcoFlow documentation describes several cross-compatible combinations, so a superficial “different model means incompatible” assumption would be wrong. Conversely, the different extra-battery SKUs must not be treated as identical. The right content unit is a compatibility matrix with exact station and battery model names, regional SKU/manual checks, and supported battery count.

### DELTA 2 vs DELTA 2 Max expansion capacity
The buyer asks for the maximum expansion capacity of two distinct stations. EcoFlow UK states that DELTA 2 Max can connect up to two extra batteries and reach 6,144Wh. EcoFlow's DELTA 2 FAQ describes one extra-battery extension. This is a real technical difference and merits distinct model rows, but not necessarily separate URLs.

### DELTA 3 vs DELTA 3 Plus
EcoFlow's DELTA 3 Plus manual lists multiple compatible Smart Extra Battery models, including DELTA 3, DELTA Pro 3, DELTA 2 and DELTA 2 Max. The product-family material also describes a connection method involving an XT150 output cable. Preserve the exact model query variants and verify the non-Plus DELTA 3 manual independently before stating identical compatibility.

### Smart lock for a front door vs a metal front door
The core purchase task remains front-door smart-lock selection. Metal construction is an installation/fit qualifier, not automatically a separate product class. Manufacturer fit guides focus on the exact lock's door-thickness range, backset, cross-bore and edge-bore dimensions. They do not justify a blanket claim that every smart lock fits every steel/aluminium door. Keep a metal-door section and require model-specific confirmation.

## Evidence reviewed
- EcoFlow UK DELTA 2 Max FAQ: https://www.ecoflow.com/uk/support/faq?category=ecoflow-delta-2-max&page=2
- EcoFlow UK DELTA 2 Max product page: https://www.ecoflow.com/uk/delta-2-max-portable-power-station
- EcoFlow UK DELTA 2 Max Smart Extra Battery page: https://uk.ecoflow.com/collections/all-solar-panels-extra-batteries/products/delta-2-max-smart-extra-battery
- EcoFlow US Smart Extra Batteries compatibility overview: https://us.ecoflow.com/pages/smart-extra-batteries
- EcoFlow DELTA 2 US FAQ: https://www.ecoflow.com/us/support/faq?category=ecoflow-delta-2
- EcoFlow DELTA 3 Plus manual: https://manuals.ecoflow.com/cn/product/delta-3-plus?lang=en_US
- EcoFlow DELTA 3 Plus US product page: https://us.ecoflow.com/collections/delta-series/products/delta-3-plus-portable-power-station
- ULTRALOQ door compatibility guidance: https://support.ultraloq.com/hc/en-us/articles/40568881835289-Can-ULTRALOQ-Smart-Lock-be-installed-on-My-Door
- Schlage Control deadbolt installation instructions: https://commercial.schlage.com/content/dam/allegion-us-2/web-documents-2/InstallInstructions/Schlage_Control_Deadbolt_Installation_Instructions_013814.pdf

## Limitations and controls
- All five remain **provisional page-treatment hypotheses**.
- No Google Top-10 URLs were captured; no overlap percentage is calculated.
- No original phrase, source CSV, canonical inventory, exact-duplicate register, queue row or owner disposition was edited.
- No products, guides, ASINs, affiliate URLs, page map, redirects, `main`, production, tests, GitHub Actions, PR, merge or deployment were changed/run.
- All work remains on the research branch.
