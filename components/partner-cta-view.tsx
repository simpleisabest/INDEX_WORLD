import type { TranslationKey } from "@/lib/i18n/dictionaries/en";
import { RewardBannerView } from "@/components/reward-banner-view";

// Paid services run by the same operator as INDEX WORLD. The links and brand
// names live here; all visible copy stays in lib/i18n/dictionaries so the locale
// switching keeps working and no English string leaks into another locale.
const partnerServices = [
  {
    id: "bizaito",
    name: "BIZAITO",
    tagline: "partners.bizaitoTagline",
    cta: "partners.bizaitoCta",
    href: "https://www.bizaito.com/store?utm_source=indexworld&utm_medium=referral&utm_campaign=paid-partners",
  },
  {
    id: "dbtalk",
    name: "dbtalk",
    tagline: "partners.dbtalkTagline",
    cta: "partners.dbtalkCta",
    href: "https://www.dbtalk.biz/?utm_source=indexworld&utm_medium=referral&utm_campaign=paid-partners",
  },
  {
    id: "backlink",
    name: "BACKLINK-SIGNAL",
    tagline: "partners.backlinkTagline",
    cta: "partners.backlinkCta",
    href: "https://backlinksignal.com/?utm_source=indexworld&utm_medium=referral&utm_campaign=paid-partners",
  },
] as const satisfies readonly { id: string; name: string; tagline: TranslationKey; cta: TranslationKey; href: string }[];

export type Translate = (key: TranslationKey) => string;

export function PartnerCtaView({ tr, id = "paid-services" }: { tr: Translate; id?: string }) {
  return (
    <section className="partner-section" aria-labelledby={`${id}-title`}>
      <div className="shell partner-cta">
        <p className="partner-cta__eyebrow">{tr("partners.eyebrow")}</p>
        <h2 className="partner-cta__title" id={`${id}-title`}>
          {tr("partners.title")}
        </h2>
        <p className="partner-cta__body">{tr("partners.body")}</p>
        <RewardBannerView tr={tr} id={`${id}-reward`} />
        <ul className="partner-cta__list">
          {partnerServices.map((service) => (
            <li className="partner-cta__item" key={service.id}>
              <strong className="partner-cta__name">{service.name}</strong>
              <p className="partner-cta__tagline">{tr(service.tagline)}</p>
              <a className="partner-cta__link" href={service.href} target="_blank" rel="noopener noreferrer">
                {tr(service.cta)} <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
