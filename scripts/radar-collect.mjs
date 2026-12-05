#!/usr/bin/env node
// INDEX WORLD RADAR collector.
//
//   node scripts/radar-collect.mjs            # collect and write data/radar/
//   node scripts/radar-collect.mjs --check    # collect, print, write nothing
//   node scripts/radar-collect.mjs --out=/tmp/radar --now=2026-12-06T00:00:00Z
//
// Zero cost: the World Bank WDI open API needs no key. The run fails closed if
// the dataset licence cannot be verified, and keeps previous readings (marked
// stale) when an individual series is unavailable.

import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { collectRadar } from "../lib/radar/pipeline.ts";
import { validateRadarSnapshot } from "../lib/radar/core.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const checkOnly = args.includes("--check");
const outDir = resolve(root, args.find((arg) => arg.startsWith("--out="))?.slice("--out=".length) ?? "data/radar");
const nowArg = args.find((arg) => arg.startsWith("--now="))?.slice("--now=".length);
const now = nowArg ? new Date(nowArg) : new Date();
if (Number.isNaN(now.getTime())) throw new Error("radar: invalid --now value");

const USER_AGENT = "INDEX-WORLD-RADAR/1.0 (+https://indexworld.app/methodology/)";
const RETRY_DELAYS = [0, 2000, 5000];

const wait = (ms) => new Promise((done) => setTimeout(done, ms));

const fetchOnce = async (url) => {
  let lastError;
  for (const [attempt, delay] of RETRY_DELAYS.entries()) {
    if (delay && attempt > 0) await wait(delay);
    try {
      const response = await fetch(url, {
        headers: { Accept: "application/json, text/html;q=0.9", "User-Agent": USER_AGENT },
        signal: AbortSignal.timeout(30000),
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

async function readPrevious() {
  try {
    const text = await readFile(join(outDir, "latest.json"), "utf8");
    const parsed = JSON.parse(text);
    validateRadarSnapshot(parsed);
    return parsed;
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw new Error(`radar: previous snapshot is not usable (${error.message})`);
  }
}

async function previousList(fileName) {
  try {
    if (fileName.endsWith(".jsonl")) {
      const text = await readFile(join(outDir, fileName), "utf8");
      return text.split("\n").filter(Boolean);
    }
    return JSON.parse(await readFile(join(outDir, fileName), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return fileName.endsWith(".jsonl") ? [] : [];
    throw error;
  }
}

async function writeAtomic(fileName, contents) {
  const target = join(outDir, fileName);
  await mkdir(dirname(target), { recursive: true });
  const temp = `${target}.tmp`;
  await writeFile(temp, contents, "utf8");
  await rename(temp, target);
}

const previous = await readPrevious();
const snapshot = await collectRadar({ fetchOnce, previous, now, scheduleActive: process.env.RADAR_SCHEDULE_ACTIVE === "true" });
validateRadarSnapshot(snapshot);

const summary = [
  `INDEX WORLD RADAR ${snapshot.status.toUpperCase()} · ${snapshot.generated_at}`,
  `entries ${snapshot.counts.entries} (live ${snapshot.counts.live}, stale ${snapshot.counts.stale}) · observations ${snapshot.counts.observations}`,
  `changes ${snapshot.changes.length}${snapshot.changes.length ? `: ${snapshot.changes.slice(-5).map((change) => `${change.kind}:${change.entry_id}:${change.period ?? "-"}`).join(", ")}` : ""}`,
  `failures ${snapshot.failures.length}${snapshot.failures.length ? `: ${snapshot.failures.slice(0, 5).map((failure) => `${failure.entry_id} (${failure.reason})`).join("; ")}` : ""}`,
  `licence ${snapshot.source.licence} verified ${snapshot.licence_check.checked_at}`,
].join("\n");
console.log(summary);

if (!checkOnly) {
  const history = await previousList("changes.json");
  const mergedChanges = [...history, ...snapshot.changes].slice(-240);
  const runs = await previousList("runs.jsonl");
  const runLine = JSON.stringify({
    generated_at: snapshot.generated_at,
    status: snapshot.status,
    live: snapshot.counts.live,
    stale: snapshot.counts.stale,
    changes: snapshot.changes.length,
    failures: snapshot.failures.length,
  });
  const nextRuns = [...runs, runLine].slice(-120);
  await writeAtomic("latest.json", `${JSON.stringify(snapshot, null, 2)}\n`);
  await writeAtomic("changes.json", `${JSON.stringify(mergedChanges, null, 2)}\n`);
  await writeAtomic("runs.jsonl", `${nextRuns.join("\n")}\n`);
  console.log(`wrote ${join(outDir, "latest.json")}`);
}
