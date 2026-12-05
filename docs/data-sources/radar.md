# INDEX WORLD RADAR — official open data, collected daily

The radar keeps a small, honest, zero-cost window on how the world is moving: economy,
technology, population, infrastructure and energy readings straight from the World Bank's
open API, with each reading's own reference year, the source's release date and the dataset
licence recorded beside it.

- Snapshot: `data/radar/latest.json` (read at build time by `components/radar-block.tsx`)
- Change log: `data/radar/changes.json` · run log: `data/radar/runs.jsonl`
- Collector: `scripts/radar-collect.mjs` (pipeline in `lib/radar/pipeline.ts`, contracts in
  `lib/radar/core.ts`, curated indicator list in `lib/radar/specs.ts`)
- Tests: `tests/radar.test.mjs` (runs fully offline; 11 contracts)
- Schedule: daily at `21:00 UTC` (06:00 KST) once `docs/radar-workflow.yml` is installed as
  `.github/workflows/index-world-radar.yml` (the App's `workflows` permission is currently withheld)

## Source and licence

| Item | Value |
|---|---|
| Data | World Bank **World Development Indicators (WDI)**, API v2 |
| Endpoint | `https://api.worldbank.org/v2/country/{WLD\|KOR}/indicator/{code}` |
| Authentication | none — no key, no account, no quota purchase |
| Dataset licence | **Creative Commons Attribution 4.0** |
| Licence evidence | `https://datacatalog.worldbank.org/search/dataset/0037712/world-development-indicators` |
| Attribution | `World Bank, World Development Indicators (CC BY 4.0)` — shown in the radar panel and in the Dataset structured data |
| Documentation | `https://datahelpdesk.worldbank.org/knowledgebase/topics/125589` |

Every run re-fetches the Data Catalog dataset page and requires the literal string
`Creative Commons Attribution 4.0`; otherwise the run **fails closed** and nothing is written.
The SHA-256 of that page is stored in `licence_check.evidence_sha256` of the snapshot, so the
licence claim is verifiable against the artifact that produced it.

## Indicators (18) × geographies (2) = 36 series

| Category | Indicator | WDI code | Unit |
|---|---|---|---|
| Economy | GDP (current US$) | `NY.GDP.MKTP.CD` | USD |
| Economy | GDP per capita (current US$) | `NY.GDP.PCAP.CD` | USD/person |
| Economy | GDP growth | `NY.GDP.MKTP.KD.ZG` | % |
| Economy | Consumer price inflation | `FP.CPI.TOTL.ZG` | % |
| Economy | Trade (% of GDP) | `NE.TRD.GNFS.ZS` | % |
| Population | Total population | `SP.POP.TOTL` | people |
| Population | Urban population share | `SP.URB.TOTL.IN.ZS` | % |
| Population | Life expectancy at birth | `SP.DYN.LE00.IN` | years |
| Tech | Internet users | `IT.NET.USER.ZS` | % |
| Tech | Mobile subscriptions | `IT.CEL.SETS.P2` | per 100 people |
| Tech | Fixed broadband subscriptions | `IT.NET.BBND.P2` | per 100 people |
| Tech | R&D expenditure (% of GDP) | `GB.XPD.RSDV.GD.ZS` | % |
| Tech | Patent applications, residents | `IP.PAT.RESD` | applications |
| Tech | High-technology exports | `TX.VAL.TECH.MF.ZS` | % |
| Infrastructure | Access to electricity | `EG.ELC.ACCS.ZS` | % |
| Infrastructure | Electricity use per capita | `EG.USE.ELEC.KH.PC` | kWh/person |
| Infrastructure | Air transport passengers | `IS.AIR.PSGR` | passengers |
| Energy | Renewable energy share | `EG.FEC.RNEW.ZS` | % |

Geographies: `WLD` (World) and `KOR` (Korea, Rep.). Adding a geography or indicator is a change
to `lib/radar/specs.ts` only; tests fail if a spec has no committed series.

## Gate separation — radar is not a verified publication

`INDEX_WORLD` publishes verified statistics through an explicit adapter gate
(`lib/data/publication.ts`, [publication rules](../open-source-first.md)). The radar does **not**
enter that gate, `lib/data/catalog.ts`, comparisons, rankings, CSV exports or citations.

Why: WDI values arrive on an annual release cycle, are revised retroactively, and are read here
without a human review of every observation. Showing them as "VERIFIED" would overstate what was
checked. Instead:

- the radar panel is labelled `INDEX WORLD RADAR · CC BY 4.0`, never `VERIFIED`;
- every row shows its own reference year, so a 2021 energy share cannot look like 2025 data;
- the methodology note in the panel states the readings are direct API responses shown separately
  from the verified snapshot;
- `tests/radar.test.mjs` asserts no radar `indicator_id` exists among connected verified indicators.

## What the collector validates before writing

1. **Licence gate** — dataset page still declares Creative Commons Attribution 4.0.
2. **Metadata gate** — per indicator code: the API returns the same code, from WDI
   `source id 2`, with a name.
3. **Series gate** — single page (`pages === 1`), `total` equals the row count, `sourceid === "2"`,
   every row carries the requested code and ISO3, annual `YYYY` periods, unique periods, finite
   numeric values, at least two observations. Rows with a non-empty `obs_status` (provisional or
   estimated) are skipped and counted, never displayed.
4. **Snapshot gate** (`validateRadarSnapshot`) — schema, bilingual titles, official
   `data.worldbank.org` source URL, latest observation equals the newest period, counts match,
   every change references a real entry. The site build runs the same gate on import, so a
   malformed snapshot fails the export instead of shipping.
5. History is capped at 25 annual readings per series to keep the committed file small.

## Change detection

Each run diffs the fresh series against the committed snapshot and records, in
`changes.json` (last 240) and in the snapshot's `changes`:

| Kind | Meaning |
|---|---|
| `new_observation` | a newer reference year appeared (year-on-year change shown) |
| `revision` | an already-published period changed value (newest 4 per series are surfaced) |
| `removed_observation` | a previously present period is no longer in the source |
| `new_release` | the source's `lastupdated` release date changed |

Identical values produce no change rows, so a quiet day writes nothing new to the feed.

## Failure behaviour

- Licence gate failure → the run throws, nothing is written, the workflow fails visibly.
- One series fails (timeout, HTTP error, shape change) → the previous reading is carried over with
  `status: "stale"` and its own `last_success_at`, the run is marked `partial`, and the failure is
  listed with its reason. Stale entries keep their old reference year, so the UI cannot present them
  as fresh.
- No live readings at all → the workflow restores the staged file (`git reset`) and does not commit.

## Running it

```bash
node scripts/radar-collect.mjs --check     # fetch, validate, print, write nothing
node scripts/radar-collect.mjs             # write data/radar/
node --test tests/radar.test.mjs           # offline contracts
```

The site states its collection cadence from the snapshot: while the snapshot was produced without
`RADAR_SCHEDULE_ACTIVE=true` (i.e. manually), the panel reads "수동 실행 · 매일 06:00 KST 예약 대기"
instead of promising a schedule that is not installed. The workflow sets that variable, so the first
scheduled run flips the label to "매일 · 06:00 KST" honestly.

The CI job runs `node scripts/radar-collect.mjs`, `npm run typecheck` and the radar tests, commits
`data/radar/` as `INDEX WORLD RADAR <noreply@…>` only when something changed, then dispatches
`Deploy INDEX WORLD Pages`. A push made with `GITHUB_TOKEN` does not trigger the Pages workflow by
itself, so the dispatch step is explicit (`workflow_dispatch` is the documented exception).

## Open Source First record (2026-12-06)

| Step | Finding | Decision |
|---|---|---|
| SEARCH | Repository already contains World Bank fetching, retry and licence-verification patterns in `scripts/collect-verified-wdi.mjs`, `scripts/verify-world-bank-source.mjs`; no radar library needed | Reuse the existing patterns |
| LICENSE | WDI dataset: CC BY 4.0 (verified above). No third-party code imported | Acceptable with attribution |
| SECURITY | Read-only HTTPS GET, no credentials, no cookies, no user data sent; only public statistics requested | Acceptable |
| MAINTENANCE | World Bank API v2 is the organisation's documented public interface; the run validates response shape each time and fails safely | Acceptable |
| COST | 0 — no key, no paid tier, runs on the existing GitHub Actions minutes | Acceptable |
| DECISION | **ADOPT** with zero new dependencies; Node built-ins (`fetch`, `node:crypto`, `node:fs`) only | Adopted |

Not used and not needed: IMF SDMX, FRED (requires an API key), UN Data, commercial aggregators.
