# UK Computer Peripherals / Audio — 4-pair semantic review
**Date:** 3 December 2026  
**Branch:** `research/buyer-intent-1000-batch-01`  
**Queue:** `research/BUYER_INTENT_SEMANTIC_HUMAN_REVIEW_CATEGORY_QUEUE_2026-12-03.csv`

## Scope
Reviewed the four UK pairs in the existing 241-pair semantic human-review queue: one computer-speaker pair and three mechanical-keyboard pairs. Original phrase sources, canonical inventory and queue were read-only.

## Decisions

| Pair | Phrases | Disposition | Finding / page note |
|---|---|---|---|
| UK-CS-001 vs UK-CS-006 | best computer speakers UK / best Bluetooth computer speakers UK | KEEP_DISTINCT | Bluetooth is a meaningful connection preference. Keep the semantic record; likely a connection filter/section in the broad guide unless paired SERPs prove a separate result set. |
| UK-MK-001 vs UK-MK-005 | best mechanical keyboard UK / best wireless mechanical keyboard UK | KEEP_DISTINCT | Wireless changes connection, power, pairing and latency considerations. Likely a section/filter pending SERP evidence. |
| UK-MK-001 vs UK-MK-006 | best mechanical keyboard UK / best wired mechanical keyboard UK | KEEP_DISTINCT | Wired is a distinct connection/power preference. Likely a section/filter pending SERP evidence. |
| UK-MK-001 vs UK-MK-015 | best mechanical keyboard UK / best tenkeyless mechanical keyboard UK | KEEP_DISTINCT | TKL is a physical layout requirement (no number pad), independent of connection type. Likely a layout section/filter pending SERP evidence. |

## Editorial interpretation
- **Do not merge semantic records.** Bluetooth, wired and wireless are connection choices; tenkeyless is a keyboard form factor. They are not synonyms.
- **Do not automatically create four new URLs.** The broad computer-speaker and mechanical-keyboard guides may cover these as filters/sections. Dedicated pages require query-specific UK SERP overlap, demand and product-set evidence.
- TKL must remain distinct from 75%, 65% and 60% layouts. Check exact UK ISO/ANSI layout and key availability when product recommendations are later assembled.
- For speakers, distinguish Bluetooth audio from USB audio and 3.5 mm analogue connections; verify whether USB supplies power, audio or both for each exact model.
- For keyboards, distinguish Bluetooth from 2.4 GHz wireless; do not assume “wireless” means Bluetooth-only.

## Evidence consulted
- Keychron UK FAQ: connection differences between wired, Bluetooth and 2.4 GHz, and multi-device pairing: https://www.keychron.uk/a/faq
- Keychron UK keyboard collection / layout guidance: https://www.keychron.uk/collections/all-keyboards
- Keychron keyboard-size guide: TKL/80% removes the number pad; 75%, 65% and 60% layouts remove additional key groups: https://www.keychron.com/blogs/news/keyboard-size-layout-buying-guide
- Dell UK support: PC speaker connection types and Bluetooth troubleshooting: https://www.dell.com/support/contents/en-gb/article/product-support/self-support-knowledgebase/audio-and-speakers/connect-speakers-to-pc
- YPC UK computer-speaker guide: wired, Bluetooth, USB and 3.5 mm distinctions: https://www.ypc.co.uk/product-category/computers-and-accessories/computer-peripherals/computer-speakers-and-soundbars/

## Limitations
This is category-level semantic triage, **not** paired Google UK top-10 SERP overlap verification, keyword-volume/KD/CPC research, product validation or final URL approval. No live ranking result sets were compared.

## Safety / change log
- Added this CSV and Markdown review only.
- Original source CSVs, canonical inventory, owner disposition register and 241-pair queue were not changed.
- No guide/product records, ASINs, prices, affiliate URLs, pages, redirects, PRs, merges, tests, GitHub Actions or deployments were created/run.
- `main`, Cloudflare production and preview configuration were not changed.
