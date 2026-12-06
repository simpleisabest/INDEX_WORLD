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

/** BIZAITO family card grid: three columns on desktop, one or two on phones. */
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
            <article key={site.key} className={site.key === current ? "family-card family-card-current" : "family-card"} data-accent={index % 9}>
              <span className="family-badge" aria-hidden="true">
                <img className="family-icon" src={`${iconBasePath}/family-icons/${site.key}.png`} alt="" width={40} height={40} loading="lazy" decoding="async" />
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
            </article>
          ))}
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
