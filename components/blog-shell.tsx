import { FamilyGrid } from "@/components/family-grid";
import type { ReactNode } from "react";
import { operator, operatorSummary } from "@/lib/site";
import { blogChrome } from "@/lib/content/blog";
import { SubHeader } from "@/components/sub-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Shared shell for /blog. Reuses the policy-page typography and header/footer so the
// blog looks like part of INDEX WORLD without a second design system.
export function BlogShell({ children }: { children: ReactNode }) {
  return (
    <main className="policy-page blog-page">
      <SubHeader
        links={blogChrome.nav.map((item) => ({ href: item.href, label: item.label }))}
        navLabel="Blog navigation"
      />
      {children}
      <FamilyGrid current="index-world" />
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
