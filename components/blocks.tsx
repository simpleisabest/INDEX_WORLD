"use client";

import Image from "next/image";
import { useLocale } from "@/components/locale-provider";
import { FamilyGrid } from "@/components/family-grid";
import { MascotMark } from "@/components/brand/mascot-mark";
import { HeaderShareButton } from "@/components/header-share-button";
import { localeNames, locales, type Locale } from "@/lib/i18n/config";
import { DiscoveryBlock } from "@/components/discovery-block";
import { latestPopulationObservation, populationObservations } from "@/lib/data/population";
import { operator, operatorSummary } from "@/lib/site";

const iconBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <>
      <MascotMark size={footer ? 30 : 36} iconSrc={`${iconBasePath}/icons/icon-192.png`} />
      <span className="brand-copy">
        <span className="brand-wordmark">
          <b>INDEX</b>
          <em>WORLD</em>
          <small>™</small>
        </span>
      </span>
    </>
  );
}

export function HeaderBlock() {
  const { locale, setLocale, isLoading, t } = useLocale();
  return (
    <header className="site-header shell">
      <a className="brand" href={`${iconBasePath}/`} aria-label="INDEX WORLD Home">
        <BrandLogo />
      </a>
      <nav className="header-nav" aria-label="주요 메뉴">
        <span className="country-selector" aria-label="Country"><span>COUNTRY</span><strong>{t("nav.korea")}</strong></span>
        <label className="language">
          <span className="sr-only">Language</span>
          <span aria-hidden="true">○</span>
          <select value={locale} onChange={(event) => setLocale(event.target.value as Locale)} aria-label="Language" disabled={isLoading}>
            {locales.map((code) => <option key={code} value={code}>{localeNames[code]}</option>)}
          </select>
        </label>
        <HeaderShareButton label={t("share.action")} copied={t("share.copied")} failed={t("share.failed")} title="INDEX WORLD" />
      </nav>
    </header>
  );
}

export function HeroBlock() {
  const { t, format } = useLocale();
  const recent = populationObservations.slice(-8);
  const min = Math.min(...recent.map((item) => item.value));
  const max = Math.max(...recent.map((item) => item.value));
  const path = recent.map((item,index)=>`${index?"L":"M"}${index/(recent.length-1)*220},${8+(max-item.value)/Math.max(max-min,1)*54}`).join(" ");
  return (
    <section className="hero-photo shell" id="top">
      <Image className="hero-photo-image" src={`${iconBasePath}/brand/seoul-data-hero.webp`} alt="" width={1599} height={900} sizes="(max-width: 760px) calc(100vw - 28px), min(1320px, calc(100vw - 48px))" priority unoptimized />
      <div className="hero-photo-shade" />
      <div className="hero-photo-copy">
        <div className="eyebrow"><span /> {t("hero.eyebrow")}</div>
        <h1>{t("hero.line1")}<br /><em>{t("hero.line2")}</em></h1>
        <p>{t("hero.description")} <a className="hero-search-link" href="#global-search">{t("search.heading")} →</a></p>
      </div>
      <div className="hero-data-overlay">
        <span>{t("kpi.total")} · {latestPopulationObservation.reference_period}</span>
        <strong>{format.number(latestPopulationObservation.value)} <small>{t("data.people")}</small></strong>
        <svg viewBox="0 0 220 70" role="img" aria-label={`${t("timeseries.heading")} · ${recent[0].reference_period}–${latestPopulationObservation.reference_period}`}><path d={path} pathLength="1" /></svg>
        <a href="#population-kpi">{t("discovery.original")} <b aria-hidden="true">↘</b></a>
      </div>
    </section>
  );
}

export function PopularDataBlock() { return <DiscoveryBlock popular />; }

export function ShareBlock() {
  const { t } = useLocale();
  return (
    <>
    <section className="share-section">
      <div className="shell share-grid">
        <div>
          <div className="eyebrow"><span /> {t("share.eyebrow")}</div>
          <h2>{t("share.line1")}<br /><em>{t("share.line2")}</em></h2>
        </div>
        <div className="share-copy">
          <p>{t("share.description")}</p>
          <a className="export-jump" href="#population-timeseries">{t("export.menu")} ↗</a>
        </div>
      </div>
      </section>
      <FamilyGrid current="index-world" />
      <footer className="shell footer">
        <a className="footer-logo-link" href={`${iconBasePath}/`} aria-label="INDEX WORLD Home"><BrandLogo footer /></a>
        <div className="footer-center">
          <p>{t("footer.statement")}</p>
          <nav aria-label="Footer"><a href={`${iconBasePath}/guides/`}>지표 해설</a><a href={`${iconBasePath}/blog/`}>블로그</a><a href={`${iconBasePath}/about/`}>About</a><a href={`${iconBasePath}/methodology/`}>Data & Methodology</a><a href={`${iconBasePath}/privacy/`}>Privacy</a><a href={`${iconBasePath}/terms/`}>Terms</a><a href={`${iconBasePath}/contact/`}>Contact</a><a href={`mailto:${operator.email}`}>{t("footer.advertising")} · {operator.email}</a></nav>
          <p className="footer-operator">{operatorSummary} · {operator.phone}</p>
        </div>
        <span>© 2026 BIZAITO · INDEX WORLD</span>
      </footer>
    </>
  );
}
