"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { flagEmoji, localeEntry, localeFlags, localeNames, searchLocales, type Locale } from "@/lib/i18n/config";

/**
 * 전 세계 언어 선택기 (2열 + 검색).
 *
 * 모든 행은 `국기 + 자국어명 + 나라 이름 + 코드`를 함께 보여 준다. 국기는 레지스트리의
 * ISO 국가 코드에서 계산되므로 국기와 나라가 어긋날 수 없고, 영어·스페인어·아랍어처럼
 * 여러 나라가 쓰는 언어는 대표 나라 이름을 함께 적는다. 13개 언어는 완전 번역,
 * 나머지 57개 언어는 영어 본문으로 폴백한다.
 */
export function LanguagePicker() {
  const { locale, setLocale, isLoading, t } = useLocale();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  const results = searchLocales(query);
  const popular = query.trim() ? results : results.filter((entry) => entry.tier === 1);
  const rest = query.trim() ? [] : results.filter((entry) => entry.tier !== 1);

  function choose(code: Locale) {
    setLocale(code);
    setOpen(false);
    setQuery("");
  }

  function row(entry: (typeof results)[number]) {
    return (
      <button
        key={entry.code}
        type="button"
        role="menuitemradio"
        aria-checked={entry.code === locale}
        lang={entry.code}
        dir={entry.dir}
        onClick={() => choose(entry.code as Locale)}
      >
        <span className="lang-flag" aria-hidden="true">
          {flagEmoji(entry.country)}
        </span>
        <span className="lang-option">
          <bdi className="lang-option__native">{entry.native}</bdi>
          <bdi className="lang-option__country" dir="ltr">
            {entry.countryName} · {entry.code}
          </bdi>
        </span>
      </button>
    );
  }

  return (
    <div className="lang-picker" ref={root} onKeyDown={(event) => event.key === "Escape" && setOpen(false)}>
      <button
        type="button"
        className="lang-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Language: ${localeNames[locale]}`}
        onClick={() => setOpen((value) => !value)}
        disabled={isLoading}
      >
        <span className="lang-flag" aria-hidden="true">{localeFlags[locale]}</span>
        <span className="lang-name">{localeNames[locale]}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="lang-menu" role="menu" aria-label="Language">
          <label className="lang-search">
            <span className="sr-only">{t("lang.search")}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("lang.search")}
              dir="auto"
              autoComplete="off"
              spellCheck={false}
              maxLength={60}
            />
          </label>
          {popular.length > 0 && (
            <div className="lang-group">
              <p className="lang-group__title">{t("lang.popular")}</p>
              <div className="lang-group__grid">{popular.map(row)}</div>
            </div>
          )}
          {rest.length > 0 && (
            <div className="lang-group">
              <p className="lang-group__title">
                {t("lang.all")} · {results.length}
              </p>
              <div className="lang-group__grid">{rest.map(row)}</div>
            </div>
          )}
          {results.length === 0 && <p className="lang-empty">{t("lang.empty")}</p>}
          <p className="lang-note">
            {localeEntry(locale)?.native} — {localeEntry(locale)?.countryName}
          </p>
        </div>
      )}
    </div>
  );
}
