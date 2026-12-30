# Floor care and coffee · 30 December 2026

Branch editorial/floorcare-coffee from #91 head 11e288bb186a65c709301125218c9a5aefbb7869. Candidate 53 guides and 216 records, including six additions. Previous 210 product objects compare equal. Only four previous guides changed. The new US grinder guide links both ways with espresso and UK grinders and uses the established generated cover. Pending release.

## Existing decision coverage

CSV line numbers include headers. These are candidate answers to existing decisions. No additional inventory credit, new demand measurement or publication claim.

[Floor care 02](reserve-floorcare-02.csv) · 16 extensions

- Cordless floorheads and handheld tools — 16, 117, 118, 119, 124. UK stairs and car seats, US pet tools, hardwood and rugs.
- Storage and battery section — 12, 120, 125, 202, 229. UK flat, US apartment, comparable published weights, removable battery and wall dock.
- Runtime and containment — 15, 126, 205, 214, 232. UK filter care, powered versus handheld assumptions, suction versus airflow, filtration variants and pet bin capacity.
- Robot dock section — 82. Washing, drying and separate dust emptying.

[Kitchen 03](reserve-kitchen-03.csv) · seven extensions and one category head

- 14 and 222, air fryer wash-up section and US FAQ. UK drawer care separated from US plate evidence. No unsupported US basket or probe dishwasher claim.
- 61, 69, 248, espresso preparation and Impress card. UK category choice, beginner assistance and US BES500 versus BES876.
- 70 and 75, worktop and cleaning section. Allowance for a separate grinder, tray and cleaning container.
- 265, US grinder category. Existing primary overlay b252ad8f8c63c1cf6ee605ea1c23e0fade60ae07 keys US-CG-001, 003, 004, 012, 013, 014, 015, 019, 020 and 030 inform espresso, drip, French press, timer, scale, support arms, Bambino, pour-over, cold brew and US power decisions respectively. Adjacent synonyms are not extra credit. No low-retention, noise or price comparisons.

## Evidence and boundaries

- [Shark IP1251](https://www.sharkninja.com/shark-powerdetect-cordless-stick-vacuum/IP1251.html) documents tool bundle, Eco handheld test and folding storage. [US V15 Yellow/Iron](https://www.dyson.com/vacuum-cleaners/cordless/v15/detect-yellow) provides the US weight, heads, click-in battery, charger and bin. [Gold Absolute](https://www.dyson.com/vacuum-cleaners/cordless/v15/detect/absolute-gold) identifies whole-machine HEPA. No filter-grade extrapolation or allergy outcome. [UK Dyson](https://www.dyson.co.uk/vacuum-cleaners/cordless/v15/detect-yellow-nickel) and existing UK Stratos card inform the UK advice. [Saros 10R](https://global.roborock.com/pages/roborock-saros-10r) describes washing and drying separately.
- [UK Ninja instructions](https://ninjakitchen.co.uk/INTERSHOP/web/WFS/SharkNinja-GB-Site/en_GB/ninja-responsive/GBP/ViewProductAttachment-OpenFile?DirectoryPath=&FileName=AF400UK_IB_MP_210429_Mv3_LR.pdf&LocaleId=&UnitName=SharkNinja-GB#page=4) and [US Ninja DZ550](https://www.sharkninja.com/ninja-foodi-6-in-1-smart-10-qt.-2-basket-air-fryer/DZ550.html) support regional parts guidance.
- [US Impress BES876BSS1BNA1](https://www.breville.com/en-us/product/bes876?sku=BES876BSS1BNA1), [UK SES876BSS4GUK1](https://www.sageappliances.com/en-gb/product/bes876?sku=SES876BSS4GUK1), [UK Bambino Plus](https://www.sageappliances.com/en-gb/product/bes500), [care manual](https://assets.sageappliances.com/BES500/SES500_EU_UG8_L25_LR.pdf#page=15), [US Bambino 54 mm](https://www.breville.com/en-us/product/bes450).
- US specification entries list 100–120 VAC, 50/60 Hz for [Encore](https://www.baratza.com/en-us/product/encoretm-zcg485), [ESP](https://www.baratza.com/en-us/product/zcg495), [Virtuoso+](https://www.baratza.com/en-us/product/virtuosotm-plus-zcg587) and [Sette 270Wi](https://www.baratza.com/en-us/product/settetm-270wi-zcg1279). Differences are adjustment ranges and dose control. These four are a single-brand comparison. Manufacturer figures only. No exact retailer listing, stock, price or hands-on performance verified.

## Release

An explicit marketOnly value of us on mixed -us-uk guides requires a US identifier and excludes a UK destination. Used for IP1251 only. Existing defaults, tracking configuration, labels and both CTA positions remain unchanged. Temporary negative fixtures rejected a missing US identifier, extraneous UK search, unmarked missing UK search, invalid market and use on a UK-only route. Production-mode validation checked 176 US and 189 UK destinations. Build, distribution and 62-page smoke passed. Astro check had one hint and zero errors or warnings.

Manager to verify CI, preview, deployment marker and changed routes before checking guarded IndexNow. Revert the focused PR for recovery.

Chromium at 320 and 1280 CSS pixels followed the homepage and directory to all five guides. All nine decision headings and three FAQ questions visible, 78 regional search buttons per viewport matched exact catalogue identifiers and tags, no page overflow and no selected axe WCAG A/AA violations. Automated checks do not establish full conformance.
