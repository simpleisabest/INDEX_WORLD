import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LocaleProvider } from "@/components/locale-provider";
import { PixelTracker } from "@/components/pixel/pixel-tracker";
import { ServiceWorkerRegistration } from "@/components/service-worker-registration";
import { TopBanner } from "@/components/top-banner";
import { THEME_SCRIPT } from "@/lib/theme-script";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const isPreview = basePath === "/preview";
const adsenseClient = "ca-pub-6775676862232694";

export const metadata: Metadata = {
  metadataBase: new URL("https://indexworld.app"),
  title: "INDEX WORLD™ | 세상을 숫자로 보다",
  description:
    "세계 각국의 인구·경제·물가·에너지 데이터를 한 화면에서 검색하고 비교하세요. 출처가 확인된 공식 통계만 골라 전 세계 국가 숫자를 매일 새로 정리합니다.",
  alternates: { canonical: "/" },
  manifest: `${basePath}/manifest.webmanifest`,
  icons: {
    // Circular official mark, transparent background: the tab and the Android
    // install icon show the logo itself, never a black plate behind it.
    icon: [
      { url: `${basePath}/favicon.ico`, sizes: "16x16 32x32 48x48" },
      { url: `${basePath}/icons/favicon-16x16.png`, type: "image/png", sizes: "16x16" },
      { url: `${basePath}/icons/favicon-32x32.png`, type: "image/png", sizes: "32x32" },
      { url: `${basePath}/icons/favicon-48x48.png`, type: "image/png", sizes: "48x48" },
      { url: `${basePath}/icons/app-icon-192.png`, type: "image/png", sizes: "192x192" },
      { url: `${basePath}/icons/app-icon-512.png`, type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: `${basePath}/icons/apple-touch-icon.png`, sizes: "180x180", type: "image/png" }],
    shortcut: `${basePath}/favicon.ico`,
  },
  openGraph: {
    title: "INDEX WORLD™ | 세상을 숫자로 보다",
    description:
      "세계 각국의 인구·경제·물가 데이터를 한 화면에서 비교하는 글로벌 데이터 플랫폼 INDEX WORLD™",
    url: "https://indexworld.app",
    siteName: "INDEX WORLD",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: `${basePath}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "INDEX WORLD™ — 전 세계 국가 숫자를 한 화면에서",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "INDEX WORLD™ | 세상을 숫자로 보다",
    description:
      "세계 각국의 인구·경제·물가 데이터를 한 화면에서 비교하는 글로벌 데이터 플랫폼 INDEX WORLD™",
    images: [`${basePath}/og-image.png`],
  },
  verification: { google: "zbncMKizlw8qpzA_Y7dSGXr01WsHIHtzrh2qY7YMnkE" },
  robots: isPreview
    ? { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } }
    : { index: true, follow: true, googleBot: { index: true, follow: true, noimageindex: false, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f3ee",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head>
        {/* 비자이토 통계 허브 — 방문·이탈 집계(stats.bizaito.com). 쿠키·개인정보 없음. */}
        <script async src="https://stats.bizaito.com/t.js" data-site="idx" />
        {/* 첫 페인트 전에 저장된 테마를 복원한다. 기본은 라이트이며 OS 설정은 따르지 않는다. */}
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: 저장된 테마를 복원하는 고정 문자열이며 외부 입력이 들어가지 않는다. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {!isPreview && <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`} crossOrigin="anonymous" />}
      </head>
      <body>
        <TopBanner />
        <LocaleProvider>{children}</LocaleProvider>
        <PixelTracker />
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
