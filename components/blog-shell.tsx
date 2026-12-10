import { FamilyGrid } from "@/components/family-grid";
import Image from "next/image";
import type { ReactNode } from "react";
import { operator, operatorSummary } from "@/lib/site";
import { blogChrome } from "@/lib/content/blog";
import { HeaderShareButton } from "@/components/header-share-button";
import { shareTextFor } from "@/lib/share-copy";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Shared shell for /blog. Reuses the policy-page typography and header/footer so the
// blog looks like part of INDEX WORLD without a second design system.
export function BlogShell({ children }: { children: ReactNode }) {
  return (
    <main className="policy-page blog-page">
      <header className="policy-header shell">
        <a href={`${basePath}/`} aria-label="INDEX WORLD Home">
          <Image src={`${basePath}/brand/index-world-logo.webp`} alt="INDEX WORLD" width={2172} height={724} priority />
        </a>
        <div className="blog-header-actions">
          <nav aria-label="Blog navigation">
            {blogChrome.nav.map((item) => (
              <a key={item.href} href={`${basePath}${item.href}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <HeaderShareButton
            label="공유"
            copied="링크를 복사했습니다"
            failed="복사하지 못했습니다"
            title="INDEX WORLD"
            text={shareTextFor("ko")}
          />
        </div>
      </header>
      {children}
      <FamilyGrid current="index-world" />
      <footer className="policy-footer shell">
        <div>
          <a href={`${basePath}/`}>← INDEX WORLD</a>
          <p className="policy-operator">{operatorSummary}</p>
        </div>
        <div className="policy-contact-links">
          <a href={`mailto:${operator.email}`}>{operator.email}</a>
          <a className="policy-contact-phone" href={`tel:${operator.phone.replace(/[^0-9+]/g, "")}`}>{operator.phone}</a>
        </div>
      </footer>
    </main>
  );
}
