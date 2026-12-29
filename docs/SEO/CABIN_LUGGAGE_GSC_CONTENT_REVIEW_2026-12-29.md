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
