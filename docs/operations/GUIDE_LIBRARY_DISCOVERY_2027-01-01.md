# Guide library discovery and UX — cohort 420

Owner asked to learn from external SEO case studies, improve internal linking, navigation and conversion, preserve current brand and early dual-market shopping. The library currently has over 360 visible cards and previously required a continuous exact text substring for search; product/model names were not searched, and category selections could not be opened directly from another guide.

Improvements:
- Search existing titles, descriptions, categories and exact displayed product names and model search identifiers, with normalized punctuation, diacritics and separately matched words (e.g. coffee travel, exact model). No external search request, account tracking or new dependency.
- Turn guide-header category pills into accessible links to the existing guide index using a category fragment. Fragments avoid query-parameter duplicate indexable routes, preserve the existing canonical and sitemap, and keep all guide links in static HTML for discovery even without JavaScript.
- Category selections update the fragment for sharing; browser hash changes select only recognised categories. Invalid/malformed fragments show the full library. Existing search input, labelled filter group and live result count remain.
- Existing early UK/US Amazon buttons, regional model matching, affiliate tracking, guide layout, original covers, and related guide links unchanged. No additional spend.

Tests cover punctuation/model names, reordered words, malformed/unknown category fragments, and canonical path without query parameters. Static Astro build and unit tests passed; local Chromium executable was unavailable, so the existing CI Chromium accessibility job now also exercises actual mobile category filtering, model search, invalid hash fallback and both early shopping choices. Run existing full CI on final head; no ranking/CTR claim until actual data.
