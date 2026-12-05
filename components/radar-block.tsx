"use client";

import { useLocale } from "@/components/locale-provider";
import { validateRadarSnapshot, type RadarEntry, type RadarSnapshot } from "@/lib/radar/core";
import {
  radarGeographies,
  radarIndicatorSpecs,
  radarSource,
  radarUnitLabels,
  type RadarUnit,
} from "@/lib/radar/specs";
import type { TranslationKey } from "@/lib/i18n/dictionaries/en";
import radarLatest from "@/data/radar/latest.json";

const snapshot = radarLatest as unknown as RadarSnapshot;
// Build-time gate: a malformed snapshot stops the export instead of shipping.
validateRadarSnapshot(snapshot);

const entriesById = new Map(snapshot.entries.map((entry) => [entry.id, entry]));
const worldLabel = radarGeographies[0].label;
const koreaLabel = radarGeographies[1].label;

const changeLabels: Record<string, TranslationKey> = {
  new_observation: "radar.feedObservation",
  revision: "radar.feedRevision",
  removed_observation: "radar.feedRemoved",
  new_release: "radar.feedRelease",
};

export function RadarBlock() {
  const { locale, format, t } = useLocale();
  const isKo = locale === "ko";

  const formatValue = (entry: RadarEntry, value: number) => {
    const unit = radarUnitLabels(entry.unit as RadarUnit)[isKo ? "ko" : "en"];
    // Money is abbreviated because the magnitudes are unreadable otherwise;
    // everything else keeps its exact figure with thousands separators.
    const options: Intl.NumberFormatOptions = entry.unit === "usd" || entry.unit === "usd_per_person"
      ? { notation: "compact", maximumFractionDigits: 2 }
      : { maximumFractionDigits: entry.decimals };
    const noSpace = unit === "%" || (isKo && ["세", "명", "건"].includes(unit));
    return `${format.number(value, options)}${noSpace ? "" : " "}${unit}`;
  };
  const formatDelta = (entry: RadarEntry) => entry.change_percent === null
    ? "—"
    : `${entry.change_percent > 0 ? "+" : ""}${format.number(entry.change_percent, { maximumFractionDigits: 1 })}%`;

  const latestRelease = snapshot.entries.map((entry) => entry.source_last_updated).sort().at(-1) ?? "";
  const feed = snapshot.changes.length
    ? snapshot.changes.slice(-6).reverse().map((change) => {
      const entry = entriesById.get(change.entry_id);
      const values = change.kind === "new_release"
        ? `${t("radar.feedReleaseDetail")} ${change.source_last_updated}`
        : change.kind === "removed_observation"
          ? `${change.period} · ${entry ? formatValue(entry, change.previous_value ?? 0) : ""} → —`
          : `${change.period} · ${entry ? formatValue(entry, change.previous_value ?? 0) : ""} → ${entry ? formatValue(entry, change.value ?? 0) : ""}`;
      return {
        key: `${change.entry_id}-${change.kind}-${change.period ?? "release"}`,
        tag: t(changeLabels[change.kind] ?? "radar.feedObservation"),
        title: entry ? `${entry.title[isKo ? "ko" : "en"]} · ${entry.geography === "world" ? worldLabel[isKo ? "ko" : "en"] : koreaLabel[isKo ? "ko" : "en"]}` : change.entry_id,
        detail: values,
      };
    })
    : [...snapshot.entries]
      .sort((a, b) => Number(b.latest.period) - Number(a.latest.period))
      .slice(0, 6)
      .map((entry) => ({
        key: entry.id,
        tag: entry.latest.period,
        title: `${entry.title[isKo ? "ko" : "en"]} · ${entry.geography === "world" ? worldLabel[isKo ? "ko" : "en"] : koreaLabel[isKo ? "ko" : "en"]}`,
        detail: `${formatValue(entry, entry.latest.value)} · ${t("radar.changeLabel")} ${formatDelta(entry)}`,
      }));

  return (
    <section className="radar-section" id="radar" aria-labelledby="radar-heading">
      <div className="shell">
        <div className="radar-heading">
          <div>
            <p>INDEX WORLD RADAR · {radarSource.licence}</p>
            <h2 id="radar-heading">{t("radar.heading")}</h2>
            <p className="radar-lede">{t("radar.description")}</p>
          </div>
          <dl className="radar-status">
            <div>
              <dt>{t("radar.collected")}</dt>
              <dd>{format.date(snapshot.generated_at, { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Seoul" })} KST</dd>
            </div>
            <div>
              <dt>{t("radar.release")}</dt>
              <dd>{latestRelease ? format.date(latestRelease, { dateStyle: "medium" }) : "—"}</dd>
            </div>
            <div>
              <dt>{t("radar.indicators")}</dt>
              <dd>{t("radar.series", { n: String(snapshot.counts.entries) })}</dd>
            </div>
            <div>
              <dt>{t("radar.next")}</dt>
              <dd>{snapshot.schedule.active ? t("radar.nextValue") : t("radar.nextManual")}</dd>
            </div>
          </dl>
        </div>

        <div className="radar-body">
          <div className="radar-table-wrap">
            <table className="radar-table">
              <caption className="sr-only">
                {isKo ? "세계와 대한민국의 최신 공식 연간 지표" : "Latest official annual indicators for the world and the Republic of Korea"}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{t("radar.indicator")}</th>
                  <th scope="col">{t("radar.period")}</th>
                  <th scope="col">{t("radar.world")}</th>
                  <th scope="col">{t("radar.korea")}</th>
                  <th scope="col">{t("radar.change")}</th>
                </tr>
              </thead>
              <tbody>
                {radarIndicatorSpecs.map((spec) => {
                  const world = entriesById.get(`world_${spec.id}`);
                  const korea = entriesById.get(`korea_${spec.id}`);
                  const delta = world?.change_percent ?? null;
                  return (
                    <tr key={spec.id}>
                      <th scope="row">
                        <span className={`radar-cat cat-${spec.category}`}>{t(`radar.category.${spec.category}` as TranslationKey)}</span>
                        {spec.title[isKo ? "ko" : "en"]}
                      </th>
                      <td className="radar-period">{world?.latest.period ?? korea?.latest.period ?? "—"}</td>
                      <td>{world ? formatValue(world, world.latest.value) : "—"}</td>
                      <td>{korea ? formatValue(korea, korea.latest.value) : "—"}</td>
                      <td className={delta === null ? "flat" : delta < 0 ? "down" : "up"}>{world ? formatDelta(world) : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="radar-note">
              {t("radar.method")}{" "}
              <a href={radarSource.datasetUrl} target="_blank" rel="noreferrer noopener">
                {radarSource.attribution} ↗
              </a>
            </p>
          </div>

          <div className="radar-side">
          <aside className="radar-feed" aria-labelledby="radar-feed-heading">
            <h3 id="radar-feed-heading">{snapshot.changes.length ? t("radar.feedHeading") : t("radar.feedLatest")}</h3>
            <p>{snapshot.changes.length ? t("radar.feedDescription") : t("radar.feedLatestDescription")}</p>
            {feed.length ? (
              <ol>
                {feed.map((item) => (
                  <li key={item.key}>
                    <span>{item.tag}</span>
                    <strong>{item.title}</strong>
                    <small>{item.detail}</small>
                  </li>
                ))}
              </ol>
            ) : <p className="radar-feed-empty">{t("radar.feedEmpty")}</p>}
            <a className="radar-feed-source" href={radarSource.documentationUrl} target="_blank" rel="noreferrer noopener">
              {t("radar.sourceLine")} ↗
            </a>
          </aside>
          <aside className="radar-legend" aria-labelledby="radar-legend-heading">
            <h3 id="radar-legend-heading">{t("radar.legendHeading")}</h3>
            <ul>
              <li><span>{t("radar.feedObservation")}</span>{t("radar.legendObservation")}</li>
              <li><span>{t("radar.feedRevision")}</span>{t("radar.legendRevision")}</li>
              <li><span>{t("radar.feedRemoved")}</span>{t("radar.legendRemoved")}</li>
              <li><span>{t("radar.feedRelease")}</span>{t("radar.legendRelease")}</li>
            </ul>
          </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
