"use client";

import { FormEvent, KeyboardEvent, useId, useState } from "react";
import { searchDemandContract, discoveryHref, type DiscoveryTarget } from "@/lib/discovery";
import {populationObservations} from "@/lib/data/population";
import { useLocale } from "@/components/locale-provider";
import { categoryRegistry } from "@/lib/data/catalog";
import { explainers } from "@/lib/content/explainers";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type SearchIntent = "REGION" | "INDICATOR" | "RANKING" | "COMPARE" | "QUESTION";

type SearchSuggestion = {
  label: string;
  intent: SearchIntent;
  contentId: DiscoveryTarget;
};

export function SearchBlock() {
  const { t, locale } = useLocale();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [submittedQuery, setSubmittedQuery] = useState("");
  const statusId = useId();
  const suggestions: SearchSuggestion[] = [
    { label: t("discovery.latest"), intent: "INDICATOR", contentId: "population-kpi" },
    { label: t("discovery.history"), intent: "INDICATOR", contentId: "population-timeseries" },
    { label: t("discovery.compare"), intent: "COMPARE", contentId: "population-compare" },
  ];

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedQuery = query.trim();
    if (!normalizedQuery) {
      setIsOpen(true);
      return;
    }
    setSubmittedQuery(normalizedQuery);
    const matches = suggestions.filter(item=>item.label.toLocaleLowerCase(locale)===normalizedQuery.toLocaleLowerCase(locale)).map(item=>item.contentId);
    window.dispatchEvent(new CustomEvent("index-world:search-demand",{detail:searchDemandContract(normalizedQuery,locale,matches)}));
    setIsOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      setSubmittedQuery("");
      event.currentTarget.blur();
    }
  };

  const chooseSuggestion = (suggestion: SearchSuggestion) => {
    setQuery(suggestion.label);
    setSubmittedQuery(suggestion.label);
    setIsOpen(false);
  };

  return (
    <section className="search-wrap shell" id="global-search" aria-labelledby="search-heading">
      <div className="search-panel">
        <div className="search-heading-row">
          <h2 id="search-heading">{t("search.heading")}</h2>
          <span>SEARCH · MAP · DATA · COMPARE</span>
        </div>
        <div className="search-trust">
          <strong>{t("search.free")}</strong>
          <span>{t("search.support")}</span>
        </div>
        <form className="search-form" role="search" onSubmit={submitSearch}>
          <span className="search-icon" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSubmittedQuery("");
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={t("discovery.searchPlaceholder")}
            aria-label="지역 또는 데이터 검색"
            role="combobox"
            aria-autocomplete="list"
            aria-controls="search-suggestions"
            aria-describedby={statusId}
            aria-expanded={isOpen}
            autoComplete="off"
          />
          <button type="submit" aria-label="검색"><span aria-hidden="true">→</span></button>
        </form>

        <nav className="search-intents" aria-label={t("search.recommended")}>
          {suggestions.map((suggestion, index) => (
            <a key={suggestion.contentId} href={discoveryHref(suggestion.contentId,populationObservations[0].reference_period,populationObservations.at(-1)!.reference_period,populationObservations.at(-2)!.reference_period)}>
              <span>0{index + 1} · {suggestion.intent}</span>
              <strong>{suggestion.label}</strong>
              <b aria-hidden="true">↗</b>
            </a>
          ))}
        </nav>
        <div className="search-topics" role="group" aria-label="Data topics">
          {explainers.slice(0,6).map(category=><a key={category.slug} href={`${basePath}/korea/${category.slug}/`} className={`tone-${categoryRegistry.find(item=>item.id===category.category)?.color ?? "blue"}`}><span>{category.title.ko}</span><small>{locale==="ko"?"해설":"GUIDE"}</small></a>)}
        </div>

        {isOpen && (
          <div className="search-suggestions" id="search-suggestions">
            <p>{t("search.recommended")}</p>
            <div>
              {suggestions.map((suggestion) => (
                <button type="button" key={suggestion.label} onClick={() => chooseSuggestion(suggestion)}>
                  <span>{suggestion.intent}</span>
                  {suggestion.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="search-status" id={statusId} aria-live="polite">
          {submittedQuery && suggestions.some(item=>item.label.toLocaleLowerCase(locale)===submittedQuery.toLocaleLowerCase(locale)) ? <p>{suggestions.filter(item=>item.label.toLocaleLowerCase(locale)===submittedQuery.toLocaleLowerCase(locale)).map(item=><a key={item.contentId} href={discoveryHref(item.contentId,populationObservations[0].reference_period,populationObservations.at(-1)!.reference_period,populationObservations.at(-2)!.reference_period)}>{item.label} ↗</a>)}</p> : submittedQuery ? (
            <p><span>{t("search.pending")}</span> {locale==="ko"?`“${submittedQuery}”에 맞는 검증 지표를 찾지 못했습니다. 아래 해설 목록에서 지표를 선택해 주세요.`:`No verified indicator matches “${submittedQuery}”. Choose one from the guides below.`}</p>
          ) : (
            <p><span>{locale==="ko"?"VERIFIED · 18 지표":"VERIFIED · 18 INDICATORS"}</span> {locale==="ko"?"인구·주거·경제·고용·보건 지표를 지금 바로 검색할 수 있습니다. 추천 검색어를 누르거나 아래 해설에서 지표를 골라 보세요.":"Population, housing, economy, labour and health indicators are searchable now. Pick a suggestion or open an indicator guide below."}</p>
          )}
        </div>
      </div>
    </section>
  );
}
