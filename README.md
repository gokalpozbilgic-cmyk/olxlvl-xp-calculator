# XP Service Calculator

A focused Growtopia leveling utility for service teams and customers. Enter a current level, the XP already earned inside that level, and a target level. The app calculates the exact XP gap and uses an exhaustive bounded search to return exactly two pack combinations: **Fastest** and **Cheapest**.

The calculation is local-only at runtime: it has no database, accounts, authentication, scraping, or dependency on another calculator. The website opens directly to the calculator for every visitor.

## Service pack configuration

Edit [`config/packs.ts`](config/packs.ts) to change the Small, Huge, or Prime pack XP, duration, and final price in World Locks. UI and optimization logic consume that single source of truth. Food is included; no additional fees are calculated.

Current configuration:

| Pack | XP | Time | Final price |
| --- | ---: | ---: | ---: |
| Small | 125,000 | 5m | 800 WL |
| Huge | 1,100,000 | 30m | 3,500 WL |
| Prime | 2,000,000 | 30m | 8,000 WL |

## XP progression and validation

The primary behavioral reference is the public calculator at [BUYLVL](https://buylvl.com/). On 2026-08-25, all 124 adjacent transitions from Level 1→2 through Level 124→125 were checked through its visible UI. Every observed transition matched:

```text
XP to next level = 50 × (current level² + 2)
```

Those adjacent checks sum to the required Level 1→125 checksum of exactly **32,174,900 XP**. A further 29 low-, mid-, high-, cross-range, and Current-XP cases were recorded in [`data/xpReferenceCases.ts`](data/xpReferenceCases.ts) and run as regression tests. In total, 153 public calculator outputs were checked.

The reference behavior confirms that **Current XP means XP already accumulated within the current level**. It subtracts one-for-one from the remaining range total. The progression and cumulative table live in [`data/xpTable.ts`](data/xpTable.ts); calculation and validation live in [`lib/xp.ts`](lib/xp.ts).

Public calculators disagree. [Dalhtopia's calculator](https://dalh.online/level-calculator) reports a different low-level progression and only covers through Level 119 (for example, it states 4,200 XP for Level 10→11, while BUYLVL returns 5,100). This project follows BUYLVL because it reproduces every checked adjacent/range behavior and the fixed 32,174,900 checksum. The checksum is also independently echoed in this [Growtopia community calculation](https://www.reddit.com/r/growtopia/comments/oaww85/how_many_wls_needed_to_go_from_lvl_1_to_125/).

## Currency

All prices are stored and calculated as whole World Locks:

```text
100 WL = 1 DL
100 DL = 1 BGL
10,000 WL = 1 BGL
```

Formatting logic is in [`lib/currency.ts`](lib/currency.ts). Zero-value denominations are omitted.

## Currency images

The expected asset paths are:

```text
public/currency/wl.png
public/currency/dl.png
public/currency/bgl.png
```

The files at these paths are transparent, edge-cropped versions of the supplied World Lock, Diamond Lock, and Blue Gem Lock screenshots. Surrounding background is removed only when connected to an outer edge, preserving the artwork's internal white highlights. The UI renders the local files directly and replaces any failed image with a compact WL/DL/BGL text badge, so broken-image icons are never shown.

## World

Growtopia Service World: **OLXLVL**

The world name is centralized in [`config/site.ts`](config/site.ts). The top world panel and copied service results both read from that setting.

The small custom image badge above the world information is configured as:

```text
public/world/world-icon.png
```

Replace that one file to update the badge without changing code. A square PNG around **96×96** or **192×192** is recommended for crisp high-density displays. The compact square uses `object-fit: contain`, so the image remains independent from the `OLXLVL` world name and is never stretched. If the file is unavailable, the interface shows a quiet patterned tile with a minimal image mark instead of a broken image.

## Development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Quality checks:

```bash
npm test
npm run lint
npm run build
npm run build:vercel
```

## Production and Vercel

The project uses Next.js App Router, React, TypeScript, and Tailwind CSS. `vercel.json` selects the standard Next.js production build for Vercel:

```bash
npm install -g vercel
vercel
vercel --prod
```

No environment variables or authentication configuration are required.
