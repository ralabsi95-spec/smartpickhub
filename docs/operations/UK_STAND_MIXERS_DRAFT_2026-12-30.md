# UK stand mixers | 30 December 2026

Branch `editorial/uk-stand-mixers` from 713118d0ad2c6ea4ffda2d9cef3d2ce8e8e21756. See draft PR for head SHA and QA. Initial draft edee821. Release candidate below supersedes the initial hold.

Reused [launch routing](https://github.com/ralabsi95-spec/smartpickhub/blob/e2c5c406107ad8699b037cff72fcb46bd0efbf8f/docs/UK_STAND_MIXERS_EXPANSION_BATCH_02_63_PHRASE_ROUTING_2026-12-17.md) and [manager checkpoint](https://github.com/ralabsi95-spec/smartpickhub/pull/73). 30 prior and 63 expansion candidates are distinct. A–E and G–H inform batch calculations, bowls, controls, models, accessories, ownership and fit (54 proposed). F (046–054) stays on hold. No new phrases, acceptance or coverage credits.

## Evidence reviewed on 30 December

Exact UK product URLs are in the three catalogue source fields.

- Bosch MUM5XW10GB. UK highlights separate 3.9 L volume, 2.7 kg cake and 1.9 kg yeast dough. [GB sheet](https://media3.bosch-home.com/Documents/specsheet/en-GB/MUM5XW10GB.pdf) confirms dimensions and equipment.
- Kenwood KMX754ABK, 0W20011390. UK specifications and box contents support the glass bowl, tools, weight and cake figure. The [UK support page](https://www.kenwoodworld.com/en-gb/s/KMX754ABK) links asset 296929. Direct download blocked in web reader. Read [Kenwood’s copy of asset 296929](https://www.kenwoodworld.com/medias/KMX750ABK-296929?context=bWFzdGVyfGRhbV9tYW51YWxzfDIxNTI0MTB8YXBwbGljYXRpb24vcGRmfGFESXpMMmcwTXk4NE1EQTVNVEEyT0RVMk16UTROaTlMVFZnM05UQkJRa3N0TWprMk9USTV8MDQyNzZkYzhkOWQ0YzA2MzM0MzVlZDQ3MDI3NmE2NjRmNDc2ZjM0ZDE5ODE4ZDhiYjc4YTMyNDdhZjI1N2FjOQ) for KMX75/76 dough tool tips, usage chart and white bread recipe. The chart pairs 1.35 kg with different totals. The recipe specifies flour. The UK product field says dough. Do not promise a universal total.
- KitchenAid Onyx Black 5KSM175PSBOB. UK page confirms 4.7 L, second 3 L bowl, tools and washing. [UK capacity FAQ](https://www.kitchenaid.co.uk/faq/minimum-and-maximum-ingredients-for-the-mixer) groups 5KSM175PS under 4.8 L with 1 kg flour. No inferred total.
- Asset ledger for /guides/stand-mixers-uk-buying-guide/ — project script scripts/generate-pinterest-images.mjs generates original typography from guide text locally at build time, PNG 1000×1500 and WebP 720×1080. Project template and original copy only. No third-party art, product images or paid service.

## Release candidate 09174e0c874cad4f3ad1884eafd498bb490e15da | PR #74

30 December 2026. One guide and three products ready on branch, zero live additions until manager merge and deployment. PR #75 policy permits labelled search destinations. Exact manufacturer UK variants corroborated by UK retail pages below. No direct Amazon listing, ASIN, stock, seller, plug or result ranking verified or asserted. No owner input needed for model searches.

- [Currys Business N645071W](https://business.currys.co.uk/catalogue/kitchen-domestic-appliances/small-kitchen-appliances/food-mixers/bosch-creationline-serie-4-mum5xw10gb-stand-mixer-champagne/N645071W) matches MUM5XW10GB and gives H/W/D 282/280/271 mm and 6.3 kg.
- [Stuart Westmoreland](https://stuartwestmoreland.co.uk/products/kenwood-kmix-stand-mixer-black-kmx754abk) identifies black kMix KMX754ABK by code and name in its indexed UK retail record. Kenwood supplies bowl, weight and tools. Omitted ambiguous size axes and universal dough interpretation.
- [Currys 10281749](https://www.currys.co.uk/products/kitchenaid-artisan-5ksm175psbob-stand-mixer-onyx-black-10281749.html) matches Onyx Black 5KSM175PSBOB, H/W/D 360/240/370 mm and 11.16 kg. Use official UK bundle label and separate FAQ flour measure. No raised-height estimates.

### Conservative section coverage

11 mapped expansion intents by original UK-SM2 suffix, pending production verification. No new keyword discovery, volume estimates or automatic acceptance of the 30 prior candidates. Other expansion intents uncredited, including nine held parts queries.

- Two loaves — 061 maximum dough capacity.
- Large cake or two mixtures and second bowl FAQ — 008 large cakes, 009 small batches, 013 stainless steel, 014 glass, 016 two stainless bowls, 036 kMix versus Artisan, 037 MUM5 versus kMix.
- Cupboard test — 058 shallow worktop depth and 059 weight comparison.
- Storage and Bosch card — 027 integrated weighing scales.

### QA and handoff

The guide template previously ignored decisionSections. Opt-in rendering uses existing checklist styling only on this guide. Marketplace text follows configured UK-only or dual-market links across the catalogue. Other 37 records unchanged. Both button locations preserved. Local Chromium home to guide search with Enter at 320 and 1280 px confirmed all five sections and every point visible, no page overflow, preview noindex, six named UK search links with two per model and smartpickhubu-21. Targeted checks only, no WCAG certification. Catalogue validation, Astro preview and production builds, all 38 market labels, production URLs/indexability, JSON-LD parsing and distribution passed. No performance benchmark. Original cover inputs unchanged.

Manager to confirm fresh checks and preview, merge sequentially, verify deployment marker, live guide and IndexNow. If release slips, align publication date before merge. Rollback to pre-merge main by reverting this PR. No account or tracking changes.
