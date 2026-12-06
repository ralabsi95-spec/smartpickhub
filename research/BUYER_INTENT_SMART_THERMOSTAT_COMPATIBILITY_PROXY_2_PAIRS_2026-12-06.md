# Smart thermostat compatibility — two-market discovery-proxy batch (6 December 2026)

**Branch:** `research/buyer-intent-1000-batch-01`  
**Scope:** non-controlled discovery proxy using official manufacturer compatibility/support evidence. No Google Top 10 capture, overlap@10, or Jaccard score is claimed.

## Batch summary

| Market | Pair | Discovery-proxy disposition | Confidence |
|---|---|---|---|
| UK | UK-ST-001 / UK-ST-002 — combi boiler vs OpenTherm compatibility | Keep technical facets distinct; one broad smart-heating compatibility guide candidate | High |
| US | US-ST-001 / US-ST-037 — heat-pump AUX/stage compatibility | Likely same core guide with stage/wiring detail preserved | High |

## 1. UK — combi boiler vs OpenTherm

**Exact phrases**
- A: “best smart thermostat for combi boiler UK”
- B: “best smart thermostat with OpenTherm UK”

**Evidence**
- tado° UK states Smart Thermostat X works with boilers using relay or OpenTherm; it separately states X is not compatible with V3+ generation devices, so product-generation compatibility must be explicit.
- tado° support distinguishes combi, system and heat-only boilers and gives separate system-boiler wiring-centre considerations.
- Resideo UK documents separate 24–230V on/off and OpenTherm controls. Its model table differentiates OpenTherm features, including domestic-hot-water setpoint support on selected models. Its T4M installation guide is OpenTherm-only and not for 230V boilers or zone-valve applications.

**Interpretation**
A combi boiler is a boiler/system category, while OpenTherm is a communications/control protocol. A combi boiler can be relay controlled or support a digital protocol; the terms are not interchangeable. Exact boiler model, control terminals, thermostat generation, receiver and DHW feature support decide fit.

**Recommended treatment**
One broad UK smart-heating compatibility guide with distinct combi, system/heat-only, relay, OpenTherm, proprietary-bus and hot-water-control sections. Keep the source intents distinct and avoid universal compatibility claims.

**Sources**
- tado° UK compatibility: https://www.tado.com/en-gb/products/compatibility
- tado° boiler compatibility: https://support.tado.com/en/articles/3387245-is-tado-compatible-with-my-boiler
- tado° system-boiler guide: https://support.tado.com/en/articles/4804925-is-tado-compatible-with-my-system-boiler
- Resideo UK wiring guide: https://www.resideo.com/gb/en/-/media/EMEA%20Site%20Cluster/Mastersite/Documents/Sales%20Literature/Resideo_HWHome_Wiring%20Guide_May24.pdf
- Resideo T4 range: https://www.resideo.com/gb/en/solutions/home-comfort/t4-programmable-thermostat/

## 2. US — two-stage heat pump AUX vs emergency heat

**Exact phrases**
- A: “smart thermostat compatibility with two stage heat pump auxiliary heat USA”
- B: “smart thermostat compatibility with heat pump emergency heat and AUX USA”

**Evidence**
- Google Nest's current compatibility matrix specifies supported heating/cooling stages and heat-pump O/B, AUX and E terminals by thermostat generation; its page notes C-wire or power-connector requirements for some configurations and zone panels.
- ecobee's official wiring guidance explains that B can represent either a reversing-valve input or common wire depending on the system, and warns that misidentification can damage equipment. It recommends professional assistance when uncertain.
- ENERGY STAR advises confirming system type and wiring/voltage requirements, including C-wire needs, before buying.

**Interpretation**
Both intents concern heat-pump compatibility with auxiliary/backup heat. The two-stage qualifier is a meaningful equipment constraint; AUX and emergency-heat terminals are not enough to prove a product will support the required staging.

**Recommended treatment**
One US smart-thermostat compatibility guide with an explicit heat-pump matrix covering O/B, AUX, E, compressor/auxiliary stages, dual-fuel configurations, C-wire and control-panel constraints.

**Sources**
- Google Nest compatibility: https://support.google.com/googlehome/answer/9246656
- Google Nest wire identification: https://support.google.com/googlehome/answer/9452748
- ecobee wire identification: https://support.ecobee.com/s/articles/How-to-identify-a-thermostat-wire
- ENERGY STAR smart thermostats: https://www.energystar.gov/products/energy_star_home_upgrade/smart_thermostats

## Guardrails and status

- Exact phrase strings are preserved in the candidate inventory.
- No existing inventory IDs or canonical phrases were overwritten.
- This proxy review is not a measured Google SERP result; no URL overlap percentage is reported.
- Wiring and installation must follow the exact HVAC/thermostat manufacturer documentation and a qualified technician. No DIY live-wiring instructions or wire-colour assumptions.
- Candidate phrases remain research-only and are not page, product or publishing approvals.
- No tests, GitHub Actions, PR, merge, production or deployment changes were made.
