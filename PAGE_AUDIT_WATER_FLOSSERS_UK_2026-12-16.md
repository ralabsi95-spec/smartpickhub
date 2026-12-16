# Water Flossers UK — model, bundle and retailer audit

**Audit date:** 16 December 2026  
**Branch:** `launch/page-pipeline-parallel-20261209`  
**Guide:** `water-flossers-uk-buying-guide`  
**Status:** Targeted evidence review completed; guide remains Draft and is not approved for publication.

## Scope

Checked the four existing product records against manufacturer documentation and UK retailer/store evidence. No product was added or replaced. No ASIN, price, review score, rating, stock guarantee or hands-on test claim was introduced.

## Product findings

### 1. Waterpik Ultra Professional WP-660UK

- Exact retailer identity: Currys Business identifies model **WP-660UK**, manufacturer part **PIKWP660**, EAN **073950188654**.
- Currys lists 10 speed settings, Floss and Hydro-Pulse Massage modes, 1-minute timer, 90+ seconds reservoir capacity, a two-pin UK shaver-socket plug, 2-year guarantee and **seven tips** in its WP-660UK box contents.
- Currys marked the exact listing out of stock at the audit check.
- Waterpik's current UK Ultra Professional White page identifies a different page SKU (**509752**) and does not explicitly identify it as WP-660UK. Its headline states five tips while the box-content section lists four. Do not use that page to infer the WP-660UK package contents.
- Decision: retain WP-660UK as the exact UK product record; disclose retailer bundle variance and avoid a current availability claim.

Sources:
- https://business.currys.co.uk/catalogue/domestic-appliances/health-wellbeing/electric-toothbrush/waterpik-ultra-professional-wp-660uk-water-flosser-white/N562834W
- https://www.waterpik.co.uk/products/ultra-professional-white-copy

### 2. Waterpik Cordless Advanced WP-560UK

- Waterpik UK's current Cordless Advanced page identifies page SKU **508671**, with three pressure settings, four tips, 45 seconds of reservoir use, rechargeable battery, magnetic USB-A charging puck and 100–240V input. The USB power adapter is not included.
- Waterpik's UK page was marked out of stock at the audit check.
- The official WP-560UK-series quick-start/manual material identifies the WP-560UK family and a four-hour charging instruction; it specifies 100–240VAC, 50/60Hz. The manual also cautions that not all tip types are included in every model.
- Decision: identify the exact UK variant as WP-560UK; retain a model-suffix/package check and do not transfer accessory assumptions from other Cordless Advanced generations.

Sources:
- https://www.waterpik.co.uk/products/white-cordless-advanced
- https://www.waterpik.co.uk/blogs/instructions-and-manuals
- https://m.media-amazon.com/images/I/A1GAiZfD7sL.pdf

### 3. Philips Sonicare Cordless Power Flosser 3000 HX3826/31

- Philips UK documentation confirms exact model **HX3826/31**, 250ml reservoir, Clean and Deep Clean modes, three pressure settings, IPX7 water resistance, 15-second QuadPacer and 2-year limited warranty.
- Philips UK shop package information lists F1 Standard and F3 Quad Stream nozzles, travel pouch, USB-A charging cable and USB wall adapter.
- Philips lists F1/F2/F3 as the compatible tip family; its UK accessory catalogue identifies **HX3042/00** as an F1 Standard nozzle two-pack.
- Philips shop availability messaging was inconsistent during the audit (an in-stock banner and a separate out-of-stock message appeared). No stock claim is retained.
- Decision: retain exact model; include adapter and replacement-tip details, but do not publish price or availability.

Sources:
- https://www.philips.co.uk/p-p/HX3826_31/cordless-power-flosser-3000-oral-irrigator
- https://www.philips.co.uk/shop/UK_Klarna/personal-care/power-flosser/cordless-power-flosser-3000-oral-irrigator/p/HX3826_31
- https://www.philips.co.uk/c-p/HX3826_31/cordless-power-flosser-3000-oral-irrigator

### 4. Panasonic Series 800 EW-DJ86-K511

- Panasonic UK documentation confirms the EW-DJ86 family: 200ml reservoir, five pressure levels, IPX7, USB-C charging in about one hour, 100–240V input, ultrasonic and orthodontic nozzles, and approximately 60 seconds of use at level five.
- Exact UK retail suffix: **EW-DJ86-K511**.
- The main Panasonic product page showed the model as unavailable at the audit check, while the official Panasonic UK Store catalogue listed EW-DJ86-K511 with an Add to Cart option. Treat availability as conflicting and verify at checkout.
- Decision: update the product name to include the exact UK suffix; do not claim unavailable or in stock as a stable fact.

Sources:
- https://www.panasonic.com/uk/consumer/personal-health-care/oral-care/ew-dj86.html
- https://store.eu.panasonic.com/uk/ew-dj86-k511
- https://uk.store.eu.panasonic.com/personal-care/oral-care

## Amazon and affiliate-link disposition

- The catalogue identifiers remain search phrases, not verified ASINs.
- No ASIN was inferred or added.
- No claim is made that an Amazon search destination resolves to the exact seller, bundle or model variant. The Amazon UK destination must remain clearly treated as a marketplace search link unless an exact listing is independently verified.
- The UK tracking ID remains governed by the existing project configuration; no affiliate settings were changed.

## Changes made

- Updated the four existing product records in `src/data/products.json` with exact model, bundle, accessory and dated availability caveats.
- Updated the mirrored draft `content-drafts/water-flossers-uk-buying-guide.md`.
- Preserved four products, the existing guide slug and Draft publication/editorial status.
- Did not change the research branch, production branch, live website, Cloudflare, DNS, Amazon Associates configuration, PRs, merges or deployments.

## Still open before publication

1. Recheck the exact UK retailer and Amazon search destinations immediately before release; do not carry forward the dated stock observations.
2. Verify exact WP-660UK and WP-560UK package/colour suffix at the selected retailer.
3. Confirm Panasonic EW-DJ86-K511 availability at checkout and ensure the UK suffix is the one offered.
4. Review the final page's generated affiliate URLs, structured data, canonical, robots/sitemap behaviour and mobile rendering.
5. Run the approved isolated project QA sequence; no Astro check/build, smoke, accessibility or rendered browser QA was run in this evidence update.
6. Obtain explicit owner approval before changing publication status.

**Result:** Evidence corrections recorded. The guide is still Draft and is not release-ready.

## Affiliate destination code check — 16 December 2026

- Read `src/config/affiliate.ts` and verified that UK marketplace destinations use `https://www.amazon.co.uk` and tracking tag `smartpickhubu-21`.
- The helper treats only a 10-character uppercase alphanumeric value as an ASIN and builds `/dp/{ASIN}`; all four Water Flossers identifiers are descriptive search phrases, so they correctly produce Amazon UK `/s?k={phrase}&tag=smartpickhubu-21` search destinations.
- This confirms the generated destination format and tracking tag in source code only. It does **not** verify Amazon's live search results, exact seller, model suffix, bundle, stock or a direct ASIN listing.
- No affiliate code, tag, product identifier or Amazon Associates setting was changed.
