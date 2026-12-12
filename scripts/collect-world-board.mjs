#!/usr/bin/env node
// INDEX WORLD BOARD collector — the eleven-economy comparison table.
//
//   node scripts/collect-world-board.mjs           # collect and write
//   node scripts/collect-world-board.mjs --check   # collect, print, write nothing
//   node scripts/collect-world-board.mjs --out=/tmp/board --now=2026-12-13T00:00:00Z
//
// Zero cost: the World Bank WDI open API needs no key. The run fails closed when
// the dataset licence or an indicator's metadata cannot be verified, and it
// refuses to write a board that is missing any country or column.

import { createHash } from "node:crypto";
import { mkdir, writeFile, rename } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  boardApiUrl,
  boardCountries,
  boardIndicators,
  boardMetadataUrl,
  boardSource,
  buildBoardSeries,
  parseWorldBankMultiCountry,
  validateWorldBoard,
} from "../lib/world-board/core.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const checkOnly = args.includes("--check");
const outDir = resolve(root, args.find((arg) => arg.startsWith("--out="))?.slice("--out=".length) ?? "data/world-board");
const nowArg = args.find((arg) => arg.startsWith("--now="))?.slice("--now=".length);
const now = nowArg ? new Date(nowArg) : new Date();
if (Number.isNaN(now.getTime())) throw new Error("board: invalid --now value");

const USER_AGENT = "INDEX-WORLD-BOARD/1.0 (+https://indexworld.app/methodology/)";
const RETRY_DELAYS = [0, 2000, 5000];
const HISTORY_LIMIT = 16;
const ISO3S = boardCountries.map((country) => country.iso3);

const wait = (ms) => new Promise((done) => setTimeout(done, ms));

const fetchOnce = async (url) => {
  let lastError;
  for (const [attempt, delay] of RETRY_DELAYS.entries()) {
    if (delay && attempt > 0) await wait(delay);
    try {
      const response = await fetch(url, {
        headers: { Accept: "application/json, text/html;q=0.9", "User-Agent": USER_AGENT },
        signal: AbortSignal.timeout(45000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const text = await response.text();
      if (!text) throw new Error("empty response");
      const isJson = text.trimStart().startsWith("[") || text.trimStart().startsWith("{");
      return { text, json: isJson ? JSON.parse(text) : text };
    } catch (error) {
      lastError = new Error(`${url}: ${error.message}`);
    }
  }
  throw lastError;
};

async function writeAtomic(fileName, contents) {
  const target = join(outDir, fileName);
  await mkdir(dirname(target), { recursive: true });
  const temp = `${target}.tmp`;
  await writeFile(temp, contents, "utf8");
  await rename(temp, target);
}

// 1. Licence gate: the board may only carry data whose public licence is
//    verified on the dataset page during this very run.
const licencePage = await fetchOnce(boardSource.datasetUrl);
if (!/Creative Commons Attribution 4\.0/.test(licencePage.text)) {
  throw new Error("board: licence gate failed — Creative Commons Attribution 4.0 not found on the dataset page");
}
const evidence = createHash("sha256").update(licencePage.text).digest("hex");

const readings = {};
const releases = [];
const failures = [];

for (const indicator of boardIndicators) {
  // 2. Metadata gate: the code must exist, come from the WDI source and still be
  //    the indicator this column promises.
  const metadata = await fetchOnce(boardMetadataUrl(indicator.code));
  const definition = Array.isArray(metadata.json) ? metadata.json[1]?.[0] : undefined;
  const record = definition && typeof definition === "object" ? definition : null;
  const sourceId = record?.source && typeof record.source === "object" ? String(record.source.id) : "";
  if (String(record?.id) !== indicator.code) throw new Error(`board: metadata id mismatch for ${indicator.code}`);
  if (sourceId !== "2") throw new Error(`board: metadata source mismatch for ${indicator.code}`);
  if (typeof record?.name !== "string" || !record.name) throw new Error(`board: metadata name missing for ${indicator.code}`);

  const response = await fetchOnce(boardApiUrl(indicator.code, ISO3S));
  let parsed;
  try {
    parsed = parseWorldBankMultiCountry(response.json, { code: indicator.code, iso3s: ISO3S });
  } catch (error) {
    failures.push(`${indicator.id}: ${error.message}`);
    continue;
  }
  for (const country of boardCountries) {
    const { observations, lastUpdated } = parsed[country.iso3];
    readings[country.iso3] = readings[country.iso3] ?? {};
    // Three decimals keep the committed file small without changing any
    // figure the site prints (money is whole, rates use one decimal).
    const rounded = observations.slice(-HISTORY_LIMIT).map((point) => ({ period: point.period, value: Math.round(point.value * 1000) / 1000 }));
    readings[country.iso3][indicator.id] = buildBoardSeries(rounded);
    releases.push(lastUpdated);
  }
  console.log(`  ${indicator.id.padEnd(22)} ${indicator.code.padEnd(20)} ${boardCountries.length} countries · latest ${parsed.KOR.observations.at(-1).period}`);
}

if (failures.length) throw new Error(`board: ${failures.length} indicator(s) failed:\n${failures.join("\n")}`);

const sourceLastUpdated = releases.sort().at(-1);

/** @type {WorldBoard} */
const board = {
  schema_version: 1,
  generated_at: now.toISOString(),
  source: boardSource,
  licence_check: { checked_at: now.toISOString(), url: boardSource.datasetUrl, evidence_sha256: evidence },
  source_last_updated: sourceLastUpdated,
  countries: boardCountries,
  indicators: boardIndicators,
  readings,
  counts: {
    countries: boardCountries.length,
    indicators: boardIndicators.length,
    readings: boardCountries.length * boardIndicators.length,
  },
};

validateWorldBoard(board);

const korea = board.readings.KOR;
const summary = [
  `INDEX WORLD BOARD · ${board.generated_at}`,
  `countries ${board.countries.length} · indicators ${board.indicators.length} · readings ${board.counts.readings}`,
  `source release ${board.source_last_updated} · licence ${board.source.licence} verified ${board.licence_check.checked_at}`,
  `Korea: GDP/capita PPP ${korea.gdp_per_capita_ppp.latest.period} ${korea.gdp_per_capita_ppp.latest.value.toFixed(0)} · inflation ${korea.inflation.latest.value}% · unemployment ${korea.unemployment.latest.value}%`,
].join("\n");
console.log(summary);

if (!checkOnly) {
  await writeAtomic("latest.json", `${JSON.stringify(board, null, 2)}\n`);
  console.log(`wrote ${join(outDir, "latest.json")}`);
} else {
  console.log("--check: nothing written");
}

// Keep the exported type used from a script context without shipping it.
/** @typedef {{ period: string; value: number }} BoardObservation */
export {};
