import type { ReactNode } from "react";
import { operator, operatorSummary } from "@/lib/site";
import { SubHeader } from "@/components/sub-header";
import { B2bPromo } from "@/components/b2b-promo";
import { SupportMail } from "@/components/support-mail";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const policyLinks = [
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "블로그" },
  { href: "/methodology/", label: "Methodology" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/terms/", label: "Terms" },
  { href: "/contact/", label: "Contact" },
];

export function PolicyPage({ eyebrow, title, summary, children, updated = "2026-12-05", updatedLabel = "Last updated", jsonLd, path }: { eyebrow: string; title: string; summary: string; children: ReactNode; updated?: string; updatedLabel?: string; jsonLd?: unknown; path?: string }) {
  const autoJsonLd = path
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `https://indexworld.app${path}#webpage`,
            url: `https://indexworld.app${path}`,
            name: title,
            description: summary,
            inLanguage: "ko",
            isPartOf: { "@type": "WebSite", "@id": "https://indexworld.app/#website", name: "INDEX WORLD", url: "https://indexworld.app/" },
            publisher: { "@type": "Organization", name: operator.company, url: "https://indexworld.app/", email: operator.email },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "INDEX WORLD", item: "https://indexworld.app/" },
              { "@type": "ListItem", position: 2, name: title, item: `https://indexworld.app${path}` },
            ],
          },
        ],
      }
    : null;
  const structuredData = jsonLd ?? autoJsonLd;
  return (
    <main className="policy-page">
      {structuredData ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /> : null}
      <SubHeader links={policyLinks} navLabel="Policy navigation" />
      <article className="policy-content shell">
        <p className="policy-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="policy-summary">{summary}</p>
        {children}
        <p className="policy-updated">{updatedLabel} · {updated}</p>
      </article>
      {/* 2026-12-20 대표님 최종 확정(`[#133112]`) — 푸터 법적 고지 바로 위, 운영사 안내 박스 1장. */}
      <div className="shell b2b-promo-shell">
        <B2bPromo />
      </div>
      <footer className="policy-footer shell">
        <div>
          <a href={`${basePath}/`}>← INDEX WORLD</a>
          <p className="policy-operator">{operatorSummary}</p>
        </div>
        <div className="policy-contact-links">
          <SupportMail email={operator.supportEmail} />
          <span className="policy-contact-phone">{operator.phone}</span>
        </div>
      </footer>
    </main>
  );
}
