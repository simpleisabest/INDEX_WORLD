import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PolicyPage } from "@/components/policy-page";
import { IndicatorFigure, IndicatorTable } from "@/components/indicator-figure";
import { connectedIndicatorSeries } from "@/lib/data/catalog";
import { validatePublication } from "@/lib/data/publication";
import { verifiedDataRecords } from "@/lib/data/verified-records";
import { explainers, getExplainer } from "@/lib/content/explainers";
import { displayUnit } from "@/lib/units";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const dynamicParams = false;

export function generateStaticParams() {
  return explainers.map(item => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const explainer = getExplainer(slug);
  if (!explainer) return {};
  return {
    title: `${explainer.title.ko} 해설 | INDEX WORLD`,
    description: explainer.description.ko,
    alternates: { canonical: `/korea/${explainer.slug}/` },
    openGraph: {
      title: `${explainer.title.ko} 해설`,
      description: explainer.description.ko,
      url: `https://indexworld.app/korea/${explainer.slug}/`,
      siteName: "INDEX WORLD",
      locale: "ko_KR",
      type: "article",
      images: [{ url: "https://indexworld.app/og-image.png", width: 1200, height: 630, alt: `${explainer.title.ko} 해설 | INDEX WORLD` }],
    },
  };
}

const nf = (value: number, digits = 2) => new Intl.NumberFormat("ko-KR", { maximumFractionDigits: digits }).format(value);

export default async function ExplainerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const explainer = getExplainer(slug);
  if (!explainer) notFound();

  const points = connectedIndicatorSeries(explainer.indicatorId);
  validatePublication(points);
  const record = verifiedDataRecords.find(item => item.id === explainer.indicatorId);
  const first = points[0];
  const latest = points.at(-1)!;
  const previous = points.at(-2) ?? latest;
  const change = latest.value - previous.value;
  const changePercent = previous.value === 0 ? null : change / previous.value * 100;
  const min = points.reduce((best, point) => point.value < best.value ? point : best, points[0]);
  const max = points.reduce((best, point) => point.value > best.value ? point : best, points[0]);
  const related = explainer.related.map(getExplainer).filter((item): item is NonNullable<ReturnType<typeof getExplainer>> => Boolean(item));
  const retrievedAt = latest.ingested_at.slice(0, 10);
  // Population totals are read from the preserved JSON snapshot rather than a
  // verified-records adapter, so provenance comes from the observation itself.
  const provenance = {
    source_org: latest.source_org,
    dataset_name: latest.dataset_name,
    code: latest.source_id,
    source_url: latest.source_url,
    license: latest.license,
    license_url: latest.license_url,
    cadence: record?.cadence ?? "annual",
    version: latest.version,
    source_last_updated: record?.source_last_updated ?? latest.publication_date ?? null,
  };
  const structuredData = [
    {
      "@context": "https://schema.org", "@type": "Dataset",
      name: `${explainer.title.ko} (${explainer.title.en})`,
      description: explainer.description.en,
      url: `https://indexworld.app/korea/${explainer.slug}/`,
      sameAs: provenance.source_url,
      creator: { "@type": "Organization", name: provenance.source_org },
      license: provenance.license_url,
      temporalCoverage: `${first.reference_period}/${latest.reference_period}`,
      spatialCoverage: { "@type": "Place", name: "Korea, Rep." },
      variableMeasured: provenance.code,
      version: provenance.version,
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: explainer.faq.map(item => ({ "@type": "Question", name: item.question.ko, acceptedAnswer: { "@type": "Answer", text: item.answer.ko } })),
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "INDEX WORLD", item: "https://indexworld.app/" },
        { "@type": "ListItem", position: 2, name: "지표 해설", item: "https://indexworld.app/guides/" },
        { "@type": "ListItem", position: 3, name: explainer.title.ko, item: `https://indexworld.app/korea/${explainer.slug}/` },
      ],
    },
    {
      "@context": "https://schema.org", "@type": "Service",
      name: "INDEX WORLD 지표 해설",
      serviceType: "경제·인구 통계 지표 정의·해설",
      description: "World Bank WDI 등 공식 통계 지표의 정의·산출 방식·추이를 출처와 기준시점과 함께 설명하는 무료 해설입니다.",
      url: `https://indexworld.app/korea/${explainer.slug}/`,
      provider: { "@type": "Organization", name: "INDEX WORLD", url: "https://indexworld.app/" },
      areaServed: "KR",
      offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
    },
    {
      "@context": "https://schema.org", "@type": "HowTo",
      name: `${explainer.title.ko} 읽는 순서`,
      description: `${explainer.title.ko} 지표를 정의·기준시점·실제 값 순서로 확인하는 3단계입니다.`,
      step: [
        { "@type": "HowToStep", name: "정의 확인", text: "지표가 무엇을 재는 값인지 정의와 산출 방식에서 먼저 확인합니다." },
        { "@type": "HowToStep", name: "기준연도·값 비교", text: "표와 차트에서 기준연도와 전년 대비 변화, 최저·최고 시점을 함께 확인합니다." },
        { "@type": "HowToStep", name: "출처·라이선스 확인", text: "원자료 출처와 기준시점, 라이선스를 확인하고 인용할 때 함께 밝힙니다." },
      ],
    },
  ];

  return <PolicyPage eyebrow={explainer.eyebrow} title={`${explainer.title.ko} 해설`} summary={explainer.summary.ko} updated={retrievedAt} updatedLabel="데이터 수집일">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <nav className="explainer-breadcrumb" aria-label="현재 위치"><a href={`${basePath}/`}>INDEX WORLD</a><span aria-hidden="true">›</span><a href={`${basePath}/#verified-indicators`}>검증 지표</a><span aria-hidden="true">›</span><span>{explainer.title.ko}</span></nav>

    <section>
      <h2>한눈에 보는 최신 값</h2>
      <dl className="explainer-snapshot">
        <div><dt>최신 값</dt><dd><strong>{nf(latest.value)}</strong> <span>{displayUnit(latest.unit)}</span></dd></div>
        <div><dt>기준시점</dt><dd>{latest.reference_period}</dd></div>
        <div><dt>직전 시점 대비</dt><dd>{previous.reference_period === latest.reference_period ? "비교 시점 없음" : `${change > 0 ? "+" : ""}${nf(change)}${changePercent === null ? "" : ` (${changePercent > 0 ? "+" : ""}${nf(changePercent)}%)`}`}</dd></div>
        <div><dt>관측 범위</dt><dd>{first.reference_period}–{latest.reference_period} · {points.length}개</dd></div>
      </dl>
      <p>{explainer.analysis.ko[0]}</p>
    </section>

    <section>
      <h2>지표 정의</h2>
      <p>{explainer.definition.ko}</p>
      <p><strong>English.</strong> {explainer.definition.en}</p>
    </section>

    <section>
      <h2>산출 방식</h2>
      <p>{explainer.calculation.ko}</p>
      <p><strong>English.</strong> {explainer.calculation.en}</p>
    </section>

    <section>
      <h2>추이와 해석</h2>
      <IndicatorFigure points={points} title={explainer.title.ko} unit={displayUnit(latest.unit)} />
      {explainer.analysis.ko.slice(1).map(paragraph => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
      <p className="explainer-range">{first.reference_period}–{latest.reference_period} 기간의 최저값은 {min.reference_period}의 {nf(min.value)}, 최고값은 {max.reference_period}의 {nf(max.value)}입니다.</p>
      <IndicatorTable points={points} unit={displayUnit(latest.unit)} />
    </section>

    <section>
      <h2>English analysis</h2>
      {explainer.analysis.en.map(paragraph => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
    </section>

    <section>
      <h2>다른 통계와의 차이·주의점</h2>
      <ul>{explainer.caveats.ko.map(item => <li key={item.slice(0, 30)}>{item}</li>)}</ul>
      <ul className="explainer-caveats-en">{explainer.caveats.en.map(item => <li key={item.slice(0, 30)}>{item}</li>)}</ul>
    </section>

    <section>
      <h2>자주 묻는 질문</h2>
      <div className="explainer-faq">{explainer.faq.map(item => <div key={item.question.ko}><h3>{item.question.ko}</h3><p>{item.answer.ko}</p></div>)}</div>
    </section>

    <section>
      <h2>출처·기준시점·라이선스</h2>
      <ul>
        <li>발행 기관: {provenance.source_org}</li>
        <li>데이터셋: {provenance.dataset_name} ({provenance.code})</li>
        <li>원자료: <a href={provenance.source_url} target="_blank" rel="noreferrer">{provenance.source_url} ↗</a></li>
        <li>라이선스: <a href={provenance.license_url} target="_blank" rel="noreferrer">{provenance.license}</a></li>
        <li>기준시점 범위: {first.reference_period}–{latest.reference_period} · 갱신 주기: {provenance.cadence}</li>
        <li>버전: {provenance.version} · 수집일: {retrievedAt}</li>
        <li>원본 갱신일: {provenance.source_last_updated ?? "원자료에서 별도 표시 없음"}</li>
      </ul>
      <p>표시된 값은 원자료와 대조한 검증 완료 값이며, 정의·단위·기준시점을 함께 인용해야 합니다. 정정이 확인되면 버전과 수집일을 갱신해 반영합니다.</p>
    </section>

    <section>
      <h2>관련 지표 해설</h2>
      <ul className="explainer-links">{related.map(item => <li key={item.slug}><a href={`${basePath}/korea/${item.slug}/`}>{item.title.ko} 해설 →</a><span>{item.description.ko}</span></li>)}</ul>
      <p><a href={`${basePath}/#verified-indicators`}>전체 검증 지표 탐색하기</a> · <a href={`${basePath}/methodology/`}>데이터 방법론</a> · <a href={`${basePath}/contact/`}>오류 제보</a></p>
    </section>
    <p className="explainer-copyright">© 2026 INDEX WORLD · 비자이토(BIZAITO). 모든 권리는 보호됩니다.</p>
  </PolicyPage>;
}
