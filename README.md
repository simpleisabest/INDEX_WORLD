# INDEX WORLD™

INDEX WORLD™ is a global data platform for exploring, comparing, visualizing, and sharing the world through data.

The product and development requirements are governed by the [INDEX WORLD™ Master PRD v1.0](docs/INDEX_WORLD_MASTER_PRD_v1.0.md). When temporary implementation instructions conflict with the Master PRD, report the conflict before proceeding.

## V0.1 Frontend Shell

The first visible product shell is built with Next.js App Router, TypeScript, and responsive CSS. All statistics and map data are intentionally marked as pending until official data sources are connected.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Production validation is available through `npm run typecheck`, `npm run lint`, and `npm run build`.

## Preview

The `main` branch deploys GitHub Pages at https://indexworld.app/. `npm run build:pages` exports Production at the root and a separate Preview at `/preview/` (`INDEX_PREVIEW=true`). Each has independent assets and manifest scope. Both remain noindex with robots disallow. Share, QR, CSV, citation, and embed original links use the official HTTPS root. The artifact includes the custom-domain CNAME.

## V1.0 Radar — daily official open data

[Radar source, licence and contracts](docs/data-sources/radar.md): 18 World Bank WDI indicators × World/Korea, collected daily at 06:00 KST by `.github/workflows/index-world-radar.yml` from the unauthenticated World Bank API (CC BY 4.0), with licence and response-shape gates, change detection and stale carry-over. Radar readings are shown separately from verified publications and never feed comparisons, rankings or exports.

## Population UX and regional verification

See [national Population UX](docs/data-sources/population-ux.md) and [V0.6 verification](docs/data-sources/v0.6-verification.md). Region Map/Ranking remain blocked; national period selection, calculated annual change, citations, and CSV downloads use only the preserved World Bank snapshot.

## V0.7 Compare Foundation

[Compare contract and UX](docs/compare-v0.7.md): verified national Population year comparisons with change calculations, chart/table, share restoration, CSV, and citations. Compare copy is available in all 13 supported languages; V0.6 regional publication remains blocked.

## V0.8 Creator / Export

[Export implementation and validation](docs/creator-export-v0.8.md): PNG, Print, copy, attributed CSV, and share-card Foundation for the verified Population time series and comparisons, grouped with Share in one menu.

## V0.9 Discovery / Viral

[Discovery and sharing contracts](docs/discovery-v0.9.md): source-backed related data/questions, curated entry points, QR-enabled card formats, attributed Embed, and local Search Demand/Zero-result contracts.
