import type { ReactNode } from "react";
import { operator, operatorSummary } from "@/lib/site";
import { SubHeader } from "@/components/sub-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const policyLinks = [
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "블로그" },
  { href: "/methodology/", label: "Methodology" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/terms/", label: "Terms" },
  { href: "/contact/", label: "Contact" },
];

export function PolicyPage({ eyebrow, title, summary, children, updated = "2026-12-05", updatedLabel = "Last updated" }: { eyebrow: string; title: string; summary: string; children: ReactNode; updated?: string; updatedLabel?: string }) {
  return (
    <main className="policy-page">
      <SubHeader links={policyLinks} navLabel="Policy navigation" />
      <article className="policy-content shell">
        <p className="policy-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="policy-summary">{summary}</p>
        {children}
        <p className="policy-updated">{updatedLabel} · {updated}</p>
      </article>
      <footer className="policy-footer shell">
        <div>
          <a href={`${basePath}/`}>← INDEX WORLD</a>
          <p className="policy-operator">{operatorSummary}</p>
        </div>
        <div className="policy-contact-links">
          <a href={`mailto:${operator.email}`}>{operator.email}</a>
          <span className="policy-contact-phone">{operator.phone}</span>
        </div>
      </footer>
    </main>
  );
}
