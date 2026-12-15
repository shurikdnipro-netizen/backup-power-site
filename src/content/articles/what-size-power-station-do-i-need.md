---
title: "What Size Power Station or Solar Generator Do I Need? (Simple Math + Calculator)"
slug: what-size-power-station-do-i-need
target_keyword: what size power station do i need
secondary_keywords: [what size solar generator do i need, power station size calculator, how many watt hours do i need, what size battery backup do i need for my house]
meta_description: "What size power station or solar generator do you need? Add up watts × hours, divide by 0.85. Worked examples for 1, 2 and 4 kWh units, plus a calculator."
page_type: pillar + calculator
affiliate_links: [ecoflow-delta-3-plus, anker-solix-c1000-gen2, jackery-explorer-2000-v2, ecoflow-delta-pro-3]
hub: sizing
order: 1
last_checked: 2026-12-15
---

# What Size Power Station or Solar Generator Do I Need?

**Short answer:** add up the watt-hours (Wh) your devices use during an outage, then divide by 0.85. That last step covers the energy a power station loses converting battery power to household AC. Most households that want to keep a fridge, internet and lights running for a day need about **2,000 Wh**. A CPAP and phones for one night fit in **1,000 Wh**. Running a well pump or anything on 240 V needs a **4,000 Wh+ unit with a 240 V outlet**.

The same math works for anything sold as a **solar generator** or **battery generator**: they are power stations under another name.

Prefer a full-page tool with model picks and a spec table? Use the [power station calculator](/power-station-calculator/).

> **[CALCULATOR EMBED]** Interactive version: pick your devices, hours and outage length, and the calculator recommends a capacity and output. (Build spec at the end of this article.)

## The two numbers that matter

Every power station has two ratings, and you need both to be big enough.

| Rating | Unit | What it means | Question it answers |
| --- | --- | --- | --- |
| Capacity | Watt-hours (Wh) | How much energy the battery holds | *How long* will my stuff run? |
| Output | Watts (W) | How much power it can deliver at once | *Can* it run my stuff at all? |
| Surge | Watts (W) | Short burst for motors starting up | Will my fridge or pump start? |

A 1,024 Wh unit with 1,800 W output can run a 900 W microwave, but only for about an hour. A 4,000 Wh unit with only 1,000 W output will run a fridge for days but can't start a space heater.

## Step 1: List what you actually need during an outage

Be honest here. Outages in the U.S. averaged about **11 hours per customer in 2024**, and 9 of those hours came from major events like hurricanes ([EIA](https://www.eia.gov/todayinenergy/detail.php?id=66744)). You're planning for the bad day, but you don't need to run the whole house.

Typical essentials and how much they use:

| Device | Running watts (typical) | Hours per day in an outage | Wh per day |
| --- | --- | --- | --- |
| Refrigerator (newer, Energy Star) | ~60–80 W average (cycles on and off) | 24 | 1,500–2,000 |
| Refrigerator (older) | ~167 W average | 24 | ~4,000 |
| Wi-Fi router + modem | 15–25 W | 24 | 360–600 |
| LED lights (4 bulbs) | 40 W | 6 | 240 |
| Phone charging (4 phones) | 10–20 W each | 2 | 80–160 |
| Laptop | 50–60 W | 6 | 300–360 |
| CPAP (no humidifier) | varies, see note | 8 | measure it |
| Sump pump (1/3 hp) | 600–800 W running | depends on rain | see our sump pump guide |

Refrigerator average from [EnergySage](https://www.energysage.com/electricity/house-watts/how-many-watts-does-a-refrigerator-use); sump pump range from [Bluetti](https://www.bluettipower.com/blogs/knowledge/how-many-watts-does-a-sump-pump-use). The most accurate number for *your* fridge is on its yellow EnergyGuide label: divide the yearly kWh by 365.

> **Tip:** a $20 plug-in watt meter tells you exactly what each device uses. Measure for 24 hours before you buy anything.

## Step 2: Add it up and divide by 0.85

A power station can't deliver 100% of its rated capacity through its AC outlets. Independent tests show how much you really get:

- Jackery Explorer 2000 v2: **84%** usable on AC ([OutdoorGearLab](https://www.outdoorgearlab.com/reviews/camping-and-hiking/power-station/jackery-explorer-2000-v2))
- Anker SOLIX C1000 Gen 2: about **83%** at a steady 250 W load ([Notebookcheck](https://www.notebookcheck.net/Lighter-stronger-and-faster-but-Anker-Solix-C1000-Gen-2-power-station-review.1190194.0.html))
- EcoFlow DELTA Pro 3: **93%** ([OutdoorGearLab](https://www.outdoorgearlab.com/reviews/camping-and-hiking/power-station/ecoflow-delta-pro-3))

So use 0.85 as a safe planning factor:

**Capacity you need (Wh) = daily Wh of your devices × days of backup ÷ 0.85**

## Step 3: Check output and surge

Add the running watts of everything that could be on *at the same time*. Your power station's continuous output must be higher than that. For anything with a motor (fridge, freezer, pump), check that the surge rating covers the startup spike, which can be 2–3 times the running watts.

## Worked examples

### Example A: "Keep the fridge cold and the Wi-Fi on" (one day)

- Newer fridge: 1,800 Wh
- Router + modem: 480 Wh
- Phones and lights: 300 Wh
- **Total: 2,580 Wh ÷ 0.85 ≈ 3,000 Wh**

A 2,000 Wh unit gets you through most of a day; a 3,000–4,000 Wh unit (or a 2 kWh unit plus solar) covers a full 24 hours.

### Example B: "CPAP and phones overnight"

- CPAP: worst case is its power supply rating. The ResMed AirSense 11 ships with a 65 W supply ([The CPAP Shop](https://www.thecpapshop.com/blog/the-airsense-11-power-guide/)), so 65 W × 8 h = 520 Wh. Real use without the heated humidifier is usually much lower.
- Phones: 100 Wh
- **Total: 620 Wh ÷ 0.85 ≈ 730 Wh** → a 1,000 Wh unit with margin.

### Example C: "Well pump, fridge and furnace fan for 2–3 days"

This needs 240 V output for most well pumps and well over 10 kWh of energy. Look at a 4 kWh expandable unit with a 240 V outlet (like the EcoFlow DELTA Pro 3) plus extra batteries, or at a standby generator. See our [whole-home backup cost guide](/whole-home-battery-backup-cost/).

## Quick sizing table

| Capacity class | Usable on AC (≈85%) | Good for | Example models |
| --- | --- | --- | --- |
| ~1,000 Wh | ~870 Wh | CPAP overnight; router + phones for a day; fridge for ~5–14 h | {{aff:anker-solix-c1000-gen2}}, {{aff:ecoflow-delta-3-plus}} |
| ~2,000 Wh | ~1,700 Wh | Fridge + internet for most of a day | {{aff:jackery-explorer-2000-v2}} |
| ~4,000 Wh | ~3,500 Wh | Fridge, internet, lights for 1–2 days; some 240 V loads | {{aff:ecoflow-delta-pro-3}}, {{aff:anker-solix-f3800}} |
| 10 kWh+ | — | Multi-day or whole-home backup | Expandable systems, home batteries |

Specs and prices for each model are in our [best power station for home backup](/best-power-station-for-home-backup/) guide.

> **[YOUR EXPERIENCE BOX]** *Optional, only if true:* "During rolling blackouts in Ukraine, our household ran on a ___ Wh station for ___ hours a day. What we learned about sizing: ___." Real experience is what makes this page better than an AI summary. Never invent it.

## Common sizing mistakes

1. **Using rated capacity instead of usable capacity.** Plan on 85%.
2. **Forgetting surge.** A fridge can stall a small inverter on startup.
3. **Ignoring recharge.** In a multi-day outage, solar input (W) matters as much as capacity. 400–500 W of panels can put back roughly 1.3–1.9 kWh on a sunny day (about 4–5 hours of full sun, minus losses).
4. **Buying for the whole house.** Most people need essentials only. Whole-home backup costs 10× more.
5. **Plugging into a wall outlet to "backfeed" the house.** Never do this. It can kill utility workers. See [how to connect a power station to your house safely](/connect-power-station-to-house/).

## FAQ

**Is 1,000 Wh enough to run a refrigerator?**
For about 5–14 hours depending on the fridge. See [how long a power station runs a fridge](/how-long-will-a-power-station-run-a-refrigerator/).

**What size power station runs a whole house?**
None of the portable ones alone. A typical U.S. home uses far more than 10 kWh a day. Expandable systems and home batteries start around 13.5 kWh.

**Do I need 240 V?**
Only for well pumps, central AC, electric dryers and some other large appliances. Most essentials run on standard 120 V.

## Sources

- [EIA: U.S. electricity customers averaged about 11 hours of outages in 2024](https://www.eia.gov/todayinenergy/detail.php?id=66744)
- [EnergySage: refrigerator power use](https://www.energysage.com/electricity/house-watts/how-many-watts-does-a-refrigerator-use)
- [Bluetti: sump pump running and starting watts](https://www.bluettipower.com/blogs/knowledge/how-many-watts-does-a-sump-pump-use)
- [OutdoorGearLab: Jackery Explorer 2000 v2 test](https://www.outdoorgearlab.com/reviews/camping-and-hiking/power-station/jackery-explorer-2000-v2)
- [OutdoorGearLab: EcoFlow DELTA Pro 3 test](https://www.outdoorgearlab.com/reviews/camping-and-hiking/power-station/ecoflow-delta-pro-3)
- [Notebookcheck: Anker SOLIX C1000 Gen 2 review](https://www.notebookcheck.net/Lighter-stronger-and-faster-but-Anker-Solix-C1000-Gen-2-power-station-review.1190194.0.html)
- [The CPAP Shop: AirSense 11 power guide](https://www.thecpapshop.com/blog/the-airsense-11-power-guide/)

