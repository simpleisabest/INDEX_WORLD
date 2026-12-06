"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { localeFlags, localeNames, locales, type Locale } from "@/lib/i18n/config";

/**
 * Two-column language picker with the standard Unicode flag emoji for each
 * locale. No SVG or image conversion: flag and language match one to one.
 */
export function LanguagePicker() {
  const { locale, setLocale, isLoading } = useLocale();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  return (
    <div className="lang-picker" ref={root} onKeyDown={(event) => event.key === "Escape" && setOpen(false)}>
      <button
        type="button"
        className="lang-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        disabled={isLoading}
      >
        <span className="lang-flag" aria-hidden="true">{localeFlags[locale]}</span>
        <span className="lang-name">{localeNames[locale]}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="lang-menu" role="menu" aria-label="Language">
          {locales.map((code) => (
            <button
              key={code}
              type="button"
              role="menuitemradio"
              aria-checked={code === locale}
              onClick={() => { setLocale(code as Locale); setOpen(false); }}
            >
              <span className="lang-flag" aria-hidden="true">{localeFlags[code]}</span>
              <span>{localeNames[code]}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
