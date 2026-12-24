"use client";

import { HeaderShareButton } from "@/components/header-share-button";
import { BrandLockup } from "@/components/brand-lockup";
import { ThemeToggle } from "@/components/theme-toggle";
import { shareTextFor } from "@/lib/share-copy";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type SubHeaderLink = { href: string; label: string };

/**
 * 홈 밖 페이지(정책·지표 해설·블로그·404)의 공통 상단 바.
 * 로고 + 메뉴 + 공유 버튼을 한 벌로 써서 어느 페이지에서든
 * 우상단에 같은 자리로 공유가 있고, 공유 주소는 항상 사이트 루트다(2026-12-12).
 */
export function SubHeader({ links = [], navLabel = "페이지 메뉴", locale = "ko" }: { links?: SubHeaderLink[]; navLabel?: string; locale?: "ko" | "en" }) {
  const labels = locale === "en"
    ? { theme: "Switch between light and dark mode", share: "Share", copied: "Link copied", failed: "Could not copy" }
    : { theme: "라이트 모드와 다크 모드 전환", share: "공유", copied: "링크를 복사했습니다", failed: "복사하지 못했습니다" };
  return (
    <header className="policy-header shell">
      <a className="policy-header-logo" href={`${basePath}/`} aria-label="INDEX WORLD Home">
        <BrandLockup />
      </a>
      {links.length > 0 ? (
        <nav className="policy-header-nav" aria-label={navLabel}>
          {links.map((item) => (
            <a key={item.href} href={`${basePath}${item.href}`}>
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
      <div className="policy-header-actions">
        <ThemeToggle label={labels.theme} />
        <HeaderShareButton label={labels.share} copied={labels.copied} failed={labels.failed} title="INDEX WORLD" text={shareTextFor(locale)} />
      </div>
    </header>
  );
}
