# US Smart Thermostat HVAC Compatibility — Research (2 December 2026)

## Scope and disposition
This US-only candidate batch focuses on HVAC compatibility rather than broad smart-thermostat rankings. Broad smart thermostat comparisons and buyer guides already exist; generic "best smart thermostat" intent is HOLD. Candidate work is restricted to HVAC system topology, wiring terminals, C-wire/PEK power, heat-pump staging, dual fuel, dual transformers, zone panels, proprietary controls and accessory support.

## Primary evidence
- Google Nest official compatibility guidance: most Nest thermostats are designed for common 24V systems, but line-voltage 120/240V, proprietary terminals, some zone/control panels and stage-count combinations are incompatible or require professional review. The 4th-gen Learning Thermostat supports defined heat/cool stages; dual fuel requires trained professional setup. C-wire requirements depend on system and model.
- ecobee official HVAC compatibility guidance: most 24V residential systems are supported, but high-voltage, millivolt, DC and proprietary systems are excluded. PEK cannot be used for heat-only or dual-transformer installations; two-wire heat-only systems need a separate solution. Compatibility varies by thermostat model, stage count and accessory terminals.
- ecobee PEK compatibility page lists supported models and explicitly excludes dual-transformer and heat-only setups.
- Resideo provides an official thermostat wiring compatibility checker. Honeywell Home T9 documentation specifies 24VAC C-wire or the supplied C-wire adapter and excludes electric baseboard and millivolt systems.
- ENERGY STAR guidance states HVAC type determines compatibility and line-voltage systems differ from the low-voltage controls used by most smart thermostats.

## Buyer-task segmentation
1. Heat pump O/B reversing valve, AUX and emergency heat staging.
2. Dual-fuel heat pump + furnace changeover and professional configuration.
3. Dual-transformer Rc/Rh systems and safe C-wire source.
4. C-wire availability, PEK/power adapter eligibility and two-wire heat-only systems.
5. Zone relay panels and named control-board compatibility.
6. Proprietary communicating HVAC and ductless mini-split controls.
7. Line-voltage baseboard, millivolt and other excluded equipment.
8. Humidifier/dehumidifier, ventilator, fan-coil and multi-speed fan accessory support.
9. Exact model-generation differences for Nest, ecobee and Honeywell Home/Resideo.

## Safety and editorial safeguards
- Never infer wire function from insulation colour. Use terminal labels and manufacturer diagrams.
- Do not instruct users to move or connect live HVAC wires. Installation requires power isolation and should be referred to a qualified HVAC professional where wiring, high voltage, dual-fuel, dual-transformer or proprietary equipment is uncertain.
- Never claim a thermostat is compatible based on brand alone. Verify exact thermostat generation, HVAC model/control board, terminal labels, number of stages, accessory wiring and C-wire source.
- PEK compatibility is model- and topology-specific. Do not present it as a universal C-wire replacement.
- Do not recommend converting high-voltage or proprietary systems without manufacturer and qualified-installer confirmation.
- Avoid energy-savings or bill-reduction guarantees without independent, applicable evidence.
- No products, prices, ratings, ASINs, Amazon URLs or hands-on installation claims are included.

## Status
- 50 US raw candidate phrases, IDs US-ST-001..050.
- Generic smart thermostat guide HOLD; narrow compatibility tasks remain candidates only.
- Search volume, KD, CPC, traffic and conversion not collected.
- Exact phrase deduplication completed against all 45 other CSV datasets in the active research branch, including the canonical inventory: zero collisions and zero internal duplicates. These are confirmed-unique candidate seeds, not measured demand or approved pages.
- No pages or product records approved.

## Sources
- Google Nest compatibility: https://support.google.com/googlehome/answer/9246656
- Google Nest C wire: https://support.google.com/googlehome/answer/9251212
- Google Nest wire identification: https://support.google.com/googlehome/answer/9452748
- ecobee HVAC compatibility: https://support.ecobee.com/s/articles/What-types-of-HVAC-systems-are-ecobee-thermostats-compatible-with
- ecobee PEK compatibility: https://support.ecobee.com/s/articles/pek-compatibility
- ecobee thermostat upgrade compatibility: https://support.ecobee.com/s/articles/ecobee-smart-thermostat-inter-compatibility-guide
- Resideo wiring compatibility: https://www.resideo.com/us/en/thermostat-wiring-compatibility/
- Honeywell Home T9 installation guide: https://customer.resideo.com/resources/techlit/TechLitDocuments/33-00000s/33-00421ES.pdf
- ENERGY STAR smart thermostat buying guidance: https://www.energystar.gov/sites/default/files/tools/SmartTherm_Marketing_Toolkit_23-24.pdf
