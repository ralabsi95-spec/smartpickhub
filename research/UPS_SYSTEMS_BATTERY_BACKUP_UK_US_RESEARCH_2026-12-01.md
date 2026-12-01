# UPS Systems & Battery Backup — UK/US Research (1 December 2026)

## Batch
- UK: 50 candidate phrases, IDs UK-UPS-001..050.
- US: 50 candidate phrases, IDs US-UPS-001..050.
- Coverage: home office/desktop/gaming; router, modem and fibre ONT; NAS/server and rack; VA/W sizing and runtime; topology and sine-wave compatibility; USB/management/shutdown; outlet formats; battery replacement; troubleshooting and maintenance.
- This is a raw candidate phrase batch, not measured search volume, proven independent intents, a product shortlist or approved guide assignment.

## Exact-phrase deduplication
- Compared all 100 additions against all 37 existing buyer-intent CSV datasets (2,940 prior rows), in four bounded groups.
- Exact phrase collisions against prior inventory: 0.
- Within the new 100 rows: 0 duplicates.
- New additions: UK +50, US +50.

## SERP findings and disposition
### UK
- Broad “best UPS” / home-office guides are already served by current specialist and retailer content, including SCAN UK's home-office buyer guide and a recent UK home-office UPS roundup. Schneider Electric's UK guide also covers sizing, runtime, replaceable batteries and topology.
- HOLD a generic UK buying guide. Do not create a near-duplicate NAS UPS guide; NAS-specific safe-shutdown coverage already exists in current results.
- Potential narrower tasks for later query-level qualification: UK plug/IEC output fit, fibre ONT + router mini-UPS sizing, exact NAS USB shutdown compatibility, replacement-battery model matching, and surge-only vs battery-backed outlets.

### US
- Broad consumer/home-office UPS rankings are well represented by current 2026 comparisons (including Popular Mechanics and Wirecutter) and manufacturer guidance from Eaton.
- A recent NAS-specific UPS comparison directly addresses USB shutdown signalling, so do not create a generic NAS UPS page.
- HOLD a generic US buying guide. Retain narrower tasks only for exact NAS/OS/UPS shutdown interoperability, modem/router DC mini-UPS fit, NEMA/IEC outlet requirements, battery replacement compatibility and model-specific runtime.
  
## Technical and editorial safeguards
- Size against both watts and VA; verify the UPS's real output-watt limit and load headroom. VA alone is not enough.
- Runtime is load-dependent; use the manufacturer's model-specific runtime curve, not a generic minutes claim.
- Distinguish standby/offline, line-interactive and online/double-conversion topologies; avoid universal “best” claims.
- Pure sine-wave suitability is equipment/PSU-specific; do not claim every active-PFC supply requires it without manufacturer evidence.
- Verify exact mains voltage, input plug, output socket type, frequency and regional SKU. UK 230V / UK socket details must not be copied into US 120V / NEMA listings or vice versa.
- Confirm which sockets are battery-backed vs surge-only; do not connect laser printers or high-inrush/heating loads unless the UPS manufacturer explicitly permits it.
- For NAS/server use, verify exact USB/HID/SNMP shutdown support, NAS firmware, UPS model and graceful-shutdown settings. UPS does not replace independent backups.
- Replacement batteries must match the exact UPS model/cartridge and chemistry/specification; do not infer cross-model compatibility.
- Avoid claims that a UPS provides long-duration power or guarantees uninterrupted broadband; external network infrastructure may also lose power.

## Evidence sampled
- UK Schneider Electric UPS buying guide: sizing by watts/VA, runtime, topology and replaceable-battery features.
- UK SCAN home-office UPS buying guide: realistic home-office runtime and device-load examples.
- US Eaton desktop UPS buying guide: home-office UPS selection and protection context.
- US Wirecutter 2026 UPS comparison and Popular Mechanics 2026 roundup: strong existing consumer buying-guide coverage.
- Current NAS-specific UPS comparison: direct coverage of USB shutdown signalling; supports holding a duplicate NAS guide.

## Decisions
- Generic UK UPS guide: HOLD.
- Generic US UPS guide: HOLD.
- NAS-specific generic guide: HOLD / avoid duplication.
- Narrow compatibility and troubleshooting intents: retain as candidates only; no page is approved until deeper SERP and primary-manufacturer evidence establish a distinct buyer task.

## Not done
- No products, model recommendations, ASINs, direct Amazon URLs, prices, ratings, stock claims or images created.
- No guide drafts or product catalogue records created.
- No production/main/Cloudflare/sitemap/robots/affiliate settings changed.
- No build, tests or QA run; keep the agreed consolidated QA pass at the end.
