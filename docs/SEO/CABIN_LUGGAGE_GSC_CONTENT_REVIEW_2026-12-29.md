# Cabin Luggage UK — GSC-Led Content Review
**Prepared:** 29 December 2026  
**Canonical URL:** https://smartpickhub.net/guides/cabin-luggage-uk-airline-size-buying-guide/  
**Slug:** `cabin-luggage-uk-airline-size-buying-guide`  
**Status:** Review only — no copy, metadata, product, design or production changes.

## Evidence available
- Google Search Console page sample: 58 impressions, 0 clicks. The report showed the Cabin Luggage page as the highest-impression guide in the visible sample.
- Site-wide GSC report: 226 impressions, 0 clicks, 0% CTR, average position 47 over the selected 3-month period.
- Query examples visible in the report include:
  - `small suitcase size`: 4 impressions, average position 78.5.
  - `cabin size luggage`: 4, position 81.5.
  - `suitcase sizes explained`: 3, position 97.
  - `luggage case sizes`: 2, position 81.
  - `size chart for carry on luggage`: 1, position 53.
  - Several other suitcase-size variants each had one impression, generally at positions 62–99.
- Important limitation: the extracted query table was not filtered to the Cabin Luggage page. Do not attribute every query above to this URL until the page filter is applied. These are site-level query signals that align topically with the guide, not confirmed page-query pairs.

## Current repository content inspected
Source: `src/data/products.json`, main at the time of review; blob SHA `123a59512be2385c5efba5ea5523f4b14383182b`.
- Title: “Cabin Luggage UK: Airline Size Rules, Underseat Bags and 55cm Suitcases”.
- SEO title: “Cabin Luggage UK: Airline Sizes and 55cm Suitcases”.
- SEO description: “Compare cabin suitcases by exact dimensions, expandable depth, weight, capacity, wheels and locks. Check current Ryanair, easyJet, BA, Jet2 and Wizz Air allowances.”
- Summary and introduction clearly distinguish free under-seat personal items from larger overhead bags and state there is no universal cabin-bag size.
- Airline allowance snapshot is explicitly dated 7 December 2026 and tells readers to recheck their own booking and current airline policy.
- Buying checklist covers airline-specific dimensions, fare/add-on conditions, wheels/handles, expanded depth, weight, capacity and practical packing considerations.
- Product records include manufacturer sources, exact model identifiers and caveats. Some Amazon exact-SKU matches are unconfirmed; search destinations must not be represented as verified direct product listings.
- Three product examples inspected: Samsonite C-Lite 55cm, Samsonite Proxis 55cm Slim and American Tourister SoundBox 55cm. Their product notes explicitly distinguish manufacturer evidence from Amazon exact-listing uncertainty.

## What is already good
1. Strong, specific UK buyer problem; avoids claiming one cabin size fits every airline.
2. Under-seat versus overhead distinction is prominent.
3. Airline rules have a stated checked date and booking-specific caution.
4. Product comparisons include dimensions, expanded dimensions, weight/capacity and manufacturer source notes.
5. No unsupported hands-on testing claim is present in the inspected introduction/product data.
6. SEO title and meta description are already relevant and descriptive; a rewrite is not automatically necessary.

## Improvement opportunities to investigate (not yet approved)
### Priority 1 — Confirm the query-to-page relationship
- In GSC Performance, filter Page = this canonical URL, then inspect Queries for the same date range.
- Export query, clicks, impressions, CTR and position. Separate UK and US if data permits; this guide is UK-focused.
- Identify whether impressions come from “cabin luggage size”, airline-specific limits, 55cm cases, underseat bags, or unrelated queries.
- Do not change headings or add keyword phrases until this is known.

### Priority 2 — Improve answer speed and comparison usability
- Check whether the first screen gives a compact comparison that answers:
  - free under-seat item versus paid/eligible overhead cabin bag;
  - dimensions for each airline and allowance type;
  - weight limits where specified;
  - whether dimensions include wheels/handles;
  - booking/fare/add-on condition;
  - checked date and official policy link.
- If any of those facts are buried in long checklist prose, propose a concise comparison table near the top while preserving the existing design system and original guide components.
- Make clear that airline policies and ticket entitlements can change; booking confirmation controls.

### Priority 3 — Validate every airline fact and source
- Re-check the official airline pages for Ryanair, easyJet, British Airways, Jet2 and Wizz Air before changing the dated 7 Dec 2026 snapshot.
- Capture source URL, exact rule, market, date checked and whether dimensions include wheels/handles.
- Do not substitute third-party travel blogs for official airline rules.
- Ensure partner airlines, fare types, priority/paid add-ons and weight restrictions are represented accurately.

### Priority 4 — Snippet and CTR review
- Current SEO title and description are already on-topic. Compare their promise against the actual top GSC queries and competing search-result wording before changing.
- A possible test hypothesis (not approved copy): emphasise “UK cabin bag sizes by airline” and the under-seat/overhead distinction.
- Do not promise a universal compliant bag, guaranteed airline acceptance or live/current policy without evidence.
- Do not change metadata solely because CTR is zero at a very small impression count; collect more observations.

### Priority 5 — Internal links and supporting answers
- Review related-guide links already implemented centrally; retain useful links to travel backpacks and portable power/travel tech only where contextually helpful.
- Add no new page for near-duplicate suitcase-size queries. Answer them within this canonical guide.
- If helpful and evidence-backed, use short FAQs for “Does 55cm include wheels?”, “Is a 55cm suitcase a free cabin bag?”, “What is the difference between under-seat and overhead baggage?” and “Does an expandable suitcase count at expanded size?” Avoid repetitive FAQ markup for its own sake.

### Priority 6 — Product evidence and affiliate accuracy
- Keep manufacturer product pages as primary evidence for dimensions, weight, capacity, locks and warranty.
- Recheck exact model/SKU and regional variant before claiming an Amazon destination is an exact listing.
- Keep search links labelled as Amazon search destinations where exact ASIN/listing is not confirmed.
- Never invent live price, rating, stock or product experience.

## Proposed next review steps
1. Obtain GSC page-filtered query export for this URL; no URL Inspection request is needed.
2. Verify current official airline baggage rules and source dates.
3. Review rendered first-screen content and current comparison layout against the buyer questions above.
4. Return a concise proposed change list with evidence and risk; request approval before editing.
5. Only after approval, edit on a separate branch, run targeted validation, and submit a PR. No merge or production deployment without explicit approval.

## Decision
The guide is already substantively relevant and has the strongest visible guide-level impression signal. The immediate next move is evidence refinement (page-specific queries and current airline-source validation), not a speculative rewrite.


## Official airline source spot-check — 29 December 2026
Read-only web verification against airline-owned policy pages. This is a source check, not permission to publish edits. The existing guide snapshot says rules were checked 7 December 2026; any changed presentation should update the checked date and retain a booking-specific caveat.

| Airline | Official policy currently surfaced | Editorial check |
|---|---|---|
| Ryanair | Free small personal bag 40 × 30 × 20 cm; Priority & 2 Cabin Bags includes 10kg overhead bag 55 × 40 × 20 cm. | Matches the existing core allowance. Cite the official help page and make the Priority condition explicit. |
| easyJet | Free small bag 45 × 36 × 20 cm including handles/wheels, up to 15kg; large bag 56 × 45 × 25 cm including handles/wheels, up to 15kg, only when included/added under the fare or membership terms. | Existing guide should explicitly include the 15kg limits for both sizes; verify the eligibility wording carefully. |
| British Airways | Hand bag 40 × 30 × 15 cm; cabin bag 56 × 45 × 25 cm including handles/wheels. Must be liftable into overhead locker; may be placed in hold. | Core dimensions match. Preserve the distinction between guaranteed hand bag in cabin and cabin bag potentially moved to hold. |
| Jet2 | 10kg overhead cabin bag 56 × 45 × 25 cm including wheels/handles, plus small under-seat bag 40 × 30 × 20 cm. | Existing dimensions and 10kg limit match; clarify both are included in standard allowance per current policy. |
| Wizz Air | Free carry-on 40 × 30 × 20 cm, max 10kg; WIZZ Priority trolley 55 × 40 × 23 cm, max 10kg. Wheels permitted; size note excludes handles/wheels, with wheel protrusion limited to 5cm. | Existing dimensions/priority condition match. The wheel/handle measurement exception needs clear wording so it is not incorrectly generalised to other airlines. |

### Official source links
- Ryanair: https://help.ryanair.com/hc/en-gb/articles/12888036565521-Ryanair-s-Bag-Policy
- easyJet: https://www.easyjet.com/en/help/baggage/cabin-bags
- British Airways: https://www.britishairways.com/content/en/information/baggage-essentials
- Jet2: https://www.jet2.com/en/baggage/
- Wizz Air: https://ssr-weu2.wizzair.com/en-gb/help-centre/booking-information-and-services/baggage/baggage-allowance

### Source-check outcome
- The five airlines' core dimensions are consistent with the current official policy pages retrieved.
- easyJet weight limits (15kg) should be explicitly shown for both small and large cabin bags.
- Wizz Air's special wheel/handle measurement note should be displayed separately from the other carriers.
- Jet2 explicitly includes both the 10kg overhead bag and small under-seat bag in its standard allowance.
- BA says the cabin bag may be put in the hold; do not imply guaranteed overhead carriage.
- No product records, affiliate links, guide copy or metadata were edited. This review remains a proposal pending the page-filtered GSC query evidence and user approval.


## Page-filtered Search Console API export — 29 December 2026
Source: first-party Google Search Console data retrieved through the connected OpenSEO integration, with property `sc-domain:smartpickhub.net`. No Windsor.ai credits or paid subscription were used. Date range returned by Google: **26 September–26 December 2026** (Pacific Time; last days can be incomplete).

Filter: Page equals the canonical Cabin Luggage URL; search type Web.

### Page-query results
- 34 query rows returned.
- Total across returned query rows: 43 impressions, 0 clicks, 0% CTR.
- Queries with more than one impression:
  - `small suitcase size`: 4 impressions, avg position 78.5.
  - `cabin size luggage`: 3, position 82.3.
  - `suitcase sizes explained`: 3, position 97.
  - `luggage case sizes`: 2, position 81.
- Remaining 30 query rows each have one impression, including `size chart for carry on luggage` at position 53 and `what size is a cabin suitcase` at position 66.
- One product-specific query, `american tourister spinner plus 55 cm cabin trolley with wheel -black`, has one impression at position 7. This is a single observation, not a stable ranking signal.
- All 34 query rows have zero clicks.
- This exact page filter confirms the earlier suitcase-size query family is associated with the Cabin Luggage page.

### Country split
- United Kingdom: 41 impressions, 0 clicks, avg position 84.
- United States: 2 impressions, 0 clicks, avg position 81.
- The guide is UK-focused; the UK is responsible for almost all reported impressions.

### Device split
- Desktop: 38 impressions, 0 clicks, avg position 85.1.
- Mobile: 5 impressions, 0 clicks, avg position 74.
- No tablet row returned.

### Daily rows returned
- 23 Dec 2026: 1 impression, avg position 7.
- 24 Dec 2026: 3 impressions, avg position 50.3.
- 25 Dec 2026: 26 impressions, avg position 81.6.
- 26 Dec 2026: 18 impressions, avg position 87.7.
- 22 Dec 2026: 0 impressions.
These daily rows are volatile, low-volume data; do not infer a trend or stable rank from the isolated position 7.

### Reconciliation note
- The previously supplied GSC Pages screenshot showed 58 impressions for Cabin Luggage. The API page-filtered export returned 43 impressions for 26 Sep–26 Dec 2026. Preserve both snapshots and do not silently overwrite one: Search Console report aggregation, date selection, freshness and API row availability can differ. Use the API-filtered 43 as the current query-level dataset for this review, and retain 58 as the earlier UI screenshot snapshot pending a same-date/same-filter comparison.

### Updated interpretation
1. The exact page filter confirms the main intent cluster is suitcase/cabin-bag dimensions and sizing, not a speculative association.
2. There is no meaningful click-through signal yet; zero clicks from 43 impressions is too small a sample for a confident title/meta CTR diagnosis.
3. Most impressions currently rank far down the results (positions roughly 78–99); the immediate task is to improve relevance and usefulness for cabin-size/airline allowance questions, not just rewrite the snippet.
4. Keep the one product-specific position-7 observation out of prioritisation until repeated impressions confirm it.
5. Priority is to verify official airline rules and ensure the first screen answers under-seat vs overhead allowances with a clear, sourced comparison. Do not edit or publish until user approval.
