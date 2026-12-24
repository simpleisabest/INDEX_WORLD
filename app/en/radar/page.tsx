import type { Metadata } from "next";
import { RadarDirectory, radarDirectoryJsonLd } from "@/components/radar-directory";

export const metadata: Metadata = {
  title: "Index World Radar | INDEX WORLD",
  description:
    "Every index in the world, Index World. Official World Bank World Development Indicators are collected every day, covering economy, housing, interest rates, prices, exchange rates, population and employment with reference years.",
  alternates: {
    canonical: "/en/radar/",
    languages: { ko: "/ko/radar/", en: "/en/radar/", "x-default": "/en/radar/" },
  },
  openGraph: {
    title: "Index World Radar | INDEX WORLD",
    description: "Every index in the world, Index World. Official World Bank statistics collected automatically every day.",
    url: "https://indexworld.app/en/radar/",
    siteName: "INDEX WORLD",
    locale: "en_US",
    type: "website",
  },
};

export default function EnRadarPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(radarDirectoryJsonLd("en")).replace(/</g, "\\u003c") }}
      />
      <RadarDirectory lang="en" />
    </>
  );
}
