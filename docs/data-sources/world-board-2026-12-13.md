# World Bank World Board — multi-country comparison table (2026-12-13)

Purpose: the home page's index board needs eleven economies side by side (income, prices,
jobs, lives) without inventing a second data pipeline. The board reuses the same official
source, licence gate and publication separation as the 365 RADAR.

## Source and licence

| Field | Value |
|---|---|
| Provider | World Bank — World Development Indicators (WDI) |
| API | `https://api.worldbank.org/v2` (no key, no account, no paid tier) |
| Metadata source id | `2` (WDI) — enforced per indicator on every collection run |
| Dataset page | https://datacatalog.worldbank.org/search/dataset/0037712/world-development-indicators |
| Licence | Creative Commons Attribution 4.0 (CC BY 4.0) |
| Licence gate | the dataset page is fetched and must contain “Creative Commons Attribution 4.0”; its SHA-256 is stored as `licence_check.evidence_sha256` |
| Documentation | https://datahelpdesk.worldbank.org/knowledgebase/topics/125589 |
| Verified at | 2026-12-13 (see `data/world-board/latest.json` → `licence_check`) |

## Columns (eight indicators)

| Column id | WDI code | Unit | Direction (rank 1 = best) |
|---|---|---|---|
| gdp_per_capita_ppp | NY.GDP.PCAP.PP.CD | PPP international $ | higher |
| gdp_per_capita_usd | NY.GDP.PCAP.CD | current US$ | higher |
| household_spending_pc | NE.CON.PRVT.PC.KD | constant 2015 US$ | higher |
| inflation | FP.CPI.TOTL.ZG | % | lower |
| unemployment | SL.UEM.TOTL.ZS | % | lower |
| life_expectancy | SP.DYN.LE00.IN | years | higher |
| population | SP.POP.TOTL | people | higher |
| urban_share | SP.URB.TOTL.IN.ZS | % | higher |

## Countries (eleven)

KOR, JPN, CHN, IND, SGP (Asia) · USA, CAN (North America) · DEU, GBR, FRA (Europe) · AUS (Oceania).
Every country must carry all eight columns; the parser throws rather than shrinking the table.

## Collection

    npm run data:board            # writes data/world-board/latest.json
    node scripts/collect-world-board.mjs --check

One request per indicator with a semicolon country list (`per_page=20000`) → eight requests
for a full refresh. Per country the newest 16 annual readings are kept (three decimals),
enough for a sparkline without growing the committed file. Provisional values
(`obs_status` set) stay out, exactly as in the radar parser.

## Guard rails

- `lib/world-board/core.ts` → `validateWorldBoard` runs in the collector, in the tests and
  at build time in every component that imports the file: schema version, CC BY 4.0,
  WDI dataset URL, 64-hex licence evidence, full country × column coverage, 10–30 ascending
  annual observations, reference year ≥ 2018, plausible ranges per unit, `latest`/`previous`
  pointing at the real last two observations.
- Korea's five overlapping series are asserted against the verified publication-gate records
  in `data/verified-wdi.json` (same code, same period, ±0.01), so the board can never drift
  from the numbers the site already publishes as verified.
- The board is the radar (signal) layer: it does not enter `lib/data/catalog.ts`,
  `validatePublication`, or any ranking model. The note under the table says so.
- Korea's unsold housing is a separate verified MOLIT series and is never mixed into the
  country matrix.

## Design reference (no code copied)

The layout follows the published patterns of well-known index portals, inspected on
2026-12-13: TradingEconomics (slim top bar, markets/indicators nav, country index grouped by
continent — https://tradingeconomics.com/countries) and Numbeo's cost-of-living ranking table
(rank column, many indicator columns, inline links —
https://www.numbeo.com/cost-of-living/rankings_by_country.jsp). Our World in Data's clean
white editorial layout informed the headline/lede treatment. Decision: REFERENCE — the
markup, CSS and SVG charts are the repository's own; no third-party CSS, JS, font or
dataset from those sites is used, and their underlying data (Numbeo's crowd-sourced prices,
TE's estimates) is not copied because it is not openly licensed for redistribution.
