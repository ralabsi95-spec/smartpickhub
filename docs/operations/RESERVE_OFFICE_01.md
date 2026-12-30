# Office buying decisions · 30 December 2026

[Decision ledger](reserve-office-01.csv) supersedes the imported qualification_status for these keys only. Use disposition. Source collection dates are in the filenames. Market is inherited even for unsuffixed terms.

| Market | Reviewed | Already addressed | Extend current | Future | Hold | Reject |
|---|---:|---:|---:|---:|---:|---:|
| UK |117|5|14|0|32|66|
| US |94|0|0|1|31|62|
| Total |211|5|14|1|63|128|

20 distinct accepted decisions. Covered means an answer exists in the pinned catalogue, without claiming query integration or a deployment. No new pages or products shipped. 4,574 reserve keys outside this batch. Global accepted total unknown. Demand, difficulty, traffic, price, availability and conversion unknown. Priority reflects concrete selection constraints and evidence availability.

## Production queue and evidence key

1. **P + C · Extend home-printers-us-uk first.** Its title and copy focus on UK buyers despite US search identifiers. Keep the mono DCP-L2660DW card. Add a print-only versus scan/copy fork with [HL-L2445DW](https://store.brother.co.uk/devices/laser/hl/hll2445dw) and [DCP-L2660DW](https://store.brother.co.uk/devices/laser/dcp/dcpl2660dw). Show which functions need a network and distinguish automatic print duplex from feeder scanning. The three existing colour cards are LED. Compare an actual [HP 3302fdw UK laser MFP](https://support.hp.com/gb-en/product/product-specs/hp-color-laserjet-pro-mfp-3301-3304-3388-printer-series/model/2101440361) against those alternatives in an A4 table with tray, copy, feeder and connection fields. [HP data sheet](https://www8.hp.com/h20195/V2/GetPDF.aspx/c08908653#page=3) separates recommended volume from maximum duty cycle. Keep cost claims pending regional consumables research.
2. **U · US Letter and Legal office workflows.** Proposed small-office-laser-printers-us owns mixed-size document handling only. [US HP 3301fdw specifications](https://support.hp.com/us-en/product/product-specs/hp-color-laserjet-pro-mfp-3301-3304-3388-printer-series/model/2101440519) list Letter and Legal. Compare against [Brother HL-L2460DW](https://www.brother-usa.com/p/laser-printers/HLL2460DW) as a mono print-only alternative. Build a model matrix for tray changes, automatic duplex limits, flatbed versus ADF originals and copying long documents. Verify each path separately from US manuals and add a second colour contender before shortlisting. Do not infer duplex Legal from general media support. Link from the UK comparison and keep as a section if independent US depth falls short.
3. **K · Extend home-office-ergonomics-us-uk.** K860 already answers full-size and split layout. Add a measured width and mouse-space comparison with compact [Wave Keys](https://www.logitech.com/en-gb/shop/p/wave-keys-ergonomic-wireless.920-012299) versus [K860](https://www.logitech.com/en-gb/shop/p/k860-split-ergonomic.920-010107). Confirm local legends, receiver bundle and pairing modes before illustrating the desk plan. Avoid health claims.
4. **W · Extend webcams-video-calls-streaming-us-uk.** Existing Link 2 and Brio cards support the general comparison. Use [Insta360 Link 2](https://www.insta360.com/product/insta360-link2) to draft a camera output versus conferencing service checklist and verify microphone pickup modes against a second model. No promised end-to-end 4K.

Evidence reviewed 2026-12-30. Each brief needs exact regional model and affiliate destination checks, image rights and normal editorial/build QA before release.

## Reproduction and handoff

- Main d893519e9875157e36b594295313a290a2dc3dba. Checked all 37 slugs in src/data/products.json and relevant product cards. Select home-office and office-equipment from cross-branch-keyword-reserve-2026-12-30.csv excluding chair and standing desk phrases. Join by normalized_phrase. Preserve the original nine fields.
- Research e486e19ac04f4f64c9102c1ee8803f113a1d6d37 source census working index plus canonical inventory matched the launch e2c5c406107ad8699b037cff72fcb46bd0efbf8f full coverage reconciliation overlay of 16 December (blob b252ad8f8c63c1cf6ee605ea1c23e0fade60ae07). 8,876 unique keys, disjoint from 4,785 reserve keys. NFKC, lowercase, expand & to and, non-ASCII-alphanumeric runs to spaces and trim.
- other_base_keys lists other keys across 13,661 after stripping final uk/us/usa and folding colour and vertical ergonomic. Manual task review also merged reordered filters, generic formats and synonymous uses. WC and EM references retain existing market-specific overlay work. Reject excludes incremental credit only. UK first occurrence represents shared decisions regardless of market. Localize even when merged. US Letter/Legal differs from UK A4.
- Resume by excluding these 211 keys before selecting remaining terms. Reopen holds only with the specified evidence. No changes to historical routing.
