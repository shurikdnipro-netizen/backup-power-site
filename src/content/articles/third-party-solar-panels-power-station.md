---
title: "Can You Use Third-Party Solar Panels With a Jackery, EcoFlow, Anker or Bluetti Power Station?"
slug: third-party-solar-panels-power-station
target_keyword: can i use third party solar panels with jackery
secondary_keywords: [third party solar panels ecoflow, mc4 to xt60 adapter, mc4 to dc8020 adapter, any solar panel with power station, solar panel voltage for power station]
meta_description: "Yes: most power stations charge from other brands' panels if the voltage stays under the input limit and you use the right adapter (MC4 to DC8020 for Jackery, MC4 to XT60 for EcoFlow and Anker). Limits by model."
page_type: informational (accessory, solar)
affiliate_links: [jackery-explorer-1000-v2, ecoflow-delta-3-plus, anker-solix-c1000-gen2, bluetti-elite-200-v2]
hub: sizing
order: 17
last_checked: 2026-12-15
---

# Can You Use Third-Party Solar Panels With Your Power Station?

**Short answer:** yes, in most cases. A power station charges from any solar panel if three numbers fit: the panel's **open-circuit voltage (Voc)** stays under the station's maximum input voltage, the **current** stays within its limit, and the **watts** don't exceed its solar maximum. Then you only need the right cable: **MC4 to DC8020** for current Jackery models and **MC4 to XT60** for EcoFlow (and most Anker SOLIX models). Jackery says it doesn't guarantee third-party panels, so check the numbers below before you connect ([Jackery](https://www.jackery.com/blogs/jackery-faqs/can-third-party-solar-panels-be-used-with-jackery-power-stations)).

**Check your exact combo:** use the [solar panel compatibility calculator](/solar-panel-compatibility-calculator/). Pick your station and panel (or type in your panel's label specs) and it checks voltage, current and the adapter you need.

## Solar input limits by model

| Power station | Solar connector | Voltage range | Max current | Max solar watts |
| --- | --- | --- | --- | --- |
| {{aff:jackery-explorer-1000-v2}} | 2 × DC8020 (8 mm) | 12–60 V | 8 A (12–16 V), 10.5 A (16–60 V) | 400 W |
| Jackery Explorer 2000 v2 | DC8020 | — | — | 400 W |
| {{aff:ecoflow-delta-3-plus}} | 2 × XT60 | 11–60 V | — | 500 W |
| {{aff:anker-solix-c1000-gen2}} | XT60-type (check manual) | 11–28 V / 29–60 V | 8.2 A / 14.5 A | 600 W |
| Bluetti AC180 | — | 12–60 V | 10 A | 500 W |
| {{aff:bluetti-elite-200-v2}} | — | 12–60 V | — | 1,000 W |

Sources: [Jackery](https://www.jackery.com/products/jackery-explorer-1000-v2), [StorageReview (EcoFlow)](https://www.storagereview.com/review/ecoflow-delta-3-plus-review), [Anker SOLIX](https://www.ankersolix.com/c1000-gen2), [StorageReview (Bluetti AC180)](https://www.storagereview.com/review/bluetti-ac180-portable-power-station-review), our [Elite 200 V2 review](/bluetti-elite-200-v2-review/). A dash means we didn't find a reliable published figure; check your manual. Older Jackery models (240, 300, 500, 880, 1000 original) use the smaller **DC7909** plug instead of DC8020.

## How to check a panel in 3 steps

1. **Voltage.** Find the panel's **Voc** on its label. For panels in **series**, add the Voc values; in **parallel**, the voltage stays the same. The total must stay under the station's maximum (60 V for all the models above).
2. **Leave a cold-weather margin.** A panel's voltage rises when it's cold. As a rule of thumb, keep the array's Voc **10–15% under** the limit, so about **52 V or less** on a 60 V input.
3. **Current and watts.** Panels in parallel add their current. Extra watts beyond the station's maximum won't hurt it (the charger limits itself), but they won't charge it faster either.

**Example:** two 200 W panels with a Voc of about 24 V each. In series they give about 48 V, which works on a 60 V input with margin. Three in series (about 72 V) would exceed it, so connect them in parallel instead, if the current stays within the limit.

## Which adapter do you need?

| Your station | Your panel's plug | Cable |
| --- | --- | --- |
| Jackery v2 / Plus (DC8020) | MC4 | MC4 to DC8020 adapter cable |
| EcoFlow DELTA / RIVER (XT60) | MC4 | MC4 to XT60 (EcoFlow's [Solar to XT60 cable](https://www.adorama.com/ecoflow-solar-xt60-charging-cable-delta-river/p/ecefmc4xt60c) is about $25) |
| Anker SOLIX C1000 Gen 2 | MC4 | MC4 to XT60 (confirm the port in your manual) |
| Any station | Jackery SolarSaga (DC8020) | DC8020 to MC4 or the station's own adapter |

Check **polarity**: on DC8020 and DC7909 plugs, the inner wall is positive and the outer wall is negative, per Jackery. A reversed cable won't charge and can damage the input.

## Is it worth buying third-party panels?

Often, yes. Rigid 100–200 W panels from solar suppliers usually cost less per watt than folding panels from power station brands. The trade-off: brand panels fold, plug in without adapters and are covered by the same support. For a station that lives at home, a pair of rigid panels on a stand is usually the cheaper route. See [how many solar panels you need](/how-many-solar-panels-to-charge-a-power-station/).

## Does it void the warranty?

Jackery says it doesn't guarantee compatibility with third-party products. A panel within the published voltage, current and wattage limits is normal use, but damage from overvoltage is unlikely to be covered. Read your warranty terms before connecting.

## FAQ

**Can I use EcoFlow panels with a Jackery?**
Yes, with an XT60-to-DC8020 or MC4-to-DC8020 adapter, as long as voltage stays under 60 V.

**Can I connect more panels than the station's watt limit?**
Yes, the charger only draws its maximum. It's a way to charge faster in weak sun, but stay under the voltage limit.

**Do I need a charge controller?**
No. Power stations have a built-in MPPT charge controller.

## Sources

- [Jackery: can third-party solar panels be used?](https://www.jackery.com/blogs/jackery-faqs/can-third-party-solar-panels-be-used-with-jackery-power-stations)
- [Jackery: Explorer 1000 v2 specs](https://www.jackery.com/products/jackery-explorer-1000-v2)
- [StorageReview: EcoFlow DELTA 3 Plus review](https://www.storagereview.com/review/ecoflow-delta-3-plus-review)
- [Anker SOLIX: C1000 Gen 2 specs](https://www.ankersolix.com/c1000-gen2)
- [StorageReview: Bluetti AC180 review](https://www.storagereview.com/review/bluetti-ac180-portable-power-station-review)
- [Adorama: EcoFlow Solar to XT60 cable](https://www.adorama.com/ecoflow-solar-xt60-charging-cable-delta-river/p/ecefmc4xt60c)
- [iTechGuides: EcoFlow solar compatibility checks](https://www.itechguides.com/ecoflow-solar-charging-check-compatibility-before-connecting/)
