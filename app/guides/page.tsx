import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";
import { explainers } from "@/lib/content/explainers";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "지표 해설 | INDEX WORLD",
  description: "INDEX WORLD가 검증해 공개하는 인구·주거·경제·고용·보건 지표의 정의, 산출 방식, 최신 값과 주의점을 정리한 해설 모음입니다.",
  alternates: { canonical: "/guides/" },
};

/**
 * /guides/ — 지표 해설 모음.
 *
 * 2026-12-15: seo.bizaito.com 채점에서 이 화면만 JSON-LD가 없어 95점이었다.
 * 검색·AI가 "해설 모음"의 성격과 각 해설 페이지를 알아듣도록 CollectionPage(안에 ItemList)와
 * WebSite를 넣는다. 다른 화면(홈·블로그·해설)은 이미 각자의 JSON-LD를 갖고 있다.
 */
const GUIDES_DESCRIPTION =
  "INDEX WORLD가 검증해 공개하는 인구·주거·경제·고용·보건 지표의 정의, 산출 방식, 최신 값과 주의점을 정리한 해설 모음입니다.";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "지표 해설 | INDEX WORLD",
    description: GUIDES_DESCRIPTION,
    url: "https://indexworld.app/guides/",
    inLanguage: "ko-KR",
    isPartOf: { "@type": "WebSite", name: "INDEX WORLD", url: "https://indexworld.app/" },
    publisher: { "@type": "Organization", name: "INDEX WORLD", url: "https://indexworld.app/" },
    mainEntity: {
      "@type": "ItemList",
      name: "전체 해설",
      numberOfItems: explainers.length,
      itemListElement: explainers.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title.ko,
        url: `https://indexworld.app/korea/${item.slug}/`,
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "INDEX WORLD",
    alternateName: "INDEX WORLD™",
    url: "https://indexworld.app/",
    description: "세계 각국의 인구·경제·물가·주거·교통 데이터를 한눈에 검색하고 나라별로 비교해 보는 무료 글로벌 데이터 플랫폼입니다.",
    inLanguage: ["ko", "en", "ja", "es", "pt", "de", "fr", "zh-CN", "zh-TW", "hi", "id", "it", "vi"],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "INDEX WORLD", item: "https://indexworld.app/" },
      { "@type": "ListItem", position: 2, name: "지표 해설", item: "https://indexworld.app/guides/" },
    ],
  },
];

export default function Guides() {
  return <PolicyPage eyebrow="INDICATOR EXPLAINERS · 지표 해설" title="지표 해설" summary="숫자를 처음 보는 사람도 정의와 한계를 함께 이해할 수 있도록, 검증된 지표마다 해설 페이지를 제공합니다. 각 해설은 같은 데이터에서 생성한 차트와 표, 출처·기준시점·라이선스, 자주 묻는 질문을 포함합니다." updated="2026-12-05">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <section>
      <h2>전체 해설</h2>
      <ul className="explainer-links">{explainers.map(item => <li key={item.slug}><a href={`${basePath}/korea/${item.slug}/`}>{item.title.ko} →</a><span>{item.description.ko}</span></li>)}</ul>
    </section>
    <section>
      <h2>읽는 순서</h2>
      <p>인구와 인구 변화는 다른 모든 지표의 분모가 됩니다. 인구 → 주거(매매·전세·공급·미분양) → 경제(1인당 GDP·물가) → 고용 → 보건 순으로 읽으면 지표 사이의 연결이 잘 보입니다.</p>
      <p>각 페이지의 최신 값은 해당 지표의 공개 자료에 마지막으로 수록된 기준시점을 따릅니다. 연간 지표와 월간 지표의 기준시점이 다르므로, 서로 다른 지표를 비교할 때는 기준시점을 먼저 확인해 주세요.</p>
    </section>
    <section>
      <h2>English</h2>
      <p>Each explainer covers the definition, calculation, latest value, long-run path, caveats and source licence of one verified indicator. Values are generated from the same verified series used by the charts on the home page.</p>
    </section>
  </PolicyPage>;
}
