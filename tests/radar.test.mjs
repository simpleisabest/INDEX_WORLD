import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { radarGeographies, radarIndicatorSpecs, radarSource, radarUnitLabels } from '../lib/radar/specs.ts';
import {
  buildRadarEntry, computeChange, diffEntry, parseWorldBankSeries, radarApiUrl, radarCounts,
  validateRadarSnapshot,
} from '../lib/radar/core.ts';
import { collectRadar } from '../lib/radar/pipeline.ts';
import { indicatorRegistry } from '../lib/data/catalog.ts';

const licencePage = '<html><span class="bold">License</span>: Creative Commons Attribution 4.0</html>';

function seriesRows(code, iso3, values, { provisional = [] } = {}) {
  const rows = values.map(([year, value]) => ({
    indicator: { id: code, value: 'indicator' },
    country: { id: iso3, value: iso3 },
    countryiso3code: iso3,
    date: String(year),
    value,
    unit: '',
    obs_status: '',
    decimal: 0,
  }));
  for (const [year, value] of provisional) rows.push({ indicator: { id: code }, countryiso3code: iso3, date: String(year), value, obs_status: 'P' });
  return [{ page: 1, pages: 1, per_page: 1000, total: rows.length, sourceid: '2', lastupdated: '2026-11-11' }, rows];
}

function fakeFetcher({ values, lastUpdated = '2026-11-11', fail = new Set(), licence = licencePage, metadataSource = '2' } = {}) {
  const calls = [];
  const fetcher = async (url) => {
    calls.push(url);
    if (url === radarSource.datasetUrl) return { text: licence };
    const meta = url.match(/\/indicator\/([A-Z0-9.]+)\?format=json$/);
    if (meta) {
      const code = meta[1];
      return { text: 'meta', json: [{ page: 1 }, [{ id: code, name: `name ${code}`, source: { id: metadataSource } }]] };
    }
    const match = url.match(/country\/([A-Z]{3})\/indicator\/([A-Z0-9.]+)\?/);
    assert.ok(match, `unexpected URL ${url}`);
    const [, iso3, code] = match;
    if (fail.has(`${iso3}:${code}`)) throw new Error('upstream unavailable');
    const points = values?.[code]?.[iso3] ?? [[2023, 10], [2024, 11], [2025, 12]];
    const payload = seriesRows(code, iso3, points);
    payload[0].lastupdated = lastUpdated;
    return { text: JSON.stringify(payload), json: payload };
  };
  return { fetcher, calls };
}

test('radar specs are unique, official and free of paid or keyed endpoints', async () => {
  assert.equal(radarIndicatorSpecs.length, 18);
  assert.equal(new Set(radarIndicatorSpecs.map((spec) => spec.id)).size, 18);
  assert.equal(new Set(radarIndicatorSpecs.map((spec) => spec.code)).size, 18);
  assert.deepEqual([...new Set(radarIndicatorSpecs.map((spec) => spec.category))].sort(), ['economy', 'energy', 'infrastructure', 'population', 'tech']);
  assert.equal(radarGeographies.length, 2);
  const source = JSON.stringify(radarSource) + JSON.stringify(radarIndicatorSpecs);
  for (const host of ['api.worldbank.org', 'datacatalog.worldbank.org']) assert.ok(source.includes(host));
  for (const forbidden of ['api_key', 'apikey', 'apiKey', 'access_token', 'fred.', 'quandl', 'subscription_key', 'secret']) {
    assert.ok(!source.includes(forbidden), forbidden);
  }
  for (const spec of radarIndicatorSpecs) assert.ok(radarUnitLabels(spec.unit).ko && radarUnitLabels(spec.unit).en, spec.id);
});

test('world bank parsing rejects substituted sources, countries, periods and duplicates', () => {
  const good = seriesRows('SP.POP.TOTL', 'WLD', [[2023, 100], [2024, 101]]);
  const parsed = parseWorldBankSeries(good, { code: 'SP.POP.TOTL', iso3: 'WLD' });
  assert.deepEqual(parsed.observations, [{ period: '2023', value: 100 }, { period: '2024', value: 101 }]);
  assert.equal(parsed.lastUpdated, '2026-11-11');

  const cases = [
    [[{ ...good[0], sourceid: '57' }, good[1]], 'source'],
    [[{ ...good[0], pages: 2 }, good[1]], 'paginated'],
    [[{ ...good[0], total: 9 }, good[1]], 'incomplete'],
    [[good[0], [{ ...good[1][0], indicator: { id: 'NY.GDP.MKTP.CD' } }, good[1][1]]], 'indicator'],
    [[good[0], [{ ...good[1][0], countryiso3code: 'KOR' }, good[1][1]]], 'geography'],
    [[good[0], [{ ...good[1][0], date: '2023-01' }, good[1][1]]], 'annual'],
    [[good[0], [good[1][0], { ...good[1][1], date: '2023' }]], 'duplicate'],
    [[good[0], [{ ...good[1][0], value: 'many' }, good[1][1]]], 'finite'],
    [[{ ...good[0], lastupdated: null }, good[1]], 'last-updated'],
    [{}, 'envelope'],
  ];
  for (const [payload, label] of cases) assert.throws(() => parseWorldBankSeries(payload, { code: 'SP.POP.TOTL', iso3: 'WLD' }), Error, label);

  const withProvisional = parseWorldBankSeries(seriesRows('SP.POP.TOTL', 'WLD', [[2023, 100], [2024, 101]], { provisional: [[2025, 999]] }), { code: 'SP.POP.TOTL', iso3: 'WLD' });
  assert.equal(withProvisional.skippedProvisional, 1);
  assert.equal(withProvisional.observations.at(-1).period, '2024');
});

test('entries carry the latest reading, the year-on-year change and official provenance', () => {
  const spec = radarIndicatorSpecs.find((item) => item.id === 'wdi_population_total');
  const entry = buildRadarEntry({
    id: 'world_wdi_population_total', indicatorId: spec.id, code: spec.code, geography: 'world', category: spec.category,
    unit: spec.unit, decimals: spec.decimals, title: spec.title, sourceLastUpdated: '2026-11-11',
    lastSuccessAt: '2026-12-06T00:00:00.000Z', observations: [{ period: '2024', value: 100 }, { period: '2025', value: 110 }],
  });
  assert.deepEqual(entry.latest, { period: '2025', value: 110 });
  assert.deepEqual(entry.previous, { period: '2024', value: 100 });
  assert.equal(entry.change, 10);
  assert.equal(entry.change_percent, 10);
  assert.equal(entry.status, 'live');
  assert.ok(entry.source_url.startsWith('https://data.worldbank.org/indicator/SP.POP.TOTL'));
  assert.deepEqual(computeChange({ period: '2025', value: 5 }, { period: '2024', value: 0 }), { change: 5, change_percent: null });
});

test('change detection separates new years, revisions, withdrawals and source releases', () => {
  const base = buildRadarEntry({
    id: 'world_gdp_growth_annual', indicatorId: 'gdp_growth_annual', code: 'NY.GDP.MKTP.KD.ZG', geography: 'world', category: 'economy',
    unit: 'percent', decimals: 1, title: { ko: '경제성장률', en: 'GDP growth' }, sourceLastUpdated: '2026-10-01',
    lastSuccessAt: '2026-12-05T00:00:00.000Z', observations: [{ period: '2022', value: 3 }, { period: '2023', value: 3.1 }],
  });
  const same = diffEntry(base, { ...base }, '2026-12-06T00:00:00.000Z');
  assert.deepEqual(same, []);

  const updated = diffEntry(base, {
    ...base,
    source_last_updated: '2026-11-11',
    last_success_at: '2026-12-06T00:00:00.000Z',
    observations: [{ period: '2022', value: 3.05 }, { period: '2023', value: 3.1 }, { period: '2024', value: 2.9 }],
    latest: { period: '2024', value: 2.9 },
  }, '2026-12-06T00:00:00.000Z');
  assert.deepEqual(updated.map((change) => change.kind).sort(), ['new_observation', 'new_release', 'revision']);
  assert.equal(updated.find((change) => change.kind === 'revision').previous_value, 3);
  assert.equal(updated.find((change) => change.kind === 'new_observation').previous_value, 3.1);

  const withdrawn = diffEntry(base, { ...base, observations: [{ period: '2023', value: 3.1 }], previous: null, latest: { period: '2023', value: 3.1 } }, '2026-12-06T00:00:00.000Z');
  assert.deepEqual(withdrawn.map((change) => change.kind), ['removed_observation']);
  assert.equal(withdrawn[0].period, '2022');
});

test('the collector verifies the licence, then every indicator and geography', async () => {
  const { fetcher, calls } = fakeFetcher();
  const snapshot = await collectRadar({ fetchOnce: fetcher, previous: null, now: new Date('2026-12-06T00:00:00.000Z') });
  assert.equal(validateRadarSnapshot(snapshot), true);
  assert.equal(snapshot.status, 'live');
  assert.equal(snapshot.generated_at, '2026-12-06T00:00:00.000Z');
  assert.deepEqual(snapshot.counts, { entries: 36, live: 36, stale: 0, observations: 108 });
  assert.equal(snapshot.source.licence, 'CC BY 4.0');
  assert.match(snapshot.licence_check.evidence_sha256, /^[a-f0-9]{64}$/);
  assert.deepEqual(snapshot.changes, []);
  assert.deepEqual(snapshot.schedule, { cadence: 'daily', time_kst: '06:00', active: false });
  const scheduled = await collectRadar({ fetchOnce: fakeFetcher().fetcher, previous: null, now: new Date('2026-12-06T00:00:00.000Z'), scheduleActive: true });
  assert.equal(scheduled.schedule.active, true);
  assert.ok(calls.includes(radarSource.datasetUrl));
  assert.ok(calls.includes(radarApiUrl('SP.POP.TOTL', 'WLD')));
  for (const entry of snapshot.entries) {
    assert.deepEqual(Object.keys(entry).sort(), ['api_url', 'category', 'change', 'change_percent', 'country_iso3', 'decimals', 'geography', 'id', 'indicator_code', 'indicator_id', 'last_success_at', 'latest', 'observations', 'previous', 'source_last_updated', 'source_url', 'status', 'title', 'unit']);
  }
});

test('the collector refuses to run without a verified dataset licence', async () => {
  const { fetcher } = fakeFetcher({ licence: '<html>All rights reserved</html>' });
  await assert.rejects(() => collectRadar({ fetchOnce: fetcher, previous: null }), /licence gate failed/);
});

test('a failed series keeps the previous reading as stale and marks the run partial', async () => {
  const { fetcher } = fakeFetcher({ values: { 'SP.POP.TOTL': { WLD: [[2024, 100], [2025, 101]], KOR: [[2024, 50], [2025, 49]] } } });
  const first = await collectRadar({ fetchOnce: fetcher, previous: null, now: new Date('2026-12-05T00:00:00.000Z') });

  const { fetcher: failing } = fakeFetcher({ fail: new Set(['WLD:SP.POP.TOTL']), values: { 'SP.POP.TOTL': { WLD: [[2025, 102]], KOR: [[2024, 50], [2025, 49]] } } });
  const second = await collectRadar({ fetchOnce: failing, previous: first, now: new Date('2026-12-06T00:00:00.000Z') });
  assert.equal(second.status, 'partial');
  assert.equal(second.counts.stale, 1);
  assert.equal(second.counts.live, 35);
  const stale = second.entries.find((entry) => entry.id === 'world_wdi_population_total');
  assert.equal(stale.status, 'stale');
  assert.deepEqual(stale.latest, { period: '2025', value: 101 });
  assert.equal(stale.last_success_at, '2026-12-05T00:00:00.000Z');
  assert.equal(second.failures.length, 1);
  assert.match(second.failures[0].reason, /upstream unavailable/);

  const { fetcher: broken } = fakeFetcher({ fail: new Set(radarIndicatorSpecs.flatMap((spec) => ['WLD', 'KOR'].map((iso3) => `${iso3}:${spec.code}`))) });
  await assert.rejects(() => collectRadar({ fetchOnce: broken, previous: null }), /no entries collected/);
  const metadataWrong = fakeFetcher({ metadataSource: '57' });
  await assert.rejects(() => collectRadar({ fetchOnce: metadataWrong.fetcher, previous: null }), /no entries collected/);
});

test('the snapshot gate rejects tampered radar data', async () => {
  const { fetcher } = fakeFetcher();
  const snapshot = await collectRadar({ fetchOnce: fetcher, previous: null, now: new Date('2026-12-06T00:00:00.000Z') });
  const tamper = [
    (draft) => { draft.schema_version = 2; },
    (draft) => { draft.source.licence = 'All rights reserved'; },
    (draft) => { draft.licence_check = { checked_at: 'x', url: '', evidence_sha256: '' }; },
    (draft) => { draft.entries = []; draft.counts = radarCounts([]); },
    (draft) => { draft.entries[0].title = { ko: '', en: '' }; },
    (draft) => { draft.entries[0].source_url = 'https://example.org/data'; },
    (draft) => { draft.entries[0].latest = { period: '1999', value: 1 }; },
    (draft) => { draft.entries[0].observations.push({ period: '2020', value: 1 }); },
    (draft) => { draft.entries.push({ ...draft.entries[0] }); },
    (draft) => { draft.counts.live = 99; },
    (draft) => { draft.schedule = { cadence: 'weekly', time_kst: '06:00', active: true }; },
    (draft) => { draft.schedule = { cadence: 'daily', time_kst: '25:00', active: true }; },
    (draft) => { draft.schedule = { cadence: 'daily', time_kst: '06:00', active: 'yes' }; },
    (draft) => { draft.changes.push({ entry_id: 'missing', kind: 'revision', indicator_code: 'X', geography: 'world', title: { ko: 'x', en: 'x' }, period: '2025', previous_value: 1, value: 2, detected_at: snapshot.generated_at, source_last_updated: '2026-11-11' }); },
  ];
  for (const mutate of tamper) {
    const draft = structuredClone(snapshot);
    mutate(draft);
    assert.throws(() => validateRadarSnapshot(draft));
  }
});

test('committed radar snapshot validates and covers every spec and geography', async () => {
  const snapshot = JSON.parse(await readFile(new URL('../data/radar/latest.json', import.meta.url), 'utf8'));
  assert.equal(validateRadarSnapshot(snapshot), true);
  // 2026-12-13: a transient upstream 502 (World Bank) during the daily run
  // legitimately leaves the snapshot 'partial' with the readings it did collect
  // kept alive. Failing the whole run on that made CI burn ~10 minutes and die
  // on the last assertion, so both states publish — provided almost every
  // reading is still live, which the next check enforces.
  assert.ok(snapshot.status === 'live' || snapshot.status === 'partial', `unexpected radar status ${snapshot.status}`);
  if (snapshot.status === 'partial') assert.ok(snapshot.counts.stale > 0 && snapshot.counts.stale <= 6, 'a partial snapshot may only carry a few stale readings');
  assert.equal(snapshot.counts.entries, radarIndicatorSpecs.length * radarGeographies.length);
  assert.equal(typeof snapshot.schedule.active, 'boolean');
  assert.equal(snapshot.schedule.time_kst, '06:00');
  assert.ok(snapshot.counts.live >= snapshot.counts.entries - 6, 'most entries should be live');
  const ids = new Set(snapshot.entries.map((entry) => entry.id));
  for (const spec of radarIndicatorSpecs) for (const geography of radarGeographies) assert.ok(ids.has(`${geography.id}_${spec.id}`), spec.id);
  for (const entry of snapshot.entries) {
    assert.ok(entry.observations.length >= 10, entry.id);
    assert.ok(Number(entry.latest.period) >= 2018, `${entry.id} ${entry.latest.period}`);
    assert.equal(entry.observations.length <= 25, true);
  }
  const runs = (await readFile(new URL('../data/radar/runs.jsonl', import.meta.url), 'utf8')).trim().split('\n');
  assert.ok(runs.length >= 1 && runs.length <= 120);
  for (const line of runs) assert.ok(Number.isFinite(Date.parse(JSON.parse(line).generated_at)));

  // The radar is a signal layer only: no radar reading may enter the verified
  // publication gate or a connected indicator series.
  const verifiedIds = new Set(indicatorRegistry.filter((item) => item.status === 'CONNECTED').map((item) => item.id));
  for (const entry of snapshot.entries) assert.equal(verifiedIds.has(entry.indicator_id), false, entry.indicator_id);
});

test('the homepage shows the radar with its collection time and licence', async () => {
  const page = await readFile(new URL('../app/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /import \{ RadarBlock \} from "@\/components\/radar-block"/);
  assert.match(page, /<RadarBlock \/>/);
  const component = await readFile(new URL('../components/radar-block.tsx', import.meta.url), 'utf8');
  assert.match(component, /id="radar"/);
  assert.match(component, /snapshot\.generated_at/);
  assert.match(component, /radarSource\.datasetUrl/);
  assert.match(component, /validateRadarSnapshot\(snapshot\)/);
  assert.match(component, /CC BY 4\.0|radarSource\.licence/);
  const en = await readFile(new URL('../lib/i18n/dictionaries/en.ts', import.meta.url), 'utf8');
  const ko = await readFile(new URL('../lib/i18n/dictionaries/ko.ts', import.meta.url), 'utf8');
  for (const key of ['radar.heading', 'radar.collected', 'radar.feedHeading', 'radar.category.tech']) {
    assert.ok(en.includes(`"${key}"`), key);
    assert.ok(ko.includes(`"${key}"`), key);
  }
});

test('the radar workflow runs daily at zero cost and lets Cloudflare Pages build the push', async () => {
  const file = existsSync(new URL('../.github/workflows/index-world-radar.yml', import.meta.url))
    ? '../.github/workflows/index-world-radar.yml'
    : '../docs/radar-workflow.yml';
  const workflow = await readFile(new URL(file, import.meta.url), 'utf8');
  assert.match(workflow, /cron: "0 21 \* \* \*"/);
  assert.match(workflow, /workflow_dispatch/);
  assert.match(workflow, /contents: write/);
  assert.match(workflow, /node scripts\/radar-collect\.mjs/);
  assert.match(workflow, /node --test tests\/radar\.test\.mjs/);
  // 2026-12-12: apex가 Cloudflare Pages로 넘어가며 GitHub Pages 배포 워크플로를 지웠다.
  // 스냅샷 커밋이 main으로 push되면 Cloudflare Pages GitHub App이 직접 빌드하므로,
  // 워크플로가 Pages 배포를 다시 부르지 않는다(부르면 실패 메일만 쌓인다).
  assert.doesNotMatch(workflow, /gh workflow run/);
  assert.equal(existsSync(new URL('../.github/workflows/preview.yml', import.meta.url)), false);
  assert.doesNotMatch(workflow, /API_KEY|api_key|secrets\.(?!GITHUB_TOKEN)[A-Z_]+/);
});
