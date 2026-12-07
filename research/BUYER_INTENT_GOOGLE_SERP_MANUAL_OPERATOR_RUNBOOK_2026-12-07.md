# Operator runbook — manual country-local Google SERP capture

**Prepared:** 7 December 2026  
**Scope:** 19 approved planning pairs / 38 exact query pages  
**Branch:** `research/buyer-intent-1000-batch-01`  
**State at preparation:** 0/19 valid pairs, 0/38 valid query captures

## Purpose

This runbook converts the capture protocol into a practical owner-operated workflow. It does not automate Google, bypass bot controls, or treat third-party search-provider results as Google evidence.

## No-cost route considered

A manual capture in the owner's existing desktop browser can avoid a metered browser-automation run **only if** the owner already has legitimate access to a UK or US VPN exit and can verify the actual Google location. The workflow is conditional on that existing access; it does not assume that a free VPN exists or that a country parameter changes the network location.

Third-party “free Google scraper” offers (including no-key actors and free-tier templates) are not accepted as a substitute for this protocol unless independently validated for actual Google result provenance, exact location, stable repeatability, evidence preservation, and zero charges. A free trial is not the same as a guaranteed free workflow.

## Current environment assessment

The connected desktop browser currently exposes Google signed in and Google identifies the region as Jordan. That context is not valid for UK or US capture. Do not reuse the current signed-in/Jordan session, and do not mark it valid by adding `gl=uk` or `gl=us`.

No browser automation was launched, no paid credits were used, and no external VPN/service was purchased or enabled.

## Operator procedure (repeat for one pair at a time)

1. Confirm an existing VPN connection with an exit country matching the pair's market (UK for UK, US for US). If no suitable exit is already available, stop; do not substitute the Jordan connection.
2. Open a new private/incognito window. Ensure Google is signed out; do not use a signed-in profile or personalised history.
3. Open the exact market URL:
   - UK: `https://www.google.co.uk/search?q=EXACT_QUERY&gl=uk&hl=en&pws=0&num=10`
   - US: `https://www.google.com/search?q=EXACT_QUERY&gl=us&hl=en&pws=0&num=10`
   Replace `EXACT_QUERY` by URL-encoding the literal query from the CSV. Do not rewrite its words.
4. Verify the visible Google location. It must be consistent with the target market. If not visible, ambiguous, or inconsistent with the VPN exit, mark the attempt invalid and stop.
5. Capture a full-page screenshot or immutable archive showing the query, Google host, visible location, date/time and result page. Do not crop away location/context.
6. Record only the first ten organic web-result URLs in displayed order. Exclude ads, Shopping, maps/local pack, AI Overview citations, PAA, video/image blocks and other non-organic modules. Record those features separately.
7. Record the exact UTC timestamp, target country, device, signed-out/incognito confirmation, observed Google location and screenshot/archive reference in the matching A/B row.
8. Capture the second query variant for the same pair in the same browser session and within 30 minutes. Keep VPN exit, browser, viewport, language and location unchanged.
9. Repeat the pair if either page is blocked, captcha-gated, incomplete, location-mismatched, or the paired session changes. Mark failed attempts `BLOCKED` or `INVALID_LOCATION`; never mark them `CAPTURED_VALID`.
10. Only after both rows are valid and have ten distinct organic URLs, run the existing comparison script. Review the result manually; its signal is not an automatic URL/page decision.

## CSV field mapping

- `capture_date_utc`: ISO 8601 UTC timestamp, e.g. `2026-12-07T05:30:00Z`.
- `observed_google_location`: visible location text from Google.
- `observed_location_match`: `YES` only when the visible location matches the market; otherwise `NO`.
- `signed_out_incognito`: `YES` only when both conditions are true.
- `target_proxy_country`: `GB` or `US`, based on the VPN exit actually used.
- `organic_title_n`, `organic_url_n`, `page_type_n`: fill all ten ranks. Keep raw URLs.
- `serp_features_present`: list observed non-organic features.
- `capture_status`: use `CAPTURED_VALID` only after every validation above; otherwise `BLOCKED`, `INVALID_LOCATION`, or `NOT_CAPTURED`.
- `evidence_screenshot_or_archive`: exact local evidence filename/path or immutable archive URL.

## What not to do

- Do not use the Jordan IP for UK/US.
- Do not use `gl` alone as proof of location.
- Do not use search-provider proxy results, AI summaries, retailer category pages or snippets as captured Google organic URLs.
- Do not use signed-in/personalised Google results.
- Do not launch metered browser automation or spend wallet credits without the owner's explicit approval.
- Do not edit the candidate source inventory, page URL map, guides or production as a result of this capture without a separate owner decision.

## Stop/go decision

- **GO:** an existing legitimate UK/US VPN exit is available, Google visibly confirms the corresponding market, and the private signed-out session is stable.
- **STOP:** no country-matched exit is available, Google shows the wrong/unclear location, or Google blocks the query. Keep the affected row unqualified and do not calculate overlap for that pair.

## Current decision

No free, reproducible, evidence-complete automated Google capture route has been validated. The owner-operated manual route is the only no-metered path identified, and it is conditional on an already available country-matched VPN. Until those prerequisites are met, retain the official status at **0/19 pairs** and move effort to other useful research work rather than repeat proxy-only reviews.
