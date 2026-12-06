# Discovery-proxy review — UK Wi-Fi vs non-Wi-Fi baby monitors

**Date:** 6 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Queue pair:** `BM-003` / `BM-004`  
**Source:** `research/BUYER_INTENT_1000_CANONICAL_INVENTORY.csv`  
**Prior semantic artifact:** `research/BUYER_INTENT_UK_BABY_MONITORS_5_PAIR_REVIEW_2026-12-03.md`  
**Status:** New discovery-proxy evidence added; controlled Google overlap not measured.

## Exact source phrases

- `BM-003`: “best baby monitor without WiFi UK”
- `BM-004`: “best WiFi baby monitor UK”

The canonical inventory rows and phrases remain unchanged.

## New discovery-proxy observations

A search-engine discovery pass (not a controlled Google Top 10 capture) surfaced a consistent distinction between local parent-unit monitoring and app-connected remote monitoring, while broad category guides cover both:

- The Guardian's 20 November 2026 UK hands-on comparison explains that non-Wi-Fi monitors use a dedicated parent unit, while Wi-Fi models can stream to a phone/tablet app for remote viewing. It tests both and identifies hybrid models that can operate through a parent unit and Wi-Fi/app. https://www.theguardian.com/thefilter/2026/nov/20/best-baby-monitor-tested-uk
- Which?'s UK buying guide tests and lists both Wi-Fi and non-Wi-Fi models in one broad baby-monitor guide, with separate columns for device type, Wi-Fi capability and performance. https://www.which.co.uk/reviews/baby-monitors/article/how-to-buy-the-best-baby-monitor-a7chr4w9bqlG
- Philips Avent's UK Connected SCD971/26 product page states that its parent unit works without Wi-Fi while app connectivity enables access through the internet. This is a concrete example of why “Wi-Fi” and “non-Wi-Fi” are not always mutually exclusive product classes. https://www.philips.co.uk/c-p/SCD971_26/premium-connected-baby-monitor-connected
- The Guardian also discusses security considerations for connected models and recommends strong, unique account passwords and two-factor authentication where available. Do not turn this into blanket claims that non-Wi-Fi is “hack-proof” or that Wi-Fi products are inherently unsafe.

## Assessment

**Discovery-proxy disposition:** `KEEP_DISTINCT_CONNECTIVITY_INTENTS_SHARED_GUIDE_CANDIDATE`  
**Confidence:** High for the connectivity distinction and shared-guide candidate; not a Google SERP-overlap score.

**Recommended page treatment:** one comprehensive UK baby-monitor buying guide with three clearly distinguished product/operation groups:

1. **Local / non-Wi-Fi:** dedicated parent unit, local radio link, limited by local range; no router/app requirement for normal monitoring.
2. **Wi-Fi / app-connected:** phone/tablet viewing and potential remote access; verify account security, software updates, app support, subscriptions and internet requirements.
3. **Hybrid:** dedicated parent unit plus optional app/remote mode; verify which functions remain available when Wi-Fi or broadband is unavailable.

Keep both original buyer-intent records distinct because the connectivity requirements materially affect use and product eligibility. Do not automatically create separate URLs: authoritative editorial discovery results place both types in broad category guides, and hybrid models blur a simple binary. Separate URLs remain a hypothesis pending paired Google results.

## Safety, privacy and editorial guardrails

- Never claim that a consumer baby monitor prevents SIDS or replaces adult supervision. Follow safer-sleep guidance and manufacturer instructions.
- Do not market consumer breathing, movement or sleep analytics as medical diagnosis or prevention.
- Avoid absolute claims such as “hack-proof”. For connected devices, check manufacturer security/update support, account controls and authentication.
- Distinguish Wi-Fi connectivity from internet availability; hybrid devices may retain local parent-unit operation even when remote app access is unavailable.
- Confirm power requirements separately for baby and parent units; a rechargeable parent screen does not mean the camera works during a power cut.

## Limitations

- Search-engine discovery results are not Google Top 10 captures.
- No exact-query A/B Google organic URL sets were recorded; overlap@10 and Jaccard remain unknown.
- No product price, rating, stock, sales, search volume, KD, CPC or conversion claims are made.
- No product endorsement or health outcome is implied.

## Counter impact

- Adds one previously uncounted unique queue pair to discovery-proxy coverage: **31/241 → 32/241**.
- Pair-specific review-artifact coverage remains **241/241**.
- Controlled Google Top 10 captures remain **0/241**.
- Separate 19-group planning capture remains **0/19 pairs (0/38 query pages)**.

## Change control

Only this derivative discovery-proxy CSV and report, plus project status/handoff documentation, are updated. The canonical inventory, source phrases, semantic queue, owner disposition register, products, guides, affiliate links, `main` and production remain unchanged. No tests, GitHub Actions, PR, merge or deployment are run.
