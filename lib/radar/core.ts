// Core radar contracts: parse official World Bank responses into a strict,
// provenance-bearing snapshot, validate it, and diff two snapshots into the
// "what changed" feed. Pure functions only — no network, no filesystem — so the
// same code runs in the collector, the tests and the static site build.

import { radarGeographies, radarSource, type Bilingual } from "./specs.ts";

export type RadarObservation = { period: string; value: number };

export type RadarChangeKind = "new_observation" | "revision" | "removed_observation" | "new_release";

export type RadarChange = {
  entry_id: string;
  indicator_code: string;
  geography: string;
  kind: RadarChangeKind;
  title: Bilingual;
  period: string | null;
  previous_value: number | null;
  value: number | null;
  detected_at: string;
  source_last_updated: string;
};

export type RadarEntry = {
  id: string;
  indicator_id: string;
  indicator_code: string;
  geography: string;
  country_iso3: string;
  category: string;
  unit: string;
  decimals: number;
  title: Bilingual;
  status: "live" | "stale";
  source_last_updated: string;
  last_success_at: string;
  latest: RadarObservation;
  previous: RadarObservation | null;
  change: number | null;
  change_percent: number | null;
  observations: RadarObservation[];
  api_url: string;
  source_url: string;
};

export type RadarSnapshot = {
  schema_version: 1;
  generated_at: string;
  source: typeof radarSource;
  licence_check: { checked_at: string; url: string; evidence_sha256: string };
  status: "live" | "partial";
  schedule: { cadence: "daily"; time_kst: string; active: boolean };
  entries: RadarEntry[];
  changes: RadarChange[];
  failures: { entry_id: string; reason: string }[];
  counts: { entries: number; live: number; stale: number; observations: number };
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const YEAR = /^\d{4}$/;

function asRecord(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("radar: expected an object");
  return value as Record<string, unknown>;
}

function asNumber(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) throw new Error("radar: expected a finite number");
  return value;
}

function asString(value: unknown): string {
  if (typeof value !== "string" || value.length === 0) throw new Error("radar: expected a non-empty string");
  return value;
}

function nearlyEqual(a: number, b: number) {
  const scale = Math.max(Math.abs(a), Math.abs(b), 1);
  return Math.abs(a - b) <= scale * 1e-9;
}

export function radarApiUrl(code: string, iso3: string) {
  const query = `format=json&per_page=1000&date=1960:2100`;
  return `${radarSource.apiBase}/country/${iso3}/indicator/${code}?${query}`;
}

export function radarMetadataUrl(code: string) {
  return `${radarSource.apiBase}/indicator/${code}?format=json`;
}

export function radarSourceUrl(code: string, iso3: string) {
  const base = `https://data.worldbank.org/indicator/${code}`;
  return iso3 === radarGeographies[0].iso3 ? base : `${base}?locations=${iso3 === "KOR" ? "KR" : iso3}`;
}

/**
 * Parses one World Bank v2 indicator response. Rejects anything whose shape,
 * source, country, period or status does not match the requested query, so a
 * silent upstream change can never be published as a radar reading.
 */
export function parseWorldBankSeries(payload: unknown, options: { code: string; iso3: string }) {
  if (!Array.isArray(payload) || payload.length !== 2) throw new Error("radar: unexpected API envelope");
  const header = asRecord(payload[0]);
  const rows = payload[1];
  if (!Array.isArray(rows)) throw new Error("radar: unexpected API rows");
  if (asNumber(header.pages) !== 1) throw new Error("radar: paginated series requires per_page review");
  if (String(header.sourceid) !== "2") throw new Error("radar: series is not from the WDI source");
  if (asNumber(header.total) !== rows.length) throw new Error("radar: incomplete series");
  const lastUpdated = asString(header.lastupdated);
  if (!ISO_DATE.test(lastUpdated)) throw new Error("radar: source last-updated date missing");

  const observations: RadarObservation[] = [];
  const seen = new Set<string>();
  let skippedProvisional = 0;
  for (const raw of rows) {
    const row = asRecord(raw);
    const indicator = asRecord(row.indicator);
    if (String(indicator.id) !== options.code) throw new Error("radar: indicator mismatch");
    if (String(row.countryiso3code) !== options.iso3) throw new Error("radar: geography mismatch");
    const period = String(row.date);
    if (!YEAR.test(period)) throw new Error("radar: non-annual period");
    if (row.value === null || row.value === undefined) continue;
    if (String(row.obs_status ?? "") !== "") {
      // Provisional or estimated values stay out of the radar until the official
      // source finalises them; they are counted, not displayed.
      skippedProvisional += 1;
      continue;
    }
    if (seen.has(period)) throw new Error("radar: duplicate period");
    seen.add(period);
    observations.push({ period, value: asNumber(row.value) });
  }
  if (observations.length < 2) throw new Error("radar: series needs at least two observations");
  observations.sort((a, b) => Number(a.period) - Number(b.period));
  return { observations, lastUpdated, skippedProvisional };
}

export function computeChange(latest: RadarObservation, previous: RadarObservation | null) {
  if (!previous) return { change: null, change_percent: null };
  const change = latest.value - previous.value;
  const change_percent = previous.value === 0 ? null : (change / Math.abs(previous.value)) * 100;
  return { change, change_percent };
}

export type RadarEntryInput = {
  id: string;
  indicatorId: string;
  code: string;
  geography: string;
  category: string;
  unit: string;
  decimals: number;
  title: Bilingual;
  sourceLastUpdated: string;
  lastSuccessAt: string;
  observations: RadarObservation[];
};

export function buildRadarEntry(input: RadarEntryInput): RadarEntry {
  const observations = [...input.observations].sort((a, b) => Number(a.period) - Number(b.period));
  const latest = observations.at(-1);
  if (!latest) throw new Error("radar: entry without observations");
  const previous = observations.length > 1 ? observations[observations.length - 2] : null;
  const { change, change_percent } = computeChange(latest, previous);
  const iso3 = input.geography === "world" ? "WLD" : "KOR";
  return {
    id: input.id,
    indicator_id: input.indicatorId,
    indicator_code: input.code,
    geography: input.geography,
    country_iso3: iso3,
    category: input.category,
    unit: input.unit,
    decimals: input.decimals,
    title: input.title,
    status: "live",
    source_last_updated: input.sourceLastUpdated,
    last_success_at: input.lastSuccessAt,
    latest,
    previous,
    change,
    change_percent,
    observations,
    api_url: radarApiUrl(input.code, iso3),
    source_url: radarSourceUrl(input.code, iso3),
  };
}

/** Compares a fresh entry with the previously committed one. */
export function diffEntry(previous: RadarEntry | undefined, current: RadarEntry, detectedAt: string): RadarChange[] {
  if (!previous) return [];
  const base = {
    entry_id: current.id,
    indicator_code: current.indicator_code,
    geography: current.geography,
    title: current.title,
    detected_at: detectedAt,
    source_last_updated: current.source_last_updated,
  };
  const changes: RadarChange[] = [];
  if (previous.source_last_updated !== current.source_last_updated) {
    changes.push({ ...base, kind: "new_release", period: current.latest.period, previous_value: null, value: current.latest.value });
  }
  const priorByPeriod = new Map(previous.observations.map((point) => [point.period, point.value]));
  const currentByPeriod = new Map(current.observations.map((point) => [point.period, point.value]));
  const revisions: RadarChange[] = [];
  for (const point of current.observations) {
    const before = priorByPeriod.get(point.period);
    if (before !== undefined && !nearlyEqual(before, point.value)) {
      revisions.push({ ...base, kind: "revision", period: point.period, previous_value: before, value: point.value });
    }
  }
  // Upstream revisions can touch long histories; surface only the newest few.
  changes.push(...revisions.slice(-4));
  if (previous.latest.period !== current.latest.period) {
    changes.push({
      ...base, kind: "new_observation", period: current.latest.period,
      previous_value: previous.latest.value, value: current.latest.value,
    });
  }
  for (const point of previous.observations) {
    if (!currentByPeriod.has(point.period)) {
      changes.push({ ...base, kind: "removed_observation", period: point.period, previous_value: point.value, value: null });
    }
  }
  return changes;
}

export function radarCounts(entries: RadarEntry[]) {
  return {
    entries: entries.length,
    live: entries.filter((entry) => entry.status === "live").length,
    stale: entries.filter((entry) => entry.status === "stale").length,
    observations: entries.reduce((total, entry) => total + entry.observations.length, 0),
  };
}

/** Structural gate for a committed snapshot. The site build imports this data. */
export function validateRadarSnapshot(snapshot: RadarSnapshot): true {
  if (snapshot.schema_version !== 1) throw new Error("radar: unsupported schema");
  if (!Number.isFinite(Date.parse(snapshot.generated_at))) throw new Error("radar: invalid generated_at");
  if (snapshot.source?.licence !== "CC BY 4.0" || snapshot.source?.licenceUrl !== radarSource.licenceUrl) throw new Error("radar: source licence missing");
  if (!ISO_DATE.test(snapshot.licence_check?.checked_at.slice(0, 10)) || !snapshot.licence_check?.evidence_sha256) throw new Error("radar: licence evidence missing");
  if (!snapshot.entries.length) throw new Error("radar: empty snapshot");
  if (snapshot.status !== "live" && snapshot.status !== "partial") throw new Error("radar: invalid status");
  // Older snapshots predate the schedule block; when present it must be exact.
  if (snapshot.schedule !== undefined && (snapshot.schedule.cadence !== "daily" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(snapshot.schedule.time_kst ?? "") || typeof snapshot.schedule.active !== "boolean")) throw new Error("radar: schedule invalid");
  const ids = new Set<string>();
  for (const entry of snapshot.entries) {
    if (!entry.id || ids.has(entry.id)) throw new Error("radar: duplicate entry");
    ids.add(entry.id);
    if (entry.status !== "live" && entry.status !== "stale") throw new Error("radar: invalid entry status");
    if (!entry.indicator_code || !entry.indicator_id) throw new Error("radar: entry without indicator");
    if (!entry.title?.ko || !entry.title?.en) throw new Error("radar: entry without bilingual title");
    if (!entry.observations.length) throw new Error("radar: entry without observations");
    for (const point of entry.observations) {
      if (!YEAR.test(point.period) || !Number.isFinite(point.value)) throw new Error("radar: invalid observation");
    }
    const periods = entry.observations.map((point) => point.period);
    if (new Set(periods).size !== periods.length) throw new Error("radar: duplicate period in entry");
    if (entry.latest.period !== periods.at(-1)) throw new Error("radar: latest is not the newest observation");
    if (!ISO_DATE.test(entry.source_last_updated) || !Number.isFinite(Date.parse(entry.last_success_at))) throw new Error("radar: entry without retrieval provenance");
    if (!entry.source_url.startsWith("https://data.worldbank.org/indicator/")) throw new Error("radar: entry without official source URL");
  }
  const counts = radarCounts(snapshot.entries);
  if (counts.entries !== snapshot.counts.entries || counts.live !== snapshot.counts.live || counts.stale !== snapshot.counts.stale) throw new Error("radar: counts mismatch");
  for (const change of snapshot.changes) {
    if (!["new_observation", "revision", "removed_observation", "new_release"].includes(change.kind)) throw new Error("radar: invalid change kind");
    if (!ids.has(change.entry_id)) throw new Error("radar: change without entry");
  }
  return true;
}
