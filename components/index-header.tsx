"use client";

import Image from "next/image";
import { FormEvent } from "react";
import { useLocale } from "@/components/locale-provider";
import { LanguagePicker } from "@/components/language-picker";
import { HeaderShareButton } from "@/components/header-share-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { shareTextFor } from "@/lib/share-copy";
import { validateRadarSnapshot, type RadarEntry, type RadarSnapshot } from "@/lib/radar/core";
import { radarUnitLabels, type RadarUnit } from "@/lib/radar/specs";
import radarLatest from "@/data/radar/latest.json";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const snapshot = radarLatest as unknown as RadarSnapshot;
// Build-time gate: a malformed radar snapshot stops the export instead of
// shipping a ticker with invented numbers.
validateRadarSnapshot(snapshot);

const entriesById = new Map(snapshot.entries.map((entry) => [entry.id, entry]));

// The ticker is a reading strip, not a menu: ten readings that move the
// world/korea comparison, each keeping its own reference year.
const TICKER_IDS = [
  "korea_gdp_growth_annual",
  "world_gdp_growth_annual",
  "korea_inflation_cpi_annual",
  "world_inflation_cpi_annual",
  "korea_gdp_per_capita_current_usd",
  "world_gdp_current_usd",
  "korea_life_expectancy_at_birth",
  "korea_internet_users_share",
  "korea_research_spending_share_gdp",
  "korea_urban_population_share",
].filter((id) => entriesById.has(id));

const tickerEntries: RadarEntry[] = TICKER_IDS.map((id) => entriesById.get(id)!).slice(0, 9);

function formatTicker(entry: RadarEntry, locale: string) {
  const ko = locale === "ko";
  const unit = radarUnitLabels(entry.unit as RadarUnit)[ko ? "ko" : "en"];
  const options: Intl.NumberFormatOptions = entry.unit === "usd" || entry.unit === "usd_per_person"
    ? { notation: "compact", maximumFractionDigits: 1 }
    : entry.unit === "person"
      ? { notation: "compact", maximumFractionDigits: 1 }
      : { maximumFractionDigits: entry.decimals };
  const value = new Intl.NumberFormat(ko ? "ko-KR" : "en-US", options).format(entry.latest.value);
  const noSpace = unit === "%" || (ko && ["세", "명", "건"].includes(unit));
  return `${value}${noSpace ? "" : " "}${unit}`;
}

export function IndexHeader() {
  const { t, locale } = useLocale();
  const isKo = locale === "ko";

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const target = document.getElementById("global-search");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
    const siteInput = document.getElementById("site-search-input") as HTMLInputElement | null;
    // The board's own search keeps React state; the header only takes the
    // reader there, so the field never shows a value the app does not hold.
    if (siteInput) window.setTimeout(() => siteInput.focus({ preventScroll: true }), 420);
  };

  const nav = [
    { href: "#board", label: t("ix.nav.board") },
    { href: "#countries", label: t("ix.nav.countries") },
    { href: "#korea-housing", label: t("ix.nav.housing") },
    { href: `${basePath}/guides/`, label: t("ix.nav.guides") },
    { href: `${basePath}/blog/`, label: t("ix.nav.blog") },
  ];

  return (
    <header className="ixh">
      <div className="ixh-bar shell">
        <a className="ixh-brand" href={`${basePath}/`} aria-label="INDEX WORLD Home">
          <Image src={`${basePath}/brand/index-world-logo.webp`} alt="INDEX WORLD" width={2172} height={724} priority sizes="(max-width: 760px) 122px, 158px" />
        </a>

        <nav className="ixh-nav" aria-label={isKo ? "주요 메뉴" : "Main menu"}>
          {nav.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>

        <form className="ixh-search" role="search" onSubmit={submitSearch}>
          <label className="sr-only" htmlFor="ixh-q">{t("ix.search.label")}</label>
          <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="5.6" /><path d="m13.2 13.2 4 4" /></svg>
          <input id="ixh-q" name="q" type="search" placeholder={t("ix.search.placeholder")} autoComplete="off" />
          <button type="submit" aria-label={t("ix.search.label")}>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" /></svg>
          </button>
        </form>

        <div className="ixh-actions">
          <LanguagePicker />
          <ThemeToggle label={t("theme.action")} />
          <HeaderShareButton label={t("share.action")} copied={t("share.copied")} failed={t("share.failed")} title="INDEX WORLD" text={shareTextFor(isKo ? "ko" : "en")} />
        </div>
      </div>

      <div className="ixh-ticker" role="region" aria-label={t("ix.ticker.label")}>
        <div className="ixh-ticker-track">
          <span className="ixh-ticker-kicker">{t("ix.ticker.kicker")}</span>
          {tickerEntries.map((entry) => {
            const delta = entry.change_percent;
            return (
              <a key={entry.id} className="ixh-tick" href="#radar" title={`${entry.title[isKo ? "ko" : "en"]} · ${entry.latest.period}`}>
                <span className="ixh-tick-label">{entry.geography === "korea" ? (isKo ? "한국" : "KR") : (isKo ? "세계" : "World")} {entry.title[isKo ? "ko" : "en"]}</span>
                <strong>{formatTicker(entry, locale)}</strong>
                {delta === null ? null : (
                  <em className={delta > 0 ? "is-up" : delta < 0 ? "is-down" : ""}>
                    {delta > 0 ? "▲" : delta < 0 ? "▼" : "—"} {Math.abs(delta).toFixed(1)}%
                  </em>
                )}
                <sup>{entry.latest.period}</sup>
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}

