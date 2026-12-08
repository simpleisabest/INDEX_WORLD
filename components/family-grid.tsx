"use client";

import { useLocale } from "./locale-provider";

const iconBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
import {
  familyContact,
  familyDescriptionKeys,
  familyNameKeys,
  familySites,
  familyTagKeys,
} from "@/lib/family";

/**
 * BIZAITO family card grid: three columns on desktop, one or two on phones.
 * Every card carries the site's own logo plus a 16:10 capture of its first
 * screen, so the grid reads as a row of live services instead of plain text.
 */
export function FamilyGrid({ current }: { current: string }) {
  const { t } = useLocale();
  return (
    <section className="family" aria-labelledby="family-heading">
      <div className="shell">
        <div className="family-head">
          <p className="family-eyebrow">{t("family.eyebrow")}</p>
          <h2 id="family-heading">{t("family.title")}</h2>
          <p className="family-body">{t("family.body")}</p>
        </div>
        <div className="family-grid">
          {familySites.map((site, index) => (
            <article key={site.key} className={site.key === current ? "family-card family-card-current" : "family-card"} data-accent={index % 8}>
              <figure className="family-shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${iconBasePath}${site.shotSrc}`}
                  alt=""
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div className="family-card-body">
                <span className="family-badge" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="family-icon" src={`${iconBasePath}${site.iconSrc}`} alt="" width={40} height={40} loading="lazy" decoding="async" />
                </span>
                <h3 className="family-name">{t(familyNameKeys[index])}</h3>
                <p className="family-tag">{t(familyTagKeys[index])}</p>
                <p className="family-desc">{t(familyDescriptionKeys[index])}</p>
                {site.key === current ? (
                  <p className="family-state">{t("family.current")}</p>
                ) : (
                  <a className="family-link" href={site.url} target="_blank" rel="noopener noreferrer">
                    {t("family.visit")}
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
          {/* Fills the one empty cell of the 3-column grid so the paper background
              does not leave a grey block beside the last card. */}
          <div className="family-grid-filler" aria-hidden="true" />
        </div>
        <p className="family-inquiry">
          {t("family.inquiry")}
          <a className="family-pill" href={`mailto:${familyContact.email}`}>{familyContact.email}</a>
          <a className="family-pill" href={familyContact.kakaoChannel} target="_blank" rel="noopener noreferrer">{t("family.kakao")}</a>
        </p>
      </div>
    </section>
  );
}
