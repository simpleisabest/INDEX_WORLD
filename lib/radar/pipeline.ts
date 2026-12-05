// RADAR pipeline: licence gate → indicator metadata gate → series collection →
// change detection. Network access is injected so tests run fully offline and
// the collector stays a thin CLI.

import { createHash } from "node:crypto";
import {
  radarGeographies,
  radarIndicatorSpecs,
  radarEntryId,
  radarSource,
} from "./specs.ts";
import {
  buildRadarEntry,
  diffEntry,
  parseWorldBankSeries,
  radarApiUrl,
  radarCounts,
  radarMetadataUrl,
  type RadarChange,
  type RadarEntry,
  type RadarSnapshot,
} from "./core.ts";

export type RadarFetchResult = { text: string; json?: unknown };
export type RadarFetcher = (url: string) => Promise<RadarFetchResult>;

// Long histories are not needed for a radar and would grow the committed file
// every day; the newest 25 annual readings are kept per series.
export const RADAR_HISTORY_LIMIT = 25;

export type CollectRadarOptions = {
  fetchOnce: RadarFetcher;
  previous: RadarSnapshot | null;
  now?: Date;
  scheduleActive?: boolean;
};

export async function collectRadar({ fetchOnce, previous, now = new Date(), scheduleActive = false }: CollectRadarOptions): Promise<RadarSnapshot> {
  const generatedAt = now.toISOString();

  // 1. Licence gate. The radar may only carry data whose public licence is
  //    verified on the dataset page during this very run.
  const licencePage = await fetchOnce(radarSource.datasetUrl);
  if (!/Creative Commons Attribution 4\.0/.test(licencePage.text)) {
    throw new Error("radar: licence gate failed — Creative Commons Attribution 4.0 not found on the dataset page");
  }
  const licenceEvidence = createHash("sha256").update(licencePage.text).digest("hex");

  const previousById = new Map((previous?.entries ?? []).map((entry) => [entry.id, entry]));
  const entries: RadarEntry[] = [];
  const failures: RadarSnapshot["failures"] = [];
  const changes: RadarChange[] = [];

  for (const spec of radarIndicatorSpecs) {
    // 2. Metadata gate: the code must exist, belong to the WDI source and be the
    //    indicator we curate, not a substitute returned after an upstream change.
    try {
      const metadata = await fetchOnce(radarMetadataUrl(spec.code));
      const definition = Array.isArray(metadata.json) ? (metadata.json[1] as unknown[] | undefined)?.[0] : undefined;
      const record = definition && typeof definition === "object" ? (definition as Record<string, unknown>) : null;
      const source = record?.source && typeof record.source === "object" ? (record.source as Record<string, unknown>) : null;
      if (String(record?.id) !== spec.code) throw new Error(`metadata id mismatch for ${spec.code}`);
      if (String(source?.id) !== "2") throw new Error(`metadata source mismatch for ${spec.code}`);
      if (typeof record?.name !== "string" || record.name.length === 0) throw new Error(`metadata name missing for ${spec.code}`);
    } catch (error) {
      for (const geography of radarGeographies) {
        const id = radarEntryId(spec, geography.id);
        const carried = previousById.get(id);
        if (carried) entries.push({ ...carried, status: "stale" });
        failures.push({ entry_id: id, reason: `metadata gate: ${(error as Error).message}` });
      }
      continue;
    }

    for (const geography of radarGeographies) {
      const id = radarEntryId(spec, geography.id);
      try {
        const response = await fetchOnce(radarApiUrl(spec.code, geography.iso3));
        const parsed = parseWorldBankSeries(response.json, { code: spec.code, iso3: geography.iso3 });
        const entry = buildRadarEntry({
          id,
          indicatorId: spec.id,
          code: spec.code,
          geography: geography.id,
          category: spec.category,
          unit: spec.unit,
          decimals: spec.decimals,
          title: spec.title,
          sourceLastUpdated: parsed.lastUpdated,
          lastSuccessAt: generatedAt,
          observations: parsed.observations.slice(-RADAR_HISTORY_LIMIT),
        });
        entries.push(entry);
        changes.push(...diffEntry(previousById.get(id), entry, generatedAt));
      } catch (error) {
        const carried = previousById.get(id);
        if (carried) entries.push({ ...carried, status: "stale" });
        failures.push({ entry_id: id, reason: (error as Error).message });
      }
    }
  }

  if (!entries.length) throw new Error("radar: no entries collected and no previous snapshot to preserve");

  const geographyOrder = radarGeographies.map((geography) => geography.id as string);
  entries.sort((a, b) => {
    const specDelta = radarIndicatorSpecs.findIndex((spec) => spec.id === a.indicator_id) - radarIndicatorSpecs.findIndex((spec) => spec.id === b.indicator_id);
    if (specDelta !== 0) return specDelta;
    return geographyOrder.indexOf(a.geography) - geographyOrder.indexOf(b.geography);
  });

  return {
    schema_version: 1,
    generated_at: generatedAt,
    source: radarSource,
    licence_check: { checked_at: generatedAt, url: radarSource.datasetUrl, evidence_sha256: licenceEvidence },
    status: failures.length ? "partial" : "live",
    schedule: { cadence: "daily", time_kst: "06:00", active: scheduleActive },
    entries,
    changes,
    failures,
    counts: radarCounts(entries),
  };
}

