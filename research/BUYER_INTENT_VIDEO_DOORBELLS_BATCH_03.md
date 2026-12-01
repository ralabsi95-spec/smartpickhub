# Buyer-Intent Batch 03 — Video Doorbells (US + UK)

**Date:** 1 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Status:** Raw commercial-intent candidate seeds only; not measured demand, approved keywords, product records or page assignments.

## Scope
Added 60 market-specific phrases: 30 UK and 30 US. The category exists in the canonical `smart-home-security` taxonomy, but the current published guide is specifically about security cameras. Video doorbells may be a distinct buyer task; this must be proven through SERP overlap review before a guide is proposed.

| Market | IDs | Candidate phrases |
|---|---|---:|
| UK | UK-VD-001..030 | 30 |
| US | US-VD-001..030 | 30 |
| **Total** | **60** | **60** |

## Buyer tasks represented
- Wired vs battery-powered installation.
- Subscription vs local recording and storage.
- Existing mechanical/digital chime and transformer compatibility.
- Apartment/rental/HOA installation constraints.
- Package detection, field of view, dual-camera and pre-roll features.
- Night vision, person/radar detection, Wi-Fi band and weak-signal constraints.
- Ecosystem compatibility (Alexa, Google Home, HomeKit).
- Replacement batteries, solar accessories and model-specific wedge mounts.
- Privacy zones and recording controls.

## Market separation
- UK terms use UK buyer language and installation context. Do not infer UK transformer voltage, chime wiring or product SKU from US models.
- US terms use US terminology and HOA/apartment constraints. Verify exact transformer requirements and local electrical installation instructions for each US SKU.
- HomeKit, Alexa and Google compatibility must be verified per exact model and firmware. Do not infer from brand-level compatibility.
- Local storage means different things across products (microSD, base station, NVR or internal storage); record the exact method and any subscription limitations.

## Deduplication and overlap rules
- Exact phrase strings are unique within this batch (60 unique IDs / 60 phrases).
- Phrase variants describing the same buyer task must be grouped; do not count every feature modifier as a separate page.
- The existing Smart Home Security Cameras guide is not automatically a duplicate of a doorbell guide, but shared camera/storage/privacy queries must be mapped to the existing guide rather than duplicated.
- Accessory phrases (battery, wedge, transformer) are supporting transactional intents, not independent editorial guides by default.

## Evidence status
- Search volume, KD, CPC, traffic potential and conversion data: unknown / not collected.
- No model-specific product candidates or ASINs are approved in this batch.
- No prices, ratings, stock, review counts or hands-on testing claims.
- No Amazon direct links, product images, new product records or guide drafts.
- No production, main, Cloudflare, sitemap, robots or affiliate settings changed.

## Next action
Run a compact US/UK SERP overlap review for the primary buyer tasks, then shortlist exact models and manufacturer installation documentation only if a distinct intent survives. Preserve IDs UK-VD-001..030 and US-VD-001..030.