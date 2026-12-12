"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { Spark } from "@/components/board-spark";
import { boardRank, validateWorldBoard, type BoardIndicator, type WorldBoard } from "@/lib/world-board/core";
import { boardRankLabel, formatBoardMagnitude, changePercent, formatBoardValue } from "@/lib/world-board/format";
import type { TranslationKey } from "@/lib/i18n/dictionaries/en";
import boardJson from "@/data/world-board/latest.json";

const board = boardJson as unknown as WorldBoard;
// Build-time gate: a malformed board stops the export instead of shipping.
validateWorldBoard(board);

type ColumnGroup = { id: string; labelKey: TranslationKey; ids: string[] };

const GROUPS: ColumnGroup[] = [
  { id: "core", labelKey: "ix.metric.core", ids: ["gdp_per_capita_ppp", "inflation", "unemployment", "life_expectancy", "population"] },
  { id: "income", labelKey: "ix.metric.income", ids: ["gdp_per_capita_ppp", "gdp_per_capita_usd", "household_spending_pc"] },
  { id: "prices", labelKey: "ix.metric.prices", ids: ["inflation", "unemployment"] },
  { id: "people", labelKey: "ix.metric.people", ids: ["population", "urban_share", "life_expectancy"] },
];

const REGIONS: { id: string; labelKey: TranslationKey }[] = [
  { id: "all", labelKey: "ix.filter.all" },
  { id: "asia", labelKey: "ix.filter.asia" },
  { id: "europe", labelKey: "ix.filter.europe" },
  { id: "north-america", labelKey: "ix.filter.northAmerica" },
  { id: "oceania", labelKey: "ix.filter.oceania" },
];

function indicatorById(id: string): BoardIndicator {
  const found = board.indicators.find((item) => item.id === id);
  if (!found) throw new Error(`board: unknown column ${id}`);
  return found;
}

export function BoardMatrix() {
  const { t, locale } = useLocale();
  const isKo = locale === "ko";
  const [region, setRegion] = useState("all");
  const [groupId, setGroupId] = useState("core");
  const [sort, setSort] = useState<{ id: string; dir: "asc" | "desc" }>({ id: "gdp_per_capita_ppp", dir: "desc" });

  const group = GROUPS.find((item) => item.id === groupId) ?? GROUPS[0];
  const columns = group.ids.map(indicatorById);

  const rows = useMemo(() => {
    const visible = board.countries.filter((country) => region === "all" || country.region === region);
    const sortIndicator = indicatorById(sort.id);
    const sign = sort.dir === "desc" ? -1 : 1;
    return visible
      .map((country) => ({ country, reading: board.readings[country.iso3]?.[sortIndicator.id] }))
      .sort((a, b) => {
        const av = a.reading?.latest.value ?? Number.NEGATIVE_INFINITY;
        const bv = b.reading?.latest.value ?? Number.NEGATIVE_INFINITY;
        return (av - bv) * sign || a.country.iso3.localeCompare(b.country.iso3);
      });
  }, [region, sort]);

  const maxima = useMemo(() => {
    const map = new Map<string, number>();
    for (const column of columns) {
      const values = rows.map((row) => board.readings[row.country.iso3]?.[column.id]?.latest.value ?? 0);
      map.set(column.id, Math.max(...values, 0) || 1);
    }
    return map;
  }, [columns, rows]);

  // The reference year of a column is the year most of its visible cells share;
  // a cell whose own year differs prints it, so nothing looks fresher than it is.
  const columnPeriod = useMemo(() => {
    const map = new Map<string, string>();
    for (const column of columns) {
      const periods = rows.map((row) => board.readings[row.country.iso3]?.[column.id]?.latest.period).filter(Boolean) as string[];
      const counts = new Map<string, number>();
      for (const period of periods) counts.set(period, (counts.get(period) ?? 0) + 1);
      map.set(column.id, [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "");
    }
    return map;
  }, [columns, rows]);

  const toggleSort = (indicator: BoardIndicator) => {
    setSort((current) => (
      current.id === indicator.id
        ? { id: indicator.id, dir: current.dir === "desc" ? "asc" : "desc" }
        : { id: indicator.id, dir: indicator.direction === "asc" ? "asc" : "desc" }
    ));
  };

  return (
    <div className="ixb-matrix">
      <div className="ixb-toolbar">
        <div className="ixb-chips" role="group" aria-label={t("ix.filter.region")}>
          {REGIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="ixb-chip"
              aria-pressed={region === item.id}
              onClick={() => setRegion(item.id)}
            >
              {t(item.labelKey)}
            </button>
          ))}
        </div>
        <div className="ixb-chips ixb-chips-metric" role="group" aria-label={t("ix.filter.columns")}>
          {GROUPS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="ixb-chip"
              aria-pressed={groupId === item.id}
              onClick={() => {
                setGroupId(item.id);
                if (!item.ids.includes(sort.id)) {
                  const next = indicatorById(item.ids[0]);
                  setSort({ id: next.id, dir: next.direction === "asc" ? "asc" : "desc" });
                }
              }}
            >
              {t(item.labelKey)}
            </button>
          ))}
        </div>
      </div>

      <div className="ixb-table-wrap">
        <table className="ixb-table">
          <caption className="sr-only">{t("ix.matrix.caption")}</caption>
          <thead>
            <tr>
              <th scope="col" className="ixb-th-country">
                {t("ix.column.country")}
                <span>{rows.length}</span>
              </th>
              {columns.map((column) => {
                const active = sort.id === column.id;
                const bestFirst = column.direction === "asc" ? t("ix.column.lowerBetter") : t("ix.column.higherBetter");
                return (
                  <th key={column.id} scope="col" aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
                    <button type="button" className="ixb-th-btn" onClick={() => toggleSort(column)} title={`${column.definition[isKo ? "ko" : "en"]} · ${bestFirst}`}>
                      <span>{column.label[isKo ? "ko" : "en"]}</span>
                      <sup>{columnPeriod.get(column.id)}</sup>
                      <i aria-hidden="true" className={active ? (sort.dir === "desc" ? "is-desc" : "is-asc") : ""}>{active ? (sort.dir === "desc" ? "↓" : "↑") : "↕"}</i>
                    </button>
                  </th>
                );
              })}
              <th scope="col" className="ixb-th-trend">{t("ix.column.trend")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ country }) => {
              const sortIndicator = indicatorById(sort.id);
              const trend = board.readings[country.iso3]?.[sortIndicator.id];
              const trendChange = trend ? changePercent(trend.latest.value, trend.previous?.value ?? null) : null;
              const trendBetter = trendChange === null ? null : sortIndicator.direction === "desc" ? trendChange >= 0 : trendChange <= 0;
              const rank = boardRank(board, sort.id, country.iso3);
              return (
                <tr key={country.iso3} className={country.iso3 === "KOR" ? "is-korea" : ""}>
                  <th scope="row" className="ixb-country">
                    <span className="ixb-iso">{country.iso3}</span>
                    <span className="ixb-name">{country.label[isKo ? "ko" : "en"]}</span>
                    <span className="ixb-rank" title={t("ix.column.rank")}>{country.iso3 === "KOR" ? boardRankLabel(rank, locale) : ""}</span>
                  </th>
                  {columns.map((column) => {
                    const series = board.readings[country.iso3]?.[column.id];
                    if (!series) return <td key={column.id} data-label={column.short[isKo ? "ko" : "en"]}>—</td>;
                    const max = maxima.get(column.id) ?? 1;
                    const width = Math.max(2, Math.min(100, (series.latest.value / max) * 100));
                    const ownPeriod = series.latest.period !== columnPeriod.get(column.id);
                    return (
                      <td key={column.id} data-label={column.short[isKo ? "ko" : "en"]} className={sort.id === column.id ? "is-sorted" : ""}>
                        <span className="ixb-value">
                          {formatBoardValue(column, series.latest.value, locale)}
                          {ownPeriod ? <sup>{series.latest.period}</sup> : null}
                        </span>
                        <span className="ixb-bar" aria-hidden="true"><i style={{ width: `${width}%` }} /></span>
                      </td>
                    );
                  })}
                  <td data-label={t("ix.column.trend")} className="ixb-trend">
                    <Spark values={trend?.observations.map((point) => point.value) ?? []} className={trendBetter === false ? "is-bad" : "is-good"} />
                    <span className={`ixb-trend-delta ${trendBetter === false ? "is-bad" : "is-good"}`}>
                      <i aria-hidden="true">{trendChange === null ? "" : trendChange > 0 ? "▲" : trendChange < 0 ? "▼" : "—"} </i>
                      {formatBoardMagnitude(trendChange, locale)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="ixb-note">
        {t("ix.matrix.note")}{" "}
        <a href={board.source.datasetUrl} target="_blank" rel="noopener noreferrer">{board.source.attribution} ↗</a>
      </p>
    </div>
  );
}
