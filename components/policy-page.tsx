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

export function PolicyPage({ eyebrow, title, summary, children, updated = "2026-12-05", updatedLabel = "Last updated", jsonLd }: { eyebrow: string; title: string; summary: string; children: ReactNode; updated?: string; updatedLabel?: string; jsonLd?: unknown }) {
  return (
    <main className="policy-page">
      {jsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} /> : null}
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
