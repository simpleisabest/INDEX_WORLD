import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LocaleProvider } from "@/components/locale-provider";
import { PixelTracker } from "@/components/pixel/pixel-tracker";
import { ServiceWorkerRegistration } from "@/components/service-worker-registration";
import { TopBanner } from "@/components/top-banner";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const isPreview = basePath === "/preview";
const adsenseClient = "ca-pub-6775676862232694";

export const metadata: Metadata = {
  metadataBase: new URL("https://indexworld.app"),
  title: "INDEX WORLD™ | 세상을 숫자로 보다",
  description: "세계 각국의 데이터를 검색하고 비교하고 발견하는 글로벌 데이터 플랫폼입니다.",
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
    title: "INDEX WORLD™",
    description: "세상을 숫자로 보다.",
    url: "https://indexworld.app",
    siteName: "INDEX WORLD",
    locale: "ko_KR",
    type: "website",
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
