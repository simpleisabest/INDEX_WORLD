import { readFile } from 'node:fs/promises';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  boardCountries,
  boardIndicators,
  boardRank,
  validateWorldBoard,
} from '../lib/world-board/core.ts';

const readBoard = async () => JSON.parse(await readFile(new URL('../data/world-board/latest.json', import.meta.url), 'utf8'));

test('the committed world board validates and covers every country and column', async () => {
  const board = await readBoard();
  assert.equal(validateWorldBoard(board), true);
  assert.equal(board.countries.length, boardCountries.length);
  assert.equal(board.indicators.length, boardIndicators.length);
  assert.equal(board.counts.readings, boardCountries.length * boardIndicators.length);
  assert.equal(board.source.licence, 'CC BY 4.0');
  assert.match(board.licence_check.evidence_sha256, /^[a-f0-9]{64}$/);
  assert.match(board.source.datasetUrl, /world-development-indicators/);
  assert.ok(Date.parse(board.generated_at) > Date.parse('2026-12-01'));
  assert.match(board.source_last_updated, /^\d{4}-\d{2}-\d{2}$/);

  for (const country of boardCountries) {
    for (const indicator of boardIndicators) {
      const series = board.readings[country.iso3][indicator.id];
      assert.ok(series.observations.length >= 10, `${country.iso3} ${indicator.id}`);
      assert.ok(Number(series.latest.period) >= 2023, `${country.iso3} ${indicator.id} ${series.latest.period}`);
      const periods = series.observations.map((point) => Number(point.period));
      assert.deepEqual(periods, [...periods].sort((a, b) => a - b), `unordered ${country.iso3} ${indicator.id}`);
    }
  }
});

test('Korea figures match the verified publication-gate records exactly', async () => {
  const board = await readBoard();
  const verified = JSON.parse(await readFile(new URL('../data/verified-wdi.json', import.meta.url), 'utf8'));
  const shared = {
    gdp_per_capita_usd: 'gdp_per_capita_usd',
    gdp_per_capita_ppp: 'world_gdp_ppp',
    inflation: 'consumer_price_inflation_wdi',
    unemployment: 'unemployment_ilo_modelled',
    life_expectancy: 'life_expectancy',
  };
  for (const [column, recordId] of Object.entries(shared)) {
    const indicator = boardIndicators.find((item) => item.id === column);
    const record = verified.records.find((item) => item.id === recordId);
    assert.ok(indicator && record, column);
    assert.equal(indicator.code, record.code, column);
    const [period, value] = record.series.at(-1);
    const boardSeries = board.readings.KOR[column];
    assert.equal(boardSeries.latest.period, period, column);
    assert.ok(Math.abs(boardSeries.latest.value - value) < 0.01, `${column}: ${boardSeries.latest.value} vs ${value}`);
  }
});

test('ranks follow each column direction and always cover the whole board', async () => {
  const board = await readBoard();
  const income = boardIndicators.find((item) => item.id === 'gdp_per_capita_ppp');
  const koreaIncome = boardRank(board, income.id, 'KOR');
  assert.equal(koreaIncome.total, boardCountries.length);
  assert.ok(koreaIncome.rank >= 1 && koreaIncome.rank <= boardCountries.length);

  const values = boardCountries.map((country) => ({ iso3: country.iso3, value: board.readings[country.iso3].gdp_per_capita_ppp.latest.value }));
  const richest = values.sort((a, b) => b.value - a.value)[0];
  assert.equal(boardRank(board, 'gdp_per_capita_ppp', richest.iso3).rank, 1, 'higher income ranks first');

  const inflation = boardCountries.map((country) => ({ iso3: country.iso3, value: board.readings[country.iso3].inflation.latest.value }));
  const cheapest = inflation.sort((a, b) => a.value - b.value)[0];
  assert.equal(boardRank(board, 'inflation', cheapest.iso3).rank, 1, 'lower inflation ranks first');
});

test('the board rejects tampered data and broken provenance', async () => {
  const board = await readBoard();
  const tamper = [
    (draft) => { draft.schema_version = 2; },
    (draft) => { draft.source.licence = 'All rights reserved'; },
    (draft) => { draft.licence_check = { checked_at: 'x', url: '', evidence_sha256: '' }; },
    (draft) => { delete draft.readings.USA.population; },
    (draft) => { draft.readings.KOR.inflation.observations.push({ period: '1900', value: 1 }); },
    (draft) => { draft.readings.KOR.inflation.observations.at(-1).value = 99999; },
    (draft) => { draft.readings.KOR.population.observations.at(-1).value = -1; },
    (draft) => { draft.readings.JPN.life_expectancy.latest = { period: '2010', value: 80 }; },
    (draft) => { draft.counts.readings = 3; },
  ];
  for (const mutate of tamper) {
    const draft = structuredClone(board);
    mutate(draft);
    assert.throws(() => validateWorldBoard(draft));
  }
});

test('the homepage leads with the index board and keeps the verified blocks below it', async () => {
  const page = await readFile(new URL('../app/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /import \{ IndexHeader \} from "@\/components\/index-header"/);
  assert.match(page, /import \{ WorldBoard \} from "@\/components\/world-board"/);
  assert.match(page, /<IndexHeader \/>/);
  assert.match(page, /<WorldBoard housing=\{housing\} \/>/);
  assert.ok(page.indexOf('<WorldBoard housing={housing} />') < page.indexOf('<SearchBlock />'));
  assert.ok(page.indexOf('<CategoryCatalog />') < page.indexOf('<DataSnapshot />'));
  assert.ok(page.indexOf('<DataSnapshot />') < page.indexOf('<KPIBlock />'));
  assert.match(page, /<RadarBlock \/>/);
  assert.doesNotMatch(page, /<HeroBlock \/>|<HeaderBlock \/>/);

  const header = await readFile(new URL('../components/index-header.tsx', import.meta.url), 'utf8');
  assert.match(header, /data\/radar\/latest\.json/);
  assert.match(header, /validateRadarSnapshot\(snapshot\)/);
  for (const key of ['ix.board.title1', 'ix.housing.title', 'ix.cross.mortgage']) {
    assert.ok((await readFile(new URL('../lib/i18n/dictionaries/ko.ts', import.meta.url), 'utf8')).includes(`"${key}"`), key);
    assert.ok((await readFile(new URL('../lib/i18n/dictionaries/en.ts', import.meta.url), 'utf8')).includes(`"${key}"`), key);
  }
});
