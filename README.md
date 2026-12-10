# Solana Long Tail — Daily Market Recap Generator

A static web tool that builds each day's Solana market recap from live
CoinGecko data — biggest movers, volume shifts, and notable new pools —
as a designed poster image plus a short shareable summary.

Built for the **Long Tail × CoinGecko hackathon, Analytics track**
(Superteam Earn). Concept B, chosen by the team: a daily recap generator
(the tool itself + sample recaps is the submission).

## What it does

- **Daily recap poster** — SOL price + 24h change, one-line headline,
  top movers, notable new DEX pools. Exportable as a wide (760px) or
  square (640px) PNG at 2× resolution, ready to post.
- **Biggest movers** — top 5 gainers / losers in the Solana ecosystem
  (24h), with a bar chart.
- **Notable new pools** — newest Solana DEX pools ranked by 24h volume,
  with price, volume, liquidity, transactions, and age.
- **Copy Markdown summary** — one click copies a ready-to-post recap.

## How CoinGecko API is used

All market data comes from the CoinGecko API — it is the core of the
product, not a decoration:

| Data | Endpoint |
|---|---|
| Solana ecosystem movers (24h change, volume, market cap) | `GET /coins/markets?category=solana-ecosystem` |
| SOL price + 24h change | `GET /simple/price?ids=solana` |
| New Solana DEX pools | `GET /onchain/networks/solana/new_pools` |
| Trending pools (fallback) | `GET /onchain/networks/solana/trending_pools` |

Stablecoins are filtered out of the movers list (they top the category
by market cap and would swamp it with ~0% changes).

**Two API modes.** With a Pro Analyst key in `VITE_COINGECKO_API_KEY`
(the key starts with `CG-`), the app calls the Pro API
`https://pro-api.coingecko.com/api/v3` with the `x-cg-pro-api-key`
header (500 RPM) and all four endpoints above return live data.
Without a key it calls the public demo API
`https://api.coingecko.com/api/v3` (10–30 calls/min): SOL price and
the movers list are live, but the two onchain pool endpoints return
401 without a key (verified 2026-12-10), so the pool section shows
an honest "needs an API key" note instead of data — it never sinks
the rest of the recap, and the sample posters below show the full
pool section as generated with a key. The 12-minute cache and the
labelled demo fallback keep the page usable either way, and the
footer of the page always shows which mode is active.

**New-pool quality bar.** The freshest pools are minutes old and mostly
micro (when checked live on 2026-12-07, six pools passed a $1,000 bar and
all were ~$1K-volume pump.fun tokens — noise, not signal), so a new pool
only counts as "notable" with 24h volume ≥ $10,000 or liquidity ≥
$50,000; trending pools top the list up to 6. The section
footnote on the page says exactly this.

## How Solana is used

Every number on the page is Solana data: SOL price, Solana-ecosystem
tokens, and Solana-network DEX pools (Raydium, Orca, Meteora, …).
No wallet connection or transaction is involved — this is a read-only
data story about Solana.

## Caching & robustness

The public CoinGecko API is rate-limited, so the app never hammers it:

- Responses are cached in `localStorage` for **12 minutes** (stored as
  data + `fetchedAt` timestamp + `source` flag: `live` / `cache` / `demo`).
- The **source badge** at the top of the page always shows the current
  state: `LIVE`, `CACHED · N min old`, or `DEMO SAMPLE`.
- A **Refresh now** button forces a fresh fetch.
- If the API is unreachable or rate-limited, the app falls back to a
  labelled sample day (bull / flat / dip) instead of a blank page.
  Sample data is clearly marked and never presented as live prices.
- Poster export uses `html-to-image` with `pixelRatio: 2`, waits for
  `document.fonts.ready`, and only uses inline SVG + system fonts (no
  external fonts or cross-origin images), so exports are pixel-clean.

## Sample recaps

Pre-generated posters live in `public/samples/` (also served on the demo
site under `/samples/`):

![Live recap, 2026-12-07, wide](public/samples/solana-recap-2026-12-07-wide.png)
*Live data pulled 2026-12-07 via the Pro API (SOL $62.07, +5.9% 24h; RAY top mover +14.5%; 龙井 / SOL tops new-pool volume at $51.5K), wide 760px.*

![Live recap, 2026-12-07, square](public/samples/solana-recap-2026-12-07-square.png)
*Same live day, square 640px.*

![Bull demo day, 2026-12-06, wide](public/samples/solana-recap-2026-12-06-wide.png)
*Labelled DEMO SAMPLE (bull day), wide 760px.*

Regenerate them with the render tooling in the project workspace
(`superteam-long-tail/tools/render-samples/` — local dev tooling, not
part of this repo; see its README for the sandbox-Chromium workaround).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

Optional: copy `.env.example` to `.env` and set a CoinGecko API key.
With a Pro Analyst key (starts with `CG-`) local dev uses the Pro API;
without one it uses the public demo API. **Never commit `.env` or any key.**

```bash
cp .env.example .env   # then fill in VITE_COINGECKO_API_KEY
```

## Deployment (GitHub Pages)

The site is fully static — no backend.

```bash
npm run build
# deploy the dist/ folder to GitHub Pages (e.g. via the gh-pages branch
# or a GitHub Action)
```

`vite.config.ts` sets `base: './'`, so assets resolve correctly under
`https://<username>.github.io/<repo-name>/`. No router is used (state
switching only), so there are no sub-path routing issues.

**The public build ships without an API key on purpose.** Vite inlines
`VITE_*` variables into the client JavaScript, so any key baked into the
build would be readable by anyone who opens the site — CoinGecko warns
a leaked key can be revoked and take the entry out of the running. Build
the Pages deploy with an empty key (e.g. `VITE_COINGECKO_API_KEY= npm run
build`); the live site then uses the public demo API with the 12-minute
cache and the labelled demo fallback, and the footer shows the active
mode. The Analyst key is used only for local development and for
generating the sample PNGs in `public/samples/`.

## Tech stack

- Vite + React + TypeScript
- Tailwind CSS v4
- Recharts (inline SVG charts — export-safe)
- html-to-image (PNG poster export)

## Attribution

Market data: [CoinGecko API](https://www.coingecko.com/en/api).
Built for the Long Tail × CoinGecko hackathon. Not financial advice.
