import { SubHeader } from "@/components/sub-header";
import { B2bPromo } from "@/components/b2b-promo";
import { SupportMail } from "@/components/support-mail";
import { operator, operatorSummary } from "@/lib/site";
import { validateRadarSnapshot, type RadarEntry, type RadarSnapshot } from "@/lib/radar/core";
import { radarIndicatorSpecs, radarSource, radarUnitLabels, type RadarUnit } from "@/lib/radar/specs";
import radarLatest from "@/data/radar/latest.json";

/**
 * /ko/radar/ · /en/radar/ — INDEX WORLD RADAR 의 고정 진입 화면(2026-12-24).
 *
 * 홈의 #radar 섹션과 같은 스냅샷(data/radar/latest.json)을 그대로 읽어,
 * 매일 자동 수집이 실제로 돌고 있다는 사실과 값의 기준연도를 서버에서 그린다.
 * 클라이언트 저장소(localStorage 언어 설정)에 기대지 않으므로 크롤러와
 * 첫 방문자 모두가 같은 화면을 본다. 스냅샷이 깨지면 빌드가 멈춘다.
 */

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type RadarLang = "ko" | "en";

const snapshot = radarLatest as unknown as RadarSnapshot;
validateRadarSnapshot(snapshot);

const entriesById = new Map(snapshot.entries.map((entry) => [entry.id, entry]));

const categoryLabels: Record<string, { ko: string; en: string }> = {
  economy: { ko: "경제", en: "Economy" },
  population: { ko: "인구", en: "Population" },
  tech: { ko: "기술", en: "Technology" },
  infrastructure: { ko: "인프라", en: "Infrastructure" },
  energy: { ko: "에너지", en: "Energy" },
};

type IndexGuide = {
  id: string;
  title: { ko: string; en: string };
  description: { ko: string; en: string };
  links: { href: string; label: { ko: string; en: string } }[];
};

// 주요 지수 카테고리 7종 — 경제·주택·금리·물가·환율·인구·고용.
// 각 카테고리는 이 사이트에서 검증해 공개한 해설·가이드로 이어진다.
const indexGuides: IndexGuide[] = [
  {
    id: "economy",
    title: { ko: "경제", en: "Economy" },
    description: {
      ko: "GDP, 성장률, 무역 비중처럼 나라 경제의 크기와 흐름을 읽는 핵심 지수입니다.",
      en: "Core indices for the size and direction of an economy: GDP, growth and trade.",
    },
    links: [{ href: "/korea/gdp-per-capita/", label: { ko: "1인당 GDP 해설", en: "GDP per capita guide" } }],
  },
  {
    id: "housing",
    title: { ko: "주택", en: "Housing" },
    description: {
      ko: "아파트 매매·전세가격지수, 미분양, 주택 인허가처럼 집값과 주택 공급을 보는 지수입니다.",
      en: "Apartment sale and jeonse price indices, unsold homes and housing permits.",
    },
    links: [
      { href: "/korea/apartment-price-index/", label: { ko: "아파트 매매가격지수", en: "Apartment price index" } },
      { href: "/korea/unsold-housing/", label: { ko: "미분양 주택", en: "Unsold housing" } },
    ],
  },
  {
    id: "rates",
    title: { ko: "금리", en: "Interest rates" },
    description: {
      ko: "기준금리와 시장금리, 채권 수익률이 예금·대출로 퍼져 나가는 흐름을 다룹니다.",
      en: "Policy rates, market rates and bond yields — how they reach deposits and loans.",
    },
    links: [{ href: "/blog/category/interest-basics/", label: { ko: "금리 기초 가이드", en: "Interest rate basics" } }],
  },
  {
    id: "prices",
    title: { ko: "물가", en: "Prices" },
    description: {
      ko: "소비자물가 상승률과 근원물가로 생활비가 얼마나, 왜 움직이는지 봅니다.",
      en: "Consumer price inflation and core inflation: how fast and why living costs move.",
    },
    links: [{ href: "/korea/consumer-price-inflation/", label: { ko: "소비자물가 상승률", en: "Consumer price inflation" } }],
  },
  {
    id: "fx",
    title: { ko: "환율", en: "Exchange rates" },
    description: {
      ko: "원·달러 환율과 구매력평가(PPP)로 나라 사이의 돈과 가격을 같은 잣대로 비교합니다.",
      en: "Exchange rates and purchasing power parity to compare money and prices across countries.",
    },
    links: [{ href: "/blog/category/exchange-rate/", label: { ko: "환율 가이드", en: "Exchange rate guide" } }],
  },
  {
    id: "population",
    title: { ko: "인구", en: "Population" },
    description: {
      ko: "총인구, 도시인구 비율, 기대수명처럼 사람의 규모와 구조를 보여 주는 지수입니다.",
      en: "Total population, urban share and life expectancy: the size and shape of a society.",
    },
    links: [{ href: "/korea/population/", label: { ko: "대한민국 총인구", en: "Korea total population" } }],
  },
  {
    id: "jobs",
    title: { ko: "고용", en: "Employment" },
    description: {
      ko: "실업률과 고용률처럼 일자리의 흐름을 읽는 노동 지수입니다.",
      en: "Labour indices such as the unemployment rate that show how jobs are changing.",
    },
    links: [{ href: "/korea/unemployment-rate/", label: { ko: "실업률 해설", en: "Unemployment rate" } }],
  },
];

const copy = {
  ko: {
    eyebrow: "INDEX WORLD RADAR · WORLD BANK WDI",
    title: "인덱스 월드 레이더",
    slogan: "세상의 모든 지수, 인덱스 월드.",
    summary:
      "세계은행 World Development Indicators 공식 통계를 매일 자동으로 수집해, 세계와 대한민국의 최신 지표를 기준연도와 함께 한 화면에 보여 줍니다. 사람이 손대지 않아도 하루 한 번 값이 새로 들어옵니다.",
    collected: "마지막 수집",
    release: "최신 원자료 릴리스",
    series: "수집 시계열",
    next: "다음 수집",
    nextValue: "매일 06:00 KST 자동",
    guideHeading: "주요 지수 카테고리 7종",
    guideLede: "인덱스 월드가 다루는 지수를 일곱 갈래로 나눴습니다. 카테고리를 누르면 같은 주제의 검증 지표 해설로 이어집니다.",
    tableHeading: "지금 레이더에 들어온 공식 지표",
    tableCaption: "세계와 대한민국의 최신 공식 연간 지표 · 기준연도는 행마다 그대로 표시",
    indicator: "지표",
    period: "기준연도",
    world: "세계",
    korea: "대한민국",
    change: "전년 대비",
    method:
      "레이더 값은 세계은행 공개 API 응답을 원자료 릴리스 날짜·라이선스와 함께 그대로 기록한 것입니다. 검증 스냅샷과 분리해 표시하며 비교·랭킹에는 사용하지 않습니다.",
    source: "원자료 출처",
    updated: "스냅샷 수집 시각",
    back: "← INDEX WORLD 홈",
    homeRadar: "홈 레이더 섹션 보기",
    updatedLabel: "자동 수집",
    navLabel: "레이더 페이지 메뉴",
    faqHeading: "인덱스 월드 레이더, 자주 묻는 질문",
    faqLead: "레이더가 언제, 무엇을, 어떻게 모으는지 아래 질문과 답을 그대로 읽어도 바로 확인할 수 있습니다.",
    faqs: [
      {
        q: "인덱스 월드 레이더는 언제 갱신되나요?",
        a: "세계은행 World Development Indicators 공개 API를 매일 오전 6시(KST)에 자동으로 수집합니다. 실제 반영 시각은 화면 상단의 마지막 수집 시각에서 확인할 수 있고, 값마다 기준연도를 함께 표시합니다.",
      },
      {
        q: "어떤 지수를 볼 수 있나요?",
        a: "명목 GDP, 1인당 GDP, 경제성장률, 소비자물가 상승률, 총인구, 기대수명, 인터넷 사용자 비율, 전력 소비 등 18개 지표를 세계와 대한민국 두 기준으로 36개 시계열로 보여 줍니다.",
      },
      {
        q: "이 숫자를 그대로 인용해도 되나요?",
        a: "레이더 값은 세계은행 공개 API 응답을 원자료 릴리스 날짜와 CC BY 4.0 라이선스 표기와 함께 그대로 기록한 것입니다. 인용할 때는 기준연도와 출처(World Bank, WDI)를 함께 밝혀 주십시오.",
      },
    ],
    howTo: {
      name: "인덱스 월드 레이더에서 지표 읽는 방법",
      description: "카테고리를 고르고, 기준연도와 세계·대한민국 값을 비교한 뒤, 원자료 출처를 확인하는 3단계입니다.",
      steps: [
        { name: "카테고리 고르기", text: "경제·주택·금리·물가·환율·인구·고용 중 관심 있는 지수 카테고리를 누릅니다." },
        { name: "값 비교하기", text: "같은 행의 세계와 대한민국 값, 기준연도, 전년 대비 변화를 나란히 봅니다." },
        { name: "출처 확인하기", text: "원자료 출처 링크에서 세계은행 World Development Indicators 페이지와 라이선스를 확인합니다." },
      ],
    },
    copyright: "INDEX WORLD · 비자이토(BIZAITO)",
  },
  en: {
    eyebrow: "INDEX WORLD RADAR · WORLD BANK WDI",
    title: "Index World Radar",
    slogan: "Every index in the world, Index World.",
    summary:
      "Official World Bank World Development Indicators are collected automatically every day, so the latest readings for the world and the Republic of Korea sit on one screen with their reference years attached. The values refresh once a day without anyone touching them.",
    collected: "Last collected",
    release: "Latest source release",
    series: "Series collected",
    next: "Next collection",
    nextValue: "Daily at 06:00 KST, automatic",
    guideHeading: "Seven index categories",
    guideLede: "Index World sorts its indices into seven families. Open a category to read the verified indicator guide on the same subject.",
    tableHeading: "Official readings on the radar now",
    tableCaption: "Latest official annual indicators for the world and the Republic of Korea; each row shows its own reference year",
    indicator: "Indicator",
    period: "Year",
    world: "World",
    korea: "Korea, Rep.",
    change: "Year on year",
    method:
      "Radar readings record the public World Bank API response exactly as returned, with the source release date and licence. They are shown apart from the verified snapshot and are never used for comparisons or rankings.",
    source: "Source dataset",
    updated: "Snapshot collected at",
    back: "← INDEX WORLD Home",
    homeRadar: "Open the radar section on the home page",
    updatedLabel: "Auto-collected",
    navLabel: "Radar page menu",
    faqHeading: "Index World Radar: frequently asked questions",
    faqLead: "The answers below explain when the radar updates, what it collects and how to cite a reading.",
    faqs: [
      {
        q: "How often does the Index World Radar update?",
        a: "Official World Bank World Development Indicators are collected automatically every day at 06:00 KST. The exact time appears as the last-collected stamp at the top of this page, and every value keeps its own reference year.",
      },
      {
        q: "Which indices are on the radar?",
        a: "Eighteen indicators such as GDP, GDP per capita, GDP growth, consumer price inflation, total population, life expectancy, internet users and electricity use are shown for the world and the Republic of Korea as 36 series.",
      },
      {
        q: "Can I cite these numbers?",
        a: "Radar readings record the public World Bank API response exactly as returned, with the source release date and CC BY 4.0 licence. When citing, state the reference year and credit the World Bank World Development Indicators.",
      },
    ],
    howTo: {
      name: "How to read the Index World Radar",
      description: "Pick a category, compare the world and Korea values with their reference year, then check the original source in three steps.",
      steps: [
        { name: "Choose a category", text: "Select one of the seven index categories: economy, housing, interest rates, prices, exchange rates, population or employment." },
        { name: "Compare the values", text: "On the same row, read the world value, the Republic of Korea value, the reference year and the year-on-year change side by side." },
        { name: "Check the source", text: "Open the source dataset link to confirm the World Bank World Development Indicators page and licence." },
      ],
    },
    copyright: "INDEX WORLD · BIZAITO",
  },
} as const;

function formatValue(entry: RadarEntry, lang: RadarLang) {
  const unit = radarUnitLabels(entry.unit as RadarUnit)[lang];
  const options: Intl.NumberFormatOptions =
    entry.unit === "usd" || entry.unit === "usd_per_person"
      ? { notation: "compact", maximumFractionDigits: 2 }
      : { maximumFractionDigits: entry.decimals };
  const noSpace = unit === "%" || (lang === "ko" && ["세", "명", "건"].includes(unit));
  const value = new Intl.NumberFormat(lang === "ko" ? "ko-KR" : "en-US", options).format(entry.latest.value);
  return `${value}${noSpace ? "" : " "}${unit}`;
}

function formatDelta(entry: RadarEntry) {
  if (entry.change_percent === null) return "—";
  const sign = entry.change_percent > 0 ? "+" : "";
  return `${sign}${new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(entry.change_percent)}%`;
}

function formatCollected(iso: string, lang: RadarLang) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(lang === "ko" ? "ko-KR" : "en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Seoul",
  }).format(date);
}

export function radarDirectoryJsonLd(lang: RadarLang) {
  const url = `https://indexworld.app/${lang}/radar/`;
  const isKo = lang === "ko";
  const text = copy[lang];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: isKo ? "INDEX WORLD 레이더" : "INDEX WORLD Radar",
        url,
        applicationCategory: "DataApplication",
        operatingSystem: "Web",
        inLanguage: isKo ? "ko-KR" : "en-US",
        description: text.summary,
        offers: { "@type": "Offer", price: "0", priceCurrency: isKo ? "KRW" : "USD" },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: text.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
      {
        "@type": "HowTo",
        name: text.howTo.name,
        description: text.howTo.description,
        step: text.howTo.steps.map((step) => ({ "@type": "HowToStep", name: step.name, text: step.text })),
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: isKo ? "인덱스 월드 레이더" : "Index World Radar",
        description: isKo
          ? "세계은행 World Development Indicators 공식 통계를 매일 자동 수집해 보여 주는 INDEX WORLD RADAR."
          : "INDEX WORLD RADAR — official World Bank World Development Indicators collected automatically every day.",
        inLanguage: isKo ? "ko" : "en",
        isPartOf: { "@type": "WebSite", "@id": "https://indexworld.app/#website", name: "INDEX WORLD", url: "https://indexworld.app/" },
        about: { "@type": "Dataset", "@id": `${url}#dataset` },
      },
      {
        "@type": "Dataset",
        "@id": `${url}#dataset`,
        name: isKo ? "INDEX WORLD RADAR 최신 공식 지표" : "INDEX WORLD RADAR latest official readings",
        description: isKo
          ? "세계와 대한민국의 세계은행 WDI 최신 연간 공식 지표 36개 시계열"
          : "36 latest official annual World Bank WDI series for the world and the Republic of Korea",
        url,
        sameAs: radarSource.datasetUrl,
        creator: { "@type": "Organization", name: "World Bank" },
        license: radarSource.licenceUrl,
        temporalCoverage: `${snapshot.entries[0]?.observations[0]?.period ?? ""}/${snapshot.entries[0]?.latest.period ?? ""}`,
        spatialCoverage: [
          { "@type": "Place", name: "World" },
          { "@type": "Place", name: "Korea, Rep." },
        ],
        variableMeasured: isKo ? "경제·인구·기술·인프라·에너지 지표" : "Economy, population, technology, infrastructure and energy indicators",
        dateModified: snapshot.generated_at,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "INDEX WORLD", item: "https://indexworld.app/" },
          { "@type": "ListItem", position: 2, name: isKo ? "인덱스 월드 레이더" : "Index World Radar", item: url },
        ],
      },
    ],
  };
}

export function RadarDirectory({ lang }: { lang: RadarLang }) {
  const text = copy[lang];
  const isKo = lang === "ko";
  const latestRelease = snapshot.entries.map((entry) => entry.source_last_updated).sort().at(-1) ?? "—";

  return (
    <main className="policy-page radar-directory">
      <SubHeader
        locale={lang}
        navLabel={text.navLabel}
        links={[
          { href: `${basePath}/${lang}/radar/`, label: isKo ? "레이더" : "Radar" },
          { href: `${basePath}/guides/`, label: isKo ? "지표 해설" : "Guides" },
          { href: `${basePath}/blog/`, label: isKo ? "블로그" : "Blog" },
          { href: `${basePath}/methodology/`, label: isKo ? "산출 방법" : "Methodology" },
        ]}
      />
      <article className="policy-content shell radar-directory__body">
        <p className="policy-eyebrow">{text.eyebrow}</p>
        <h1>{text.title}</h1>
        <p className="radar-directory__slogan">{text.slogan}</p>
        <p className="policy-summary">{text.summary}</p>

        <dl className="radar-status radar-directory__status">
          <div>
            <dt>{text.collected}</dt>
            <dd>
              {formatCollected(snapshot.generated_at, lang)} KST
            </dd>
          </div>
          <div>
            <dt>{text.release}</dt>
            <dd>{latestRelease}</dd>
          </div>
          <div>
            <dt>{text.series}</dt>
            <dd>
              {snapshot.counts.entries} {isKo ? "개 (세계 + 대한민국)" : "series (World + Korea)"}
            </dd>
          </div>
          <div>
            <dt>{text.next}</dt>
            <dd>{text.nextValue}</dd>
          </div>
        </dl>

        <section aria-labelledby="radar-guide-heading">
          <h2 id="radar-guide-heading">{text.guideHeading}</h2>
          <p>{text.guideLede}</p>
          <ul className="radar-guide-grid">
            {indexGuides.map((guide) => (
              <li key={guide.id} className="radar-guide-card">
                <strong>{guide.title[lang]}</strong>
                <p>{guide.description[lang]}</p>
                <span className="radar-guide-links">
                  {guide.links.map((link) => (
                    <a key={link.href} href={`${basePath}${link.href}`}>
                      {link.label[lang]} →
                    </a>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="radar-readings-heading">
          <h2 id="radar-readings-heading">{text.tableHeading}</h2>
          <div className="radar-table-wrap">
            <table className="radar-table">
              <caption className="sr-only">{text.tableCaption}</caption>
              <thead>
                <tr>
                  <th scope="col">{text.indicator}</th>
                  <th scope="col">{text.period}</th>
                  <th scope="col">{text.world}</th>
                  <th scope="col">{text.korea}</th>
                  <th scope="col">{text.change}</th>
                </tr>
              </thead>
              <tbody>
                {radarIndicatorSpecs.map((spec) => {
                  const world = entriesById.get(`world_${spec.id}`);
                  const korea = entriesById.get(`korea_${spec.id}`);
                  const delta = world?.change_percent ?? null;
                  return (
                    <tr key={spec.id}>
                      <th scope="row">
                        <span className={`radar-cat cat-${spec.category}`}>{categoryLabels[spec.category]?.[lang] ?? spec.category}</span>
                        {spec.title[lang]}
                      </th>
                      <td className="radar-period">{world?.latest.period ?? korea?.latest.period ?? "—"}</td>
                      <td>{world ? formatValue(world, lang) : "—"}</td>
                      <td>{korea ? formatValue(korea, lang) : "—"}</td>
                      <td className={delta === null ? "flat" : delta < 0 ? "down" : "up"}>{world ? formatDelta(world) : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="radar-note">
              {text.method}{" "}
              <a href={radarSource.datasetUrl} target="_blank" rel="noreferrer noopener">
                {radarSource.attribution} ↗
              </a>
            </p>
          </div>
          <p className="radar-directory__meta">
            <span>
              {text.updated} · {formatCollected(snapshot.generated_at, lang)} KST
            </span>
            <a href={`${basePath}/#radar`}>{text.homeRadar} →</a>
          </p>
        </section>

        <section className="radar-faq" aria-labelledby="radar-faq-heading">
          <h2 id="radar-faq-heading">{text.faqHeading}</h2>
          <p>{text.faqLead}</p>
          <div className="radar-faq__list">
            {text.faqs.map((faq) => (
              <div key={faq.q}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="policy-updated">
          {text.updatedLabel} · {formatCollected(snapshot.generated_at, lang)} KST
        </p>
      </article>

      {isKo ? (
        <div className="shell b2b-promo-shell">
          <B2bPromo />
        </div>
      ) : null}

      <footer className="policy-footer shell">
        <div>
          <a href={`${basePath}/`}>{text.back}</a>
          <p className="policy-operator">{operatorSummary}</p>
          <p className="radar-directory__copyright">© {new Date().getFullYear()} {text.copyright}</p>
        </div>
        <div className="policy-contact-links">
          <a href={`${basePath}/privacy/`}>{isKo ? "개인정보 처리방침" : "Privacy"}</a>
          <a href={`${basePath}/terms/`}>{isKo ? "이용약관" : "Terms"}</a>
          <SupportMail email={operator.supportEmail} />
          <span className="policy-contact-phone">{operator.phone}</span>
        </div>
      </footer>
    </main>
  );
}
