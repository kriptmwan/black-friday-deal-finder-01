[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/kriptmwan/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/kriptmwan/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Salehound — Black Friday 2026 Deal Finder

A static deal-finder site for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01): 36 real Black Friday / Cyber Monday 2026 deals, each checked live on 27 Nov 2026, with its store, store link, sale price, usual price, discount and check time — plus an honest verdict on every price.

## What it does

- **Top-5 hero strip** — the day's sharpest cuts (all NEW LOWs) up front.
- **Same product, different stores** — AirPods Pro 3 at Amazon vs Walmart vs Target, and the Switch 2 bundle at Walmart vs Target, compared side by side so you buy the cheapest.
- **Search + filters + sort** — search by product, filter by category, store and discount (40/50/60%+), sort by discount %, dollars saved, lowest price or best verdict.
- **Honest verdicts** — NEW LOW (lowest price tracked), STRONG DEAL (25%+ off a real usual price), ROUTINE (small cut, said plainly), INFLATED (fake discount — none in today's list, and the site says so).
- **Deal detail pages** (`#/deal/<id>`) — both prices, the verdict with its reason, the evidence, the source and the check time.
- **Phone layout** — single-column cards under 560px; a phone-size screenshot is included.

## The deals

36 deals across Audio, Laptops, Phones, Storage, TVs, Gaming, Vacuums, Home & Kitchen, Toys, Wearables, Tablets, Smart Home, PC Parts and Hobby, from Amazon, Best Buy, Walmart, Target and Newegg. Every price was read on 27 Nov 2026 from a deals roundup that names the store (Benzinga via TradingView, Black Friday Deals Diary, USA Today, Target/Walmart Black Friday roundups via ShoppersShop, BuyVia). Store links go to each store's own search for that exact product. Prices move all day on Black Friday — the site says to confirm at checkout.

## Run it

```sh
node serve.ts        # http://localhost:8080
```

No build step, no network loads: everything under `app/` is a local file.

## Hand-in

`main.ts` (Node 22 stdlib) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` via `vendor/makefun-frontend.ts` (the kit's copy, unchanged):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
