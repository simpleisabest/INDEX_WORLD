import type { TranslationKey } from "@/lib/i18n/dictionaries/en";
import { RewardBannerView } from "@/components/reward-banner-view";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Paid services run by the same operator as INDEX WORLD. The links, brand
// names, logo files and screen captures live here; all visible copy stays in
// lib/i18n/dictionaries so the locale switching keeps working and no English
// string leaks into another locale.
const partnerServices = [
  {
    id: "bizaito",
    name: "BIZAITO",
    icon: "/family-icons/bizaito.png",
    shot: "/family-shots/bizaito.webp",
    tagline: "partners.bizaitoTagline",
    cta: "partners.bizaitoCta",
    href: "https://www.bizaito.com/store?utm_source=indexworld&utm_medium=referral&utm_campaign=paid-partners",
  },
  {
    id: "dbtalk",
    name: "dbtalk",
    icon: "/family-icons/dbtalk.png",
    shot: "/family-shots/dbtalk.webp",
    tagline: "partners.dbtalkTagline",
    cta: "partners.dbtalkCta",
    href: "https://www.dbtalk.biz/?utm_source=indexworld&utm_medium=referral&utm_campaign=paid-partners",
  },
  {
    id: "backlink",
    name: "BACKLINK-SIGNAL",
    icon: "/family-icons/backlink-signal.png",
    shot: "/family-shots/backlink-signal.webp",
    tagline: "partners.backlinkTagline",
    cta: "partners.backlinkCta",
    href: "https://backlinksignal.com/?utm_source=indexworld&utm_medium=referral&utm_campaign=paid-partners",
  },
] as const satisfies readonly { id: string; name: string; icon: string; shot: string; tagline: TranslationKey; cta: TranslationKey; href: string }[];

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
              <figure className="partner-cta__shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${assetBasePath}${service.shot}`} alt="" width={640} height={400} loading="lazy" decoding="async" />
              </figure>
              <div className="partner-cta__text">
                <p className="partner-cta__ident">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="partner-cta__icon" src={`${assetBasePath}${service.icon}`} alt="" width={40} height={40} loading="lazy" decoding="async" />
                  <strong className="partner-cta__name">{service.name}</strong>
                </p>
                <p className="partner-cta__tagline">{tr(service.tagline)}</p>
                <a className="partner-cta__link" href={service.href} target="_blank" rel="noopener noreferrer">
                  {tr(service.cta)} <span aria-hidden="true">→</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
