# Page Audit — Cordless Vacuum Cleaners (UK-first / US secondary)

**Audit started:** 25 November 2026  
**Page slug:** `cordless-vacuum-cleaners-us-uk`  
**Production URL:** https://smartpickhub.pages.dev/guides/cordless-vacuum-cleaners-us-uk/  
**Catalogue source:** `src/data/products.json`, `main` commit `c2fb4419e8a40e010f4307e901e11b4112e5f09c`, blob `075ce71d57b2ee21fdecd4f1c82036819ba55937`  
**Status:** IN_PROGRESS — not quality-certified, no production changes.

## 1. Reusable prior evidence

The 18 Nov 2026 `docs/25_GUIDE_100_PRODUCT_AUDIT_2026-11-18.md` and the 19 Nov 2026 `EDITORIAL_APPROVAL_AUDIT_25_GUIDES.md` already record:
- Guide #11 has four structurally complete product records.
- Miele Triflex HX2 UK material number 11819170 and US 11827000 are separate records/variants; UK source data includes runtime by configuration.
- Shark Stratos US IZ862H and UK IZ400UK are different regional models/configurations.
- Dyson and Samsung exact regional model codes/runtime/bundle checks remain required.
- The 19 Nov editorial preflight records owner approval for all 25 guides, while explicitly stating it did not live-verify every manufacturer claim, retailer listing, stock, price or image right. Its guide #11 product notes are reused below.
- `EXISTING_25_GUIDES_INTENT_MAP.md` already assigns this canonical page the provisional UK query “best cordless vacuum cleaner” and its supporting buyer intents. This is reused rather than regenerated.
- The previous audits are structural/editorial preflight baselines, not proof of current retailer availability or exact Amazon listings.

These findings are reused. No structural re-sweep of the 4 records was repeated.

## 2. Keyword opportunity and intent

Saved OpenSEO UK-default project keyword snapshot (retrieved 25 Nov 2026 from the saved-keyword library; underlying metric collection date is not exposed, so freshness is **UNKNOWN/CACHED**):

| Keyword | Saved volume | KD | CPC | Saved intent |
|---|---:|---:|---:|---|
| best cordless vacuum cleaner | 27,100 | 8 | 2.50 | commercial |
| best cordless vacuum | 12,100 | 3 | 1.92 | commercial |
| cordless vacuum cleaner | 22,200 | 18 | 1.86 | transactional |

Interpretation:
- Strong buyer/commercial intent is supported by the saved intent labels and “best” modifier.
- The broad head terms cover different intent nuances; do not force every term into headings.
- Use `best cordless vacuum cleaner` as the initial primary target candidate, with `best cordless vacuum` and `cordless vacuum cleaner` as secondary candidates, pending refreshed metrics and exact SERP mapping.
- No new keyword volume/KD/CPC research was purchased. Last-known OpenSEO balance in the project handoff was 28 credits; keyword-metric refresh/paid SERP calls were not made without approval.
- No keyword was added to rank tracking or saved-keyword tags.

## 3. Dated SERP / competitor observations — 25 Nov 2026

Current public search results sampled for UK queries surfaced:
- Good Housekeeping UK: a recently updated 2026 guide with 14 models, product categories (overall, pet hair, budget/value, lightweight, hard floors, bagged and AI) and stated hands-on testing across 160+ stick vacuums; update 12 Nov 2026 and Black Friday stock/price checks. Source: https://www.goodhousekeeping.com/uk/product-reviews/house-garden/g685066/the-top-5-best-stick-vacuums/
- Which?: 2026 guide dated 20 Aug 2026, expert-tested products and buyer advice; separate brand comparison with UK average-price, weight, capacity and warranty context. Sources: https://www.which.co.uk/reviews/cordless-vacuum-cleaners/article/how-to-buy-the-best-cordless-vacuum-cleaner-atupv7o0Grrx and https://www.which.co.uk/reviews/vacuum-cleaners/article/shark-vs-dyson-which-vacuum-cleaner-brand-is-best-affQL1O4hV2B
- TechRadar: current tested comparison covering carpet, hard floors, pet hair, comfort, manoeuvrability, runtime, maintenance and value. Source: https://www.techradar.com/home/vacuums/best-cordless-vacuums
- The Independent: 2026 tested guide with current models including Bosch Unlimited 10 ProPower, Hoover HF3 DynamicClean, Dyson V10 Konical and Miele Triflex HX3 Plus. Source: https://www.independent.co.uk/extras/indybest/house-garden/vacuum-cleaners/best-cordless-vacuum-cleaner-uk-b2101754.html
- The Guardian: current UK guide based on hands-on cleaning tests; includes Shark PowerDetect Clean & Empty and Vax HomePro Pet-Design. Source: https://www.theguardian.com/thefilter/2026/feb/13/best-vacuum-cleaners-uk-tested
- Ideal Home: updated 24 Nov 2026, expert-led and includes current Black Friday context. Source: https://www.idealhome.co.uk/buying-guide-reviews/best-cordless-vacuum-cleaners-195971

Competitive implication:
- This is a mature, authority-heavy, testing-led SERP. A generic four-product catalogue with manufacturer specs alone is unlikely to match the evidence depth of testing publishers.
- SmartPickHub must not imitate or imply physical testing. A viable differentiation is an explicit, source-linked comparison of exact UK/US models, battery/runtime conditions, package contents, weight, bin capacity, replaceable batteries, warranty, consumables and real total ownership considerations.
- The guide should not claim “best tested”, “top performer” or cleaning performance rankings without independent test evidence.
- The current product shortlist needs a freshness review: current competitors feature newer candidates such as Dyson V16 Piston Animal, Shark PowerDetect, Bosch Unlimited 10 ProPower, Hoover HF3 and Miele Triflex HX3 Plus. These are research candidates, not yet approved replacements.

## 4. Current page-content review

Catalogue record currently contains:
- Title: “Cordless Vacuum Cleaners: Comparing Stick Vacuums for US & UK Homes”.
- Summary discusses suction claims, battery runtime, weight, dust capacity, filtration and floor tools.
- Introduction correctly warns that maximum runtime often uses low-power/non-motorised-tool conditions and that powered heads/boost reduce runtime.
- Four products: Dyson V15 Detect Absolute; Shark Stratos; Samsung Bespoke Jet AI; Miele Triflex HX2.
- Buying checklist includes suction/runtime conditions, floorhead, anti-tangle, bin, weight, filtration, battery, regional model and accessories.
- Guide is marked `published` / `Approved for publication` in current catalogue. Do not change status or live content without owner approval.

Template/source observations:
- Guide template outputs an HTML comparison table, buyer checklist, product details, source notes and affiliate/search link disclosures.
- Shared Layout emits canonical, robots and social metadata; preview detection is source-coded.
- Structured data is Article + BreadcrumbList + one ItemList with Thing entries, consistent with the approved project policy.
- The live page URL could not be fetched by the web retrieval surface in this pass; do not claim a live visual/mobile inspection. Code-level observations do not prove rendered mobile quality.

## 5. Product-level findings

### Product 1 — Dyson V15 Detect Absolute

**Catalogue identity:** Dyson V15 Detect Absolute Cordless Vacuum; UK identifier “Dyson V15 Detect Absolute Cordless Vacuum”; US identifier “Dyson V15 Detect Cordless Vacuum”.

**Primary source checked:** https://www.dyson.co.uk/vacuum-cleaners/cordless/v15/detect-yellow-nickel  
Retrieved 25 Nov 2026. Official page identifies V15 Detect Absolute, 240 AW in Powerful mode, up to 60 minutes, 0.77L bin, 3.1kg and 4.5h charge. It describes the Fluffy Optic and Motorbar heads and a click-in battery.

**US primary source additionally checked:** https://www.dyson.com/vacuum-cleaners/cordless/v15/detect-yellow and Dyson support model index https://www.dyson.com/support/vacuum-cleaners/cordless. The US page identifies V15 Detect (SV22 in the support index), 240 AW, up to 60 minutes, 0.77L bin, 6.83lb and 4.5h charge. The US page's availability extraction also contains conflicting stock messaging. The US product is titled V15 Detect, while the UK package is V15 Detect Absolute; do not assume identical package contents or regional SKU.

**Conflict / caution:** the UK page extraction includes both an out-of-stock message and an “In stock”/Add-to-basket section for option variants. Treat live availability as ambiguous, not as a reliable stock claim. Product variants shown include Dry, Dry + Wet and Dry + Detail Cleaning Kit. The catalogue name “Absolute” must be matched to the selected package, not assumed from the family name.

**Disposition:** UK and US model-family sources found, but exact package equivalence and current retailer/Amazon listings remain unresolved. Do not add ASIN or price.

### Product 2 — Shark Stratos

**Catalogue identity:** “Shark Stratos Cordless Vacuum”; UK identifier uses IZ400UKT; US identifier IZ862H.

**Primary source checked:** https://www.sharkninja.co.uk/shark-stratos-anti-hair-wrap-plus-cordless-vacuum-single-battery-iz400uk/IZ400UK.html  
The previous source redirects to this official SharkNinja UK product page. The live page identifies model **IZ400UK** (not IZ400UKT), up to 60 minutes only in ECO mode with a non-motorised tool, 4.1kg, a 0.19L dust-cup capacity, one battery, 240V, 309W, and a five-year guarantee on registration / two years for battery (UK & ROI only). It currently shows £199.99, but no price is to be copied into the guide without a dated owner-approved price policy.

**Conflict / caution:** the catalogue uses IZ400UKT and states 0.7L; the current official IZ400UK page says 0.19L and identifies model IZ400UK. A current Amazon listing found ASIN B0B42KZTH2, but its title says IZ400UK while product information says IZ400UKT, and the page says no featured offers. This is not a safe direct-ASIN approval. Need exact variant reconciliation and current listing/seller confirmation. A primary US manufacturer page/manual for IZ862H was not located in this pass; unrelated Shark support results were not treated as evidence.

**Disposition:** HOLD exact UK variant and dust-capacity claim. Do not add ASIN. US IZ862H primary-source verification remains open.

### Product 3 — Samsung Bespoke Jet AI

**Catalogue identity:** UK VS28C9784QK/EU; US VS28C9762UK/AA.

**Primary source checked:** https://www.samsung.com/uk/business/vacuum-cleaners/stick/bespoke-jet-plus-210w-all-in-one-clean-station-black-vs28c9784qk-eu/  
Official page confirms UK model VS28C9784QK/EU and up to 280W suction power. Its headline says up to 160 minutes with two separate batteries, but detailed performance section states up to 100 minutes on one large battery with a non-motorised tool. The 160-minute aggregate must be reconciled with the precise included battery configuration before retaining the statement. Samsung's separate family page lists 280W and up to one hour with a removable battery; the official support page confirms the model code and regional support documents.

**US primary source additionally checked:** Samsung US specification PDF https://image-us.samsung.com/SamsungUS/home/home-appliances/vacuums/jet-stick/vs28c9762ukaa/pdf/13314.5_VS28C9762UK_Bespoke_JetAI_National_V10.pdf confirms exact model VS28C9762UK/AA, UPC 887276777344, 280 AW, 120V/60Hz, one 25.2V battery, 0.5L vacuum dustbin, and runtime of 100 minutes Min / 49 Mid / 16 Max / 4 Jet with a non-motorised tool at Min for the 100-minute claim. The US variant is electrically and technically separate from the UK model.

**Conflict / caution:** catalogue says 160 minutes using two batteries at minimum power; official UK detailed product copy states 100 minutes on one large battery with a non-motorised tool. Samsung's US PDF confirms 100 minutes with one battery, not the UK two-battery bundle. Do not blend the US/UK runtime or assume 160 minutes applies to every package. Need verify exact UK package battery count and the basis for 160-minute combined runtime.

**Disposition:** UK and US exact model codes verified from primary sources; hold the UK 160-minute statement pending exact bundle documentation. Retailer/Amazon exact listings unresolved. No ASIN.

### Product 4 — Miele Triflex HX2 Lotus White

**Catalogue identity:** UK material number 11819170 / EAN 4002516449959; US material number 11827000 / EAN 4002516453017.

**Primary source checked:** https://www.miele.co.uk/product/11819170/cordless-stick-vacuum-cleaners-triflex-hx2-lotus-white  
Official UK page confirms 11819170 and EAN, 3.6kg, 0.5L dustbag volume, 25.2V, 60 minutes in LOW with PowerUnit solo, 30 minutes in LOW with electrical accessories, 14 minutes in HIGH with electrical accessories, 240-minute recharge and supplied floorhead/accessories. It currently labels the product permanently out of stock on the product page; Miele range/campaign pages still list it as available through Miele Experts, so current direct/retailer purchase status is not resolved.

**US primary source additionally checked:** https://www.mieleusa.com/product/11827000/cordless-stick-vacuum-cleaner-triflex-hx2-lotus-white confirms material number 11827000 / EAN 4002516453017 and the same core 60/30/14-minute runtime conditions, 3.6kg weight, 0.5L capacity and included accessory configuration. This verifies the US product identity separately; it does not prove US Amazon availability.

**Disposition:** UK and US product identities and performance conditions are verified from separate manufacturer pages. UK current purchase path remains mixed: the product page labels permanently out of stock while Miele's range pages list purchase via Miele Experts. Amazon listings remain unresolved.

## 6. Marketplace / affiliate status

- No exact Amazon UK direct ASIN was verified for any of the four product records in this pass.
- One Shark search result exposed B0B42KZTH2, but title/model mismatch and no featured offer prevent approval.
- Existing catalogue identifiers are search phrases, not ASINs. Keep the existing search-link behavior and do not convert any phrase to a direct product link.
- Amazon US listings were not verified.
- No price, stock, rating or review data has been added to the project.


## 6A. Cross-market identity checkpoint added 25 Nov 2026

- Manufacturer identity pages/documents now located for 6 of 8 market-specific model records (Dyson UK/US, Samsung UK/US, Miele UK/US). This is a source-location count only, not a complete product PASS.
- Shark UK is unresolved because the catalogue uses IZ400UKT while the current official product page identifies IZ400UK; the catalogue's 0.7L claim conflicts with the official page's 0.19L. Shark US IZ862H still lacks an exact primary-source page/manual in this pass.
- Exact Amazon UK direct listings verified: 0/4. The one Shark ASIN candidate remains ambiguous and is not approved. Amazon US direct listings verified: 0/4; Amazon.com access is restricted in this retrieval environment, so absence of results must not be interpreted as proof of no listing.
- Samsung US official PDF resolves the exact US model and runtime ladder (100/49/16/4 minutes by Min/Mid/Max/Jet). UK runtime must remain separately sourced and its two-battery 160-minute headline reconciled to the detailed 100-minute single-large-battery statement.

## 7. Preliminary gap list — not yet a final score

1. Refresh the shortlist against the current 2026 UK SERP; at least some existing models may be dated relative to the current competitor picks.
2. Resolve Shark IZ400UK vs IZ400UKT and 0.19L vs 0.7L before any further recommendation.
3. Reconcile Samsung's 160-minute headline vs 100-minute detailed runtime and exact battery bundle.
4. Resolve Dyson package/availability ambiguity and exact Amazon variant.
5. Resolve Miele current sales channel and exact retailer/Amazon listing; maintain 60/30/14-minute condition labels.
6. Verify US variants separately for all four, or clearly scope the page as UK-first and limit US claims to verified models.
7. Build a genuinely differentiated comparison framework; do not present a test ranking.
8. Complete rendered page, mobile, accessibility and live technical checks; the web surface could not fetch the live URL.
9. Complete direct affiliate destination verification only where exact listing evidence supports it.

## 8. Scorecard and decision

**No final score assigned yet.** The active page has partial keyword/SERP and source evidence, but marketplace verification, full US product checks, final content gap assessment, rendered QA and independent final review remain incomplete. Assigning a percentage now would confuse partial research with full quality completion.

| Dimension | Max | State |
|---|---:|---|
| Keyword demand and buyer intent | 15 | PARTIAL — saved cached/undated metrics; SERP sampled |
| SERP, competitor and cannibalisation | 10 | PARTIAL — UK competitor set reviewed; full overlap matrix and US SERP pending |
| Product identity and factual evidence | 25 | PARTIAL — primary-source identity evidence located for 6/8 market records; Shark UK/US remains unresolved and material claims/listings remain open |
| Editorial usefulness and originality | 20 | PARTIAL — catalogue/template reviewed; full refresh brief/draft not done |
| Commercial and affiliate readiness | 10 | BLOCKED — no exact direct ASIN/listing verified |
| On-page SEO and structured data | 10 | PARTIAL — source template/policy reviewed; live route not inspected |
| UX, accessibility and performance | 5 | NOT DONE — page-specific rendered review not completed |
| Policy, trust and compliance | 5 | PARTIAL — source/disclosure behavior seen in template; final copy review pending |
| **Total** | **100** | **Not scored until evidence is complete** |

**Current disposition:** IN_PROGRESS. No PASS, no owner approval, no content change and no production action.

## 9. Next exact actions

1. Verify exact Amazon UK and US listings for each of the four models, without accepting model-family matches or ambiguous variants.
2. Close the remaining Shark US IZ862H manufacturer-source gap; Dyson, Samsung and Miele US manufacturer evidence is now recorded.
3. Compare the four current products against fresh current UK candidates surfaced by the SERP (Dyson V16 Piston Animal, Shark PowerDetect, Bosch Unlimited 10 ProPower, Hoover HF3 and Miele Triflex HX3 Plus); verify each from primary sources before proposing replacement.
4. Prepare a buyer-intent-led refreshed shortlist with retain/replace/hold decisions and source notes.
5. Only then prepare a revised editorial outline and complete the full page scorecard.
6. Update the master tracker and handoff. Do not start the next guide until this page has a documented disposition.

## 10. Sources consulted

- Google results: https://www.goodhousekeeping.com/uk/product-reviews/house-garden/g685066/the-top-5-best-stick-vacuums/
- Which?: https://www.which.co.uk/reviews/cordless-vacuum-cleaners/article/how-to-buy-the-best-cordless-vacuum-cleaner-atupv7o0Grrx
- Which? brand comparison: https://www.which.co.uk/reviews/vacuum-cleaners/article/shark-vs-dyson-which-vacuum-cleaner-brand-is-best-affQL1O4hV2B
- TechRadar: https://www.techradar.com/home/vacuums/best-cordless-vacuums
- The Independent: https://www.independent.co.uk/extras/indybest/house-garden/vacuum-cleaners/best-cordless-vacuum-cleaner-uk-b2101754.html
- The Guardian: https://www.theguardian.com/thefilter/2026/feb/13/best-vacuum-cleaners-uk-tested
- Ideal Home: https://www.idealhome.co.uk/buying-guide-reviews/best-cordless-vacuum-cleaners-195971
- Dyson UK: https://www.dyson.co.uk/vacuum-cleaners/cordless/v15/detect-yellow-nickel
- SharkNinja UK: https://www.sharkninja.co.uk/shark-stratos-anti-hair-wrap-plus-cordless-vacuum-single-battery-iz400uk/IZ400UK.html
- Samsung UK: https://www.samsung.com/uk/business/vacuum-cleaners/stick/bespoke-jet-plus-210w-all-in-one-clean-station-black-vs28c9784qk-eu/
- Samsung UK support: https://www.samsung.com/uk/support/model/VS28C9784QK/EU/
- Miele UK: https://www.miele.co.uk/product/11819170/cordless-stick-vacuum-cleaners-triflex-hx2-lotus-white
- Amazon UK Shark candidate (not approved as direct destination): https://www.amazon.co.uk/Shark-Anti-Odour-Technology-Attachments-IZ400UK/dp/B0B42KZTH2
- Dyson US product page: https://www.dyson.com/vacuum-cleaners/cordless/v15/detect-yellow
- Dyson US support model index (V15 Detect SV22): https://www.dyson.com/support/vacuum-cleaners/cordless
- Samsung US exact model specification PDF: https://image-us.samsung.com/SamsungUS/home/home-appliances/vacuums/jet-stick/vs28c9762ukaa/pdf/13314.5_VS28C9762UK_Bespoke_JetAI_National_V10.pdf
- Miele US exact model 11827000: https://www.mieleusa.com/product/11827000/cordless-stick-vacuum-cleaner-triflex-hx2-lotus-white

## 25 November 2026 — Additional manufacturer and retailer evidence checkpoint

### Shark Stratos UK — identity narrowed, capacity conflict remains a hard blocker
- SharkNinja UK's current product page explicitly identifies the single-battery product as model IZ400UK, not IZ400UKT. It states 60 minutes only in ECO with a non-motorised tool, 4.1 kg, 0.19 L dust cup, 3.5-hour charge, one included battery, 240 V, 309 W, and a 5-year guarantee after registration (2 years for battery, UK/ROI). Source: https://www.sharkninja.co.uk/shark-stratos-anti-hair-wrap-plus-cordless-vacuum-single-battery-iz400uk/IZ400UK.html
- Amazon UK result for ASIN B0B42KZTH2 has title/model number IZ400UK but its model-name field says IZ400UKT; it lists 0.7 L capacity, while the manufacturer's current page says 0.19 L. Amazon result currently shows no featured offer. Source: https://www.amazon.co.uk/Shark-Anti-Odour-Technology-Attachments-IZ400UK/dp/B0B42KZTH2
- Decision: do NOT approve B0B42KZTH2 as the affiliate destination yet. The model/packaging and 0.19 L vs 0.7 L conflict is material. Retain the official 0.19 L as the manufacturer-stated specification in research notes, but the product record remains HOLD until Shark confirms the correct variant/capacity and a buyable exact listing is verified. Do not silently copy the Amazon 0.7 L value.

### Shark Stratos US — exact model identified; primary-source gap still open
- Exact US variant IZ862H is confirmed by retailer product records: 120 V / 60 Hz and 309 W are shown in the IZ800-series owner's guide mirror; runtime up to 60 minutes is explicitly ECO measured at the handheld vacuum in Kohl's product details; weight 8.9 lb and dust cup approximately 0.72 qt are shown by Kohl's. Sources: https://www.kohls.com/product/prd-5884781/shark-stratos-cordless-vacuum-with-clean-sense-iq-and-odor-neutralizer-duoclean-powerfins-hairpro-includes-duster-crevice-tool-antiallergen-brush-up-to-60-minute-runtime-deepcleaning-vacuum-hepa-filter-ash-purple-iz862h.jsp and https://manualzz.com/doc/68296941/shark-iz862h-stratos%E2%84%A2-cordless-user-manual
- The retrieved manual is an IZ800 Series owner guide reproduced by a third-party manual host, not a verified official Shark-hosted source in this check. It lists 120 V~, 60 Hz and 309 W, and includes battery care/indoor storage and filter drying guidance. Do not treat the mirror as primary evidence. Official Shark-hosted IZ862H manual/source remains unresolved.
- Important market distinction: US IZ862H is a 120 V/60 Hz product; do not merge its electrical, package, runtime or warranty details with UK IZ400UK (240 V).

### Additional commercial listing evidence
- Samsung UK exact model VS28C9784QK/EU appears on Harvey Norman UK with the exact model string. The retrieved page displayed a promotional price but was crawled two months before this audit; price is stale/unusable and not copied. Source: https://www.harveynorman.co.uk/products/samsung-bespoke-jet-ai-bagless-cordless-vacuum-cleaner-vs28c9784qk-eu-black
- Miele UK official range page lists material number 11819170 / Triflex HX2 and states purchase via Miele Experts, while the direct product page still reports permanently out of stock. This confirms an official sales route exists but does not verify live stock or an online checkout offer. Sources: https://www.miele.co.uk/c/triflex-hx2-cordless-vacuum-10294.htm and https://www.miele.co.uk/product/11819170/cordless-stick-vacuum-cleaners-triflex-hx2-lotus-white
- No exact, currently buyable Amazon direct listing was approved for Dyson V15, Samsung Bespoke Jet AI or Miele Triflex HX2 in this checkpoint. Amazon exact direct-listing verification remains 0/4 UK and 0/4 US. Shark ASIN B0B42KZTH2 remains a rejected/unapproved candidate pending resolution; count remains zero.

### Environmental/maintenance relevance discovered
- Shark IZ862H manual guidance surfaced in the third-party manual mirror: store indoors; filters rinsed with water must air-dry completely for up to 48 hours before reinstalling. This supports a relevant maintenance/moisture caution, not a claim that the vacuum is water-resistant. Verify against an official manufacturer manual before using it as a cited product claim.
- For this vacuum guide, electricity running cost is low-value unless comparable measured kWh or defensible charging energy is available. Do not estimate annual cost from 309 W motor input; that is not measured battery charging consumption. Moisture/humidity check should focus on dry-use-only limitations, filter drying, and battery/electrical safety, using primary sources.

### Status after this checkpoint
- UK Shark manufacturer identity/model: PARTIALLY RESOLVED (IZ400UK); capacity/package conflict unresolved; Amazon listing not approved.
- US Shark model identity: retailer/manual evidence supports IZ862H; official Shark primary source remains unresolved.
- Exact Amazon direct listing approval: 0/4 UK and 0/4 US.
- Page remains IN_PROGRESS, unscored, with no production edits, affiliate-link changes, owner approval, merge or deployment.
- Next exact action: locate official Shark-hosted IZ862H manual/specification; ask manufacturer documentation to reconcile UK 0.19 L vs retailer/Amazon 0.7 L and the IZ400UK/IZ400UKT package naming; then complete exact offer checks for the other three models.
## 25 November 2026 — Continued verification: exact catalogue identity, official manuals and replacement candidates

### Important correction — Shark UK product identity in the live catalogue
- The current `main` catalogue record was re-read at commit `c2fb4419e8a40e010f4307e901e11b4112e5f09c`, `src/data/products.json` blob `075ce71d57b2ee21fdecd4f1c82036819ba55937`. Its UK identifier is explicitly `Shark Stratos Anti Hair Wrap Plus Pet Pro Cordless Vacuum IZ400UKT`; its US identifier is `IZ862H`. Therefore the catalogue's intended UK variant is IZ400UKT, not IZ400UK.
- Official SharkNinja product page for IZ400UKT now confirms the exact UK model and package: single battery, Pet Hair Removal Tool, Odour Puck, 20 cm crevice tool, multi-surface tool, accessory bag, 240 V, 309 W, 4.1 kg, 3.5-hour charge, up to 60 minutes in ECO with non-motorised tool, 5-year guarantee on registration / 2 years battery (UK & ROI). It states delivery in up to 3 days. Source: https://www.sharkninja.co.uk/shark-stratos-anti-hair-wrap-plus-pet-pro-cordless-vacuum-single-battery-iz400ukt/IZ400UKT.html
- The 0.19 L capacity belongs to the separate IZ400UK model (official SharkNinja page explicitly identifies IZ400UK and 0.19 L). It must NOT be transferred to the catalogue's IZ400UKT. The IZ400UKT page reviewed does not expose a dust-cup capacity in its technical fields; leave the value unreported until an official source/manual verifies it.
- Amazon UK ASIN B0B42KZTH2 remains ambiguous: Amazon title/model number says IZ400UK while its model-name field says IZ400UKT and capacity is 0.7 L. Since Shark's official pages distinguish IZ400UK and IZ400UKT as separate variants, do not approve this ASIN until Amazon's selected variant/model number is unambiguous and matches IZ400UKT. The previous note treating 0.19 L vs 0.7 L as a direct manufacturer conflict for the same variant is superseded: it compared two different Shark model codes. The Amazon record still has an identity-field inconsistency.
- Official Shark UK range also confirms IZ400UK and IZ400UKT are separate catalogue products. IZ400UK is out of stock in the current range snapshot; IZ400UKT appears as its own product. Sources: https://www.sharkninja.co.uk/home-cleaning/vacuum-cleaners/cordless-vacuums and https://www.sharkninja.co.uk/shark-stratos-anti-hair-wrap-plus-cordless-vacuum-single-battery-iz400uk/IZ400UK.html

### Shark US IZ862H — source status
- SharkNinja's official US Parts & Support portal accepts `SKU=IZ862H` and confirms that model-number lookup is its intended support route, but the retrieved page did not expose a model-specific manual/specification document. Source: https://www.sharkninja.com/parts-support?SKU=IZ862H
- Search results continue to surface third-party copies of the IZ800 Series Owner's Guide listing IZ862H, 120 V / 60 Hz, 309 W and filter air-drying instructions up to 48 hours. These are not accepted as primary manufacturer evidence. Keep US IZ862H on HOLD for source-level verification; never merge its 120 V electrical details with UK IZ400UKT 240 V.

### Manufacturer source and commercial status updates for current catalogue products
- Dyson V15 Detect Absolute UK official product page currently contains contradictory availability signals: an out-of-stock notice appears near the top while a product option and Add-to-basket section are shown further down. Technical fields remain 240 AW, up to 60 min, 0.77 L, 3.1 kg and 4.5 h charge. Do not claim availability until the exact Dry package is verified at checkout. Source: https://www.dyson.co.uk/vacuum-cleaners/cordless/v15/detect-yellow-nickel
- Samsung UK official support page for VS28C9784QK exposes official manuals, including EU English user manual file version 0.7 dated 11 Aug 2025 and earlier v0.6; exact model support page: https://www.samsung.com/uk/support/model.VS28C9784QK_WA/ . The direct download endpoint was not readable through this check, so manual content was not newly extracted. Keep the already sourced official product page and Samsung US specification PDF as the source baseline; do not blend 160-min two-battery headline with 100-min one-battery non-motorised-tool condition.
- Miele UK official product specification PDF for exact material number 11819170 / EAN 4002516449959 was retrieved. It confirms 0.5 L bin, 3.6 kg, 25.2 V Li-ion battery 2500 mAh, 77 dB, 240 min recharge, and runtime 60 min PowerUnit solo LOW / 30 min with electrical accessories LOW / 14 min with electrical accessories HIGH. Source: https://media.miele.com/downloads/n-/gb/FS_11819170_GBE_GB-en-GB.pdf . This strengthens technical identity evidence; retail stock remains unresolved (Miele product page says permanently out of stock while the range page offers Miele Expert purchase route).
- Miele US exact material number 11827000 has an exact retailer listing at eVacuumStore and Red Vacuums, but neither listing alone proves Amazon direct availability or current marketplace seller/condition. Keep the US commercial/Amazon direct destination unresolved. Sources: https://evacuumstore.com/collections/miele-vacuums-after-christmas/products/miele-triflex-hx2-lotus-white and https://www.redvacuums.com/collections/vacuums/products/miele-triflex-hx2-cordless-stick-vac-11827000

### UK replacement candidates — primary-source screening (not yet approved replacements)

| Candidate | Exact model / official evidence | Relevant sourced facts | Provisional disposition |
|---|---|---|---|
| Dyson V16 Piston Animal | Dyson UK official product page | 315 AW; up to 70 min; 1.3 L bin; 3.4 kg; 4.5 h charge. Page simultaneously shows in-stock/add-to-basket and an out-of-stock notice; availability is ambiguous. | SHORTLIST for premium replacement comparison; not approved yet |
| Shark PowerDetect | SharkNinja UK official model IP1251UK | 70 min only ECO without motorised tool; 3.71 kg; 0.38 L bin; 21.6 V; 380 W; 5-year guarantee (2-year battery). Current page shows £489.99 but also a notify-when-back-in-stock message; stock ambiguous. | SHORTLIST; strong current-generation candidate, commercial status needs confirmation |
| Bosch Unlimited 10 ProPower | Bosch UK exact model BCS1051GB | Up to 100 min with non-electrical accessory; up to 80 min ECO with electrical floor nozzle; 30 min Auto with floor nozzle; 13 min Turbo with floor nozzle; one exchangeable 18 V 5 Ah battery; approx. 1 h 11 min charge; 0.4 L dust container; 80 dB; weight differs between Bosch pages (3.8 kg ready-for-use in product overview vs 2.9 kg in support detail). | SHORTLIST; weight discrepancy must be resolved and runtime conditions stated |
| Hoover HF3 Pet DynamicClean | Hoover UK exact code HF310P 001 / product code 39401111 / EAN 8059019115542 | 150 AW in Turbo handheld; 60 min ECO handheld; 30 min Standard with floor nozzle; 15 min Turbo; 0.7 L; 22.2 V; 400 W; 4 h charge; 2.54 kg cleaner only / 3.391 kg net package weight; 1-year warranty. | SHORTLIST for value/pet segment; runtime must not be presented as 60 min floor-cleaning runtime |

Primary candidate sources:
- Dyson V16 UK: https://www.dyson.co.uk/vacuum-cleaners/cordless/v16-piston-animal/black-copper
- Shark PowerDetect UK: https://www.sharkninja.co.uk/shark-powerdetect-cordless-vacuum-cleaner/IP1251UK.html
- Bosch BCS1051GB: https://www.bosch-home.co.uk/en/product/vacuum-cleaners/cordless-vacuum-cleaners/unlimited/unlimited10/BCS1051GB
- Bosch support technical detail (weight conflict): https://www.bosch-home.co.uk/supportdetail/product/BCS1051GB/01
- Hoover HF3 exact product: https://www.hoover-home.com/en_GB/products/39401111-hf310p-001

### US replacement-market evidence
- Shark PowerDetect US model IP1251 is separately listed on SharkNinja US official site. Official product page states 70 min measured at the handheld vacuum in ECO mode, 21.6 V, 380 W, 8.11 lb, 0.7 qt dust cup and 6-hour battery charge; do not transfer UK IP1251UK's 0.38 L bin or UK warranty terms. Source: https://www.sharkninja.com/shark-powerdetect-cordless-stick-vacuum/IP1251.html
- Dyson US V16 Piston Animal is listed on Dyson US official site. US specs shown include 315 AW, 70 min, 0.35 US gallon bin, 7.5 lb and 3.5 h charge; the page currently indicates out of stock. Keep US and UK specs separate. Source: https://www.dyson.com/vacuum-cleaners/cordless/v16-piston/black-copper
- Bosch BCS1051GB and Hoover HF310P 001 are UK-specific candidate records in this pass; no exact US equivalents were approved. Miele HX3 Plus did not yield a verified official manufacturer product page in this search and remains unqualified as a replacement candidate.

### Buyer-fit implications (provisional, not product rankings)
- V16 has materially higher quoted suction and larger compressed-bin design than V15, but is heavier and has a lower official Dyson rating in the page snapshot (3.9/5, 2,219 ratings vs V15 4.5/5, 22,241 ratings); ratings are manufacturer-hosted and should not be represented as independent lab tests. Availability is contradictory.
- Shark PowerDetect IP1251UK and US IP1251 are not interchangeable product records: UK bin 0.38 L vs US 0.7 qt, different model suffix and region. Runtime is specified at handheld/ECO without motorised tool.
- Bosch BCS1051GB may differentiate via exchangeable 18 V 5 Ah battery, rapid charging and long stated ECO runtime, but the 100-minute figure is only with non-electrical accessory; floor-nozzle runtime is 80 min ECO. Resolve 2.9 vs 3.8 kg before editorial use.
- Hoover HF3 is a lower-price/value candidate with useful exact product identity, but the 60-minute figure is handheld ECO; floor-nozzle standard mode is 30 min. The 1-year warranty is shorter than the 5-year claims on some premium competitors.
- These four candidates are not yet a final shortlist. Need separate US SERP and exact US candidate verification, product/market-specific buyer fit, current retailer availability and Amazon listing checks before deciding replacements.

### Current state and next action
- Catalogue product UK Shark identity corrected to IZ400UKT; official source now confirms this exact variant. 0.19 L applies only to IZ400UK and is not to be copied to IZ400UKT. Amazon candidate B0B42KZTH2 remains unapproved because Amazon's model number and model-name fields conflict.
- Shark US IZ862H remains HOLD: official support lookup found but no model-specific official manual/spec sheet extracted.
- Exact Amazon direct ASIN approvals remain 0/4 UK and 0/4 US. No ASIN or affiliate destination has been added/changed.
- Current four products now have stronger official evidence, but Dyson and Miele UK availability, Shark US primary evidence, Samsung runtime/battery-bundle reconciliation, and exact Amazon destinations remain open.
- Candidate comparison is now evidence-backed for four UK alternatives; no replacements have been committed to catalogue.
- Page remains IN_PROGRESS, unscored, no PASS, no owner approval, no production content/code/link change, no PR merge and no deployment.
- Next exact actions: (1) resolve Bosch weight discrepancy using official packaging/manual; (2) obtain Shark IZ862H official model-specific guide via Shark support or manufacturer; (3) verify Amazon selected-variant pages for all eight current market records, accepting search links if direct offers cannot be proven; (4) complete the US candidate/market comparison and UK/US intent split; (5) produce retain/replace/hold matrix and revised buyer brief, then scorecard.
## 25 November 2026 — Amazon UK exact Shark listing inspected; identity remains rejected
- Amazon UK search result for ASIN B0B42KZTH2 is now readable. It shows title `Shark Stratos Cordless Stick Vacuum Cleaner ... IZ400UK`; Item details show Model Number `IZ400UK` but Model Name `IZ400UKT`; included components list 8-inch crevice tool, multi-surface tool, accessory bag and one battery; title says two attachments. Product Information says capacity 0.7 L, weight 5.11 kg, voltage 25.2 V, runtime up to 60 min; no featured offers are available. Source: https://www.amazon.co.uk/Shark-Anti-Odour-Technology-Attachments-IZ400UK/dp/B0B42KZTH2
- This strengthens the rejection of ASIN B0B42KZTH2 as a direct affiliate destination for the catalogue's IZ400UKT: Amazon's primary model number is IZ400UK, title also says IZ400UK, while the secondary Model Name field says IZ400UKT. It also lacks a featured offer. Amazon's 0.7 L, 5.11 kg and 25.2 V data conflict with official IZ400UK page's 0.19 L, 4.1 kg and 240 V, and the Amazon included accessories resemble the IZ400UK package more than IZ400UKT. Treat Amazon attributes as inconsistent marketplace metadata, not authoritative manufacturer facts.
- Correct decision: ASIN B0B42KZTH2 is NOT approved. Do not use it for IZ400UKT. Keep the marketplace destination as a clearly labelled Shark Stratos model-name search URL unless a separate Amazon ASIN is found whose selected model number and package match IZ400UKT exactly and has a buyable offer.
- Amazon UK search found no other reliable exact direct ASIN result for Dyson V15, Samsung VS28C9784QK/EU or Miele 11819170 in this pass. This is not proof that no listing exists. Amazon US direct search is blocked by robots in this retrieval environment, so US exact listing verification remains unavailable; do not infer absence.
- Direct Amazon approved counts remain 0/4 UK and 0/4 US. The only exact ASIN surfaced for the four UK products is rejected/unapproved; no direct product link is authorised.

## 25 November 2026 — CONTROLLING CORRECTIONS AND FOLLOW-UP VERIFICATION (supersedes earlier conflicting notes)

### Shark UK: do not conflate IZ400UK with IZ400UKT
- The live catalogue target is IZ400UKT. Official Shark product evidence for the separate IZ400UK explicitly gives 0.19 L; that value is **not transferable** to IZ400UKT. Official IZ400UKT details already captured in this audit confirm the correct model/package and 240 V region, but the capacity remains unverified from an accessible primary spec source. Keep capacity blank/unknown rather than publishing 0.19 L or copying Amazon's 0.7 L.
- Amazon UK ASIN B0B42KZTH2 page was independently rechecked in current search output. It displays title/model number IZ400UK, secondary Model Name IZ400UKT, capacity 0.7 L, 5.11 kg, 25.2 V, and no featured offer. **Disposition: REJECT ASIN B0B42KZTH2** for the IZ400UKT catalogue record. Retain only a clearly labelled marketplace search destination pending a distinct, exact, buyable listing.
- This corrects older paragraphs in this file that described 0.19 L versus 0.7 L as a same-model conflict or said the intended catalogue model itself was still unresolved. Those paragraphs remain historical observations; this addendum is controlling.

### Bosch BCS1051GB: weight labels reconciled only partly
- Bosch product overview currently reports “Measured weight, ready for op.” = 3.8 kg. Bosch support detail separately reports 2.9 kg “ready for use with tube and floor nozzle”, and 5.3 kg under “Net weight”. Official pages therefore use different measurement labels/values. Do not publish a single product-weight claim until Bosch explains the measurement scope or a model manual/package specification supplies an unambiguous comparable figure. Keep 3.8 kg as product-overview value and 2.9 kg as support-page value in the evidence log, not a resolved consensus.
- Source product: https://www.bosch-home.co.uk/en/product/vacuum-cleaners/cordless-vacuum-cleaners/unlimited/unlimited10/BCS1051GB
- Source support: https://www.bosch-home.co.uk/supportdetail/product/BCS1051GB/01

### Shark US IZ862H: official support corroboration, manual gap remains
- SharkNinja US official parts pages identify IZ862H as compatible with the original Stratos battery XBATR725SL and charging cord XCHRIZ800; the official dust-cup part page also lists IZ862H compatibility. These confirm service-parts association with the model but do **not** establish full vacuum specifications, power, voltage, runtime or owner-guide instructions.
- No official, model-specific Shark US owner guide/specification PDF was retrieved in this pass. Third-party IZ800 manual mirrors and retailer specifications remain secondary evidence. Keep primary-source gate OPEN; do not use the 48-hour filter-drying instruction as a product-specific claim until confirmed in an official guide.
- Sources: https://www.sharkninja.com/removable-lithium-ion-battery/XBATR725SL.html ; https://www.sharkninja.com/charging-cord/XCHRIZ800.html ; https://www.sharkninja.com/dust-cup/296FFJ860H.html

### Amazon availability verification status (no change to approval counter)
- Re-search did not produce verifiable exact, currently buyable Amazon direct listings for the other seven product-market records. Amazon US search remains blocked to this retrieval environment. This means **unverified**, not “no listing exists”.
- Approved direct-ASIN count remains 0/4 UK and 0/4 US. No Amazon direct URL is approved; clearly labelled search links may remain where already present, subject to current link QA.

### Page-level decision and next work
- Active page remains IN_PROGRESS and unscored. Existing products: Dyson V15 Detect (UK/US), Shark Stratos (UK IZ400UKT / US IZ862H), Samsung Bespoke Jet AI (UK VS28C9784QK/EU / US VS28C9762UK/AA), Miele Triflex HX2 (UK 11819170 / US 11827000). Replacement candidates remain candidates only; none approved.
- Product decisions are not yet ready: Shark US primary evidence unresolved; Dyson UK offer/package state contradictory; Samsung battery/runtime bundle conditions require manual extraction; Miele UK availability unresolved; exact Amazon direct offers remain unverified; Bosch replacement candidate weight label remains unresolved; four-candidate market-fit comparison is incomplete.
- Next exact sequence: (1) request/locate official Shark IZ862H owner guide; (2) obtain Bosch clarification/manual for the weight definitions; (3) extract Samsung UK v0.7 manual and verify runtime/battery pack inclusions for each regional variant; (4) verify exact live seller/condition/offer for product-market records where direct marketplace link is proposed, otherwise retain search links; (5) finish UK and US buyer-intent and replacement comparison, then record four explicit retain/replace/hold decisions; (6) complete every page/product hard gate and >=90/100 scorecard. No next guide until this page is dispositioned.

### Audit governance
- Last verified: 25 November 2026. Evidence snapshot is time-sensitive for price, stock and offers.
- No production code, catalogue data, page copy, affiliate URL, Cloudflare configuration, sitemap, robots, merge, deployment or publication was changed by this research/documentation checkpoint.


## 25 November 2026 — 10:35 Asia/Amman / 07:35 UTC — Follow-up source verification (documentation-only)

### Samsung UK VS28C9784QK/EU — official v0.7 manual located, contents not yet extracted
- Samsung UK model support page for exact model VS28C9784QK lists an English/EU User Manual, version 0.7, file name `O_DJ68-00900C-07_IB_VS9700_EU_EN_250702.pdf`, modified 11 Aug 2025, file ID 10789220. The official download URL is:
  https://org.downloadcenter.samsung.com/downloadfile/ContentsFile.aspx?CDSite=UNI_UK&OriginYN=N&ModelType=N&ModelName=VS28C9784QK&CttFileID=10789220&CDCttType=UM&VPath=UM%2F202508%2F20250811201509973%2FO_DJ68-00900C-07_IB_VS9700_EU_EN_250702.pdf
- The Samsung support page was readable and exposes this file metadata, but the PDF endpoint returned inaccessible through the current retrieval channel. Therefore the manual is LOCATED, not CONTENT-REVIEWED. Do not claim runtime/battery-bundle reconciliation from it yet.
- Samsung's official UK Business product page continues to state up to 160 minutes with two separate batteries. Keep the distinction from the 100-minute single-battery claim; verify conditions from the manual/product spec before publication.
- Sources: https://www.samsung.com/uk/support/model.VS28C9784QK_WA/ ; https://www.samsung.com/uk/business/vacuum-cleaners/stick/bespoke-jet-plus-210w-all-in-one-clean-station-black-vs28c9784qk-eu/

### Bosch BCS1051GB — current official service page rechecked; discrepancy remains
- Bosch UK official support page for BCS1051GB/01 lists a User Manual and Interactive User Manual among its documents, but the document contents were not extracted in this pass.
- Its official service specification states net weight 5.3 kg and separately states weight ready for use with tube and floor nozzle 2.9 kg. Bosch's product overview separately labels 3.8 kg as measured weight ready for operation. These labels are not directly comparable and do not establish one unambiguous publication weight. Keep the weight claim out of editorial copy until the measurement scope is reconciled.
- The Bosch product page currently surfaced £629.99 and In stock in the retrieved result; this is a time-sensitive snapshot only, not a durable price/availability claim.
- Sources: https://www.bosch-home.co.uk/supportdetail/product/BCS1051GB/01 ; https://www.bosch-home.co.uk/en/product/vacuum-cleaners/cordless-vacuum-cleaners/unlimited/unlimited10/BCS1051GB

### Shark US IZ862H — third-party guide located; primary-source gate still open
- A third-party mirror surfaced a 24-page IZ800 Series Owner's Guide whose cover/model listing includes IZ862H. It contains safety, cleaning and filter-drying instructions, but it is not hosted by SharkNinja and is not accepted as primary manufacturer evidence.
- Do not publish its 48-hour filter/dust-cup drying instruction, voltage, runtime or other model-specific claims as manufacturer-verified until an official SharkNinja-hosted manual or support response is obtained.
- SharkNinja's official Parts & Support route for SKU IZ862H remains the only primary support page captured; it did not expose a model-specific owner guide in the retrieved content.
- Secondary reference (not accepted for publication claims): https://manualsfile.com/product/k2zp91ivwkl.html
- Official support reference: https://www.sharkninja.com/parts-support?SKU=IZ862H

### Decisions and next actions
- Samsung: manual discovery gate SATISFIED; manual-content review and runtime/battery-pack reconciliation remain OPEN.
- Bosch: manual discovery gate PARTIALLY SATISFIED; retrieve and inspect official manual/packaging, then ask Bosch to reconcile measurement labels if needed. Weight remains withheld.
- Shark US: official manual gate OPEN; third-party copy is corroborative only.
- No product retain/replace decision is changed by this checkpoint. Amazon direct approval remains 0/4 UK and 0/4 US. No ASIN, affiliate destination, catalogue data, page content, code, Cloudflare setting, PR merge or production deployment changed.
- Page remains IN_PROGRESS and unscored. Continue with these exact gaps; do not restart completed identity, structural, metadata or CI checks.


## 25 November 2026 — 10:39 Asia/Amman / 07:39 UTC — Samsung v0.7 manual content review: runtime and battery bundle reconciled

### Exact model and document scope
- Samsung UK support page is for exact model VS28C9784QK and lists the English/EU User Manual v0.7, file `O_DJ68-00900C-07_IB_VS9700_EU_EN_250702.pdf`, modified 11 Aug 2025, file ID 10789220.
- The PDF is now directly readable. Its cover identifies the supported family as `VS90F40***/VS28C97****/VS25C97****`; therefore the specification table applies to VS28C97****, which includes the exact VS28C9784QK model family. The exact Samsung UK Business product page separately identifies VS28C9784QK/EU and confirms its supplied battery quantity and 160-minute headline.
- Official manual: https://downloadcenter.samsung.com/content/UM/202508/20250811201509973/O_DJ68-00900C-07_IB_VS9700_EU_EN_250702.pdf
- Exact model support: https://www.samsung.com/uk/support/model/VS28C9784QK/WA/
- Exact product page: https://www.samsung.com/uk/business/vacuum-cleaners/stick/bespoke-jet-plus-210w-all-in-one-clean-station-black-vs28c9784qk-eu/

### Runtime: approved wording and conditions
- Samsung's exact VS28C9784QK/EU UK Business page states up to 160 minutes, specifically at minimum power with a non-motorised tool attached using two batteries; it lists battery quantity 2 EA.
- The v0.7 manual explains the underlying battery-dependent times. With the larger VCA-SBTC97 battery, Combination Tool / Extension Crevice Tool at MIN is approx. 100 min; with the lighter VCA-SBTC97S or VCA-SBTD95 battery, the same tool/mode is approx. 60 min. The manual states its table times are based on one battery and cleaning time doubles when two batteries are used consecutively.
- With the Active Dual Brush, the larger battery is approx. 58 min at MIN and the smaller battery approx. 34 min at MIN. Slim LED Brush+ is approx. 77 min and 45 min respectively at MIN. These are accessory-specific and must not be collapsed into a single generic runtime.
- The 160-minute value is not the floor-brush runtime. The manual also contains 160 min in the Spray Spinning Sweeper row for the large battery; that is a different wet-mopping attachment. Keep the UK marketing claim tied to minimum power + non-motorised tool + two batteries.
- Safe editorial wording: “Up to 160 minutes with two batteries at minimum power using a non-motorised tool; runtime is shorter with powered floor heads and higher suction settings.” Add that the two supplied batteries are different capacity classes only if verified from the bundle/product spec; Samsung page confirms 2 batteries and different charge times, while the manual's family table gives 100-min and 60-min battery profiles.
- Battery specifications in manual: VCA-SBTC97 is Li-ion 25.2 V, 3970 mAh; VCA-SBTC97S / VCA-SBTD95 are Li-ion 25.2 V, 2200 mAh. Charge times: 5.0 h for VCA-SBTC97; 3.5 h for VCA-SBTC97S / VCA-SBTD95.
- The manual's accessories list marks several items with an asterisk meaning they may differ by model. Do not infer every optional accessory in the family diagram is included in this exact SKU; use the exact Samsung product page's model-specific list for bundle claims.
- Exact product page lists two batteries, Active Dual Brush, Slim LED Brush+, Pet Tool+, Combination Tool, Extension Crevice Tool, Flexible Tool, Accessory Cradle and Battery Charging Kit. Dust capacity 0.5 L; clean station dust bag 2.0 L.
- Source lines in PDF: product specification and runtime table pp.50–51 (PDF lines 1432–1513); accessories list p.13 (lines 283–296). Exact model product page corroborates 160-min condition and 2 batteries.

### Gate update
- Samsung UK manual discovery: CLOSED.
- Samsung UK manual content review: CLOSED for runtime, battery chemistry/voltage/capacity, charge time and accessory caveats.
- Samsung UK runtime/battery-count claim: SATISFIED with exact model product page + v0.7 family manual; no longer an open gap.
- Remaining Samsung gate: confirm live commercial offer and exact seller/condition/stock for the selected UK destination; keep US VS28C9762UK/AA evidence separate.
- No catalogue data, product page copy, affiliate URL or production file changed. This is evidence-only documentation. Product retain/replace decision remains pending with the rest of the four-product comparison.

### Other active gaps unchanged
- Bosch BCS1051GB weight remains withheld: 2.9 kg with tube/floor nozzle vs 5.3 kg net in support/spec sheet, and 3.8 kg on product overview with another label. Official manual content still not reviewed.
- Shark US IZ862H: only secondary-hosted copy of an owner guide found; no SharkNinja-hosted official model-specific manual captured. Official primary-source gate remains OPEN.
- Amazon direct ASIN approvals remain 0/4 UK and 0/4 US; no ASIN or affiliate link changed.
- Page remains IN_PROGRESS and unscored; do not start guide #2.


## 25 November 2026 — 10:46 Asia/Amman / 07:46 UTC — Samsung gate closure + Bosch/Shark source follow-up (documentation-only)

### Samsung UK VS28C9784QK/EU — runtime/manual gate closed
- Exact UK support page and official v0.7 manual were reviewed. The manual family scope includes VS28C97**** and therefore covers VS28C9784QK; the exact model's Samsung UK Business product page confirms two batteries and the 160-minute headline.
- Approved claim is limited to up to 160 minutes at minimum power with a non-motorised tool, using two batteries consecutively. This is not powered-floor-brush runtime. With the larger VCA-SBTC97 battery, manual runtime at MIN is approx. 100 min with a non-motorised tool; with the smaller VCA-SBTC97S/VCA-SBTD95 battery it is approx. 60 min. Powered brush runtimes are lower (Active Dual Brush: approx. 58/34 min at MIN for large/small battery; Slim LED Brush+: approx. 77/45 min).
- Battery details: VCA-SBTC97 Li-ion 25.2 V, 3970 mAh, 5 h charge; VCA-SBTC97S/VCA-SBTD95 Li-ion 25.2 V, 2200 mAh, 3.5 h charge. Do not infer optional family accessories as included; use exact SKU bundle list.
- Gate status: official manual discovery CLOSED; manual content review CLOSED for runtime/battery/charge/accessory caveats; runtime/battery-count evidence SATISFIED. Remaining commercial gate: exact live seller, condition and stock for UK destination. US VS28C9762UK/AA remains a separate evidence record.
- Sources: https://www.samsung.com/uk/support/model/VS28C9784QK/WA/ ; https://downloadcenter.samsung.com/content/UM/202508/20250811201509973/O_DJ68-00900C-07_IB_VS9700_EU_EN_250702.pdf ; https://www.samsung.com/uk/business/vacuum-cleaners/stick/bespoke-jet-plus-210w-all-in-one-clean-station-black-vs28c9784qk-eu/

### Bosch BCS1051GB — official weight labels compared; still withheld
- Bosch UK official product page labels 3.8 kg as “Measured weight, ready for op.”: https://www.bosch-home.co.uk/en/product/vacuum-cleaners/cordless-vacuum-cleaners/unlimited/unlimited10/BCS1051GB
- Bosch UK official support/specification page lists 2.9 kg as “Weight (ready for use with tube and floor nozzle)” and 5.3 kg as “Net weight”: https://www.bosch-home.co.uk/supportdetail/product/BCS1051GB/01
- Bosch official BSH specification PDF also reports 2.9 kg for ready-for-use with tube and floor nozzle: https://media3.bsh-group.com/Documents/specsheet/en-IE/BCS1051GB.pdf
- These are official manufacturer sources but the 2.9 kg and 3.8 kg ready/operational labels do not reconcile clearly. Net weight 5.3 kg is a separate label. Do not select one weight for editorial copy until Bosch clarifies measurement method/scope or a definitive manual/package label resolves it. Other official runtime details remain 100 min ECO non-electrical accessory, 80 min ECO powered floor nozzle, 30 min Auto powered nozzle, 13 min Turbo powered nozzle; one 5Ah 18V battery; 0.4 L; approx. 71 min charge.
- Manual listing is visible on official support pages, but actual manual contents have not yet been extracted. Manual-content gate remains OPEN.

### Shark US IZ862H — no official-hosted manual found in this pass
- Exact IZ862H/IZ800 owner-guide copies are available from third-party hosts, including https://manualsfile.com/product/k2zp91ivwkl.html and https://manuals.plus/m/22f03d9d160187fec6232a240f5b604b60b7d769be0e252e824d48533da4e4a5 . A PDF mirror at https://qcg-media.s3.amazonaws.com/media/uploads/118513/2022/06/20220630_202169_IZ800SeriesIBMPMv5LR3.pdf carries Sharkclean.com manual content, but is not hosted on an official SharkNinja domain.
- The manual mirror states 60 min ECO in hand-vac mode and 10 min Boost in hand-vac mode, with Clean Sense IQ runtime variable by debris/use; 3.5 h full charge; filter/dust-cup drying up to 48 h. These are secondary-hosted manual claims only and are NOT approved for manufacturer-verified editorial claims at this point.
- SharkNinja official parts pages corroborate IZ862H compatibility with battery XBATR725SL, charging cord XCHRIZ800 and dust-cup component, but do not establish full product specifications or manual instructions. Official support route: https://www.sharkninja.com/parts-support?SKU=IZ862H
- Primary-source/manual gate remains OPEN. Do not state voltage, weight, bin capacity, runtime, or care instructions as manufacturer-verified from these mirrors.

### Page state / release discipline
- Active page remains Cordless Vacuum Cleaners, IN_PROGRESS and unscored. Samsung UK evidence gate closed; Bosch weight/manual gates remain open; Shark US primary manual gate remains open; exact retailer/Amazon offer verification and UK/US market-fit comparison remain incomplete.
- Amazon direct-ASIN approvals remain 0/4 UK and 0/4 US. No ASIN, affiliate destination, catalogue/product/page content, source code, Cloudflare setting, sitemap, robots, PR merge or production deployment changed.
- Continue only the unresolved items above. Do not start guide #2 and do not repeat completed catalogue/SEO/CI/source checks.


## 25 November 2026 — 11:07 Asia/Amman / 08:07 UTC — Bosch manual access + Shark IZ862H guide corroboration (documentation-only)

### Shark US IZ862H — exact-series owner guide text now cross-checked; still secondary-hosted
- Search retrieved the 24-page IZ800 Series Owner's Guide explicitly associated with exact model IZ862H. The manual text identifies SharkNinja Operating LLC, Sharkclean.com and document code IZ800Series_IB_MP_Mv20; ManualsFile reports model IZ862H, series IZ800, document published 8 July 2022 and updated 15 Jan 2025. ManualsLib independently exposes the same IZ800 guide and exact IZ862H related-product association.
- Extracted claims from the guide: battery full charge approx. 3.5 hours; ECO runtime up to 60 minutes in handheld mode; Boost runtime up to 10 minutes in handheld mode; Clean Sense IQ runtime varies with use/debris; filters and dust cup should air-dry fully up to 48 hours after rinsing. The 60/10-minute claims are mode/handheld-specific, not universal floor-head runtime promises.
- This is a manual bearing manufacturer authorship and model-family association, but the copies retrieved are hosted by third-party manual libraries, not SharkNinja/Sharkclean. Therefore it is corroborative secondary-hosted evidence only; it does NOT close the official-hosted primary-source gate. Do not upgrade it to manufacturer-primary evidence or publish its claims as independently verified against the official manual until SharkNinja provides or exposes the same file on an official domain.
- References: https://manualsfile.com/product/k2zp91ivwkl.html ; https://www.manualslib.com/manual/3357248/Shark-Stratos-Clean-Sense-Iq-Multiflex-Iz862h.html ; https://www.manualslib.com/manual/2778286/shark-stratos-clean-sense-iq-multiflex-iz800-series.html
- SharkNinja Parts & Support page for SKU IZ862H was opened but the rendered content does not surface an IZ862H-specific manual or a model-specific document link. Official parts compatibility pages remain component-level corroboration only. Primary source gate remains OPEN.

### Bosch BCS1051GB — official manuals are listed, download contents not retrieved
- Bosch's exact E-Nr BCS1051GB/01 service page displays multiple User Manual and Interactive User Manual entries. The page's rendered web extraction does not expose the document download URLs, so no official user-manual content has yet been reviewed. Do not mark the manual-content gate complete.
- The official Bosch support specification page continues to list net weight 5.3 kg and ready-for-use with tube/floor nozzle 2.9 kg. Bosch product overview separately labels 3.8 kg “Measured weight, ready for op.”. Official spec sheet PDF search result also states 2.9 kg ready-for-use with tube/floor nozzle. These values use different labels and are not reconciled; keep one single weight claim out of editorial copy pending Bosch clarification.
- Bosch official support source: https://www.bosch-home.co.uk/en/productservice/BCS1051GB-01 ; support specification: https://www.bosch-home.co.uk/supportdetail/product/BCS1051GB/01 ; product overview: https://www.bosch-home.co.uk/en/product/vacuum-cleaners/cordless-vacuum-cleaners/unlimited/unlimited10/BCS1051GB ; official spec sheet: https://media3.bsh-group.com/Documents/specsheet/en-IE/BCS1051GB.pdf

### Status and next action
- No quality gate closed in this pass: Shark manual evidence is better corroborated but still third-party-hosted; Bosch official manual is listed but not extracted and weight remains unresolved.
- Active Cordless Vacuum Cleaners page remains IN_PROGRESS and unscored. Do not start guide #2. Continue with exact official manual acquisition (Bosch download endpoint / Bosch support clarification; SharkNinja official support response or official-hosted guide), exact current retail/Amazon offer verification and separate UK/US product-market comparison.
- No production, catalogue, product copy, affiliate destination, Cloudflare setting, sitemap, robots, merge, deployment or publication changes were made.


## 25 November 2026 — 11:55 Asia/Amman / 08:55 UTC — Bosch official manual extracted and runtime conditions verified (documentation-only)

### Bosch BCS1051GB — manual content now reviewed; runtime claim gate closed with scope
- The exact Bosch GB service page for E-Nr BCS1051GB/01 lists multiple User Manual entries. The exact product-specific manual landing URL was resolved as https://www.bosch-home.co.uk/manual/8001293734?productCode=BCS1051GB . Bosch's official BSH-hosted PDF is https://media3.bsh-group.com/Documents/8001293733_B.pdf (160-page multilingual Information for Use, cover identifies BBS10 / BCS10 / BKS10 / BSS10 / BXS10 family; English instructions pages 21–27). The product-specific Bosch manual page is the association evidence for BCS1051GB; the manual's family scope is recorded transparently.
- English manual pp.23–24 / extracted lines 924–942 states maximum runtime applies in Eco mode with non-electric accessories; other suction modes and accessories reduce runtime. Runtime table: 3.0Ah 60 min; 4.0Ah Power+ 80 min; 5.0Ah 100 min. The official BCS1051GB support specification confirms one 5.0Ah battery pack and maximum runtime 100 min, so the safe claim is “up to 100 minutes in Eco mode with a non-electric accessory on the supplied 5.0Ah battery”; do not state 100 min with the powered MicroClean floor nozzle.
- The manual's English section also says actual displayed remaining runtime may vary and battery capacity/runtime naturally decline with Li-ion battery ageing (lines 969–979). It instructs not to let filters contact liquids (lines 1057–1064). This is an additional care note; do not confuse with other product families' washable-filter claims.
- Gate status: official manual discovery and content review SATISFIED for BCS10-family operation, runtime conditions, charging/battery handling and maintenance instructions, linked through exact BCS1051GB product-specific Bosch manual page. This does NOT resolve weight. Weight still remains withheld: Bosch support says 2.9 kg ready for use with tube/floor nozzle and 5.3 kg net; Bosch product page says 3.8 kg measured weight ready for operation. Manual does not give a comparable weight measurement or reconcile these labels. Keep weight claim out of editorial copy pending Bosch clarification.
- Sources: https://www.bosch-home.co.uk/en/productservice/BCS1051GB-01 ; https://www.bosch-home.co.uk/manual/8001293734?productCode=BCS1051GB ; https://media3.bsh-group.com/Documents/8001293733_B.pdf ; https://www.bosch-home.co.uk/supportdetail/product/BCS1051GB/01 ; https://www.bosch-home.co.uk/en/product/vacuum-cleaners/cordless-vacuum-cleaners/unlimited/unlimited10/BCS1051GB

### Shark IZ862H — official-source status unchanged
- No SharkNinja/Sharkclean-hosted exact IZ862H/IZ800-series owner guide surfaced in this search. The third-party-hosted copy remains secondary corroboration only. Official parts support pages verify compatible parts but not full product specifications/manual instructions. Keep the primary manual gate OPEN.

### Page state / next action
- One new evidence gate closed: Bosch BCS1051GB manual/runtime/care content (with exact family-scope caveat). Bosch weight remains a hard publication hold for weight only; it does not invalidate other independently supported specs.
- Shark US official manual gate remains open. Exact retailer/Amazon offer checks and UK/US buyer-intent/product disposition remain open. Cordless Vacuum Cleaners page remains IN_PROGRESS and unscored. Do not start guide #2 or repeat completed checks.
- No catalogue/product/page content, affiliate destination, source code, Cloudflare setting, sitemap, robots, PR merge, production deployment or publication changed.


## 25 November 2026 — 12:05 Asia/Amman / 09:05 UTC — exact retailer availability and price snapshots (non-Amazon; documentation-only)

### UK Samsung VS28C9784QK/EU — exact non-Amazon retailer offer observed
- Harvey Norman UK exact SKU page identifies VS28C9784QK/EU and displays £709 (was £1,099) with an Add to cart control on 25 Nov 2026. Product page: https://www.harveynorman.co.uk/products/samsung-bespoke-jet-ai-bagless-cordless-vacuum-cleaner-vs28c9784qk-eu-black
- The same exact-SKU page lists the bundle: Active Dual Brush, Slim LED Brush+, Pet Tool+, accessory cradle, combination/long-reach crevice tool, flex tool, 100min/60min battery, charging kit, 3 dust bags and All-in-one Clean Station. Its product description states up to 100 min with a 3970mAh large battery at minimum power with a non-motorised tool; powered accessories reduce runtime. This aligns with Samsung manual evidence already closed.
- Availability is not fully resolved because delivery/collection is postcode/store dependent; Add to cart is visible but no universal stock promise is made. Record as exact model + retailer + observed price + add-to-cart snapshot, not confirmed nationwide stock. This is NOT an Amazon listing and must not be used as an Amazon Associates destination.

### US Samsung VS28C9762UK/AA — retailer availability warning
- Best Buy exact model page identifies VS28C9762UK/AA, SKU 6544286, and shows clearance $200.99 but explicitly “Unavailable”; another Best Buy page states item no longer available in new condition. This is a single retailer signal only, not proof of market-wide discontinuation or absence of Amazon stock.
- Official Samsung US model spec PDF confirms exact SKU identity and 280AW / up to 100-min headline, but does not establish current sellable stock. Keep US commercial status as LIMITED/UNCONFIRMED and do not transfer UK VS28C9784QK/EU offer or specs to it.
- Sources: https://www.bestbuy.com/product/samsung-bespoke-jet-ai-cordless-stick-vacuum-with-all-in-one-clean-station-satin-black/J3ZYG26WWK/sku/6544286 ; https://image-us.samsung.com/SamsungUS/home/home-appliances/vacuums/jet-stick/vs28c9762ukaa/pdf/13314.5_VS28C9762UK_Bespoke_JetAI_National_V10.pdf

### Miele Triflex HX2 — UK and US official/retailer channels
- UK exact material 11819170 / EAN 4002516449959: Miele UK exact product page says “Permanently out of stock”. Miele UK category/brand page simultaneously lists this SKU at £649 and says “Available to purchase with Miele Experts” (call 0330 160 6600). Treat as manufacturer direct web stock unavailable, with expert-channel purchase route advertised but stock not independently confirmed. Do not mark simply in stock or discontinued.
- US exact material 11827000 / EAN 4002516453017: Miele USA product page displays $849 sale price and exact model/specification data; no primary page cart/stock status was exposed in retrieved content. Red Vacuums lists the exact model in stock at $849 and describes itself as an authorised Miele dealer; this is a retailer stock signal, not an Amazon offer. Abt also lists exact model at $849 with shipping details, but its availability remains retailer-specific.
- Sources: https://www.miele.co.uk/product/11819170/cordless-stick-vacuum-cleaners-triflex-hx2-lotus-white ; https://www.miele.co.uk/c/triflex-hx2-cordless-vacuum-10294.htm ; https://www.mieleusa.com/product/11827000/cordless-stick-vacuum-cleaner-triflex-hx2-lotus-white ; https://www.redvacuums.com/products/miele-triflex-hx2-cordless-stick-vac-11827000 ; https://www.abt.com/Miele-Triflex-HX2-Lotus-White-Cordless-Stick-Vacuum-Cleaner-11827000/p/188992.html

### Dyson V15 Detect — manufacturer channel snapshots
- Dyson UK exact V15 Detect Absolute page currently has contradictory rendered states: one section says out of stock while another shows £479.99, in-stock/add-to-basket messaging. Do not treat as verified stock until the contradiction is resolved on a fresh live session.
- Dyson US exact V15 Detect page displays $599.99, marked “In stock in 10–14 days”, with official specs (240 AW, up to 60 min, 0.77 L, 6.83 lb). This is a Dyson direct-channel offer snapshot, not Amazon stock or price.
- Sources: https://www.dyson.co.uk/vacuum-cleaners/cordless/v15/detect-yellow-nickel ; https://www.dyson.com/vacuum-cleaners/cordless/v15/detect-yellow

### Amazon direct-link approval and commercial disposition
- Amazon US direct product pages were not accessible in this retrieval session; no exact selected ASIN / featured offer / seller / condition was independently confirmed. Amazon UK exact direct listings likewise not confirmed in this pass.
- Approved Amazon direct-ASIN count remains 0/4 UK and 0/4 US. Do not replace this with third-party tracker observations or retailer offers. Non-Amazon retailer snapshots are recorded only as market/price/availability context.
- No final retain/replace decision is made yet. Product-market records remain separate. Active page remains IN_PROGRESS and unscored; no guide #2.
- No catalogue, page copy, affiliate URL, code, Cloudflare configuration, sitemap, robots, PR merge, production deployment or publication changed.


## 25 November 2026 — 11:58 Asia/Amman / 08:58 UTC — Shark official-source retry + Miele datasheet + Dyson UK stock contradiction (documentation-only)

### Shark US IZ862H — targeted official-domain retry did not close the manual gate
- Ran targeted searches restricted to SharkNinja.com and Sharkclean.com for exact model IZ862H, the IZ800 Series Owner's Guide and PDF/manual variants. No official-hosted exact-model manual or full product specification document surfaced in this pass.
- The official SharkNinja IP1251 PowerDetect page compares the newer IP1251 against IZ862H and states up to 70 minutes ECO runtime measured at the hand vacuum for IP1251. This is evidence that Shark uses IZ862H as a comparator, but it is NOT a specification source for IZ862H; do not transfer IP1251 runtime/specifications to IZ862H.
- Secondary-hosted IZ800 manual PDF and manual-library pages continue to identify IZ862H within the IZ800 series. The mirrored manual gives 60 minutes ECO and 10 minutes Boost in handheld mode; Clean Sense IQ runtime varies by use/debris. Treat these as secondary-hosted manual claims only, not manufacturer-primary claims. Keep the official-hosted primary-source gate OPEN.
- Sources: https://www.sharkninja.com/shark-powerdetect-cordless-stick-vacuum/IP1251.html ; https://qcg-media.s3.amazonaws.com/media/uploads/118513/2022/06/20220630_202169_IZ800SeriesIBMPMv5LR3.pdf ; https://manualsfile.com/product/k2zp91ivwkl.html ; https://www.manualslib.com/manual/3357248/Shark-Stratos-Clean-Sense-Iq-Multiflex-Iz862h.html

### Miele Triflex HX2 UK 11819170 — exact manufacturer product sheet surfaced
- Miele-hosted PDF identifies EAN 4002516449959 and material 11819170 exactly. It confirms 0.5 L dustbag volume, 3.6 kg, 25.2 V, 2500 mAh Li-ion battery, 77 dB, 240-minute recharge, runtime 60 min PowerUnit solo at LOW, 30 min with electrical accessories at LOW, and 14 min with electrical accessories at HIGH. This is stronger model-specific primary evidence than a retailer summary and preserves the critical solo-vs-powered-accessory runtime distinction.
- Standard accessories on the sheet: crevice nozzle, dusting brush, XXL SPD 20 upholstery nozzle, MultiFloor XXL SEB 430 electrobrush, wall mount and power supply; cleaning tool listed No. Do not infer other regional bundle contents.
- Manufacturer source: https://media.miele.com/downloads/n-/gb/FS_11819170_GBE_GB-en-GB.pdf

### Dyson V15 Detect Absolute UK — live product page remains internally contradictory
- A fresh search extraction again exposes both “currently out of stock” and a separate “In stock” / £479.99 / Add to basket block on the same exact Dyson UK product page. This is not a resolved stock state. Keep availability UNCONFIRMED; do not quote £479.99 as a reliable buyable offer or infer that the item is available.
- Source: https://www.dyson.co.uk/vacuum-cleaners/cordless/v15/detect-yellow-nickel

### Amazon and disposition
- Fresh exact-model marketplace searches did not produce an independently verifiable Amazon direct offer with matching model/variant, seller, condition and current buyable featured offer for the four existing records in either market. Search results included unrelated third-party deal/tracker pages; these are not Amazon offer evidence and were not promoted to ASIN approval.
- Approved direct ASINs remain 0/4 UK and 0/4 US. No new retain/replace decision is justified by this pass. UK and US product-market records remain separate; page remains IN_PROGRESS and unscored.
- No catalogue, product/page copy, affiliate destination, source code, Cloudflare setting, sitemap, robots, PR merge, deployment or publication changed.

### Exact next actions
1. Seek SharkNinja support response or an official-domain manual/document endpoint for IZ862H; do not repeat generic searches without a new lead.
2. Complete current exact retailer offer verification and market-specific buyer-intent comparison for the four existing models and candidate replacements.
3. Keep Miele 11819170 runtime/accessory claims tied to the official datasheet above; retain the UK availability conflict as unresolved.
4. Do not start guide #2 until the vacuum page has a defensible retain/replace/hold matrix and complete scorecard.


## 25 November 2026 — 12:07 Asia/Amman / 09:07 UTC — market-demand, buyer-intent and exact retailer snapshots (documentation-only)

### Method and limits
- This pass adds current SERP/editorial intent signals and exact retailer/manufacturer offer snapshots. Brandwave's Brand Demand Index is a directional share among its own tracked brand set (13 UK brands / 15 US brands), not total vacuum search volume, not cordless-only demand and not keyword-volume data. Do not turn its percentages into monthly keyword volume or product-level demand.
- Retailer ratings/review counts are platform-specific social proof, not independent lab scores. Prices and stock are volatile snapshots. Exact suffix/model identity must be preserved; no cross-variant transfer.

### Search demand / brand context
- UK Brandwave October 2026: among 13 tracked vacuum brands, Henry 43%, Shark 15.8%, Dyson 10.5%, Miele 5.8%, Hoover 4.7%; Samsung is shown at the bottom of the tracked set in the earlier captured result (0.23%). The page's small five-answer AI sample mentions Henry/Shark/Dyson/Hoover most often, with Dyson ranked first most often. Use as directional context only, not as the market's complete search share.
- US Brandwave October 2026: among 15 tracked vacuum brands, Shark 30.7%, Dyson 25.1%, Roborock 11.2%, BISSELL 6.2%, Miele 6.2%; Samsung is last in the displayed list. The AI sample mentions Dyson in all five answers and Shark in four. This supports prioritising Shark/Dyson US product evidence, not a final product ranking.
- Sources: https://gobrandwave.com/demand/uk/categories/uk-vacuum-brands ; https://gobrandwave.com/demand/us/categories/us-vacuum-brands

### Buyer-intent clusters supported by current specialist SERPs
- Current 2026 buying/review pages repeatedly organise cordless-vacuum choices around pet-hair pickup, carpet deep cleaning, hard-floor pickup, filtration/allergy containment, runtime/battery life, dust-bin emptying, weight/handling and attachments. The page should serve these separate purchase problems instead of treating “best cordless vacuum” as a single undifferentiated intent.
- RTINGS' Oct 15 2026 pet-hair guide ranks the Dyson V15 Detect as its best cordless pet-hair pick, with strong pet-hair pickup/filtration but caveats around debris pickup and bin size. Vacuum Wars' Nov 24 2026 overall ranking puts V15 Detect first based on its lab suite; this is independent editorial/lab evidence, not Amazon offer evidence. Which? current UK guide warns that only a subset of cordless models clean well enough to replace a corded vacuum.
- Sources: https://www.rtings.com/vacuum/reviews/best/cordless-pet-hair ; https://vacuumwars.com/vacuum-wars-best-cordless-vacuums/ ; https://www.which.co.uk/reviews/cordless-vacuum-cleaners/article/how-to-buy-the-best-cordless-vacuum-cleaner-atupv7o0Grrx

### UK — exact model / retailer evidence
- Bosch Unlimited 10 ProPower BCS1051GB: Bosch's exact model page now displays £629.99, “In stock”, Add to cart, 4.8/5 from 788 ratings (captured listing) and 5-year warranty offer for qualifying purchases/registration. This resolves current manufacturer-channel commercial availability for the exact candidate model, unlike the earlier generic Unlimited 10 retailer listing. Runtime claim remains capped at the already verified “up to 100 min in ECO with non-electric accessory on supplied 5.0Ah battery”. The conflicting weight labels remain unresolved and weight must stay out of copy.
- Shark PowerDetect IP1251UK: SharkNinja exact model page identifies IP1251UK and displays £489.99, but the page also presents an email notification for when the item is back in stock. Treat the price as a manufacturer snapshot and stock as UNCONFIRMED; do not describe as currently buyable.
- Dyson V16 Piston Animal: Dyson UK product page lists 315AW, up to 70 min, 1.3L, 3.4kg and £549.99 in one current extraction, but other rendered page states show “currently out of stock”/notify-me while still showing an “In stock” block. Keep availability UNCONFIRMED pending consistent exact live cart/dispatch evidence. John Lewis popularity-sorted category showed the V16 at £599.99 with 311 reviews and 3.8/5 in its captured listing; retailer snapshot, not Dyson direct offer.
- New candidate-discovery lead (not yet added to approved shortlist): Shark PowerDetect Speed IA1241UK. John Lewis popularity-sorted listing showed £229.99, 4.4/5 from 514 reviews, 0.5L and 3.22kg. This is a different exact model from IP1251UK/IP1251UKT. It merits an official-source and exact Amazon-variant check before any candidate decision.
- John Lewis category also showed Shark PowerPro Pet IZ380UKFDB at £199.99 with 1,842 reviews and 4.4/5; useful competitive price/social-proof context, not a candidate automatically.
- Sources: https://www.bosch-home.co.uk/en/product/vacuum-cleaners/cordless-vacuum-cleaners/unlimited/unlimited-10/BCS1051GB ; https://www.sharkninja.co.uk/shark-powerdetect-cordless-vacuum-cleaner/IP1251UK.html ; https://www.dyson.co.uk/vacuum-cleaners/cordless/v16-piston-animal/black-copper ; https://www.johnlewis.com/browse/electricals/vacuum-cleaners/vacuum-cleaners/cordless/_/N-aifZlmug?sortBy=popularity

### US — exact model / retailer evidence
- Shark Stratos IZ862H: Best Buy exact SKU 6514613 page shows model IZ862H, rating 4.4/5 from 739 reviews, $499.99 and Add to cart. This establishes a current retailer buyable-offer signal for the exact US catalogue model. It does not close the official-hosted manual gate and is not an Amazon direct offer.
- Samsung Bespoke Jet AI VS28C9762UK/AA: Best Buy exact SKU 6544286 reports “no longer available in new condition”; its review page shows 4.2/5 from 81 reviews and a $200.99 clearance price marked Unavailable. Treat as a strong retailer-specific new-condition availability warning, not proof of market-wide discontinuation. Do not transfer specs or stock from a newer Samsung model.
- Miele Triflex HX2 11827000: Miele US exact product page lists $849 and 4.6/5 from 19 reviews. US retailer pages include offers at approximately $849; availability remains seller/location-specific. This supports continued commercial consideration but does not verify an Amazon offer.
- Dyson V15 Detect: Dyson US page continues to show conflicting out-of-stock and “in stock in 10–14 days” messages at $599.99. Best Buy search results show adjacent V15 bundles with different accessories/prices; do not treat them as the exact same bundle/selected variant without model-level matching. Specialist test evidence supports its pet-hair and overall performance relevance, but current exact retail offer remains unresolved.
- Sources: https://www.bestbuy.com/product/shark-stratos-multiflex-cordless-stick-vacuum-with-clean-sense-iq-and-odor-neutralizer-up-to-40-min-runtime-ash-purple/JXJVXG4HC6 ; https://www.bestbuy.com/product/samsung-bespoke-jet-ai-cordless-stick-vacuum-with-all-in-one-clean-station-satin-black/J3ZYG26WWK/sku/6544286 ; https://www.mieleusa.com/product/11827000/cordless-stick-vacuum-cleaner-triflex-hx2-lotus-white ; https://www.dyson.com/vacuum-cleaners/cordless/v15/detect-yellow

### Provisional market read — not final retain/replace decisions
- UK: BCS1051GB now has strong exact-model official availability and social proof but is premium-priced and has an unresolved weight discrepancy. IP1251UK has official identity but stock unclear at £489.99. V16 has strong brand/product relevance but stock conflicts and mixed retailer review signal. IA1241UK is a promising lower-priced new lead, pending manufacturer documentation and exact affiliate offer validation.
- US: IZ862H has a confirmed exact Best Buy retailer offer and strong review count, but the primary manual gate remains open. V15 remains highly relevant to pet-hair/overall buyer intent, but exact offer state is inconsistent. Samsung VS28C9762UK/AA is weak on current new-condition availability at the checked retailer. Miele remains a premium niche option with an exact US retailer/manufacturer offer signal.
- No final retain/replace/hold matrix is authorised by this evidence alone. Amazon direct ASIN approvals remain 0/4 UK and 0/4 US. Keep UK and US product-market records separate.
- No catalogue, page copy, product records, affiliate links, source code, Cloudflare settings, sitemap, robots, PR merge, deployment or publication changed.

### Next actions
1. Obtain SharkNinja official manual/spec source or support response for IZ862H; do not repeat generic search without a new lead.
2. Validate IA1241UK as a new UK candidate using official model-specific source, bundle, runtime conditions, maintenance, safety and exact Amazon offer; do not conflate it with IP1251UK or IP1251UKT.
3. Verify current Amazon offers for exact variants where accessible; otherwise retain labelled Amazon search links and mark ASIN unresolved.
4. Resolve Dyson V15/V16 and Shark IP1251 stock contradictions with exact live cart/dispatch evidence; keep Bosch weight withheld.
5. Complete evidence-backed UK/US buyer-intent scorecard and final retain/replace/hold matrix before closing the page. No guide #2.


## 25 November 2026 — 12:19 Asia/Amman / 09:19 UTC — Shark PowerDetect Speed IA1241UK primary-source review (documentation-only)

### Exact UK model identity and manufacturer evidence
- SharkNinja UK exact product page confirms **PowerDetect Speed IA1241UK**, Ultramarine; do not conflate with IA1241UKT (Pet bundle), IA1241UKPU (Royal Grey/car kit), IA1241UKTRD (Cherry Red), or IP1251UK/IP1251UKT.
- Exact product page currently displays £229.99 (reduced from £419.99), 3.22 kg, 0.47 L dust cup, one Li-ion battery, 350 W, 18 V/1 A listing detail, and 5-hour charge time. Listed box contents: main unit, charging base, wall mount, 20 cm duster-crevice tool, one Li-ion battery. Pet tool is NOT included in this exact base bundle. 5-year guarantee requires registration; battery guarantee 2 years.
- Official manufacturer product page claims up to 60 minutes in ECO mode with a non-motorised tool. The page also describes four detection functions (dirt, floor, edges, direction), Reveal beam, Flexology, reverse-stroke pickup, self-cleaning/anti-hair-wrap brushroll, Anti-Allergen Complete Seal and HEPA filtration. The filtration claim is stated as over 99.97% for particles 0.3 microns or larger under ASTM F3150; do not broaden to all allergens or claim medical benefit.
- Exact manufacturer product page: https://www.sharkninja.co.uk/shark-powerdetect-speed-cordless-vacuum-ultramarine-ia1241uk/IA1241UK.html

### Official support evidence and unresolved contradictions
- SharkNinja support centre article explicitly supports IA1241UK and IA1241UKT and describes the battery as removable for charging in a charging sleeve. It says approximately **6 hours** for a full charge and up to **70 minutes in ECO**. This conflicts with the exact IA1241UK product page's **5-hour** charge and **up to 60 minutes** ECO claim.
- Another official getting-started article for the same IA1000UK series (supports IA1241UK and IA1241UKT) confirms charging-sleeve procedure, use only the supplied charger, and ECO/Detect/BOOST modes; it recommends AUTO for balance, ECO for longer runtime/light debris, BOOST for stubborn dirt. Do not treat its shared-series scope as proof of every exact bundle component.
- No exact IA1241UK manufacturer-hosted full owner manual or complete maintenance/safety guide was found in this pass. Third-party PDF result for IA1241UKT is not primary evidence and must not be transferred to IA1241UK.
- Support sources: https://support.sharkninja.co.uk/article/IA1000UK-Series-Shark-PowerDetect-Speed-Cordless-Stick-Vacuum-Battery-and-Charging-uk ; https://support.sharkninja.co.uk/article/IA1000UK-Series-Shark-PowerDetect-Speed-Cordless-Stick-Vacuum-Getting-Started-How-to-Assemble-and-Use-uk?redirect=false
- Gate: exact identity, product features, stated bundle, battery removability, and modes have useful primary evidence. Runtime and charge-time reconciliation remains OPEN; full manual/maintenance/safety gate remains OPEN. Do not publish a single charge-time or runtime figure as settled until Shark resolves the official-source conflict.

### Independent retailer and buyer-intent context
- John Lewis exact IA1241UK listing identifies the Ultramarine model, displays £249.99, Add to basket and 4.5/5 from 405 reviews in the retrieved listing: https://www.johnlewis.com/shark-powerdetect-speed-ia1241uk-cordless-vacuum-cleaner-ultramarine/p114981533 . Treat price/availability/review count as retailer snapshot, not Amazon evidence.
- Currys exact IA1241UK listing reports 4.5/5 from 116 reviews and a £249.99 page snapshot; model details broadly corroborate 3.22 kg, 0.5 L rounded capacity, 18 V, one battery, 5-hour charge, and up to 60 minutes. Retailer page: https://www.currys.co.uk/products/shark-powerdetect-speed-ia1241uk-cordless-vacuum-cleaner-ultramarine-10299129.html
- Which? exact model page lists 53 minutes on minimum and 14 minutes on maximum in its test-data summary, 3.3 kg and 0.7 L; these conflict with Shark's 0.47 L and manufacturer runtime claims and may use different measurement definitions or test configuration. Do not copy its capacity/weight/runtime into product copy without reconciliation. It does establish that this exact model is independently reviewed and relevant to carpet, laminate, floorboard and pet-hair buyer intent: https://www.which.co.uk/reviews/cordless-vacuum-cleaners/shark-powerdetect-speed-ia1241uk
- Current exact manufacturer page contains mixed cart messaging: price and product details are present, but it also displays an email-notification/back-in-stock message. Shark category page displays the exact IA1241UK at £229.99 with Add to cart. Record manufacturer stock as **CONFLICTED / UNCONFIRMED**, not confirmed buyable. Category page: https://www.sharkninja.co.uk/home-cleaning/vacuum-cleaners/cordless-vacuums

### Amazon exact-offer check and candidate decision
- Search did not surface a verifiable Amazon UK direct listing for exact **IA1241UK** with matching selected variant, ASIN, seller, condition and live buyable featured offer. Search surfaced an Amazon-labelled result for **IA1241UKPU** (Royal Grey), which is a different suffix/colour bundle and cannot be approved for IA1241UK. No ASIN approved; do not create a direct affiliate link. Retain only a clearly labelled Amazon search route until exact variant verification is possible.
- Candidate status: **RESEARCH LEAD — NOT YET SHORTLIST-APPROVED**. It is a promising lighter, lower-priced mainstream option and may support everyday/hard-floor/allergy intent, but the pet-tool-free base bundle, no self-empty dock, contradictory manufacturer runtime/charge figures, unresolved care/manual gate, and unverified Amazon exact offer prevent replacement approval.
- UK existing and candidate products remain separate records. No final retain/replace/hold matrix. Page remains IN_PROGRESS and unscored; no guide #2.
- No catalogue, product copy, affiliate URL, source code, Cloudflare setting, sitemap, robots, PR merge, deployment or publication changed.


## 25 November 2026 — 12:41 Asia/Amman / 09:41 UTC — IA1000UK official owner guide recovered; runtime, charging, care and safety reconciled (documentation-only)

### Official manufacturer-hosted owner guide found
- Located the full **Shark PowerDetect Speed Cordless Vacuum IA1000UK Series OWNER'S GUIDE** as a PDF hosted directly on Shark's support domain: https://support.sharkclean.co.uk/hc/en-gb/article_attachments/25906345085212
- The official Shark support article for the IA1000UK Series explicitly states it supports models **IA1241UK and IA1241UKT**. This provides the exact model-to-series association needed to use the IA1000UK owner guide for IA1241UK. Do not transfer bundle contents between IA1241UK and IA1241UKT.
- The separate official Quick Start / safety sheet is also hosted on Shark support: https://support.sharkclean.co.uk/hc/en-gb/article_attachments/25906887705116 . It confirms IA1000 Series battery and charger model identifiers, key warnings, and the QR path to full instructions.

### Model-to-series scope and verified technical facts
- Owner guide technical specification (IA1000UK Series): 18 V; body motor 350 W; nozzle 115 W.
- Battery pack: Shark XIABTR540EU, 18 V, 3750 mAh, 67.5 Wh. Approved charger identifiers in the guide: DK25A-220100H-B or GQ30B-225100-AB. Do not imply universal USB charging or third-party charger compatibility.
- Runtime: owner guide states up to **60 minutes in ECO** on a fully charged battery; exact IA1241UK product page also says up to 60 minutes in ECO with a non-motorised tool. The official support battery FAQ's up-to-70-minute statement conflicts with both. For future copy, use the conservative, mutually corroborated **up to 60 minutes in ECO with non-motorised tool**, and note that mode/accessory/use affect runtime; do not use 70 minutes.
- Charge time: owner guide states approximately **6 hours**; official support battery FAQ also states approximately 6 hours. The exact product page metadata says 5 hours, so retain a documented manufacturer-page discrepancy. For any precise charge-time claim, prefer the owner-guide/support operating instruction (approx. 6 hours) and do not state 5 hours as settled.
- Exact IA1241UK manufacturer product page remains the authority for its 0.47 L capacity, 3.22 kg, one-battery base bundle (charging base, wall mount, 20 cm Duster-Crevice tool, Li-ion battery), colour Ultramarine, and registered guarantee. The series guide does not validate regional box contents.
- Owner guide source sections: technical specifications pp.2–3; battery charging/runtime pp.6–7; controls/detect modes pp.8–10; maintenance pp.12–16; guarantee pp.19–20 (PDF text lines around 60–67, 288–344, 349–376, 460–540). The official PDF itself labels the series IA1000UK.

### Maintenance, safety and environmental/use limits now evidenced
- Filter care: clear loose debris; rinse with cold water only; clean at least monthly; let filters dry fully before reinstalling. Do not expose other vacuum components to water/liquid except filters and dust cup.
- Dust cup: turn power off before emptying; remove and empty as guide directs. Empty when needed to preserve pickup.
- Brush/nozzle: power off before maintenance; clear hair/fibres/string and blockages; use a screwdriver to unlock/relock the soleplate as described. Turn off and remove battery before servicing to reduce shock/unintended-start risk.
- Safety: do not use on wet/damp surfaces or pick up liquids, burning materials, sharp objects, large debris or hazardous/toxic materials; do not use with blocked airflow or without dust cup, filters and brushroll; keep openings away from hair/face/fingers/clothing; supervise children and do not allow child cleaning/maintenance.
- Battery: use only the specified XIABTR540EU battery and approved charger models. Storage temperature 3–40°C; charge only 5–40°C; keep battery terminals away from metal objects; do not modify/repair battery or vacuum; disconnect battery before adjustment/accessory change/storage. The battery's capacity naturally declines with age.
- No IP/moisture resistance rating is claimed; damp/wet surface use is prohibited. Do not infer water resistance from washable filters.

### Commercial signal and Amazon status
- Current exact Shark product page displays £229.99 but also an email back-in-stock notification in its rendered content; category page lists Add to cart. Keep manufacturer direct availability **CONFLICTED / UNCONFIRMED**, not definitively in stock.
- John Lewis exact IA1241UK listing: £249.99, Add to basket, 4.5/5 from 405 reviews in retrieved result: https://www.johnlewis.com/shark-powerdetect-speed-ia1241uk-cordless-vacuum-cleaner-ultramarine/p114981533
- Currys Business exact part number IA1241UK / product code N682145W: 10+ in stock, £229.98 inc VAT (£191.65 ex VAT), Add to basket in retrieved listing. This is a business-channel stock signal, not an Amazon offer: https://business.currys.co.uk/catalogue/domestic-appliances/floorcare/vacuum-cleaners/shark-powerdetect-speed-ia1241uk-cordless-vacuum-cleaner-ultramarine/N682145W
- Amazon search still does not establish an exact IA1241UK direct offer with matching ASIN, selected variant, seller, condition and current featured offer. Results include IA1241UKPU Royal Grey, which is a different suffix/variant; do not approve it for IA1241UK.
- Candidate status remains **RESEARCH LEAD — NOT SHORTLIST/REPLACEMENT APPROVED** pending Amazon offer and comparative market fit. Full manufacturer manual/maintenance/safety gate is now SATISFIED at IA1000UK series scope with exact support mapping; runtime/charge conflict is documented, runtime safe claim resolved to 60 min, charge time should be expressed as approx. 6h per manual with 5h product-page conflict retained.

### Disposition and project state
- This evidence closes the previously missing official owner-guide/manual, maintenance and safety gate for IA1241UK via exact IA1000UK series mapping.
- It does not approve IA1241UK as a replacement, does not approve an Amazon ASIN, and does not close the active Cordless Vacuum page.
- Page remains IN_PROGRESS and unscored; no guide #2. UK and US products remain independent.
- No catalogue, product copy, affiliate URL, source code, Cloudflare setting, sitemap, robots, PR merge, deployment or publication changed.


## 25 November 2026 — 13:35 Asia/Amman / 10:35 UTC — UK market/intent comparison checkpoint (documentation-only)

### Fresh UK SERP and independent-review evidence
- Fresh UK SERP review confirms the page competes in a testing-led market, not merely a retailer-list market. Which? describes its independent testing across carpet, hard floors, pet hair, allergen retention, ease of use and battery life; its 20 Aug 2026 buying guide says only a subset of cordless models clean well enough to replace a corded vacuum. Source: https://www.which.co.uk/reviews/cordless-vacuum-cleaners/article/how-to-buy-the-best-cordless-vacuum-cleaner-atupv7o0Grrx
- Expert Reviews' current 2026 UK guide names Dyson V15 Detect Absolute best overall, noting strong lab pickup and laser dust detection, with weight/cost and no self-empty dock as trade-offs. Its review is independent editorial testing, not proof of current retailer availability. Source: https://www.expertreviews.co.uk/home-garden/vacuums-cleaning/best-cordless-vacuum-cleaner
- The Independent's 9 Oct 2026 guide names Bosch Unlimited 10 ProPower best overall and Hoover HF3 DynamicClean best budget; it describes Bosch's MicroClean feedback, flexible under-furniture reach and strong observed cleaning, while noting no self-empty dust dock. This materially strengthens Bosch BCS1051GB's buyer-intent relevance, but does not resolve its official weight discrepancy or Amazon exact-offer status. Source: https://www.independent.co.uk/extras/indybest/house-garden/vacuum-cleaners/best-cordless-vacuum-cleaner-uk-b2101754.html
- Good Housekeeping's 12 Nov 2026 UK guide reports testing more than 160 stick vacuums. It includes Dyson V15 Detect Absolute (score 96/100 in its linked comparison), Samsung Bespoke Jet AI as a tested AI/dock option (score 90/100), and Shark PowerDetect Clean & Empty as its pet-hair choice (score 92/100). The generic Samsung and Shark family labels in this article do NOT prove the exact catalogue SKU/bundle. Do not transfer scores, included tools or specs to VS28C9784QK/EU or IA1241UK unless the exact tested SKU is matched. Source: https://www.goodhousekeeping.com/uk/product-reviews/house-garden/g685066/the-top-5-best-stick-vacuums/
- Good Housekeeping's comments on the Shark Clean & Empty option (backward/forward pickup, pet hair, hard-floor performance, weaker long-pile carpet result, bulky handheld, six-hour recharge) describe a docked Clean & Empty product, not the IA1241UK base bundle. This is a distinct competitive segment and must not be used as evidence for IA1241UK.

### Exact retailer and Amazon evidence deltas
- Dyson V15 Detect Absolute UK official page currently contains mutually inconsistent UI states: £479.99 and Add to basket alongside an explicit out-of-stock/notify-me message. Treat direct availability as CONFLICTED / UNCONFIRMED. The large 22,241-rating count is Dyson's own displayed rating snapshot, not an independent test score. Source: https://www.dyson.co.uk/vacuum-cleaners/cordless/v15/detect-yellow-nickel
- Bosch BCS1051GB official page currently shows £629.99, In stock, Add to cart, 4.8/5 from 788 ratings and a conditional 5-year warranty offer (purchase window 1 Apr 2026–31 Mar 2027 and registration within 3 months). This is a strong exact-model manufacturer-channel offer signal, not an Amazon offer. Official product page: https://www.bosch-home.co.uk/en/product/vacuum-cleaners/cordless-vacuum-cleaners/unlimited/unlimited10/BCS1051GB
- Bosch weight discrepancy remains unresolved: the product page says 3.8 kg measured weight ready for operation, while official support information previously captured says 2.9 kg ready for use with tube/floor nozzle. Do not publish either value until Bosch reconciles measurement scope.
- Miele UK category page continues to advertise the HX2 family through Miele Experts at £649 for material 11819170, with a phone purchase route; the exact product page previously said permanently out of stock. Treat as EXPERT-CHANNEL ROUTE / DIRECT WEB STOCK UNCONFIRMED, not normal online stock. Do not generalise other HX2 variants or retailer offers to exact 11819170. Source: https://www.miele.co.uk/c/triflex-hx2-cordless-vacuum-10294.htm
- Which?'s exact Shark Stratos IZ400UKT page currently shows retailer price £265.86 Peter Tyson and £309 Amazon; its Amazon link resolves to ASIN B0B42QJL5B, but the Amazon page fetch returned HTTP 503 in this research session. Treat B0B42QJL5B as an EXACT-LISTING LEAD ONLY, not approved direct affiliate offer: seller, condition, selected variant and live featured offer remain unverified. This is distinct from previously rejected ASIN B0B42KZTH2, whose model number/name attributes conflicted. Do not revive B0B42KZTH2. Source: https://www.which.co.uk/reviews/cordless-vacuum-cleaners/shark-stratos-iz400ukt
- No exact Amazon selected offer was verified for Dyson V15, Samsung VS28C9784QK/EU, Miele 11819170, Bosch BCS1051GB or Shark IA1241UK in this pass. Do not invent or infer ASINs from brand/model search results.

### Provisional UK comparison — no final product disposition
- Dyson V15 Detect: strongest current independent-review signal in the existing set; retain as a performance benchmark, but direct stock is conflicted and exact Amazon offer remains unverified.
- Shark Stratos IZ400UKT: credible pet-hair/all-round incumbent with a new exact-ASIN lead B0B42QJL5B from Which? retailer link; Amazon page and selected offer remain unverified. Existing previously rejected ASIN B0B42KZTH2 remains rejected.
- Samsung VS28C9784QK/EU: Good Housekeeping's Samsung Bespoke Jet AI coverage supports the dock/self-emptying and premium multi-tool buyer need at family level only. Exact SKU identity and bundle matching still required before applying its score or accessory list. Samsung's official exact-model runtime caveats and market availability findings remain as previously recorded.
- Miele Triflex HX2 11819170: premium 3-in-1/handling niche remains distinct; current Miele Expert purchase route is not equivalent to a confirmed online buyable offer. Keep availability unresolved.
- Bosch BCS1051GB: stronger candidate than before because of exact official stock/price and fresh independent editorial recognition. Still HOLD as a replacement candidate until weight discrepancy is resolved, package details are confirmed and Amazon offer is checked.
- Shark IA1241UK: remains a lower-priced, lighter research lead with manual/safety gate satisfied; its base package is not the docked Clean & Empty pet-hair model featured by Good Housekeeping. No exact Amazon offer; no replacement approval.
- No final retain/replace/hold matrix is authorised. The current page remains IN_PROGRESS and unscored; product-market hard blockers remain. UK and US must remain separate.

### Next actions
1. Resolve Bosch BCS1051GB weight scope with an official packaging/spec clarification.
2. Inspect Amazon ASIN B0B42QJL5B directly when Amazon becomes accessible; verify selected model IZ400UKT, seller, condition and featured offer. Keep B0B42KZTH2 rejected.
3. Match the exact Samsung model/bundle reviewed by Good Housekeeping to VS28C9784QK/EU or keep the editorial test evidence at family level.
4. Verify exact Amazon selected variants and current seller/condition/featured offer for the remaining UK products; preserve search links when unresolved.
5. Continue the US IZ862H official-manual and exact-offer work separately, then build the final UK/US intent scorecards and disposition matrix.
6. No guide #2 until this active page is dispositioned. No production, catalogue, affiliate, Cloudflare, merge or deployment changes.


## 25 November 2026 — 13:50 Asia/Amman / 10:50 UTC — Bosch weight source reconciliation attempt, Samsung exact test-model match, Shark ASIN quarantine

### Bosch BCS1051GB — official weight conflict remains unresolved
- Rechecked two live Bosch UK official sources for the exact model BCS1051GB:
  - Bosch GB product page explicitly reports "Measured weight, ready for op." **3.8 kg**: https://www.bosch-home.com/gb/en/product/vacuum-cleaners/cordless-vacuum-cleaners/unlimited/unlimited10/BCS1051GB
  - Bosch UK service page for exact support code BCS1051GB/01 reports "Weight (ready for use with tube and floor nozzle): **2.9 kg**": https://www.bosch-home.co.uk/en/productservice/BCS1051GB-01
- Bosch-hosted BSH spec sheet confirms the exact model code, package dimensions, net weight 5.3 kg and gross weight 6.8 kg, but does not reconcile the 2.9-vs-3.8 kg operating-weight labels: https://media3.bsh-group.com/Documents/specsheet/en-IE/BCS1051GB.pdf
- These are both official, exact-model sources; the scope wording is similar but not demonstrably identical. No authoritative correction/clarification found. **Conflict remains OPEN.** Do not publish either operating weight or score weight/handling until Bosch confirms which configuration/measurement is intended. This is not a reason to reject the whole product; retain as candidate HOLD pending clarification.

### Samsung VS28C9784QK/EU — Good Housekeeping test now matched to exact SKU
- Good Housekeeping UK article updated 12 Nov 2026 identifies Samsung Bespoke Jet AI as its "Best cordless stick vacuum with AI", score **90/100**; tester reports good dust/pet-hair pickup across tested surfaces, good tool selection and comfortable balance, with drawbacks around dust-bin refitting and price. The article shows £880 at Argos at the time captured: https://www.goodhousekeeping.com/uk/product-reviews/house-garden/g685066/the-top-5-best-stick-vacuums/
- The GH outbound retailer link opens Argos product 326/9381. Argos page explicitly identifies the exact model **VS28C9784QK/EU**, EAN 8806095055602, and the same product/hardware bundle: All-in-One Clean Station, two batteries, Active Dual LED / Active Dual LED Brush+, Pet Tool+, flexible tool, accessory cradle and other tools. Thus the independent review can be attributed to the exact catalogue model, not merely the Samsung family. Argos page: https://www.argos.co.uk/product/3269381/GM-Variant
- Samsung official UK Business product page independently confirms exact model VS28C9784QK/EU, 280W suction, two batteries, Clean Station, 160 min maximum under minimum-power/non-motorised-tool conditions, battery charge times 300min/210min, 0.5L bin, Pet Tool+, and net weight 2.79kg with the smaller battery and Slim LED Brush+. It also identifies 5-year warranty. Source: https://www.samsung.com/uk/business/vacuum-cleaners/stick/bespoke-jet-plus-210w-all-in-one-clean-station-black-vs28c9784qk-eu/
- GH's 160min and 5h charge figures are review-page summary values. Use Samsung's more precise conditions in technical copy: up to 160min only with two batteries, minimum power and non-motorised tool; battery charging is 300min (large) / 210min (light). Do not imply 160min with a powered floorhead or on one battery.
- This closes the exact review-SKU matching gap for Samsung UK. It does not verify Amazon availability or approve an ASIN. Argos price/stock is retailer-specific and postcode-dependent.

### Shark IZ400UKT Amazon ASIN B0B42QJL5B — do not approve; conflicting variant mapping
- Which? exact IZ400UKT review page linked to ASIN B0B42QJL5B and previously showed an Amazon price snapshot, but Amazon direct page is still inaccessible to this research environment.
- A third-party catalogue source associates the same ASIN with MPN **IZ420UKT** while describing it as IZ400UKT; another marketplace data mirror shows the model name IZ400UKT but carries contradictory product attributes. This is not enough to identify the Amazon selected variant.
- Shark official pages establish that IZ400UKT is the single-battery Pet Pro model (60min max, 4.1kg, Pet Tool), whereas IZ420UKT is a distinct double-battery model (120min max). Official comparison/product pages: https://www.sharkninja.co.uk/shark-stratos-anti-hair-wrap-plus-pet-pro-cordless-vacuum-single-battery-iz400ukt/IZ400UKT.html ; https://www.sharkninja.co.uk/shark-stratos-anti-hair-wrap-plus-pet-pro-cordless-vacuum-double-battery-iz420ukt/IZ420UKT.html
- **Disposition: QUARANTINE / NOT APPROVED for IZ400UKT** until Amazon itself displays the selected exact model, seller, condition and live Featured Offer. Do not create a direct affiliate URL from B0B42QJL5B. Keep the existing Amazon search route. Previously rejected B0B42KZTH2 remains rejected for model-number/name mismatch. Do not claim B0B42QJL5B is definitively an IZ420UKT either; only the mapping conflict is established.

### Current UK page effect
- Samsung UK exact independent-test evidence gate is now SATISFIED.
- Bosch weight hard claim remains withheld.
- Shark IZ400UKT direct Amazon ASIN gate remains unresolved; B0B42QJL5B is quarantined, not approved.
- No final retain/replace/hold matrix; page remains IN_PROGRESS and unscored.
- No product catalogue, production page, affiliate destination, code, Cloudflare setting, sitemap, robots, PR merge, deployment or publication changed.

### Next actions
1. Seek Bosch written clarification for 2.9kg vs 3.8kg; until then keep weight out.
2. Obtain Amazon-visible exact variant/offer evidence for IZ400UKT or leave as search link; do not retry rejected ASINs without new direct evidence.
3. Verify exact Amazon selected offers for Dyson V15, Samsung VS28C9784QK/EU, Miele 11819170, Bosch BCS1051GB and IA1241UK.
4. Continue US IZ862H official manual and exact-offer work separately.
5. Build market-specific comparison scorecards and final disposition only after these gates. No guide #2.


## 25 November 2026 — 14:19–14:30 Asia/Amman — Amazon exact-offer recheck and primary-source delta (documentation-only)

### Scope / continuity
- Resumed from the 13:50 handoff. Re-read the active audit, master tracker, operating standard, handoff and master project log before work.
- Confirmed repository default branch remains `main`; active documentation branch is `docs/content-quality-operating-system-2026-11-25`.
- GitHub compare: documentation branch is **89 commits ahead, 0 behind** main at this checkpoint. Changes remain documentation-only. No merge, PR merge, production deploy or website mutation.
- Active unit remains Cordless Vacuum Cleaners (UK and US separately). Do not start guide #2.

### Exact Amazon offer recheck — no ASIN approval
- Re-ran model-specific UK/US Amazon search queries for Bosch BCS1051GB, Dyson V15, Samsung VS28C9784QK/EU and US VS28C9762UK/AA, Miele 11819170/11827000, Shark IA1241UK/IZ862H, and Shark IZ400UKT.
- Amazon.com direct domain remains blocked by robots in this research environment; Amazon.co.uk result retrieval did not provide a first-party Amazon product detail page showing the selected model/variant, Featured Offer, seller and new/used condition.
- Search surfaced third-party offer-monitor pages with ASIN candidates for Dyson US, including B0GXX8KQY7 (model 626417-01, Yellow/Nickel, last-observed offer) and B0C2J8KJH9 (model 447261-01, marked unavailable at last check, condition not verified). These pages are not Amazon product pages; the catalogue SKU/bundle mapping to the existing US Dyson V15 record and the current Amazon Featured Offer are not proven. **Do not approve either ASIN or create a direct affiliate URL.**
- Search surfaced an Amazing Gadgets Outlet page claiming a Samsung UK model VS28C9784QK/EU and Amazon checkout route, but the page is third-party, not Amazon, and the content could not be independently read. This is not sufficient direct-offer evidence; do not approve an ASIN or change the marketplace destination.
- No exact Amazon direct selected offer has been verified for any of the eight market records. Direct-ASIN approval count remains **0/4 UK and 0/4 US**. Continue using labelled Amazon search links where already configured; do not turn search queries into direct product links.
- The earlier Shark IZ400UKT ASIN B0B42QJL5B remains QUARANTINED / NOT APPROVED. B0B42KZTH2 remains rejected. No new direct evidence supersedes those dispositions.

### Samsung exact-model support documentation delta (non-blocking)
- Samsung UK support page for exact model VS28C9784QK/EU exposes a model-specific User Manual, version **0.7**, modified **11 August 2025**, file `O_DJ68-00900C-07_IB_VS9700_EU_EN_250702.pdf`. Download URL: https://org.downloadcenter.samsung.com/downloadfile/ContentsFile.aspx?CDSite=UNI_UK&OriginYN=N&ModelType=N&ModelName=VS28C9784QK&CttFileID=10789220&CDCttType=UM&VPath=UM%2F202508%2F20250811201509973%2FO_DJ68-00900C-07_IB_VS9700_EU_EN_250702.pdf
- This is useful exact-model documentation; it does not change the already-closed Good Housekeeping/Argos SKU match, the score 90/100, product selection, bundle validation or Amazon status. No manual contents were extracted in this checkpoint, so do not claim any additional operating/safety finding from it.

### Shark IZ862H official-source follow-up
- Rechecked official SharkNinja sources. Search returns Shark parts/accessory pages explicitly listing compatibility with IZ862H/IZ862HC and an official US PowerDetect IP1251 comparison page that names IZ862H only as a comparison baseline. These are not an IZ862H owner manual or a full exact-model specification sheet.
- The official IP1251 or IP3251 specs/bundles must not be transferred to IZ862H. The primary exact-model owner-guide/manual gate for IZ862H remains OPEN.
- No new official exact-model manual was located. Keep Shark US IZ862H on HOLD for safety/maintenance copy until the exact official manual or model-matched support document is obtained.

### Current disposition / work remaining
- Samsung UK exact independent-review/model/package matching remains CLOSED.
- Bosch BCS1051GB operating-weight conflict remains OPEN (2.9kg vs 3.8kg); continue withholding weight and handling score.
- Shark IZ400UKT direct ASIN remains quarantined; no direct offer approval.
- Shark US IZ862H official manual gate remains OPEN.
- Amazon direct offer verification remains unresolved across UK and US; no current featured offer, seller or condition approved.
- No final retain/replace/hold matrix; active page remains IN_PROGRESS and unscored.
- No content/catalogue/product/affiliate URL/code/Cloudflare/sitemap/robots change, PR, merge, deployment or publication performed.
- Next: obtain Bosch written weight clarification; inspect exact Amazon product pages when first-party page access is available and validate variant/seller/condition/Featured Offer; obtain exact Shark IZ862H official manual; then complete market-separated scorecards and final disposition. Only after those hard gates should the page be scored and prepared for owner approval/release.


## 25 November 2026 — 14:45 Asia/Amman — Bosch official datasheet recheck and Shark US exact-manual / ASIN leads (documentation-only)

### Bosch BCS1051GB — stronger corroboration, conflict not closed
- Re-opened the Bosch-hosted BSH specification PDF for exact model BCS1051GB: https://media3.bsh-group.com/Documents/specsheet/en-IE/BCS1051GB.pdf
- The PDF now visibly states **“Weight (ready for use with tube and floor nozzle): 2.9kg”** (PDF extracted text line 89), matching the wording on Bosch's exact-model support page. It also lists net packed-product weight 5.3kg and gross 6.8kg, which are packaging/product-sheet fields and must not be confused with operating weight.
- Bosch's exact-model live product page still states “Measured weight, ready for op.” **3.8kg**, while the PDF and support page state 2.9kg with tube/floor nozzle. The repeated 2.9kg evidence strengthens that figure but does not explain the product-page 3.8kg field. **Conflict remains OPEN** pending Bosch correction or written confirmation. Do not publish either weight or score handling/weight yet.
- Current Bosch page still shows £629.99, In stock, Add to cart, 4.8/5 from 788 ratings and conditional 5-year warranty; this is Bosch direct channel only, not Amazon. Source: https://www.bosch-home.com/gb/en/product/vacuum-cleaners/cordless-vacuum-cleaners/unlimited/unlimited10/BCS1051GB

### Shark US IZ862H — model-matched owner-guide content recovered, source-hosting gate still needs primary confirmation
- Search located the IZ800 Series Owner's Guide that explicitly names IZ862H in the model scope / battery instructions. It is currently surfaced through secondary manual repositories (ManualsFile, Manuals.plus, Manualslib and Device.report), not a verified Shark-hosted download. The guide covers safety, lithium-ion battery, charging, use, MultiFLEX, dust-cup emptying, filter cleaning, blockages, sensors, troubleshooting and technical specifications.
- The secondary copies corroborate model scope and useful candidate claims: 60-minute runtime listing, 25.2V battery family, 309W, and filter air-drying up to 48 hours. Do not publish these from secondary copies as manufacturer-confirmed until an official Shark support-hosted copy or exact support article is located. No third-party manual copy is being treated as the final primary source.
- A search result from Arkivo points to a copy of the IZ800 owner guide on Shark's Canadian support domain, but the underlying direct URL was not retrieved/validated in this pass. This is the next exact lead: obtain and open the Shark-hosted Canadian PDF, confirm that its title/model scope includes IZ862H, then check whether US warranty/electrical market caveats need to be separated.
- SharkNinja US product page lookup was misdirected by the search/open resolver to IA1241 PowerDetect Speed, not IZ862H. Discard that page as IZ862H evidence; no specs were transferred from IA1241.

### Shark US Amazon IZ862H — stronger exact-ASIN lead, not approved
- Third-party product-monitor result identifies **B0B5JMNGNQ** as “Shark Cordless Stratos Stick Vacuum Cleaner … IZ862H”, with Amazon-linked offers. A dated offer tracker reported $439.99 from third-party seller Hotwired (44% seller rating) and Amazon.com new offer $499.99; it also listed used Amazon Resale offers. Another secondary listing associates B0B5JMNGNQ with IZ862H. Amazon direct page https://www.amazon.com/dp/B0B5JMNGNQ remains blocked to this retrieval environment.
- This is a materially stronger exact-model ASIN lead than the previous generic Dyson leads, but seller/condition/selected Featured Offer and live Amazon page could not be independently verified. **Do not approve B0B5JMNGNQ for direct affiliate use yet.** Keep the existing Amazon search link until first-party Amazon confirmation.
- Another ASIN B0BW51TNGC is explicitly a Renewed IZ862H listing; do not use it for a new-condition catalogue record.

### UK Shark IZ400UKT — quarantine reaffirmed
- Fresh Which? page result currently shows Amazon UK £269.99 and “In Stock” for IZ400UKT, but its page does not itself expose a first-party Amazon selected offer. Third-party product catalogue again maps barcode 0622356254618 to the display name IZ400UKT but MPN IZ420UKT for ASIN B0B42QJL5B. This reinforces the variant conflict; do not approve the ASIN.
- Shark official exact IZ400UKT product page remains available as the model/bundle authority: https://www.sharkninja.co.uk/shark-stratos-anti-hair-wrap-plus-pet-pro-cordless-vacuum-single-battery-iz400ukt/IZ400UKT.html

### State and next actions
- Bosch weight remains withheld; repeated 2.9kg official detailed evidence does not reconcile the 3.8kg live product field.
- Shark IZ862H owner-guide content found, but official hosting not yet confirmed. Next search exact Shark Canada support document and verify exact model scope; keep claims provisional until primary host.
- Shark US B0B5JMNGNQ is an exact-model ASIN lead only; not approved. B0BW51TNGC is Renewed and excluded.
- Shark UK B0B42QJL5B remains quarantined; B0B42KZTH2 remains rejected.
- Amazon direct approval remains 0/4 UK and 0/4 US; no seller/condition/Featured Offer was confirmed on first-party Amazon.
- No final retain/replace/hold matrix; page remains IN_PROGRESS/unscored. No production/catalogue/affiliate/code/Cloudflare/sitemap/robots/merge/deploy/publication changes.


## 25 November 2026 — 15:20 Asia/Amman — Shark IZ862H Canadian manufacturer-page / owner-guide follow-up (documentation-only)

### Shark IZ862H / IZ862HC — exact regional relationship and manual status
- Located the official SharkNinja Canada product page for **IZ862HC**: https://www.sharkninja.ca/shark-stratos-cordless-with-clean-sense-iq-duoclean-powerfins-hairpro/IZ862HC.html . The page identifies its Canadian sellable model as IZ862HC, while its product-detail copy explicitly describes the Shark Stratos Cordless **IZ862H**. It lists Canadian-market price/warranty/bundle fields (including 5-year limited warranty, 1 battery, Duster Crevice Tool and Anti-Allergen Brush); these are Canada-specific and must not be copied into the US IZ862H record without exact US confirmation.
- The same official page's support link resolves to Shark Canada's IZ800 Series support section, https://support.sharkclean.ca/hc/en-us/sections/5257532247580-IZ800-Series, but the support endpoint returned HTTP 403 in this retrieval session. No official downloadable attachment was retrieved from that section.
- Recovered a readable 24-page IZ800 Series Owner's Guide PDF at https://qcg-media.s3.amazonaws.com/media/uploads/118513/2022/06/20220630_202169_IZ800SeriesIBMPMv5LR3.pdf . Its cover identifies Shark STRATOS / IZ800 Series Owner's Guide, and its safety text explicitly names IZ862H in the XBAT725SL battery compatibility list. It contains operating, charging, maintenance, filter-drying and troubleshooting instructions. However, the S3 host is not a verified Shark-owned support domain; treat it as a manufacturer-document copy on a third-party/mediated file host, not as proof that the official Shark-hosted manual gate is closed.
- The manual's US/Canada-specific electrical and warranty language must remain separate from any UK content. Do not transfer Canadian warranty, product bundle, dimensions, or charging fields to the US record. The US IZ862H official manual-hosting gate remains OPEN until the same guide or an exact support attachment is retrievable from SharkNinja/Shark support directly.
- A secondary source's claim that the PDF is also on Shark Canada support is not independently verified; the linked support section returned 403. Keep runtime/specification claims sourced to the US exact model or verified primary manual, not this hosting lead alone.

### Bosch BCS1051GB — current official pages still disagree
- Fresh official Bosch GB product-page result continues to state “Measured weight, ready for op.” **3.8kg**: https://www.bosch-home.com/gb/en/product/vacuum-cleaners/cordless-vacuum-cleaners/unlimited/unlimited10/BCS1051GB
- Bosch GB exact-model support page states “Weight (ready for use with tube and floor nozzle): **2.9kg**”: https://www.bosch-home.co.uk/supportdetail/product/BCS1051GB/01
- The exact-model official spec sheet's net/gross packed-product values (5.3kg/6.8kg) are not operating weight and do not resolve the conflict. No written Bosch clarification was obtained. Keep both operating-weight claims withheld and handling/weight score blocked.

### Disposition
- Shark IZ862H manual source-hosting gate: OPEN; model scope in the recovered guide is exact, but official Shark hosting is not validated.
- Shark Canada official product page for IZ862HC is a regional-variant corroboration only; do not treat it as US bundle/warranty evidence.
- Bosch BCS1051GB weight conflict remains OPEN.
- Amazon direct ASIN approval remains 0/4 UK and 0/4 US; no first-party seller/condition/Featured Offer confirmation in this pass. Shark B0B5JMNGNQ remains a lead only; no direct approval.
- No final retain/replace/hold matrix; active page remains IN_PROGRESS/unscored. No production/catalogue/affiliate/code/Cloudflare/sitemap/robots/PR merge/deployment/publication changes.


## 26 November 2026 — 11:40 Asia/Amman — Google Search Console sitemap status / read-only production fetch (no changes)

### Owner-provided GSC screenshots
- On 26 Nov the Sitemaps table still shows both submitted entries as **Couldn't fetch**, Type **Unknown**, and **0 discovered pages / 0 discovered videos**: `/sitemap-index.xml` (submitted 22 Nov 2026) and `/sitemap-0.xml` (submitted 19 Nov 2026).
- Opening the index entry shows **Last read 11/22/26**, **0 discovered pages**, and **“Sitemap could not be read.”** This confirms the Search Console processing error is still present in the owner's UI; it does not, by itself, identify the underlying cause or prove that the live sitemap is absent.

### Fresh read-only check of production URLs on 26 Nov
- Retrieved `https://smartpickhub.pages.dev/robots.txt`; extracted content is `User-agent: * Allow: / Sitemap: https://smartpickhub.pages.dev/sitemap-index.xml`.
- Retrieved `https://smartpickhub.pages.dev/sitemap-index.xml`; it exposes one child sitemap: `https://smartpickhub.pages.dev/sitemap-0.xml`.
- Retrieved `https://smartpickhub.pages.dev/sitemap-0.xml`; it exposes **29 URL entries**, including homepage, /guides/, and the existing guide routes, including cordless-vacuum-cleaners.
- All three production URL fetches returned extracted content without per-URL fetch errors in the read-only retrieval tool. This confirms the URLs are currently retrievable by that retrieval path, but that tool did not expose raw HTTP status, response headers/content-type, or a Googlebot-specific request. Do not overstate this as proof that Googlebot receives identical responses.

### Diagnosis and next action
- The sitemap documents are currently present and linked correctly from robots.txt → sitemap index → child sitemap, with 29 URLs exposed. This is consistent with the earlier 22/24 Nov checks and argues against a missing-file or obviously broken-reference explanation.
- GSC still reports an earlier failed processing result; the index's displayed Last read is 22 Nov, not 26 Nov. A current successful third-party retrieval does not prove Google has retried or successfully parsed the files. The underlying Google fetch/parse cause therefore remains **UNRESOLVED** (possible transient Google fetch/processing issue or response/header difference not captured by current retrieval).
- Do not delete/re-submit either sitemap, rename files, edit Astro sitemap generation, robots.txt, Cloudflare settings, headers, or production pages based solely on these screenshots. No indexing requests or production changes performed.
- Next diagnostic should be narrowly read-only: obtain raw response status + headers (especially Content-Type, redirects and any challenge/cache headers) and, if available, Cloudflare request/security events for Google's sitemap fetch window; then compare with a Google URL Inspection/live fetch or a later GSC Last read update. Only propose a minimal change if a specific reproducible defect is identified and the owner approves.

### Project state
- Existing guide/product structural counts and historical completion are unchanged; do not interpret sitemap's 0 discovered pages as 0 project pages or a reset of the completed catalogue.
- No change to active Cordless Vacuum audit state, Amazon ASIN approvals, content/catalogue, affiliate URLs, production code, Cloudflare Pages, sitemap/robots, merge, deployment or publication.


## 26 November 2026 — 12:58 Asia/Amman — Search Console sitemap diagnosis / live index-status evidence (read-only)

### Search Console property and sitemap status
- Confirmed through the connected Search Console property `https://smartpickhub.pages.dev/` (site owner) that the correct Pages property is selected in the OpenSEO project. The old `https://smartpickhub.infinityfree.me/` property remains visible but is not selected and is legacy only.
- User screenshots dated 26 Nov show `sitemap-index.xml` and `sitemap-0.xml` with `Couldn't fetch`; the index details say `Sitemap could not be read`, last read 2026-11-22, discovered pages 0. The child row shows Type `Unknown`, which Google documents can mean either an unrecognized file or that the sitemap has not yet been processed. Do not infer that the sitemap XML is malformed from this alone.
- Google Search Central's current Sitemaps report documentation says a submitted sitemap should be tested with URL Inspection Live Test and Page availability; expected values are `Crawl allowed? Yes` and `Page fetch Successful`. It also says click the sitemap row/error to see details; the report's `Last read` is present only when Google fetched it. Google may retry fetch/parse failures for a few days, then stop; if the issue is fixed after repeated failures, resubmit the sitemap. Source: https://support.google.com/webmasters/answer/7451001
- Current web retrieval tool could not open the production robots.txt or sitemap URLs, and container-side raw HTTP/header requests failed at DNS resolution from this execution environment. Therefore raw HTTP status, Content-Type, redirect chain, Cloudflare headers, and Googlebot-specific response remain **NOT VERIFIED** in this pass. Do not reuse the previous generic extracted-content result as proof of HTTP 200 or Googlebot accessibility.

### Live Google index inspection (Search Console API, 26 Nov 2026)
- `https://smartpickhub.pages.dev/`: `Submitted and indexed`; verdict PASS; robots allowed; indexing allowed; page fetch SUCCESSFUL; Google-selected canonical equals declared canonical; crawled as MOBILE; last crawl 2026-11-19T10:26:28Z.
- `https://smartpickhub.pages.dev/guides/`: `URL is unknown to Google`; crawl/index fields unspecified.
- `https://smartpickhub.pages.dev/guides/cordless-vacuum-cleaners/`: `URL is unknown to Google`; crawl/index fields unspecified.
- These are URL index-state results, not Live Tests. The homepage result proves Google successfully crawled and indexed the homepage, not that Google fetched the sitemap or crawled the guide URLs. Guide URLs remain unknown in the inspected property; no inference that they are blocked or technically invalid.

### Diagnostic interpretation / next required evidence
- This is not a total domain access failure: homepage is indexed and its last crawl succeeded. Sitemap processing and guide discovery remain separate unresolved states.
- Do not change sitemap generation, robots.txt, Cloudflare, page content, canonical, or deployment settings based on current evidence. Do not delete/resubmit the sitemap yet.
- Next user-side step: in Search Console URL Inspection, inspect the exact sitemap URL `https://smartpickhub.pages.dev/sitemap-index.xml`, choose **Test Live URL**, then expand **Page availability** and capture `Crawl allowed?` and `Page fetch`. Repeat for `https://smartpickhub.pages.dev/sitemap-0.xml` only after recording the index result. Separately inspect the exact guide URL with Live Test to distinguish crawl accessibility from index state.
- If Live Test reports fetch success, preserve the screenshot and allow the Sitemaps report to refresh; if it reports blocked/failed, capture the exact reason and then investigate the corresponding robots/HTTP/Cloudflare cause. No speculative production fix.

### Change boundary
- Read-only checks only. No sitemap resubmission, URL indexing request, production code/configuration change, catalogue/content/affiliate change, Cloudflare change, PR merge, deployment, or publication.


## 26 November 2026 — 13:00 Asia/Amman — Google URL Inspection Live Test: sitemap index (user screenshot)

- User ran the Google Search Console **Live Test** for `https://smartpickhub.pages.dev/sitemap-index.xml` and provided the result screenshot (26 Nov 2026, 12:58:56 PM local).
- Live Test result: **Page can be indexed**; **Crawl allowed? Yes**; **Page fetch: Successful**; **Indexing allowed? Yes**. Crawled as Google Inspection Tool smartphone.
- Discovery says **Not checked in live tests**. This is not a failed discovery result; the live test reports fetch/crawl availability, not sitemap discovery/processing.
- No user-declared canonical is present; Google-selected canonical is only determined after indexing. This is not a sitemap parsing verdict.
- This is direct evidence that Google's Live Test tool can fetch the sitemap index URL successfully at the test time. It does NOT prove that the Sitemaps report's asynchronous sitemap processor has successfully parsed the index or fetched its child sitemap. Thus the historical Sitemaps report error remains unresolved.
- Do not click Request Indexing for the XML sitemap. Do not delete/resubmit either sitemap or change production settings based on this one result.
- Next diagnostic: run the same Live Test for `https://smartpickhub.pages.dev/sitemap-0.xml` and capture Page availability, Crawl allowed, and Page fetch. Then compare both Live Test results with the Sitemaps report. If both succeed, continue with Google-reported sitemap error details / wait for Last read update; if the child fails, investigate only the specific failure.
- No production, code, robots, sitemap, Cloudflare, content, catalogue, affiliate, merge, deploy or publication changes.


## 26 November 2026 — 13:02 Asia/Amman — Google URL Inspection Live Test: child sitemap (user screenshot)

- User ran the Google Search Console **Live Test** for `https://smartpickhub.pages.dev/sitemap-0.xml` and supplied screenshot (26 Nov 2026, 1:00:48 PM local).
- Live Test result: **Page can be indexed**; **Crawl allowed? Yes**; **Page fetch: Successful**; **Indexing allowed? Yes**. Crawled as Google Inspection Tool smartphone.
- Discovery says **Not checked in live tests**; this is not a failed discovery result. No user-declared canonical is present; Google-selected canonical is only determined after indexing. Neither field diagnoses sitemap parser success.
- Together with the preceding 12:58:56 PM Live Test for `sitemap-index.xml` (same successful availability, crawl, fetch and indexing-allowed verdicts), this establishes that Google Inspection Tool could fetch both sitemap URLs at their respective test times. It does not establish that the Sitemaps report's asynchronous processor parsed the XML, followed the index reference, or discovered the 29 child URLs.
- The Sitemaps report's earlier `Couldn't fetch` / `Sitemap could not be read` remains unresolved. Current evidence does not justify changing the sitemap files, robots.txt, headers, Cloudflare, or production code.
- Next step: return to Search Console → Sitemaps, open the submitted `/sitemap-0.xml` row and capture any detailed error / last-read information available from its details page; then inspect `/sitemap-index.xml` row details. Do not click Request Indexing for either XML URL, do not delete or resubmit the sitemaps yet. If no more specific error is shown, preserve the successful live-test evidence and wait for the Sitemaps report's next processing/Last read update.
- No production, sitemap, robots, Cloudflare, content, catalogue, affiliate, code, merge, deploy or publication changes.


## 26 November 2026 — 13:05 Asia/Amman — Guide 404 traced to inspected URL slug mismatch (read-only)

### User-provided URL Inspection Live Test
- User tested `https://smartpickhub.pages.dev/guides/cordless-vacuum-cleaners/` at 1:03:17 PM local. Google reports **URL is not available to Google**; Page availability: **Page cannot be indexed: Not found (404)**; Crawl allowed: Yes; Page fetch: Failed: Not found (404); Indexing allowed: N/A. This is a confirmed 404 for that exact path at test time. No indexing request was submitted.

### Repository source-of-truth check on main
- Read `src/data/products.json` on GitHub `main` (blob SHA `075ce71d57b2ee21fdecd4f1c82036819ba55937`). It contains 25 guides and the matching cordless vacuum guide record has slug **`cordless-vacuum-cleaners-us-uk`**, title **“Cordless Vacuum Cleaners: Comparing Stick Vacuums for US & UK Homes”**, editorialStatus **“Approved for publication”**.
- Read `src/pages/guides/[slug].astro` on `main` (blob SHA `5ef0270d28b6b1fcb4249585d81356665e967e91`). Its `getStaticPaths()` maps every `data.guides` entry to `params: { slug: guide.slug }`; canonical path is constructed as `/guides/${guide.slug}/`. Therefore the route generated from the current `main` data is **`https://smartpickhub.pages.dev/guides/cordless-vacuum-cleaners-us-uk/`**, not the shorter path tested by the user.
- Read `src/pages/guides/index.astro` on `main` (blob SHA `bb7d77a3a0c9424199f2808a5373f6e3c77783ec`); guide cards link to `/guides/${guide.slug}/`, consistent with the generated route.
- Search Console index inspection for the slug-correct URL `https://smartpickhub.pages.dev/guides/cordless-vacuum-cleaners-us-uk/` returned **URL is unknown to Google** with crawl/index fields unspecified. This is stored index status, NOT a Live Test and NOT proof of 404 or 200.
- Direct external fetch of the slug-correct production URL could not be completed by the web retrieval tool in this session. Thus current deployed HTTP response for the correct route remains **NOT YET VERIFIED**. Repository `main` establishes the expected generated route, but does not alone prove what is currently deployed.

### Diagnosis / next step
- The confirmed 404 belongs to the wrong/shortened slug URL that was entered. The project source on `main` uses the `-us-uk` suffix. Do not modify slug data, redirects, sitemap, production code or Cloudflare based on this mismatch.
- Next: run Search Console **TEST LIVE URL** for `https://smartpickhub.pages.dev/guides/cordless-vacuum-cleaners-us-uk/`. If fetch is Successful, request indexing for this correct content URL (not the 404 URL and not XML sitemaps), provided the user chooses to do so. If it returns 404, stop and inspect the actual deployed build/Cloudflare Pages deployment against `main` before any fix.
- No production, catalogue, affiliate, sitemap, robots, Cloudflare, code, merge, deployment or publication changes. No Request Indexing action was taken by the assistant.


## 26 November 2026 — 13:10 Asia/Amman — Bing Webmaster Tools added as supplemental diagnostic (user-approved change of direction)

- User reviewed Google Search Console Page indexing screenshot showing **“Processing data, please check again in a day or so”** and asked to check Bing instead while Google processes.
- Previous project preference had excluded Bing Webmaster Tools. The user's explicit current instruction supersedes that preference for this limited diagnostic purpose: Bing Webmaster Tools may now be used as a supplemental search-engine discovery/indexing check. This does not change the primary Google SEO strategy or imply any paid service.
- Microsoft documentation confirms verified sites can be imported directly from Google Search Console into Bing Webmaster Tools; after successful import, the site is automatically verified, and associated sitemap information may be imported. Bing states analytics can take up to 48 hours to appear after adding a site. Sources: https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b and https://www.bing.com/webmasters/help/refreshed-webmaster-tools-7c7d2533
- Bing's URL Inspection can show index status, discovery/crawl/index details, HTTP response and HTML, with a Live URL tab showing what Bingbot sees. Source: https://www.bing.com/webmasters/help/url-inspection-55a30305
- Bing supports manual URL submission and recommends IndexNow for ongoing/automated URL updates. Do not enable IndexNow, modify code, add DNS records, publish verification files, or change production configuration during this diagnostic unless separately reviewed and explicitly approved. Source: https://www.bing.com/webmasters/help/URL-Submission-62f2860b
- Recommended low-risk next action for the user: open https://www.bing.com/webmasters/about, sign in using the Google account that owns the verified Search Console property, choose **Import from Google Search Console**, grant the requested permission, and select only `https://smartpickhub.pages.dev/`. Do not import or select the legacy InfinityFree property. This is an account-side ownership/import action requiring the user's own approval.
- Once import completes, inspect Bing **Sitemaps** and **URL Inspection** for the exact canonical guide URL `https://smartpickhub.pages.dev/guides/cordless-vacuum-cleaners-us-uk/`; record Bing's actual response before submitting anything. Do not submit the shortened wrong-slug URL `/guides/cordless-vacuum-cleaners/`.
- Current confirmed Google evidence remains: Live Test successful for both sitemap index and child sitemap; Live Test successful for the correct guide URL; wrong shortened guide URL returned 404; Google Page indexing report is still processing. No Bing property has yet been imported or inspected, and no Bing index status is known.
- No production code, catalogue, affiliate links, sitemap, robots, Cloudflare, DNS, IndexNow, merge, deployment, or publication changes. Bing is now planned as a supplemental diagnostic only.


## 26 November 2026 — 13:12 Asia/Amman — Correction: Bing Webmaster Tools already added (user screenshot)

- User clarified that Bing Webmaster Tools had already been added previously; do NOT ask the user to import/add/verify the property again.
- User screenshot confirms the existing Bing Webmaster Tools dashboard is open with the site selector showing `smartpickhub.pages...` (the SmartPickHub Pages property), and the left navigation includes Search Performance, URL Inspection, Site Explorer, Sitemaps, and IndexNow. This is sufficient evidence that the site is already present and accessible in Bing Webmaster Tools.
- The Home dashboard currently shows Total Clicks 0 and Total Impressions 0 on the visible graph for 22–24 Nov. Treat only as the displayed reporting snapshot; do not infer no crawl/indexing from zero performance data.
- Bing property addition/import is **already completed** (confirmed by user and screenshot), not merely planned. Next action is to inspect the existing property's **Sitemaps** section, then use **URL Inspection** for the exact canonical guide URL `https://smartpickhub.pages.dev/guides/cordless-vacuum-cleaners-us-uk/`. Capture actual Bing status before any submission or configuration change.
- Do not repeat onboarding or import instructions. Do not activate IndexNow or change site settings without separate review and explicit approval.
- No production code, content, catalogue, affiliate, sitemap, robots, Cloudflare, DNS, merge, deployment, or publication changes.


## 26 November 2026 — Ahrefs Site Audit crawl received (email snapshot)

- User supplied the actual Ahrefs notification for project `Smartpickhub.pages`, crawl timestamp `2026-11-26T08:19:37Z` (email dated 26 Nov 2026).
- Crawl analyzed **33 internal URLs**. Health Score **97**. Reported issue counts: **2 Errors, 31 Warnings (+1), 31 Notices (+1)**.
- Newly surfaced issue summaries:
  - **Open Graph tags incomplete** — 29 URLs (+1).
  - **Changed pages not submitted to IndexNow** — 29 URLs (+29), classified as Notice.
  - **Title tag changed** — 25 URLs (+25), classified as Notice.
  - **Meta description changed** — 4 URLs (+4), classified as Notice.
  - **X (Twitter) card missing** — 4 URLs (+1).
- This is an email summary only. The two Errors and remaining 31 Warnings / 31 Notices are not itemized in the supplied message. Exact affected URLs, issue descriptions, severity, and recommended fixes remain **unverified** until the Ahrefs issue list is inspected.
- Interpretations: title/meta “changed” notices indicate differences from a prior crawl, not necessarily invalid metadata. IndexNow-not-submitted is a submission notice, not proof of Google/Bing indexing failure. Do not enable IndexNow or submit the 29 URLs automatically: project policy keeps IndexNow activation gated to the approved production/indexability state; verify current noindex/release status first.
- Open Graph incomplete and missing X cards are candidates for metadata/template review. Do not edit code until exact affected URL list and current metadata are inspected. The previous project notes mention a possible missing social image tag, but this Ahrefs snapshot does not identify which OG properties are missing.
- No site, source, metadata, robots, sitemap, IndexNow, Cloudflare, affiliate, catalogue, merge, deployment, or publication changes were made from this report.
- Next diagnostic: open the crawl's **View all issues** page, filter **Errors**, and capture both Error rows including issue name, affected URL count, and example URLs. Then inspect Warnings and the Open Graph issue details. Prioritize the two Errors before cosmetic/social metadata notices.


## 26 November 2026 — Ahrefs full Overview PDF reviewed (2 pages)

- User uploaded `Overview - Smartpickhub.pages.pdf`, the full Ahrefs Site Audit Overview for crawl `26 Nov 2026`, compared with `19 Nov`. The PDF is the fuller overview snapshot and supersedes the abbreviated email for its displayed aggregate counts.
- Page 1:
  - SEO Health Score **97 (Excellent)**.
  - AI Discoverability Score **100 (Excellent)**, but the component breakdown shows **Bot access 100** only; **Machine readability = N/A**, **Freshness signals = Coming soon**, and **AI search performance = Coming soon**. Do not interpret 100 as a complete AI-content/schema audit.
  - Issue distribution: **3 Errors, 31 Warnings, 83 Notices** (117 issue instances/categories in Ahrefs' distribution).
  - Error distribution chart reports **61 URLs without errors** and **2 URLs with errors**. This is distinct from the count of 3 Error issue types/entries.
  - What's new: Open Graph tags incomplete (29 crawled, +1 change, 1 new); Changed pages not submitted to IndexNow (29, +29, Notice); Title tag changed (25, +25, Notice); Meta description changed (4, +4, Notice); X (Twitter) card missing (4, +1, 1 new).
- Page 2:
  - Crawled URLs distribution: **59 total = 33 internal + 26 resources**.
  - Content types: **29 HTML, 25 images, 1 CSS, 1 Other** (counts shown by Ahrefs).
  - HTTP status distribution: **60 Success (2xx), 2 Redirect (3xx), 1 Client error (4xx)**. The exact 4xx URL and cause are not exposed in this Overview; must inspect the Errors list before diagnosing.
  - Link crawl status: **471 links found; 172 crawled; 299 uncrawled**. These are link crawl statuses, not counts of indexed pages.
  - TTFB distribution across 29 HTML URLs: **5 fast (<200ms), 3 medium (200–300ms), 12 slow (300–500ms), 9 too slow (>500ms)**. Thus 21/29 exceeded 300ms in this Ahrefs crawl; this is a triage signal, not by itself a Core Web Vitals failure or proof of Google ranking impact.
- Reconcile email vs PDF: the email summary stated 2 Errors and 31 Warnings / 31 Notices; the full Overview PDF displays 3 Errors, 31 Warnings and 83 Notices. Use the PDF's aggregate overview as the current full snapshot; note that 3 issue entries can affect 2 URLs. Investigate exact issue list for authoritative itemization.
- The displayed 100 AI score is limited by the component state: only bot access is scored; machine readability and freshness/AI performance are not yet scored. Avoid marketing the site as fully AI-optimized based on this number.
- Priority for next read-only review:
  1. Open Ahrefs `View all issues`, filter **Errors**, capture all three Error entries and their affected URLs; identify the 4xx URL and determine if internal, external, or resource before considering a fix.
  2. Inspect TTFB details for the 9 URLs >500ms and 12 URLs 300–500ms; separate HTML document response time from asset loading and avoid changes until exact pages/causes are known.
  3. Inspect Open Graph issue details for the exact missing properties and affected URLs; then X card issue. Do not alter templates until we know if the problem is site-wide or page-specific.
  4. Treat IndexNow-not-submitted and title/meta changed as notices, not indexing errors. Do not activate IndexNow or bulk-submit URLs without a separate decision and checking current noindex/release gates.
- No code, page metadata, sitemap, robots, IndexNow, DNS, Cloudflare, affiliate, catalogue, production, merge, deployment, or publication changes were made from this PDF.


## 26 November 2026 — Ahrefs Errors filter screenshot inspected

- User supplied screenshot of Ahrefs Site Audit → All issues, filtered by `Importance: Error`, for crawl `26-11-2026T081937`.
- UI counters: **Actual 3**, **New 0**, **All tracked 52**, **Turned off 0**.
- Exact issue entries shown:
  1. **Internal pages → 404 page** — Crawled: 1.
  2. **Internal pages → 4XX page** — Crawled: 1.
  3. **Redirects → Broken redirect** — Crawled: 1.
- These are three issue entries/categories, each with one crawled occurrence. The screenshot does not expose affected URL(s), exact HTTP status for the generic 4XX row, redirect source/destination, or root cause. Do not assume 404 and 4XX are the same URL or different URLs until details are opened.
- No issue is marked New in this view; that does not establish that the issues are harmless or resolved.
- Next diagnostic sequence, read-only:
  1. Open **404 page** row and capture affected URL + details.
  2. Open **4XX page** row and capture affected URL + exact status.
  3. Open **Broken redirect** row and capture source URL, target URL, redirect chain/status, and failure reason.
- Compare each reported URL with current repo routes and sitemap only after exact URLs are known. The prior Google Live Test 404 was for the incorrect shortened path `/guides/cordless-vacuum-cleaners/`; the canonical slug-correct guide `/guides/cordless-vacuum-cleaners-us-uk/` passed Google's Live Test. Do not conflate these without matching Ahrefs' actual affected URL.
- No source code, content, redirects, sitemap, robots, IndexNow, DNS, Cloudflare, affiliate, catalogue, production, merge, deployment, or publication changes.


## 26 November 2026 — Ahrefs 404 detail screenshot: www host variant

- User supplied Ahrefs issue detail screenshot for **404 pages**. The sole affected URL shown is exactly `https://www.smartpickhub.pages.dev/` (www-prefixed hostname), with HTTP status **404 Not found**. Ahrefs shows one result.
- This is distinct from the approved canonical production origin `https://smartpickhub.pages.dev/` (without www). Do not conflate it with the earlier Google Live Test on the guide URL or the wrong shortened guide slug.
- Current evidence confirms the www-prefixed hostname returns 404 to Ahrefs' crawler; it does not yet show which page/link on the site references this host, nor whether the www variant is intentionally unsupported.
- No redirect, DNS, Cloudflare custom-domain, canonical, internal-link, sitemap, or source-code changes are approved or made. Do not add a redirect simply to suppress the Ahrefs issue.
- Next diagnostic: in the same Ahrefs issue view, click the **Links to 404 pages** tab and capture the referring page(s) and anchor/target link. Then inspect that exact source in repository and determine whether an obsolete www URL is embedded. Only after source confirmation decide whether the correct fix is to update an internal link (preferred if it is a project-authored link) or leave the www host unsupported. Avoid configuring redirects/DNS for a pages.dev hostname without a separate technical justification.


## 26 November 2026 — Ahrefs 404 / broken redirect detail confirmed

- User supplied Ahrefs Data Explorer detail for the 404 target and the broken redirect.
- 404 target: `https://www.smartpickhub.pages.dev/`; HTTP status **404**, organic traffic 0, depth 0, not indexable, Ahrefs shows **1** incoming link.
- Broken redirect detail: source `http://www.smartpickhub.pages.dev/` (HTTP **301**) redirects to `https://www.smartpickhub.pages.dev/` (HTTP **404**). Link type Redirect; nofollow No; one row.
- This proves the redirect chain fails because the HTTP www host redirects to the HTTPS www host, which returns 404. Approved production canonical host is `https://smartpickhub.pages.dev/` (no www).
- Read `astro.config.mjs` on `main`: `productionSite = 'https://smartpickhub.pages.dev'`; Astro's `site` uses that production host unless overridden for preview. Read `README.md` on `main`: production is `https://smartpickhub.pages.dev/`. This confirms the project source-of-truth host is non-www.
- The two Ahrefs screenshots do **not** identify a content page linking to this URL; the one incoming link shown is consistent with the redirect source itself. Do not claim a specific content page contains a bad href without the source detail.
- No explicit www custom-domain alias is documented in the checked production config. The observed 301→404 may be a host/redirect configuration or discovered URL variant, but its origin is not established. Do not change Cloudflare settings or add redirects based only on inference.
- Next: inspect the **4XX page** error entry separately to identify its exact URL and status, then determine whether it overlaps with the www redirect chain. After all three errors are identified, classify each as site-level host configuration, external URL, or actual internal content link.
- No code, metadata, redirect, DNS, Cloudflare, sitemap, robots, IndexNow, affiliate, catalogue, production, merge, deployment, or publication changes.


## 26 November 2026 — Ahrefs www seed URL detail (owner screenshot)

- The Ahrefs URL detail panel for `https://www.smartpickhub.pages.dev/` identifies it as `Type: Other, Seed`, `Internal URL: Yes`, `HTTP status: 404 Not found`, `First found at: Seed URL`, and `Depth: 0`.
- Inlink breakdown: `All inlinks: 1`, `Href inlinks: 0`, `Redirect inlinks: 1`. Therefore Ahrefs has no HTML href inlink from a content page; the only inlink is the redirect from `http://www.smartpickhub.pages.dev/` to the HTTPS www URL, as shown in the prior owner screenshot.
- The `404 page` and `4XX page` entries in the All Issues overview both refer to this same 404 URL/category overlap; they should not be counted as two separate broken pages. The third critical item, `Broken redirect`, is the redirect chain feeding that same 404 target. Current evidence indicates one www-host seed/redirect problem, not three separate content URL defects.
- `Download status (CURL code): Write error (23)` is shown in the Ahrefs panel; preserve as crawler diagnostic metadata, not as the HTTP status (which is explicitly 404).
- No page content href needs correction based on this evidence. The source-of-truth production host remains `https://smartpickhub.pages.dev/` without www, as documented in `astro.config.mjs` and `README.md` on `main`.
- Remaining diagnostic question: why Ahrefs' configured/discovered seed set includes the www host and why the HTTP www host redirects to the HTTPS www host. This is not resolved by the screenshots. Review Ahrefs project crawl start URLs/settings and Cloudflare Pages/custom-domain/redirect configuration read-only before proposing a change. Do not assume the www alias is configured or change DNS/Cloudflare without owner approval and a suitable rollback/backup.
- No code, content, redirect, DNS, Cloudflare, sitemap, robots, IndexNow, affiliate, catalogue, production, merge, deployment, or publication changes.


## 29 November 2026 — Google Search Console indexed-pages evidence

- User supplied a Google Search Console screenshot from the property `https://smartpickhub.pages.dev/`, Page indexing → Indexed pages.
- The report shows **Affected pages: 1** and one indexed example: `https://smartpickhub.pages.dev/` (homepage), with **Last crawled: 19 Nov 2026**.
- This confirms at least the homepage is now counted as indexed by Google in this report. It is a positive change from the earlier zero-indexed/processing screenshots.
- It does **not** establish that the Cordless Vacuum Cleaners guide or any other content/product page is indexed. The screenshot only lists one indexed URL, the homepage.
- The visible chart has a single green count of 1 near the end of the displayed timeline; do not infer the exact date Google first indexed the homepage. The table's Last crawled date is 19 Nov 2026.
- No indexing request, sitemap resubmission, content/code change, robots/canonical change, Cloudflare change, merge, deployment, or publication was performed in response to this screenshot.
- Next read-only check: inspect the Indexed pages list and Excluded pages report after Google refreshes its data; separately inspect the exact canonical guide URL `https://smartpickhub.pages.dev/guides/cordless-vacuum-cleaners-us-uk/` in URL Inspection to establish its current indexed/not-indexed state. Do not assume guide indexing from homepage status.
