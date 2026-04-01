# Retail Arbitrage Scanner

Retail Arbitrage Scanner is scanner product #4 in a planned family of 5 scanner SaaS tools. It helps resellers scan retailer opportunities, estimate resale spread and margin, rank likely winners, save leads, hide bad fits, add notes and tags, and export sourcing lists.

This repo is structured as a repeatable single-product scanner template so the remaining scanners can be cloned, rebranded, and deployed with minimal manual work.

## What This Product Does

- Landing page with product-specific copy, pricing placeholders, FAQ, and CTA flow
- Premium dark dashboard for retail arbitrage sourcing
- Retailer source selector across Walgreens, CVS, Walmart, Target, and Home Depot
- Keyword, category, margin, profit, price, action, brand, source, and saved filters
- Transparent weighted scoring for Opportunity, Risk, Buy Score, and Lead Score
- Demo-mode source adapter with 100 seeded opportunities across 10 categories
- Save, hide, tag, and note behavior backed by local SQLite persistence
- CSV export for current filtered results, saved products, or full result sets
- Shared config pattern for branding, metadata, pricing, and support/contact values

## Tech Stack

- Next.js 16 with App Router and TypeScript
- Tailwind CSS 4
- React 19
- SQLite via `better-sqlite3`
- Modular source adapters and config-driven scoring

## Local Run

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

Notes:

- The SQLite file is created automatically at `./db/scanner.db`
- Demo mode is enabled by default
- The dashboard auto-seeds a default scan the first time it loads

## Demo Mode

Demo mode is controlled by `NEXT_PUBLIC_ENABLE_DEMO_MODE`.

- `true`: uses the seeded demo adapter and keeps the app fully usable without live retailer integrations
- `false`: switches to the placeholder live-adapter boundary, which is where future real adapters should be added

Demo data lives in [src/lib/demo/catalog.ts](/C:/Projects/scanner%20project/Scanner%204/src/lib/demo/catalog.ts) and covers:

- 5 retailer sources
- 10 categories
- 100 seeded opportunity records
- varied buy prices, resale estimates, margins, risks, and score distributions

## Config Locations

- Product branding, pricing, score labels, SEO, CTA copy:
  [src/lib/config/product.ts](/C:/Projects/scanner%20project/Scanner%204/src/lib/config/product.ts)
- Shared platform values like support email and deployment log path:
  [src/lib/config/shared-platform.ts](/C:/Projects/scanner%20project/Scanner%204/src/lib/config/shared-platform.ts)
- SEO metadata builder:
  [src/lib/config/seo.ts](/C:/Projects/scanner%20project/Scanner%204/src/lib/config/seo.ts)

Temporary shared support, billing, and contact email is configured in one place and currently set to `dealdropperdeals@gmail.com`.

## Scoring Config

- Scoring weights:
  [src/lib/scoring/config.ts](/C:/Projects/scanner%20project/Scanner%204/src/lib/scoring/config.ts)
- Scoring engine and score explanations:
  [src/lib/scoring/engine.ts](/C:/Projects/scanner%20project/Scanner%204/src/lib/scoring/engine.ts)

The scoring system is intentionally practical and transparent rather than pretending to be perfect comp science.

## Adapters

- Adapter interface:
  [src/lib/sources/types.ts](/C:/Projects/scanner%20project/Scanner%204/src/lib/sources/types.ts)
- Demo adapter:
  [src/lib/sources/demo-adapter.ts](/C:/Projects/scanner%20project/Scanner%204/src/lib/sources/demo-adapter.ts)
- Adapter resolution boundary:
  [src/lib/sources/index.ts](/C:/Projects/scanner%20project/Scanner%204/src/lib/sources/index.ts)

To add a future live source:

1. Create a new adapter in `src/lib/sources`
2. Normalize results into the shared `OpportunityRecord` shape
3. Update `resolveSourceAdapter()` to select it
4. Keep the rest of the product unchanged

## SQLite Persistence

SQLite persistence is handled directly in:

- [src/db/client.ts](/C:/Projects/scanner%20project/Scanner%204/src/db/client.ts)
- [src/db/opportunities.ts](/C:/Projects/scanner%20project/Scanner%204/src/db/opportunities.ts)

This keeps setup lightweight and reliable for MVP cloning. Prisma was intentionally not kept because it added unnecessary SQLite setup friction for this environment.

## Shared Scanner Pattern

These parts should stay shared across all 5 scanners:

- `src/components/shared`
- `src/lib/config/shared-platform.ts`
- `src/lib/scoring`
- `src/lib/sources/types.ts`
- `src/lib/export/csv.ts`
- `src/db`
- API route patterns in `src/app/api`
- dashboard shell, results table pattern, filter bar pattern, upgrade modal, pricing cards
- environment variable names and deployment notes
- shared deployment log path

These parts should change per scanner:

- `src/lib/config/product.ts`
- `src/components/product`
- demo dataset in `src/lib/demo`
- enrichment assumptions in `src/lib/enrichment`
- product-specific scoring tweaks if needed
- domain, SEO copy, entity labels, export prefix, landing copy, pricing copy

## Cloning This For Future Scanners

The easiest repeatable path is:

1. Copy this repo into a new scanner project
2. Update `src/lib/config/product.ts`
3. Replace or extend the demo dataset in `src/lib/demo/catalog.ts`
4. Adjust enrichment logic or weights if that scanner scores different entities
5. Keep the shared shell, table, filter, export, and persistence structure intact
6. Update env values for domain and app URL
7. Add a new entry to the shared deployment log

## Deployment Notes

Recommended repeatable pattern for all 5 scanners:

- One separate Next.js app per scanner
- Same environment variable keys across all products
- Same deployment checklist and shared log file
- Same support/contact config location
- Same dashboard and landing assembly pattern

### Environment Variables

See [.env.example](/C:/Projects/scanner%20project/Scanner%204/.env.example)

- `DATABASE_URL`
- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_ENABLE_DEMO_MODE`
- `NEXT_PUBLIC_PRODUCT_DOMAIN`
- `NEXT_PUBLIC_SUPPORT_EMAIL`

### Hosting Guidance

- For the simplest persistent SQLite hosting, use a small host with a writable disk or volume such as Railway, Render, or Fly.io
- Vercel is fine for stateless previews and demo-first environments, but SQLite file persistence is not the ideal long-term production fit there
- Keep the app itself unchanged across scanners and only swap env vars, domain, and product config

### Repeatable Launch Checklist

1. Clone the repo for the next scanner
2. Update `src/lib/config/product.ts`
3. Update demo dataset and any scanner-specific enrichment assumptions
4. Set env vars
5. Attach a domain or subdomain
6. Verify landing page, dashboard, persistence, and CSV export
7. Log the deployment in the shared deployment log

## Shared Deployment Log

Shared deployment log location:

- [docs/shared-scanner-deployment-log.md](/C:/Projects/scanner%20project/Scanner%204/docs/shared-scanner-deployment-log.md)

## Main Structure

```text
.
├─ db/
├─ docs/
├─ public/
├─ src/
│  ├─ app/
│  ├─ components/shared/
│  ├─ components/product/
│  ├─ db/
│  ├─ lib/config/
│  ├─ lib/demo/
│  ├─ lib/enrichment/
│  ├─ lib/export/
│  ├─ lib/scoring/
│  ├─ lib/sources/
│  └─ types/
├─ .env.example
└─ package.json
```

## Notes

- The app uses a demo-first adapter strategy so it remains launchable before live integrations are available
- Support, billing, and contact email are centralized for the current 5-scanner operating plan
- CSV export, save/hide/tag/note behavior, and score explanations are already shared patterns for reuse
