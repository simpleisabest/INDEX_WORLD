import type { Metadata } from "next";
import { RadarDirectory, radarDirectoryJsonLd } from "@/components/radar-directory";

export const metadata: Metadata = {
  title: "인덱스 월드 레이더 | INDEX WORLD",
  description:
    "세상의 모든 지수, 인덱스 월드. 세계은행 World Development Indicators 공식 통계를 매일 자동 수집해 경제·주택·금리·물가·환율·인구·고용 지표를 기준연도와 함께 보여 줍니다.",
  alternates: {
    canonical: "/ko/radar/",
    languages: { ko: "/ko/radar/", en: "/en/radar/", "x-default": "/en/radar/" },
  },
  openGraph: {
    title: "인덱스 월드 레이더 | INDEX WORLD",
    description: "세상의 모든 지수, 인덱스 월드. 세계은행 공식 통계를 매일 자동으로 수집하는 INDEX WORLD RADAR.",
    url: "https://indexworld.app/ko/radar/",
    siteName: "INDEX WORLD",
    locale: "ko_KR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "인덱스 월드 레이더 — 세상의 모든 지수, 인덱스 월드" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "인덱스 월드 레이더 | INDEX WORLD",
    description: "세상의 모든 지수, 인덱스 월드. 세계은행 공식 통계를 매일 자동으로 수집합니다.",
    images: ["/og-image.png"],
  },
};

export default function KoRadarPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(radarDirectoryJsonLd("ko")).replace(/</g, "\\u003c") }}
      />
      <RadarDirectory lang="ko" />
    </>
  );
}
