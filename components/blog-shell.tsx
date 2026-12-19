import { FamilyGrid } from "@/components/family-grid";
import type { ReactNode } from "react";
import { operator, operatorSummary } from "@/lib/site";
import { blogChrome } from "@/lib/content/blog";
import { SubHeader } from "@/components/sub-header";
import { B2bPromo } from "@/components/b2b-promo";
import { SupportMail } from "@/components/support-mail";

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
          {/* 2026-12-19 — 블로그 하단에도 이용약관·개인정보 처리방침 링크를 둔다 */}
          <a href={`${basePath}/privacy/`}>개인정보 처리방침</a>
          <a href={`${basePath}/terms/`}>이용약관</a>
          <SupportMail email={operator.supportEmail} />
          <span className="policy-contact-phone">{operator.phone}</span>
        </div>
      </footer>
    </main>
  );
}
