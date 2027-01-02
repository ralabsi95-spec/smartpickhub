# Exact espresso one-cup basket lookup — 2 January 2027

GSC machine guide preliminary Dec 29–Jan 1: 16 impressions, 0 clicks, mean position 11.9. Too sparse for a CTR conclusion. Preserve title/canonical/CTA design, product counts, existing evidence and regional affiliate identifiers. Existing buying sections discuss format and the two accessory guides describe replacement parts, but no model-first table points to exact regional one-cup basket cards. Add a static, accessible, narrowly scoped lookup on the existing machine guide; no page creation, no embedded scripts, no network calls, no input or analytics changes.

The four codes are selected exact part records already present in each regional accessory guide, not new products. Checked current manufacturer regional compatibility lists (Jan 2):

- **US SP0001518**: https://www.breville.com/en-us/product/sp0001518 — BES450, BES500, BES878, BES880, BES881 in visible maker list; not assuming BES870 or other hidden entries.
- **US SP0001519**: https://www.breville.com/en-us/product/sp0001519 — BES870, BES876, BES878, BES880, BES881.
- **US SP0024834**: https://www.breville.com/en-us/product/SP0024834 — BES450/BES500/BEP501 named on current indexed maker listing. Separate Bambino one-cup dual-wall code, not inferred from older Barista SKU.
- **US SP0016051**: https://www.breville.com/en-us/product/sp0016051 — BES985/BES995/BES920/BEP920; BES995 not in this table. Current maker https://www.breville.com/en-us/product/BES920?sku=BES920XL names the stainless BES920XL model under BES920.
- **UK SP0001518**: https://www.sageappliances.com/en-gb/product/sp0001518 — visible BES878/BES880/BES870 (also BES882/BES810, omitted because outside selected machine cards).
- **UK SP0001519**: https://www.sageappliances.com/en-gb/product/sp0001519 — same visible relevant BES878/BES880/BES870; no inference that UK BES876/BES881 fit simply because US lists those models.
- **UK SP0024834**: https://www.sageappliances.com/en-gb/product/sp0024834 — BES450/BES500/BEP500; BEP500 not the US BEP501 bundle and not included as a UK machine card.
- **UK SP0016051**: https://www.sageappliances.com/en-gb/product/sp0016051 — BES995/BES920/BES985/BEP920; show only Dual Boiler and Oracle Jet UK in existing machine records, no UK BEP920 bundle assumption from US record.

UK regional maker accessory links use BES family labels while local exact cards sometimes use SES prefixes (linked model pages in maker list identify those local machines). Verify suffix and any production-code condition; selected evidence is not exhaustive. Absence of a listed pairing doesn't establish incompatibility. Same nominal 54/58mm diameter does not establish compatibility with another brand or model. No instructions for use/repair, pressure, health or extraction efficacy, no product availability claim. No machine, product, title, keyword or sales metric altered.

11 exact machine/bundle rows; each of the eight distinct regional accessory cards resolves via its actual productAnchorIds; any paused marketplace target remains explicitly marked as an owner reference. Browser test is scoped to this route and verifies all 11 machine links and eight target fragments, both early Amazon options, keyboard, mobile overflow, no-JS and scoped axe. Three isolated Node tests passed; full Astro build/browser tests pending CI, not claimed locally.
