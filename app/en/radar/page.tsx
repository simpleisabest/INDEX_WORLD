import type { Metadata } from "next";
import { RadarDirectory, radarDirectoryJsonLd } from "@/components/radar-directory";

export const metadata: Metadata = {
  title: "Index World Radar | INDEX WORLD",
  description:
    "Every index in the world, Index World. Official World Bank WDI collected daily: economy, housing, interest rates, prices, exchange rates, population and employment.",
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
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Index World Radar — every index in the world" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Index World Radar | INDEX WORLD",
    description: "Every index in the world, Index World. Official World Bank statistics collected automatically every day.",
    images: ["/og-image.png"],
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
