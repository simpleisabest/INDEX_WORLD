import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";
import { operator } from "@/lib/site";
export const metadata:Metadata={title:"About | INDEX WORLD",description:"INDEX WORLD의 데이터 원칙, 검증 절차, 운영 주체(비자이토)와 연락처를 안내합니다.",alternates:{canonical:"/about/"}};
const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://indexworld.app/about/#webpage",
      url: "https://indexworld.app/about/",
      name: "About | INDEX WORLD",
      description: "INDEX WORLD의 데이터 원칙, 검증 절차, 운영 주체(비자이토)와 연락처를 안내합니다.",
      inLanguage: "ko",
      isPartOf: { "@type": "WebSite", "@id": "https://indexworld.app/#website", name: "INDEX WORLD", url: "https://indexworld.app/" },
      about: { "@type": "Organization", name: "INDEX WORLD", url: "https://indexworld.app/" },
      publisher: { "@type": "Organization", name: operator.company, url: "https://indexworld.app/", email: operator.email },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "INDEX WORLD", item: "https://indexworld.app/" },
        { "@type": "ListItem", position: 2, name: "About", item: "https://indexworld.app/about/" },
      ],
    },
  ],
};
export default function About(){return <PolicyPage jsonLd={aboutJsonLd} eyebrow="ABOUT INDEX WORLD" title="세상을 이해하기 쉬운 데이터로" summary="INDEX WORLD는 공식 출처의 데이터를 검색하고 비교하고 공유할 수 있게 만드는 글로벌 데이터 탐색 서비스입니다. 숫자 뒤의 출처와 기준시점을 함께 보여 주는 것을 가장 중요한 원칙으로 삼습니다.">
  <section><h2>What we publish</h2><p>검증된 출처, 기준시점, 단위, 라이선스를 추적할 수 있는 데이터만 공개합니다. 현재 대한민국의 인구·주거·경제·고용·사업·보건·에너지 분야 지표 18개를 연결했으며, 모든 값은 World Bank World Development Indicators, 한국부동산원(REB), 국가데이터처(KOSIS), 국토교통부(MOLIT)의 공개 자료에서 확인한 원자료와 대조됩니다.</p><p>지표마다 정의, 산출 방식, 최신 값의 해석, 다른 통계와의 차이, 출처와 라이선스를 정리한 해설 페이지를 제공합니다. 해설은 홈의 차트와 같은 데이터에서 생성되므로 숫자와 설명이 서로 어긋나지 않습니다.</p></section>
  <section><h2>What we do not publish</h2><p>출처와 라이선스가 확인되지 않은 숫자, 사용량 근거가 없는 인기순위, 안정적인 지역 ID가 없는 지역 Ranking은 공개하지 않습니다. 검증이 끝나지 않은 후보 지표는 공개 값과 분리해 관리하며, 검증을 통과한 지표만 화면에 표시합니다.</p></section>
  <section><h2>How we verify</h2><p>모든 데이터는 원자료 다운로드, 값·기준시점·단위 대조, 라이선스 확인, 버전 기록의 순서를 거칩니다. 공개된 값은 원자료의 셀 또는 행과 일치해야 하며, 일치하지 않는 값은 자동 검증에서 차단됩니다. 데이터를 갱신할 때는 수집 시각과 원본 갱신일을 함께 기록해 언제 기준의 값인지 확인할 수 있게 합니다.</p></section>
  <section><h2>Update cycle and corrections</h2><p>연간 지표는 원기관의 공표 주기에 맞춰, 월간 지표는 공개 자료가 갱신될 때 반영합니다. 오류 제보를 받으면 원출처와 버전을 확인해 정정하고, 정정 사실과 기준시점을 데이터에 기록합니다. 데이터 오류는 <a href={`mailto:${operator.email}`}>{operator.email}</a>로 알려 주십시오.</p></section>
  <section><h2>Advertising</h2><p>INDEX WORLD는 무료로 운영되며, 서버·데이터 검증 비용은 Google AdSense 광고 수익으로 충당합니다. 광고는 콘텐츠와 분리해 표시하고, 광고주가 데이터나 해설 내용에 영향을 주지 않습니다. 광고 쿠키와 맞춤광고 opt-out은 <a href="/privacy/">개인정보처리방침</a>에서 확인할 수 있습니다.</p></section>
  <section><h2>운영 주체</h2><ul><li>상호: {operator.company}</li><li>대표: {operator.representative}</li><li>사업자등록번호: {operator.businessNumber}</li><li>통신판매업 신고번호: {operator.mailOrderNumber}</li><li>연락처: {operator.phone} · <a href={`mailto:${operator.email}`}>{operator.email}</a></li></ul><p>사업장 주소는 우편 수령 등 필요한 경우 이메일로 요청해 주시면 안내합니다.</p></section>
  <section><h2>Contact</h2><p>서비스, 데이터 오류, 광고 및 제휴 문의: <a href={`mailto:${operator.email}`}>{operator.email}</a> · <a href="/contact/">문의 안내 보기</a></p></section>
</PolicyPage>}
