# UK Home Battery Storage — 130-phrase routing proposal
**Date:** 17 December 2026  
**Work branch:** `launch/page-pipeline-parallel-20261209`  
**Source:** `research/BUYER_INTENT_UK_HOME_BATTERY_STORAGE_BATCH_01.csv` (130 source IDs; source file SHA at review `1eedc63adf98a06bb3b2a84960e1bbc85777d5b0`).  
**Catalogue reviewed:** `src/data/products.json` (37 guides / 146 products; blob SHA `82ec292e6a05b8b84ad9b41354adc3db48b0d8db`).

## Decision
The catalogue has no dedicated home battery / residential energy storage / solar battery guide. `portable-power-travel-tech-us-uk` is about portable power banks and compact portable power stations; it is not a suitable destination for fixed domestic battery systems. Do not route this family to it.

Recommend one substantial new UK-first informational guide concept: **Home Battery Storage UK: Capacity, Solar Compatibility, Tariffs and Installation Decisions**. This is a proposal only; no catalogue record, slug, page, product or publication state has been created. Keep the 121–130 service/parts cluster outside the main guide pending separate demand and exact compatibility evidence.

A separate installation-only page is not recommended yet: the 20 installation/installer phrases (091–110) are currently a useful section within the main guide, not enough evidence by themselves for a distinct non-thin page. Revisit only after query-level SERP review.

## Allocation summary
| IDs | Count | Cluster | Proposed destination |
|---|---:|---|---|
| UK-HB-001–010 | 10 | A — Architecture, system configuration and retrofit choice | Proposed Home Battery Storage UK guide — system architecture section |
| UK-HB-011–030 | 20 | B — Capacity, usable energy, power, efficiency and warranty | Proposed Home Battery Storage UK guide — sizing and specification comparison |
| UK-HB-031–040 | 10 | C — Battery chemistry, management, enclosure and environmental suitability | Proposed Home Battery Storage UK guide — chemistry, safety and installation-environment criteria |
| UK-HB-041–050 | 10 | D — Property fit, demand profile and major household loads | Proposed Home Battery Storage UK guide — household suitability and load planning |
| UK-HB-051–060 | 10 | E — Tariffs, smart-meter integration, scheduling and monitoring | Proposed Home Battery Storage UK guide — tariff and control strategy |
| UK-HB-061–070 | 10 | F — Backup, EPS, outage operation and off-grid/generator claims | Proposed Home Battery Storage UK guide — backup capability and limitations |
| UK-HB-071–080 | 10 | G — Brand/inverter compatibility and expansion | Proposed Home Battery Storage UK guide — inverter and retrofit compatibility matrix |
| UK-HB-081–090 | 10 | H — Single/three-phase systems, inverter power and charge/discharge output | Proposed Home Battery Storage UK guide — electrical architecture and output limits |
| UK-HB-091–100 | 10 | I — Siting, mounting, dimensions, property layout and clearances | Proposed Home Battery Storage UK guide — siting and installation planning checklist |
| UK-HB-101–110 | 10 | J — Installed cost/quotes, supply-only, installer credentials and DNO/G98/G99 | Proposed Home Battery Storage UK guide — installer selection, quotations and grid-connection process |
| UK-HB-111–120 | 10 | K — VAT, SEG/export metering, savings/payback, maintenance, recycling and lifecycle costs | Proposed Home Battery Storage UK guide — economics, export arrangements and ownership |
| UK-HB-121–130 | 10 | L — Replacement modules, spare parts, gateway/inverter replacement, isolators, cables, brackets and cabinets | No current catalogue destination; retain in separate service/parts review queue |

**Totals:** 120 phrases proposed for sections in one new main guide; 10 phrases remain separate/unresolved as service and replacement-parts intent. All 130 source IDs are assigned exactly once; none are marked content-covered or QA-passed.

## Phrase-by-phrase ledger
| Source ID | Exact source phrase | Proposed route | Treatment |
|---|---|---|---|
| UK-HB-001 | best home battery storage system UK | A — Architecture, system configuration and retrofit choice | Proposed main-guide section |
| UK-HB-002 | home battery storage without solar panels UK | A — Architecture, system configuration and retrofit choice | Proposed main-guide section |
| UK-HB-003 | solar battery storage system for existing solar panels UK | A — Architecture, system configuration and retrofit choice | Proposed main-guide section |
| UK-HB-004 | best retrofit solar battery UK | A — Architecture, system configuration and retrofit choice | Proposed main-guide section |
| UK-HB-005 | AC coupled home battery UK | A — Architecture, system configuration and retrofit choice | Proposed main-guide section |
| UK-HB-006 | DC coupled solar battery UK | A — Architecture, system configuration and retrofit choice | Proposed main-guide section |
| UK-HB-007 | hybrid inverter with battery storage UK | A — Architecture, system configuration and retrofit choice | Proposed main-guide section |
| UK-HB-008 | home battery with built in inverter UK | A — Architecture, system configuration and retrofit choice | Proposed main-guide section |
| UK-HB-009 | modular home battery storage UK | A — Architecture, system configuration and retrofit choice | Proposed main-guide section |
| UK-HB-010 | expandable home battery system UK | A — Architecture, system configuration and retrofit choice | Proposed main-guide section |
| UK-HB-011 | 5kWh home battery storage UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-012 | 6kWh home battery storage UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-013 | 8kWh home battery storage UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-014 | 10kWh home battery storage UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-015 | 12kWh home battery storage UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-016 | 13.5kWh home battery storage UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-017 | 15kWh home battery storage UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-018 | 20kWh home battery storage UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-019 | small home battery storage system UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-020 | large capacity home battery storage UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-021 | home battery usable capacity comparison UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-022 | home battery nominal vs usable capacity UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-023 | home battery charge discharge power rating UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-024 | home battery round trip efficiency comparison UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-025 | home battery depth of discharge comparison UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-026 | home battery cycle life comparison UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-027 | home battery warranty years comparison UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-028 | home battery throughput warranty comparison UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-029 | home battery degradation warranty UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-030 | home battery standby power consumption UK | B — Capacity, usable energy, power, efficiency and warranty | Proposed main-guide section |
| UK-HB-031 | best lithium iron phosphate home battery UK | C — Battery chemistry, management, enclosure and environmental suitability | Proposed main-guide section; technical claims require standard/manufacturer evidence |
| UK-HB-032 | LFP home battery storage system UK | C — Battery chemistry, management, enclosure and environmental suitability | Proposed main-guide section; technical claims require standard/manufacturer evidence |
| UK-HB-033 | lithium ion home battery storage UK | C — Battery chemistry, management, enclosure and environmental suitability | Proposed main-guide section; technical claims require standard/manufacturer evidence |
| UK-HB-034 | home battery with low temperature protection UK | C — Battery chemistry, management, enclosure and environmental suitability | Proposed main-guide section; technical claims require standard/manufacturer evidence |
| UK-HB-035 | home battery with battery management system UK | C — Battery chemistry, management, enclosure and environmental suitability | Proposed main-guide section; technical claims require standard/manufacturer evidence |
| UK-HB-036 | home battery fire safety enclosure UK | C — Battery chemistry, management, enclosure and environmental suitability | Proposed main-guide section; technical claims require standard/manufacturer evidence |
| UK-HB-037 | home battery IP rating for outdoor installation UK | C — Battery chemistry, management, enclosure and environmental suitability | Proposed main-guide section; technical claims require standard/manufacturer evidence |
| UK-HB-038 | weatherproof outdoor home battery UK | C — Battery chemistry, management, enclosure and environmental suitability | Proposed main-guide section; technical claims require standard/manufacturer evidence |
| UK-HB-039 | indoor home battery storage system UK | C — Battery chemistry, management, enclosure and environmental suitability | Proposed main-guide section; technical claims require standard/manufacturer evidence |
| UK-HB-040 | compact wall mounted home battery UK | C — Battery chemistry, management, enclosure and environmental suitability | Proposed main-guide section; technical claims require standard/manufacturer evidence |
| UK-HB-041 | home battery for flat UK | D — Property fit, demand profile and major household loads | Proposed main-guide section |
| UK-HB-042 | home battery for semi detached house UK | D — Property fit, demand profile and major household loads | Proposed main-guide section |
| UK-HB-043 | home battery for detached house UK | D — Property fit, demand profile and major household loads | Proposed main-guide section |
| UK-HB-044 | home battery for three bedroom house UK | D — Property fit, demand profile and major household loads | Proposed main-guide section |
| UK-HB-045 | home battery for four bedroom house UK | D — Property fit, demand profile and major household loads | Proposed main-guide section |
| UK-HB-046 | home battery for high electricity usage home UK | D — Property fit, demand profile and major household loads | Proposed main-guide section |
| UK-HB-047 | home battery for heat pump UK | D — Property fit, demand profile and major household loads | Proposed main-guide section |
| UK-HB-048 | home battery for electric vehicle charging UK | D — Property fit, demand profile and major household loads | Proposed main-guide section |
| UK-HB-049 | home battery for solar panels and EV charger UK | D — Property fit, demand profile and major household loads | Proposed main-guide section |
| UK-HB-050 | home battery for off peak electricity tariff UK | D — Property fit, demand profile and major household loads | Proposed main-guide section |
| UK-HB-051 | home battery compatible with Octopus Flux UK | E — Tariffs, smart-meter integration, scheduling and monitoring | Proposed main-guide section; tariff/provider compatibility must be checked against current terms |
| UK-HB-052 | home battery compatible with agile electricity tariff UK | E — Tariffs, smart-meter integration, scheduling and monitoring | Proposed main-guide section; tariff/provider compatibility must be checked against current terms |
| UK-HB-053 | home battery compatible with time of use tariff UK | E — Tariffs, smart-meter integration, scheduling and monitoring | Proposed main-guide section; tariff/provider compatibility must be checked against current terms |
| UK-HB-054 | home battery with automatic tariff optimisation UK | E — Tariffs, smart-meter integration, scheduling and monitoring | Proposed main-guide section; tariff/provider compatibility must be checked against current terms |
| UK-HB-055 | home battery with smart meter integration UK | E — Tariffs, smart-meter integration, scheduling and monitoring | Proposed main-guide section; tariff/provider compatibility must be checked against current terms |
| UK-HB-056 | home battery with export tariff optimisation UK | E — Tariffs, smart-meter integration, scheduling and monitoring | Proposed main-guide section; tariff/provider compatibility must be checked against current terms |
| UK-HB-057 | home battery with solar self consumption mode UK | E — Tariffs, smart-meter integration, scheduling and monitoring | Proposed main-guide section; tariff/provider compatibility must be checked against current terms |
| UK-HB-058 | home battery with grid charging UK | E — Tariffs, smart-meter integration, scheduling and monitoring | Proposed main-guide section; tariff/provider compatibility must be checked against current terms |
| UK-HB-059 | home battery with scheduled charging UK | E — Tariffs, smart-meter integration, scheduling and monitoring | Proposed main-guide section; tariff/provider compatibility must be checked against current terms |
| UK-HB-060 | home battery with app monitoring UK | E — Tariffs, smart-meter integration, scheduling and monitoring | Proposed main-guide section; tariff/provider compatibility must be checked against current terms |
| UK-HB-061 | home battery with backup power UK | F — Backup, EPS, outage operation and off-grid/generator claims | Proposed main-guide section; distinguish backup circuits from whole-home backup and verify manufacturer/inverter design |
| UK-HB-062 | home battery with whole house backup UK | F — Backup, EPS, outage operation and off-grid/generator claims | Proposed main-guide section; distinguish backup circuits from whole-home backup and verify manufacturer/inverter design |
| UK-HB-063 | home battery with essential circuits backup UK | F — Backup, EPS, outage operation and off-grid/generator claims | Proposed main-guide section; distinguish backup circuits from whole-home backup and verify manufacturer/inverter design |
| UK-HB-064 | home battery with EPS output UK | F — Backup, EPS, outage operation and off-grid/generator claims | Proposed main-guide section; distinguish backup circuits from whole-home backup and verify manufacturer/inverter design |
| UK-HB-065 | home battery with automatic changeover UK | F — Backup, EPS, outage operation and off-grid/generator claims | Proposed main-guide section; distinguish backup circuits from whole-home backup and verify manufacturer/inverter design |
| UK-HB-066 | home battery that works during power cut UK | F — Backup, EPS, outage operation and off-grid/generator claims | Proposed main-guide section; distinguish backup circuits from whole-home backup and verify manufacturer/inverter design |
| UK-HB-067 | home battery backup output rating UK | F — Backup, EPS, outage operation and off-grid/generator claims | Proposed main-guide section; distinguish backup circuits from whole-home backup and verify manufacturer/inverter design |
| UK-HB-068 | home battery with off grid capability UK | F — Backup, EPS, outage operation and off-grid/generator claims | Proposed main-guide section; distinguish backup circuits from whole-home backup and verify manufacturer/inverter design |
| UK-HB-069 | home battery with generator input UK | F — Backup, EPS, outage operation and off-grid/generator claims | Proposed main-guide section; distinguish backup circuits from whole-home backup and verify manufacturer/inverter design |
| UK-HB-070 | home battery inverter black start capability UK | F — Backup, EPS, outage operation and off-grid/generator claims | Proposed main-guide section; distinguish backup circuits from whole-home backup and verify manufacturer/inverter design |
| UK-HB-071 | home battery compatible with GivEnergy inverter UK | G — Brand/inverter compatibility and expansion | Proposed main-guide section; never assert compatibility without exact model/generation evidence |
| UK-HB-072 | home battery compatible with SolarEdge inverter UK | G — Brand/inverter compatibility and expansion | Proposed main-guide section; never assert compatibility without exact model/generation evidence |
| UK-HB-073 | home battery compatible with Solis inverter UK | G — Brand/inverter compatibility and expansion | Proposed main-guide section; never assert compatibility without exact model/generation evidence |
| UK-HB-074 | home battery compatible with Growatt inverter UK | G — Brand/inverter compatibility and expansion | Proposed main-guide section; never assert compatibility without exact model/generation evidence |
| UK-HB-075 | home battery compatible with Sunsynk inverter UK | G — Brand/inverter compatibility and expansion | Proposed main-guide section; never assert compatibility without exact model/generation evidence |
| UK-HB-076 | home battery compatible with Fox ESS inverter UK | G — Brand/inverter compatibility and expansion | Proposed main-guide section; never assert compatibility without exact model/generation evidence |
| UK-HB-077 | home battery compatible with existing string inverter UK | G — Brand/inverter compatibility and expansion | Proposed main-guide section; never assert compatibility without exact model/generation evidence |
| UK-HB-078 | home battery compatible with microinverters UK | G — Brand/inverter compatibility and expansion | Proposed main-guide section; never assert compatibility without exact model/generation evidence |
| UK-HB-079 | home battery expansion module compatibility UK | G — Brand/inverter compatibility and expansion | Proposed main-guide section; never assert compatibility without exact model/generation evidence |
| UK-HB-080 | add extra battery to existing solar system UK | G — Brand/inverter compatibility and expansion | Proposed main-guide section; never assert compatibility without exact model/generation evidence |
| UK-HB-081 | home battery with single phase inverter UK | H — Single/three-phase systems, inverter power and charge/discharge output | Proposed main-guide section; engineering/design facts require qualified installer/manufacturer evidence |
| UK-HB-082 | home battery with three phase inverter UK | H — Single/three-phase systems, inverter power and charge/discharge output | Proposed main-guide section; engineering/design facts require qualified installer/manufacturer evidence |
| UK-HB-083 | three phase home battery storage system UK | H — Single/three-phase systems, inverter power and charge/discharge output | Proposed main-guide section; engineering/design facts require qualified installer/manufacturer evidence |
| UK-HB-084 | single phase home battery export limit UK | H — Single/three-phase systems, inverter power and charge/discharge output | Proposed main-guide section; engineering/design facts require qualified installer/manufacturer evidence |
| UK-HB-085 | home battery inverter 3.6kW UK | H — Single/three-phase systems, inverter power and charge/discharge output | Proposed main-guide section; engineering/design facts require qualified installer/manufacturer evidence |
| UK-HB-086 | home battery inverter 5kW UK | H — Single/three-phase systems, inverter power and charge/discharge output | Proposed main-guide section; engineering/design facts require qualified installer/manufacturer evidence |
| UK-HB-087 | home battery inverter 6kW UK | H — Single/three-phase systems, inverter power and charge/discharge output | Proposed main-guide section; engineering/design facts require qualified installer/manufacturer evidence |
| UK-HB-088 | home battery inverter 10kW UK | H — Single/three-phase systems, inverter power and charge/discharge output | Proposed main-guide section; engineering/design facts require qualified installer/manufacturer evidence |
| UK-HB-089 | home battery AC output power UK | H — Single/three-phase systems, inverter power and charge/discharge output | Proposed main-guide section; engineering/design facts require qualified installer/manufacturer evidence |
| UK-HB-090 | home battery maximum charge rate UK | H — Single/three-phase systems, inverter power and charge/discharge output | Proposed main-guide section; engineering/design facts require qualified installer/manufacturer evidence |
| UK-HB-091 | home battery installation in garage UK | I — Siting, mounting, dimensions, property layout and clearances | Proposed main-guide section; no DIY installation instructions |
| UK-HB-092 | home battery installation in loft UK | I — Siting, mounting, dimensions, property layout and clearances | Proposed main-guide section; no DIY installation instructions |
| UK-HB-093 | home battery installation in utility room UK | I — Siting, mounting, dimensions, property layout and clearances | Proposed main-guide section; no DIY installation instructions |
| UK-HB-094 | outdoor home battery installation clearance UK | I — Siting, mounting, dimensions, property layout and clearances | Proposed main-guide section; no DIY installation instructions |
| UK-HB-095 | home battery installation on external wall UK | I — Siting, mounting, dimensions, property layout and clearances | Proposed main-guide section; no DIY installation instructions |
| UK-HB-096 | home battery floor mounted vs wall mounted UK | I — Siting, mounting, dimensions, property layout and clearances | Proposed main-guide section; no DIY installation instructions |
| UK-HB-097 | home battery dimensions and weight UK | I — Siting, mounting, dimensions, property layout and clearances | Proposed main-guide section; no DIY installation instructions |
| UK-HB-098 | home battery installation space requirements UK | I — Siting, mounting, dimensions, property layout and clearances | Proposed main-guide section; no DIY installation instructions |
| UK-HB-099 | home battery installation near consumer unit UK | I — Siting, mounting, dimensions, property layout and clearances | Proposed main-guide section; no DIY installation instructions |
| UK-HB-100 | home battery installation in a terraced house UK | I — Siting, mounting, dimensions, property layout and clearances | Proposed main-guide section; no DIY installation instructions |
| UK-HB-101 | home battery installation cost separate from solar UK | J — Installed cost/quotes, supply-only, installer credentials and DNO/G98/G99 | Proposed main-guide section; separate installation guide only if SERP review proves distinct intent |
| UK-HB-102 | home battery installation quote UK | J — Installed cost/quotes, supply-only, installer credentials and DNO/G98/G99 | Proposed main-guide section; separate installation guide only if SERP review proves distinct intent |
| UK-HB-103 | home battery retrofit installation cost UK | J — Installed cost/quotes, supply-only, installer credentials and DNO/G98/G99 | Proposed main-guide section; separate installation guide only if SERP review proves distinct intent |
| UK-HB-104 | home battery supply only UK | J — Installed cost/quotes, supply-only, installer credentials and DNO/G98/G99 | Proposed main-guide section; separate installation guide only if SERP review proves distinct intent |
| UK-HB-105 | home battery installer MCS certified UK | J — Installed cost/quotes, supply-only, installer credentials and DNO/G98/G99 | Proposed main-guide section; separate installation guide only if SERP review proves distinct intent |
| UK-HB-106 | MCS certified home battery installer near me UK | J — Installed cost/quotes, supply-only, installer credentials and DNO/G98/G99 | Proposed main-guide section; separate installation guide only if SERP review proves distinct intent |
| UK-HB-107 | home battery installation with existing solar panels UK | J — Installed cost/quotes, supply-only, installer credentials and DNO/G98/G99 | Proposed main-guide section; separate installation guide only if SERP review proves distinct intent |
| UK-HB-108 | home battery installation without solar UK | J — Installed cost/quotes, supply-only, installer credentials and DNO/G98/G99 | Proposed main-guide section; separate installation guide only if SERP review proves distinct intent |
| UK-HB-109 | home battery installation DNO notification UK | J — Installed cost/quotes, supply-only, installer credentials and DNO/G98/G99 | Proposed main-guide section; separate installation guide only if SERP review proves distinct intent |
| UK-HB-110 | home battery G98 G99 connection requirements UK | J — Installed cost/quotes, supply-only, installer credentials and DNO/G98/G99 | Proposed main-guide section; separate installation guide only if SERP review proves distinct intent |
| UK-HB-111 | home battery VAT installation 2027 UK | K — VAT, SEG/export metering, savings/payback, maintenance, recycling and lifecycle costs | Proposed main-guide section with date-stamped official-source updates; no guaranteed savings or static tariff claims |
| UK-HB-112 | home battery Smart Export Guarantee compatibility UK | K — VAT, SEG/export metering, savings/payback, maintenance, recycling and lifecycle costs | Proposed main-guide section with date-stamped official-source updates; no guaranteed savings or static tariff claims |
| UK-HB-113 | home battery SEG export tariff setup UK | K — VAT, SEG/export metering, savings/payback, maintenance, recycling and lifecycle costs | Proposed main-guide section with date-stamped official-source updates; no guaranteed savings or static tariff claims |
| UK-HB-114 | home battery with export metering UK | K — VAT, SEG/export metering, savings/payback, maintenance, recycling and lifecycle costs | Proposed main-guide section with date-stamped official-source updates; no guaranteed savings or static tariff claims |
| UK-HB-115 | home battery electricity bill savings calculator UK | K — VAT, SEG/export metering, savings/payback, maintenance, recycling and lifecycle costs | Proposed main-guide section with date-stamped official-source updates; no guaranteed savings or static tariff claims |
| UK-HB-116 | home battery payback period calculator UK | K — VAT, SEG/export metering, savings/payback, maintenance, recycling and lifecycle costs | Proposed main-guide section with date-stamped official-source updates; no guaranteed savings or static tariff claims |
| UK-HB-117 | home battery running cost comparison UK | K — VAT, SEG/export metering, savings/payback, maintenance, recycling and lifecycle costs | Proposed main-guide section with date-stamped official-source updates; no guaranteed savings or static tariff claims |
| UK-HB-118 | home battery replacement cost UK | K — VAT, SEG/export metering, savings/payback, maintenance, recycling and lifecycle costs | Proposed main-guide section with date-stamped official-source updates; no guaranteed savings or static tariff claims |
| UK-HB-119 | home battery end of life recycling UK | K — VAT, SEG/export metering, savings/payback, maintenance, recycling and lifecycle costs | Proposed main-guide section with date-stamped official-source updates; no guaranteed savings or static tariff claims |
| UK-HB-120 | home battery maintenance requirements UK | K — VAT, SEG/export metering, savings/payback, maintenance, recycling and lifecycle costs | Proposed main-guide section with date-stamped official-source updates; no guaranteed savings or static tariff claims |
| UK-HB-121 | home battery replacement warranty claim UK | L — Replacement modules, spare parts, gateway/inverter replacement, isolators, cables, brackets and cabinets | Unresolved/separate product-service intent; do not force into buyer guide or create thin parts pages |
| UK-HB-122 | home battery expansion cost UK | L — Replacement modules, spare parts, gateway/inverter replacement, isolators, cables, brackets and cabinets | Unresolved/separate product-service intent; do not force into buyer guide or create thin parts pages |
| UK-HB-123 | home battery replacement module UK | L — Replacement modules, spare parts, gateway/inverter replacement, isolators, cables, brackets and cabinets | Unresolved/separate product-service intent; do not force into buyer guide or create thin parts pages |
| UK-HB-124 | home battery compatible spare parts UK | L — Replacement modules, spare parts, gateway/inverter replacement, isolators, cables, brackets and cabinets | Unresolved/separate product-service intent; do not force into buyer guide or create thin parts pages |
| UK-HB-125 | home battery monitoring gateway replacement UK | L — Replacement modules, spare parts, gateway/inverter replacement, isolators, cables, brackets and cabinets | Unresolved/separate product-service intent; do not force into buyer guide or create thin parts pages |
| UK-HB-126 | home battery inverter replacement options UK | L — Replacement modules, spare parts, gateway/inverter replacement, isolators, cables, brackets and cabinets | Unresolved/separate product-service intent; do not force into buyer guide or create thin parts pages |
| UK-HB-127 | home battery isolator switch requirements UK | L — Replacement modules, spare parts, gateway/inverter replacement, isolators, cables, brackets and cabinets | Unresolved/separate product-service intent; do not force into buyer guide or create thin parts pages |
| UK-HB-128 | home battery cable kit for inverter UK | L — Replacement modules, spare parts, gateway/inverter replacement, isolators, cables, brackets and cabinets | Unresolved/separate product-service intent; do not force into buyer guide or create thin parts pages |
| UK-HB-129 | home battery mounting bracket UK | L — Replacement modules, spare parts, gateway/inverter replacement, isolators, cables, brackets and cabinets | Unresolved/separate product-service intent; do not force into buyer guide or create thin parts pages |
| UK-HB-130 | home battery outdoor protective cabinet UK | L — Replacement modules, spare parts, gateway/inverter replacement, isolators, cables, brackets and cabinets | Unresolved/separate product-service intent; do not force into buyer guide or create thin parts pages |

## Important editorial and commercial boundaries
- A domestic fixed battery is an installed electrical-energy-storage system, not equivalent to a portable power station. Do not add the portable-power guide's products or assume Amazon is an appropriate primary purchase channel.
- Treat the proposed guide as informational decision support, not a promise of affiliate revenue. Full systems, inverter integration, grid connection and commissioning are normally installer-led. Do not invent ASINs, Amazon listings, product prices, savings, tariffs, ratings or payback periods.
- Product comparison can be considered only after exact UK model/generation, usable capacity, continuous/peak output, inverter topology, phase compatibility, warranty throughput/term, certifications, installer availability and manufacturer compatibility documentation are verified.
- Do not state that a battery will provide whole-house backup or work during a power cut unless the exact system includes the required backup/EPS hardware, switching arrangement and compatible circuit design. A grid-connected battery is not automatically an off-grid system.
- Never provide DIY electrical installation, isolator selection, cable sizing, consumer-unit wiring, battery enclosure construction or installation-clearance instructions. Direct readers to the exact manufacturer instructions and qualified installer.
- Do not present chemistry labels (LFP/NMC), IP ratings, fire-safety claims or cycle-life figures as a simple universal ranking. Use exact model documentation and applicable standards.
- Phrase 121–130 includes model-dependent replacement modules, gateways, inverter parts and electrical accessories. Keep separate until exact product families, compatibility and safe supply channels are known; do not turn generic search phrases into product recommendations.

## UK regulatory/source checks for future drafting
1. **DNO registration and grid connection:** GOV.UK guidance for England, Scotland and Wales says the installer determines whether the connection is connect-and-notify (G98) or apply-to-connect (G99; G100 where export limitation applies), and the owner should ensure the DNO notification/approval is complete. The process is not a universal homeowner DIY checklist; check the local network and current ENA process for the specific design. Northern Ireland is not included in that GOV.UK page and needs separate regional verification. [GOV.UK energy-device registration](https://www.gov.uk/government/publications/register-energy-devices-in-homes-or-small-businesses-guidance-for-device-owners-and-installation-contractors/register-energy-devices-in-homes-or-small-businesses-guidance-for-device-owners-and-installation-contractors)
2. **Installer competence / MCS:** Energy Saving Trust's current installer guidance says energy-storage installers should be MCS-certified for the renewables system working alongside the battery, belong to a Trading Standards Institute-accredited consumer code covering storage, and follow manufacturer training/guidelines and relevant IET code. Do not simplify this into an unsupported blanket claim that every battery-only installation must have the same MCS status. [Energy Saving Trust](https://energysavingtrust.org.uk/service/choosing-the-right-installer)
3. **Battery installation standard and siting:** MCS MIS 3012:2025 includes requirements for battery enclosure/IP protection, safe component location, ventilation, fire/escape routes, structural support, access and commissioning. It is a technical installer standard, not DIY guidance. Cite and explain only after the relevant current standard and exact clauses are checked. [MCS MIS 3012:2025](https://mcscertified.com/wp-content/uploads/2025/01/MIS-3012-2025-V1.0.pdf)
4. **Fire risk:** DESNZ's community-batteries call for evidence notes inherent fire risk in domestic battery storage and references PAS 63100:2024 for fire protection of battery energy storage systems in dwellings. Do not sensationalise or imply risk-free operation. [GOV.UK evidence paper](https://www.gov.uk/government/calls-for-evidence/assessing-the-case-for-community-batteries/assessing-the-case-for-community-batteries-call-for-evidence-accessible-webpage)
5. **SEG/export:** GOV.UK says a storage device able to import and export may be used to benefit from SEG, but the prospective SEG supplier should advise; eligibility, metering and tariff terms apply and suppliers set tariff terms. Do not imply every battery automatically earns export payments. [GOV.UK SEG guidance](https://www.gov.uk/government/publications/smart-export-guarantee-seg-earn-money-for-exporting-the-renewable-electricity-you-have-generated)
6. **VAT:** HMRC VAT Notice 708/6 states qualifying residential electrical storage battery installations are temporarily zero-rated through 31 March 2027, with the rate reverting to 5% from 1 April 2027 under current rules. Confirm the exact installation/supply facts and recheck immediately before publication; do not state that retail battery-only purchases automatically qualify. [HMRC VAT Notice 708/6](https://www.gov.uk/guidance/vat-on-energy-saving-materials-and-heating-equipment-notice-7086)

## Open evidence tasks before page drafting
- Query-level UK SERP review for the proposed primary guide and for installation/installer intent; decide whether any separate page is justified.
- Define intended reader and scope: retrofit to existing PV, standalone grid-charged battery, battery bundled with new PV, or all three with clear separation.
- Verify representative UK battery/inverter models only from manufacturer documentation; build compatibility matrix by exact model/generation and supported topology.
- Verify all financial/tariff assumptions against current supplier terms and official guidance; if calculator is later built, disclose assumptions and avoid promised savings.
- Verify NI-specific grid connection/building control and VAT position separately before describing the guide as UK-wide.
- Review consumer-code/MCS wording against current guidance and exact system scope.

## Status and non-actions
- This is a phrase-routing proposal only, not page copy, product research, catalogue insertion, verified coverage, QA or owner approval.
- No phrase coverage/status register was edited. Do not count any of these 130 phrases as content-integrated or covered.
- No catalogue, guide page, product record, slug, affiliate link, image, template, publication status or production output was changed.
- No build, runtime QA, preview, Cloudflare, DNS, Search Console, deployment, merge, PR, `main` or research-branch write occurred.
- Main guide and any future companion page remain proposals requiring query-level SERP, technical evidence and owner approval.
