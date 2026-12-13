---
title: "Can a Power Station Run a Gas Furnace During a Power Outage? (Watts, Runtime, Safe Hookup)"
slug: can-a-power-station-run-a-furnace
target_keyword: can a power station run a furnace
secondary_keywords: [power station for gas furnace, how many watts does a gas furnace use, battery backup for furnace, furnace transfer switch]
meta_description: "Yes: a gas furnace's blower and controls typically draw 300–1,000 W while running. A 2 kWh power station keeps one going for about 8 hours of cold weather. Here's how to hook it up safely."
page_type: informational + product (safety-critical)
affiliate_links: [ecoflow-delta-pro-3, jackery-explorer-2000-v2, anker-solix-f3800-plus]
hub: home-backup
order: 11
last_checked: 2026-12-13
---

# Can a Power Station Run a Gas Furnace?

**Short answer:** yes. A gas furnace burns gas for heat, but it **needs electricity** for the blower, the inducer fan, the igniter and the control board. Together these typically draw **300–1,000 W** while running ([Jackery](https://www.jackery.com/blogs/knowledge/how-many-watts-does-a-furnace-use)). Because the furnace cycles on and off, a **2 kWh** power station can keep a typical furnace running for roughly **8 hours**, and a **4 kWh** station for most of a day. The hard part isn't the watts: it's **connecting it safely**, because most furnaces are hardwired.

> **Safety:** gas appliances, wiring and carbon monoxide are not DIY territory. Have a licensed electrician (and, if needed, an HVAC technician) set up the connection. Keep a battery-powered CO detector on every floor ([CDC](https://www.cdc.gov/winter-weather/safety/stay-safe-during-after-a-winter-storm-safety.html)).

## What uses power in a gas furnace?

| Part | What it does | Power |
| --- | --- | --- |
| Blower motor | Pushes warm air through ducts | Largest load: roughly 400–800 W on older fixed-speed (PSC) motors; less on variable-speed (ECM) motors |
| Inducer (draft) fan | Vents exhaust gases | Small |
| Hot-surface igniter | Lights the burner | Short burst at each start |
| Control board, thermostat | Controls everything | A few watts |
| **Whole furnace, running** | | **~300–1,000 W** |

Your furnace's **rating plate** (inside the access panel) lists volts and amps; volts × amps gives the maximum. A watt meter or a clamp meter tells you what it really draws. Motors draw extra for a moment when starting, so leave headroom.

**Not covered here:** electric furnaces and heat pumps draw 5,000–20,000 W+ on 240 V. No portable power station runs those for long; look at [whole-home battery backup](/whole-home-battery-backup-cost/) or a standby generator.

## Runtime table

A furnace doesn't run nonstop. EcoFlow's example assumes a 500 W furnace running 40% of the time, about **200 W on average**. In bitter cold it may run 60–80% of the time.

| Power station (usable on AC) | 200 W average (mild cold) | 300 W average (cold) | 400 W average (very cold) |
| --- | --- | --- | --- |
| 1 kWh class (~870 Wh) | ~4 h | ~3 h | ~2 h |
| 2 kWh class (~1,710 Wh) | ~8.5 h | ~5.7 h | ~4.3 h |
| 4 kWh class (~3,790 Wh) | ~19 h | ~12.6 h | ~9.5 h |
| 4 kWh + 4 kWh extra battery | ~38 h | ~25 h | ~19 h |

Illustrative math: hours = usable Wh ÷ average watts. Usable capacity from lab tests of the [Anker C1000 Gen 2](/anker-solix-c1000-gen-2-review/), [Jackery 2000 v2](/jackery-explorer-2000-v2-review/) and [EcoFlow DELTA Pro 3](/ecoflow-delta-pro-3-review/). Remember you'll likely also want the fridge, lights and Wi-Fi: add them with the [sizing calculator](/what-size-power-station-do-i-need/).

## How to connect a power station to a furnace

Most furnaces are **hardwired** to a dedicated circuit with a service switch, so there's no plug to move to the power station. The safe options:

1. **Transfer switch (best).** An electrician installs a manual transfer switch for the furnace circuit (and usually a few other essentials). You plug the power station into an inlet and flip the switch. This is the setup we recommend; see [how to connect a power station to your house](/connect-power-station-to-house/).
2. **Home panel or smart panel.** Systems like EcoFlow's Smart Home Panel 2 or Anker's home power panel let large stations power selected circuits automatically.
3. **Furnace-specific transfer switch or cord-and-inlet kit.** Some electricians convert the furnace circuit so it can be switched to a portable source. Whether this is allowed depends on your local code; let the electrician decide.

**Never** "backfeed" through a dryer outlet or use a double-male ("suicide") cord. It can energize the utility line and kill line workers.

**One technical gotcha:** some furnace control boards need correct polarity and grounding to sense the flame. If a furnace runs on the grid but locks out on backup power, ask your electrician or HVAC tech to check the neutral-ground arrangement. Use a pure sine wave source; all the stations we recommend output pure sine wave.

## Which power station for a furnace?

| Need | Our pick | Why |
| --- | --- | --- |
| Furnace + essentials overnight | {{aff:ecoflow-delta-pro-3}} | ~3,790 Wh usable, 240 V, transfer-switch ready, expandable |
| Furnace for an evening + fridge, portable | {{aff:jackery-explorer-2000-v2}} | ~1,710 Wh usable, 2,200 W, 39 lb |
| Big house, furnace + well pump at the same time | {{aff:anker-solix-f3800-plus}} | 6,000 W, 120 V and 240 V simultaneously |

Compare the two big ones in [Anker F3800 Plus vs EcoFlow DELTA Pro 3](/anker-solix-f3800-plus-vs-ecoflow-delta-pro-3/).

## Stretch your heat

- Lower the thermostat to 62–65°F at night and close off unused rooms.
- Stuff towels under doors and close curtains at night ([CDC](https://www.cdc.gov/winter-weather/safety/stay-safe-during-after-a-winter-storm-safety.html)).
- Recharge the station whenever the grid comes back between rolling outages.
- Follow our [winter storm power outage checklist](/winter-storm-power-outage-checklist/).

## FAQ

**Can I run my furnace from a power station without an electrician?**
Only if your furnace already plugs into a regular outlet, which is uncommon. Hardwired furnaces need a transfer switch or inlet installed to code.

**Will a power station damage my furnace's control board?**
Not if it outputs a pure sine wave and is correctly connected. Cheap modified-sine inverters can cause problems.

**Can I use a space heater on a power station instead?**
A 1,500 W space heater drains a 2 kWh station in about an hour. A gas furnace's electrical parts use far less, so running the furnace is much more efficient.

## Sources

- [Jackery: how many watts does a furnace use](https://www.jackery.com/blogs/knowledge/how-many-watts-does-a-furnace-use)
- [EcoFlow: how many watts does a gas furnace use](https://www.ecoflow.com/us/blog/how-many-watts-does-a-gas-furnace-use)
- [CDC: stay safe during and after a winter storm](https://www.cdc.gov/winter-weather/safety/stay-safe-during-after-a-winter-storm-safety.html)
- [OutdoorGearLab: EcoFlow DELTA Pro 3](https://www.outdoorgearlab.com/reviews/camping-and-hiking/power-station/ecoflow-delta-pro-3)
