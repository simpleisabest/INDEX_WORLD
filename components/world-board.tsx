"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { Spark } from "@/components/board-spark";
import { BoardMatrix } from "@/components/board-matrix";
import { boardRank, validateWorldBoard, type WorldBoard as WorldBoardData } from "@/lib/world-board/core";
import { boardRankLabel, changePercent, formatBoardDelta, formatBoardMagnitude, formatBoardValue } from "@/lib/world-board/format";
import boardJson from "@/data/world-board/latest.json";

const board = boardJson as unknown as WorldBoardData;
validateWorldBoard(board);

export type HousingPanel = {
  unsold: { period: string; value: number; series: { period: string; value: number }[]; yearAgo: number | null };
  completed: { period: string; value: number; yearAgo: number | null } | null;
};

const TILE_IDS = ["gdp_per_capita_ppp", "inflation", "unemployment", "life_expectancy"];

export function WorldBoard({ housing }: { housing: HousingPanel }) {
  const { t, locale, format } = useLocale();
  const isKo = locale === "ko";
  const korea = board.readings.KOR;

  const tiles = TILE_IDS.map((id) => {
    const indicator = board.indicators.find((item) => item.id === id)!;
    const series = korea[id];
    const delta = changePercent(series.latest.value, series.previous?.value ?? null);
    // Colour follows "better or worse for the reader", not the raw sign: a fall
    // in inflation or unemployment is good news even though the number drops.
    const better = delta === null ? null : indicator.direction === "desc" ? delta >= 0 : delta <= 0;
    return { indicator, series, delta, better, rank: boardRank(board, id, "KOR") };
  });

  return (
    <section className="ixb" id="board" aria-labelledby="ixb-title">
      <div className="shell">
        <header className="ixb-head">
          <div className="ixb-head-copy">
            <p className="ixb-kicker">GLOBAL INDEX BOARD · {board.countries.length} {isKo ? "개국" : "countries"} · {board.indicators.length} {isKo ? "개 지표" : "indicators"}</p>
            <h1 id="ixb-title">
              {t("ix.board.title1")} <em>{t("ix.board.title2")}</em>
            </h1>
            <p className="ixb-lede">{t("ix.board.lede")}</p>
          </div>
          <dl className="ixb-meta">
            <div>
              <dt><span className="ixb-live" aria-hidden="true" />{t("ix.board.collected")}</dt>
              <dd>{format.date(board.generated_at, { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Seoul" })} KST</dd>
            </div>
            <div>
              <dt>{t("ix.board.release")}</dt>
              <dd>{format.date(board.source_last_updated, { dateStyle: "medium" })}</dd>
            </div>
            <div>
              <dt>{t("ix.board.licence")}</dt>
              <dd><a href={board.source.datasetUrl} target="_blank" rel="noopener noreferrer">{board.source.licence} ↗</a></dd>
            </div>
          </dl>
        </header>

        <div className="ixb-tiles">
          {tiles.map(({ indicator, series, delta, better, rank }) => (
            <article key={indicator.id} className="ixb-tile">
              <p className="ixb-tile-label">
                <span>{isKo ? "한국" : "Korea"} · {indicator.label[isKo ? "ko" : "en"]}</span>
                <sup>{series.latest.period}</sup>
              </p>
              <strong className="ixb-tile-value">{formatBoardValue(indicator, series.latest.value, locale)}</strong>
              <div className="ixb-tile-foot">
                <Spark values={series.observations.map((point) => point.value)} className={better === false ? "is-bad" : "is-good"} width={96} height={26} />
                <span className={`ixb-delta ${better === false ? "is-bad" : "is-good"}`}>
                  <i aria-hidden="true">{delta === null ? "" : delta > 0 ? "▲" : delta < 0 ? "▼" : "—"} </i>
                  {formatBoardMagnitude(delta, locale)}
                </span>
              </div>
              <p className="ixb-tile-rank">{boardRankLabel(rank, locale)}</p>
            </article>
          ))}
        </div>

        <div id="countries" className="ixb-countries">
          <div className="ixb-section-head">
            <h2>{t("ix.matrix.title")}</h2>
            <p>{t("ix.matrix.side")}</p>
          </div>
          <BoardMatrix />
        </div>

        <aside className="ixb-housing" id="korea-housing" aria-labelledby="ixb-housing-title">
          <div className="ixb-housing-main">
            <p className="ixb-kicker">{t("ix.housing.kicker")}</p>
            <h2 id="ixb-housing-title">{t("ix.housing.title")}</h2>
            <div className="ixb-housing-figures">
              <div>
                <span>{t("ix.housing.unsold")}</span>
                <strong>{format.number(housing.unsold.value)}<small>{isKo ? "호" : ""}</small></strong>
                <em className="is-flat">
                  {housing.unsold.period}
                  {housing.unsold.yearAgo === null ? "" : ` · ${t("ix.housing.yearAgo")} ${formatBoardDelta(housing.unsold.yearAgo, locale)}`}
                </em>
              </div>
              {housing.completed ? (
                <div>
                  <span>{t("ix.housing.completed")}</span>
                  <strong>{format.number(housing.completed.value)}<small>{isKo ? "호" : ""}</small></strong>
                  <em className="is-flat">
                    {housing.completed.period}
                    {housing.completed.yearAgo === null ? "" : ` · ${t("ix.housing.yearAgo")} ${formatBoardDelta(housing.completed.yearAgo, locale)}`}
                  </em>
                </div>
              ) : null}
            </div>
            <Spark values={housing.unsold.series.map((point) => point.value)} className="ixb-housing-spark is-up" width={320} height={54} />
            <p className="ixb-housing-note">{t("ix.housing.note")}</p>
            <div className="ixb-housing-links">
              <Link href="/korea/unsold-housing/">{t("ix.housing.linkUnsold")} →</Link>
              <Link href="/korea/apartment-price-index/">{t("ix.housing.linkPrice")} →</Link>
            </div>
          </div>
          <div className="ixb-housing-side">
            <h3>{t("ix.housing.compareTitle")}</h3>
            <ul>
              <li>
                <Link href="/korea/consumer-price-inflation/">
                  <span>{t("ix.housing.compareInflation")}</span>
                  <strong>{formatBoardValue(board.indicators.find((item) => item.id === "inflation")!, korea.inflation.latest.value, locale)}</strong>
                </Link>
              </li>
              <li>
                <Link href="/korea/gdp-per-capita/">
                  <span>{t("ix.housing.compareIncome")}</span>
                  <strong>{formatBoardValue(board.indicators.find((item) => item.id === "gdp_per_capita_usd")!, korea.gdp_per_capita_usd.latest.value, locale)}</strong>
                </Link>
              </li>
              <li>
                <Link href="/korea/life-expectancy/">
                  <span>{t("ix.housing.compareLife")}</span>
                  <strong>{formatBoardValue(board.indicators.find((item) => item.id === "life_expectancy")!, korea.life_expectancy.latest.value, locale)}</strong>
                </Link>
              </li>
            </ul>
          </div>
        </aside>

        <div className="ixb-cross">
          <a className="ixb-cross-card" href="https://cashcalcpro.com/calculators/mortgage-payment/" target="_blank" rel="noopener noreferrer">
            <span className="ixb-cross-brand">CashCalcPro</span>
            <strong>{t("ix.cross.mortgage")}</strong>
            <p>{t("ix.cross.mortgageNote")}</p>
            <i aria-hidden="true">↗</i>
          </a>
          <a className="ixb-cross-card" href="https://travel.bizaito.com/" target="_blank" rel="noopener noreferrer">
            <span className="ixb-cross-brand">TRAVEL</span>
            <strong>{t("ix.cross.travel")}</strong>
            <p>{t("ix.cross.travelNote")}</p>
            <i aria-hidden="true">↗</i>
          </a>
        </div>
      </div>
    </section>
  );
}
