// Static editorial content for /korea/<slug>/ pages.
// Values quoted in the copy are inserted from the verified series at build time;
// the text below describes definitions, methods and interpretation only.
import type { CategoryId } from "@/lib/data/catalog";

export type Bilingual = { ko: string; en: string };

export type Explainer = {
  slug: string;
  indicatorId: string;
  category: CategoryId;
  title: Bilingual;
  eyebrow: string;
  description: Bilingual;
  summary: Bilingual;
  definition: Bilingual;
  calculation: Bilingual;
  analysis: { ko: string[]; en: string[] };
  caveats: { ko: string[]; en: string[] };
  faq: { question: Bilingual; answer: Bilingual }[];
  related: string[];
};

export const explainers: Explainer[] = [
  {
    slug: "population",
    indicatorId: "population_total",
    category: "population-household",
    title: { ko: "대한민국 총인구", en: "Total population of Korea" },
    eyebrow: "INDICATOR EXPLAINER · POPULATION",
    description: { ko: "World Bank WDI 기준 대한민국 총인구의 정의, 산출 방식, 1960–2025년 추이와 주민등록인구와의 차이를 해설합니다.", en: "How the World Bank WDI total population series for Korea is defined, calculated and read, and why it differs from the resident-registration count." },
    summary: { ko: "총인구는 한 국가에 사는 사람의 수를 연중 기준으로 요약한 가장 기본적인 인구 지표입니다. INDEX WORLD는 국제 비교가 가능한 World Bank WDI의 SP.POP.TOTL 시계열을 사용하며, 이 페이지는 숫자의 정의와 한계를 함께 설명합니다.", en: "Total population summarises how many people live in a country at mid-year. INDEX WORLD publishes the internationally comparable World Bank WDI series SP.POP.TOTL together with its definition and limits." },
    definition: { ko: "총인구(total population)는 해당 연도 중반에 그 나라 안에 거주하는 모든 사람의 수를 추정한 값입니다. 출생과 사망, 국제 이주가 모두 반영되며, 성별·연령·지역 구분 없이 하나의 숫자로 요약됩니다. World Bank의 World Development Indicators는 유엔의 인구 추계를 바탕으로 이 값을 제공하며, 한국은 1960년부터 2025년까지 매년 관측값이 있습니다.", en: "Total population is the estimated number of all people living in a country at mid-year, reflecting births, deaths and net migration as a single figure. The World Bank World Development Indicators publishes it from United Nations population estimates; Korea has an annual observation from 1960 to 2025." },
    calculation: { ko: "값은 연말이 아닌 연중(mid-year) 시점의 추정 인구입니다. 전년도 인구에 자연증가(출생−사망)와 순이주(입국−출국)를 더해 산출하며, 인구총조사처럼 특정 시점에 전수로 세는 방식이 아니라 연간 흐름을 반영한 추계입니다. 따라서 같은 해의 주민등록인구, 인구주택총조사 인구와 정확히 일치하지 않을 수 있습니다.", en: "The value is a mid-year estimate, not a year-end count. It combines the previous year with natural increase (births minus deaths) and net migration. It is an estimate of the annual flow rather than a census enumeration, so it can differ from resident-registration or census figures for the same year." },
    analysis: {
      ko: [
        "1960년 한국의 총인구는 약 2,500만 명이었습니다. 전쟁 직후의 높은 출생률과 이후의 급격한 사망률 감소가 겹치면서 인구는 빠르게 늘었고, 1980년에는 약 3,800만 명, 1990년에는 약 4,300만 명에 이르렀습니다. 이 시기의 증가는 농촌에서 도시로 이동한 사람들의 산업화와 맞물려 있었지만, 총인구 통계는 이동 방향이 아니라 전국의 합계만 보여 줍니다.",
        "2000년 이후에는 증가 속도가 눈에 띄게 둔화했습니다. 2000년 약 4,700만 명이던 인구는 2010년 약 4,955만 명, 2015년 약 5,101만 명으로 늘었지만, 2020년 5,184만 명을 정점으로 방향이 바뀌었습니다. 2021년과 2022년에는 감소했고, 2023년에 다시 소폭 반등한 뒤 2024년 5,175만 명, 2025년 5,168만 명으로 다시 줄었습니다. 최근 몇 년의 등락은 출생아 수 감소와 외국인 입국·체류 변화가 함께 만든 결과입니다.",
        "총인구의 방향 전환은 여러 지표에 동시에 나타납니다. 생산연령인구가 줄면 성장률과 세수 기반이 약해지고, 학령인구가 줄면 학교와 교원 배치가 바뀌며, 고령인구 비중이 높아지면 의료·돌봄 수요가 늘어납니다. 이 페이지의 총인구를 읽을 때는 한 해의 증감보다 5년 또는 10년 단위의 기울기를 보는 것이 안정적입니다. 단기 등락은 통계 개정이나 이주 요인으로 흔들릴 수 있기 때문입니다.",
        "INDEX WORLD는 이 값을 다른 나라와 비교할 수 있는 형태로 제공하는 데 목적이 있습니다. 국가 간 비교를 할 때는 각국 통계기관이 발표하는 자국 인구와 World Bank의 국제 추계가 서로 다를 수 있다는 점을 기억해야 합니다. 같은 해라도 기준 시점, 외국인 포함 여부, 추계 방법이 다르면 값이 달라지며, 그 차이는 오류가 아니라 정의의 차이입니다.",
        "인구 감소 국면에서 주목해야 할 것은 총량보다 구성입니다. 같은 5,168만 명이라도 연령 구조가 젊은지 고령인지는 경제·재정·주거 수요에 전혀 다른 영향을 줍니다. 그래서 총인구는 다른 지표를 읽는 출발점으로 쓰고, 연령별 인구, 합계출산율, 기대수명, 주택 수요 같은 지표와 함께 해석하는 것이 좋습니다. 이 사이트의 연간 인구 증감 페이지는 총인구의 변화만 따로 떼어 보여 주며, 증감률 페이지는 그 변화를 비율로 환산합니다.",
        "마지막으로, 인구 증감은 다른 지표와 함께 읽을 때 의미가 커집니다. 주택 인허가와 미분양은 인구가 줄어드는 지역에서 수요 기반이 약해지는 반면, 인구가 늘거나 유지되는 지역에서는 공급 부족이 나타날 수 있습니다. 고용·소득 지표도 인구 구조에 따라 해석이 달라집니다. 이 페이지의 전국 값은 이런 지역별 차이를 평균으로 가린 값이므로, 정책이나 투자 판단에는 시도·시군구 단위 자료를 별도로 확인하는 것이 좋습니다.",
      ],
      en: [
        "Korea's population grew from roughly 25 million in 1960 to about 51.8 million by 2020, driven first by high birth rates and falling mortality, then by urbanisation and later by slower growth. The direction reversed in 2021 and the series has moved sideways to slightly down since, ending 2025 at about 51.7 million.",
        "Read the series over five- or ten-year spans rather than year to year: revisions, migration and estimation methods can move a single observation. The level also differs from Korea's resident-registration count because the WDI series is a mid-year estimate that includes residents regardless of registration.",
        "Total population is a starting point. Age structure, fertility, life expectancy and household formation explain what a given population total means for housing, public finance and care demand.",
      ],
    },
    caveats: {
      ko: [
        "WDI 총인구와 행정안전부 주민등록인구는 다릅니다. 주민등록인구는 국내에 등록된 주민을 기준으로 하며, 외국인과 미등록 체류자의 처리 방식이 다릅니다.",
        "인구주택총조사는 5년마다 특정 시점의 인구를 전수 조사합니다. 총조사 값과 연간 추계 값이 다를 수 있고, 총조사 결과에 따라 과거 추계가 개정되기도 합니다.",
        "2025년 값은 확정된 총조사가 아니라 최신 추계입니다. 이후 유엔·World Bank의 개정이 있으면 과거 값도 함께 바뀔 수 있습니다.",
      ],
      en: [
        "WDI total population is not the resident-registration count: registration rules and the treatment of foreign residents differ.",
        "A census counts people at one point in time; annual estimates can be revised after a census.",
        "The latest year is an estimate and may be revised by the World Bank or United Nations.",
      ],
    },
    faq: [
      { question: { ko: "총인구와 주민등록인구 중 어느 것을 믿어야 하나요?", en: "Should I use total population or resident registration?" }, answer: { ko: "목적에 따라 다릅니다. 국제 비교나 장기 추이는 WDI 총인구가 편리하고, 국내 행정·정책 자료와 맞춰야 한다면 주민등록인구가 적합합니다. 두 값은 기준과 포함 범위가 달라 몇만 명에서 수십만 명 차이가 날 수 있습니다.", en: "It depends on purpose. WDI is convenient for international and long-run comparison; resident registration matches domestic administrative data. The two differ in scope and method." } },
      { question: { ko: "인구가 줄면 무엇부터 확인해야 하나요?", en: "What should I check first when population falls?" }, answer: { ko: "연간 증감과 증감률로 감소 속도를 확인하고, 이어서 연령 구조와 출생아 수를 봅니다. 총인구 감소가 외국인 순유입으로 잠시 상쇄될 수 있으므로 내국인과 외국인 구성을 구분해 보는 것이 좋습니다.", en: "Check the annual change and rate first, then age structure and births. Net migration can temporarily offset a decline, so separate domestic and foreign components." } },
      { question: { ko: "1960년 이전 값은 왜 없나요?", en: "Why does the series start in 1960?" }, answer: { ko: "World Bank WDI의 한국 시계열이 1960년부터 제공되기 때문입니다. 그 이전 인구는 통계청 장래인구추계나 학술 연구의 별도 추계를 참고해야 하며, INDEX WORLD는 원자료와 대조할 수 없는 값을 임의로 만들지 않습니다.", en: "The WDI Korea series begins in 1960. Earlier figures require separate historical estimates that INDEX WORLD does not fabricate without an official source." } },
    ],
    related: ["population-change", "life-expectancy", "unsold-housing"],
  },
  {
    slug: "population-change",
    indicatorId: "population_change_annual",
    category: "population-household",
    title: { ko: "연간 인구 증감", en: "Annual population change" },
    eyebrow: "INDICATOR EXPLAINER · POPULATION CHANGE",
    description: { ko: "총인구의 전년 대비 증감을 계산하는 방식과 최근 감소 국면의 해석, 증감률과의 차이를 설명합니다.", en: "How annual population change is calculated from the total population series, and how to read Korea's recent decline." },
    summary: { ko: "연간 인구 증감은 올해 총인구에서 지난해 총인구를 뺀 값입니다. 절대적인 사람 수로 변화의 크기를 보여 주며, 증감률과 함께 읽어야 규모와 속도를 동시에 파악할 수 있습니다.", en: "Annual population change is this year's total population minus last year's. It shows the size of the change in people and should be read alongside the change rate." },
    definition: { ko: "연간 인구 증감은 두 해의 총인구 차이입니다. 값이 양수이면 인구가 늘었고, 음수이면 줄었다는 뜻입니다. 단위는 명(person)이며, 매년 1월 1일부터 12월 31일까지의 출생·사망·이주를 합친 순변화와 개념적으로 대응합니다.", en: "Annual population change is the difference between two consecutive years' total population. A positive value means growth, a negative one means decline, measured in persons." },
    calculation: { ko: "증감 = 당해연도 총인구 − 전년도 총인구. 두 해가 연속되지 않으면 값을 계산하지 않습니다. 예를 들어 2024년과 2025년 값이 모두 검증되어 있을 때만 2025년 증감을 표시하며, 결측 연도를 보간하거나 추정하지 않습니다. 증감률은 이 값을 전년도 인구로 나눠 100을 곱한 비율입니다.", en: "Change = current year's total population − previous year's. The value is calculated only when both years are verified and consecutive; missing years are never interpolated. The rate divides this by the previous year's population." },
    analysis: {
      ko: [
        "한국의 연간 인구 증감은 1960년대와 1970년대에 연간 수십만 명 규모의 증가를 기록했습니다. 1980년대 이후에도 증가는 이어졌지만 폭이 줄었고, 2000년대에는 연간 10만~30만 명 수준으로 낮아졌습니다. 증가 폭의 축소는 출생아 수 감소와 고령화에 따른 사망자 증가가 동시에 진행된 결과입니다.",
        "2020년을 정점으로 총인구가 감소로 돌아서면서 연간 증감은 음수 구간에 들어섰습니다. 2021년과 2022년에는 감소가 이어졌고, 2023년에는 일시적으로 소폭 증가했습니다. 2024년에서 2025년으로 넘어가면서 다시 6만 명 이상 줄어든 것으로 나타나는데, 이는 한 해의 등락이 방향 전환을 의미하지는 않는다는 점을 보여 줍니다.",
        "증감의 절대값만 보면 감소 폭이 크지 않아 보일 수 있습니다. 그러나 인구가 5,000만 명 규모라는 점을 감안하면 연간 6만~7만 명 감소는 매년 중소도시 하나가 사라지는 것과 비슷한 규모입니다. 또한 감소는 전국에서 고르게 일어나지 않고, 수도권과 지방, 도시와 농촌에서 속도가 크게 다릅니다. 전국 값은 이런 지역 차이를 평균으로 가린 값입니다.",
        "증감과 증감률을 구분해 읽는 것이 중요합니다. 같은 6만 명 감소라도 인구가 1억 명인 나라에서는 작은 변화이고, 5,000만 명인 나라에서는 더 큰 비율입니다. 반대로 인구가 적은 나라의 큰 증감률이 절대 규모는 작을 수 있습니다. INDEX WORLD는 두 지표를 별도로 제공해 규모와 속도를 모두 볼 수 있게 합니다.",
        "장기 추이를 볼 때는 통계 개정에 주의해야 합니다. 인구 추계는 총조사 결과나 유엔의 새로운 추계가 나오면 과거 값이 개정될 수 있고, 그러면 과거의 증감 값도 함께 바뀝니다. 이 페이지의 값은 현재 공개된 버전을 기준으로 계산된 것이며, 버전과 수집 시각은 데이터 출처 표기에서 확인할 수 있습니다.",
        "인구 증감은 주택 인허가·미분양·고용 지표와 함께 읽을 때 의미가 커집니다. 인구가 줄어드는 지역에서는 수요 기반이 약해지고, 인구가 유지되는 지역에서는 공급 부족이 나타날 수 있습니다. 이 페이지의 전국 값은 이런 지역 차이를 평균으로 가린 값이므로, 지역 단위 판단에는 시도·시군구 자료를 별도로 확인하는 것이 좋습니다.",
      ],
      en: [
        "Annual change was strongly positive in the 1960s and 1970s, shrank to a few hundred thousand a year by the 2000s, and turned negative around 2021. A one-year rebound in 2023 shows that single observations do not make a trend.",
        "A decline of sixty to seventy thousand people a year is small relative to 51 million, but it is roughly the size of a mid-sized city and is uneven across regions. The national figure hides those differences.",
        "Always pair the absolute change with the change rate, and expect historical values to be revised when population estimates are updated.",
      ],
    },
    caveats: {
      ko: [
        "증감은 두 해의 총인구 차이이므로, 총인구 추계가 개정되면 과거 증감 값도 달라집니다.",
        "연간 증감은 출생·사망·이주를 합친 순변화이며, 출생아 수나 사망자 수를 따로 보여 주지 않습니다.",
        "전국 값은 지역별 인구 이동을 상쇄한 평균입니다. 특정 지역의 인구 변화는 별도의 지역 통계로 확인해야 합니다.",
      ],
      en: [
        "If the population estimate is revised, historical changes change too.",
        "The series nets births, deaths and migration together; it does not show them separately.",
        "The national total cancels regional migration; local change needs regional statistics.",
      ],
    },
    faq: [
      { question: { ko: "증감이 플러스인데 인구가 줄었다고 하는 이유는 무엇인가요?", en: "Why can a positive change still mean decline?" }, answer: { ko: "특정 연도의 증감이 플러스여도 그 이전 또는 이후 연도가 더 크게 감소하면 전체 추세는 감소입니다. 한 해 값만 보지 말고 최근 3~5년의 부호와 크기를 함께 확인해야 합니다.", en: "A single positive year can sit inside a declining trend. Check the sign and size over three to five years." } },
      { question: { ko: "증감률은 어떻게 계산되나요?", en: "How is the change rate calculated?" }, answer: { ko: "연간 증감을 전년도 총인구로 나눈 뒤 100을 곱합니다. 예를 들어 전년도 인구가 5,000만 명이고 6만 명 줄었다면 증감률은 −0.12%입니다.", en: "Divide the annual change by the previous year's population and multiply by 100. A decline of 60,000 on 50 million is −0.12%." } },
      { question: { ko: "출생아 수와 인구 증감은 같은가요?", en: "Is population change the same as births?" }, answer: { ko: "아닙니다. 인구 증감은 출생, 사망, 입국, 출국을 모두 합친 값입니다. 출생아 수가 줄어도 외국인 순유입이 늘면 총인구 감소가 둔화될 수 있습니다.", en: "No. It nets births, deaths and migration. Higher net immigration can slow a decline caused by fewer births." } },
    ],
    related: ["population", "life-expectancy", "housing-permits"],
  },
  {
    slug: "apartment-price-index",
    indicatorId: "apartment_price_index",
    category: "real-estate-housing",
    title: { ko: "아파트 매매가격지수", en: "Apartment sale price index" },
    eyebrow: "INDICATOR EXPLAINER · HOUSING",
    description: { ko: "한국부동산원 월간 아파트 매매가격지수의 기준시점, 산출 방식, 2025년 12월–2026년 9월 흐름과 실거래가격지수와의 차이를 해설합니다.", en: "The Korea Real Estate Board monthly apartment sale price index: base period, method, the December 2025–September 2026 path, and how it differs from transaction prices." },
    summary: { ko: "아파트 매매가격지수는 전국 아파트의 매매 가격 수준을 한 시점과 비교해 보여 주는 조사 지수입니다. 2026년 6월을 100으로 두고, 그보다 높으면 가격 수준이 높고 낮으면 낮다는 뜻입니다. 실거래가격지수와 이름이 비슷하지만 조사 대상과 방법이 다릅니다.", en: "The apartment sale price index tracks the level of apartment prices against a base period, set to 100 in June 2026. It is a survey index, not a transaction-price index." },
    definition: { ko: "아파트 매매가격지수는 한국부동산원이 매월 조사하는 전국 아파트 매매 가격의 상대적 수준입니다. 기준시점(2026년 6월)의 가격 수준을 100으로 두고, 이후 조사 시점의 가격이 기준보다 몇 % 높거나 낮은지를 지수로 나타냅니다. 대상은 전국 아파트이며, 단독주택·연립·오피스텔은 포함되지 않습니다.", en: "Published monthly by the Korea Real Estate Board, the index expresses the relative level of national apartment sale prices against June 2026 = 100. It covers apartments nationwide, not detached houses or officetels." },
    calculation: { ko: "지수는 표본 주택의 가격 변화를 조사해 기준시점과 비교하는 방식으로 산출됩니다. 계절조정은 하지 않으며, 지수의 절대값 자체보다 기준시점 대비 변화율과 방향을 읽는 것이 목적입니다. INDEX WORLD는 공개 CSV의 전국 행과 같은 값만 표시하고, 공개 범위를 벗어난 월은 만들어 내지 않습니다.", en: "The index compares sampled apartment prices with the base period and is not seasonally adjusted. Read direction and percentage change against the base rather than the absolute level. Only values present in the public national CSV are published." },
    analysis: {
      ko: [
        "이 페이지가 다루는 기간은 2025년 12월부터 2026년 9월까지 10개월입니다. 2025년 12월 지수는 98.40으로 기준시점인 2026년 6월보다 낮았습니다. 이후 2026년 1월 98.74, 2월 99.02, 3월 99.18, 4월 99.36, 5월 99.60으로 완만하게 올라 6월에 100에 도달했습니다. 상승 폭은 월 0.2~0.4포인트 수준으로, 급등이라기보다는 회복에 가까운 흐름입니다.",
        "기준시점 이후에도 상승은 이어졌습니다. 2026년 7월 100.44, 8월 100.83, 9월 101.18로 석 달 연속 올랐습니다. 2025년 12월과 비교하면 9월 지수는 약 2.8% 높습니다. 같은 기간 동안 월별 상승률은 0.3~0.4%대로 비교적 안정적이었고, 특정 달에 급격히 튀는 구간은 없었습니다.",
        "지수는 전국 평균이므로 지역별 차이를 보여 주지 않습니다. 수도권과 지방, 서울과 지방 광역시의 가격 흐름은 서로 다를 수 있으며, 전국 지수가 오른 달에도 일부 지역은 하락했을 수 있습니다. 지역별 매매가격지수는 한국부동산원의 R-ONE에서 별도로 확인할 수 있지만, INDEX WORLD는 아직 전국 단위만 검증해 공개하고 있습니다.",
        "이 지수를 읽을 때 가장 흔한 오해는 지수 상승을 곧바로 실거래가 상승으로 해석하는 것입니다. 지수는 조사 표본의 가격 수준 변화이고, 실거래가는 실제 계약된 개별 거래의 가격입니다. 거래량이 적은 달에는 실거래가의 평균이 크게 흔들릴 수 있지만, 지수는 표본과 가중치로 그 변동을 완화합니다. 반대로 지수가 오르지 않아도 고가 주택 거래가 늘면 실거래가 평균은 오를 수 있습니다.",
        "또 하나의 차이는 계절성입니다. 봄 이사철과 가을 학기 수요, 금리 변화, 대출 규제가 단기 흐름을 만들 수 있습니다. 이 지수는 계절조정이 없으므로, 몇 달치 상승만으로 추세를 단정하지 말고 최소 1년 이상의 흐름을 함께 보는 것이 좋습니다. INDEX WORLD는 공개된 10개월 범위를 넘어 과거 값을 추정하지 않으며, 데이터가 갱신되면 같은 방식으로 범위를 넓힙니다.",
        "지수와 함께 보면 좋은 지표는 금리와 주택 공급입니다. 금리가 오르면 대출 비용이 늘어 매수 수요가 줄고, 공급이 늘면 가격 상승 압력이 완화됩니다. 이 페이지의 지수는 가격 수준만 보여 주므로, 거래량·미분양·인허가 통계를 함께 확인하면 시장의 방향을 더 입체적으로 볼 수 있습니다. 특히 전세가격지수와 나란히 보면 매매와 임대 시장 사이의 자금 이동을 가늠할 수 있습니다.",
      ],
      en: [
        "From December 2025 (98.40) the index rose gradually to 100 in June 2026, then to 101.18 in September 2026, about 2.8% above December 2025. Monthly moves were modest and steady rather than a spike.",
        "The index is a national average of surveyed apartment prices, not actual transaction prices. Regional differences and transaction-volume effects can diverge from it, and it is not seasonally adjusted.",
        "INDEX WORLD publishes only the ten months covered by the public national CSV and does not extrapolate earlier values.",
      ],
    },
    caveats: {
      ko: [
        "아파트 매매가격지수는 실거래가격지수와 다릅니다. 전자는 조사 표본의 가격 수준, 후자는 신고된 실거래 가격을 바탕으로 합니다.",
        "전국 지수는 지역별 차이를 평균으로 가립니다. 서울·수도권·지방의 흐름은 다를 수 있습니다.",
        "계절조정이 없으므로 계절 요인과 정책·금리 요인이 단기 등락에 섞여 있습니다.",
      ],
      en: [
        "It is a survey index, not the transaction-price index based on reported deals.",
        "The national average hides regional differences.",
        "There is no seasonal adjustment, so seasonal and policy effects mix in short moves.",
      ],
    },
    faq: [
      { question: { ko: "2026년 6월이 100이라는 것은 무슨 뜻인가요?", en: "What does June 2026 = 100 mean?" }, answer: { ko: "2026년 6월의 전국 아파트 매매 가격 수준을 100으로 정했다는 뜻입니다. 2026년 9월 지수 101.18은 6월보다 가격 수준이 1.18% 높다는 의미입니다.", en: "June 2026 is the base level of 100. A September 2026 value of 101.18 means prices were 1.18% above that base." } },
      { question: { ko: "지수가 오르면 집값이 올랐다고 보면 되나요?", en: "Does a rising index mean home prices rose?" }, answer: { ko: "전국 아파트의 조사 가격 수준이 올랐다는 뜻입니다. 개별 단지의 실거래가는 거래 시점과 조건에 따라 다르게 움직일 수 있습니다.", en: "It means surveyed national apartment price levels rose. Individual transactions can move differently depending on timing and conditions." } },
      { question: { ko: "왜 2025년 12월 이전 값은 없나요?", en: "Why are there no values before December 2025?" }, answer: { ko: "현재 공개 CSV가 2025년 12월부터 2026년 9월까지의 전국 행을 제공하기 때문입니다. INDEX WORLD는 원자료에 없는 월을 추정해 채우지 않습니다.", en: "The public CSV currently covers December 2025 to September 2026. INDEX WORLD does not estimate months absent from the source." } },
    ],
    related: ["jeonse-price-index", "unsold-housing", "housing-permits"],
  },
  {
    slug: "jeonse-price-index",
    indicatorId: "apartment_jeonse_price_index",
    category: "real-estate-housing",
    title: { ko: "아파트 전세가격지수", en: "Apartment jeonse price index" },
    eyebrow: "INDICATOR EXPLAINER · HOUSING",
    description: { ko: "한국부동산원 아파트 전세가격지수의 정의와 매매가격지수와의 차이, 최근 10개월 흐름을 해설합니다.", en: "The Korea Real Estate Board apartment jeonse price index: definition, difference from the sale index, and the latest ten months." },
    summary: { ko: "전세가격지수는 보증금을 받고 집을 빌리는 전세 시장의 가격 수준을 기준시점과 비교한 지수입니다. 매매가격지수와 같은 2026년 6월=100 기준을 사용하지만, 대상 계약과 시장 참여자가 다릅니다.", en: "The jeonse price index measures the level of Korea's deposit-based rental market against a base period. It shares the June 2026 = 100 base with the sale index but covers a different contract type." },
    definition: { ko: "전세는 집주인에게 보증금을 맡기고 월세 없이 거주하는 한국의 임대 방식입니다. 아파트 전세가격지수는 전국 아파트 전세 시장에서 형성되는 보증금 수준을 조사해 기준시점과 비교한 값입니다. 월세 전환율이나 월세 가격은 포함하지 않으며, 오피스텔·빌라 등 다른 주택 유형도 제외됩니다.", en: "Jeonse is Korea's deposit-based lease with no monthly rent. The index tracks national apartment jeonse deposit levels against a base period; it excludes monthly-rent conversion and non-apartment housing." },
    calculation: { ko: "한국부동산원이 매월 전국 아파트 전세 표본의 가격 변화를 조사해 2026년 6월을 100으로 환산합니다. 계절조정은 하지 않습니다. 매매가격지수와 산출 방식은 유사하지만, 전세 시장은 매매 시장보다 거래량이 적고 보증금 반환 리스크와 금리 변화에 민감하게 반응합니다.", en: "The Korea Real Estate Board surveys monthly jeonse price changes and rebases them to June 2026 = 100, without seasonal adjustment. Jeonse reacts more to interest rates and deposit-return risk than the sale market." },
    analysis: {
      ko: [
        "2025년 12월 전국 아파트 전세가격지수는 97.63이었습니다. 2026년 1월 97.99, 2월 98.29, 3월 98.66, 4월 99.06, 5월 99.51로 매달 꾸준히 올라 6월에 100이 되었습니다. 6개월 동안 약 2.4% 상승한 셈이며, 같은 기간 매매가격지수 상승 폭과 비슷하거나 조금 더 컸습니다.",
        "기준시점 이후에도 상승은 이어져 7월 100.49, 8월 100.94, 9월 101.36을 기록했습니다. 2025년 12월 대비 9월 지수는 약 3.8% 높습니다. 매매가격지수가 같은 기간 약 2.8% 오른 것과 비교하면 전세가 상승률이 더 높았고, 이는 전세 공급 부족과 월세 전환 압력이 반영된 결과로 해석할 수 있습니다.",
        "전세가격지수와 매매가격지수의 비율은 시장에서 전세가율로 불립니다. 전세가율이 높아지면 매매가 대비 전세 보증금이 높아져 갭 투자 유인이 줄고, 반대로 낮아지면 전세 수요가 매매 수요로 옮겨갈 수 있습니다. 다만 두 지수는 기준시점과 표본이 같지 않을 수 있어 단순 비율만으로 시장 전체를 판단해서는 안 됩니다.",
        "전세 시장은 금리와 직접 연결됩니다. 대출 금리가 오르면 보증금 마련 비용이 커져 전세 수요가 줄고, 금리가 내리면 전세 수요가 늘어 지수가 오를 수 있습니다. 또한 집주인의 보증금 반환 능력과 전세보증금 반환보증 가입 여부가 시장 신뢰에 영향을 줍니다. 이 지수는 가격 수준만 보여 주며, 계약 건수나 보증금 반환 사고 건수는 포함하지 않습니다.",
        "이 페이지의 값은 공개 CSV가 제공하는 2025년 12월~2026년 9월 범위입니다. 전세 시장은 매매 시장보다 거래가 적어 월별 지수가 표본에 민감할 수 있으므로, 한두 달의 등락보다 6개월 이상의 방향을 보는 것이 안정적입니다. 데이터가 갱신되면 같은 기준으로 범위를 넓혀 반영합니다.",
        "또한 전세 계약은 2년 단위로 갱신되는 경우가 많아, 지수의 변화가 실제 계약에 반영되기까지 시차가 생깁니다. 신규 계약과 갱신 계약의 비중, 보증금 반환보증 가입 여부, 월세 전환 비율을 함께 보면 전세 시장의 질적 변화를 읽을 수 있습니다. 이 지수는 그중 가격 수준만 담고 있으므로, 다른 통계와 함께 해석해야 합니다.",
      ],
      en: [
        "The jeonse index rose from 97.63 in December 2025 to 101.36 in September 2026, about 3.8%, slightly faster than the sale index over the same period.",
        "Jeonse is sensitive to interest rates and deposit-return risk, and the index covers price levels only, not contract volumes or guarantee claims.",
        "Read six months or more rather than a single month, because jeonse transactions are fewer than sales.",
      ],
    },
    caveats: {
      ko: [
        "전세가격지수는 매매가격지수와 기준시점이 같더라도 표본과 시장이 다릅니다. 두 지수를 단순 비교할 때는 이 점을 감안해야 합니다.",
        "월세 전환과 반전세는 포함하지 않습니다. 전세 시장이 축소되면 지수의 대표성이 약해질 수 있습니다.",
        "전국 평균이므로 지역별 전세 가격 차이와 보증금 사고 위험은 드러나지 않습니다.",
      ],
      en: [
        "The jeonse and sale indices differ in sample and market even with the same base period.",
        "Monthly-rent and mixed contracts are excluded, which can weaken representativeness as the jeonse market shrinks.",
        "The national average does not show regional deposit differences or guarantee risk.",
      ],
    },
    faq: [
      { question: { ko: "전세가격지수와 매매가격지수는 왜 다른가요?", en: "Why do the jeonse and sale indices differ?" }, answer: { ko: "전세는 보증금을 맡기고 거주하는 임대 계약이고, 매매는 소유권을 사는 거래입니다. 수요자, 금리 민감도, 공급 구조가 달라 같은 기간에도 상승률이 다를 수 있습니다.", en: "Jeonse is a deposit lease; a sale transfers ownership. Demand, rate sensitivity and supply differ, so the two can move at different rates." } },
      { question: { ko: "전세가율은 어떻게 계산하나요?", en: "How is the jeonse-to-sale ratio calculated?" }, answer: { ko: "일반적으로 전세가격지수를 매매가격지수로 나눠 100을 곱해 계산합니다. 다만 두 지수의 기준시점과 표본이 다르면 정확한 비율이 아니므로 참고 지표로만 사용해야 합니다.", en: "Usually jeonse index divided by sale index times 100. If bases or samples differ it is only a reference, not an exact ratio." } },
      { question: { ko: "전세 보증금 반환 사고도 이 지수에 반영되나요?", en: "Does the index reflect deposit-return failures?" }, answer: { ko: "반영되지 않습니다. 지수는 가격 수준만 조사합니다. 보증금 반환 사고와 보증보험 가입 현황은 별도의 주택도시보증공사(HUG) 자료를 확인해야 합니다.", en: "No. The index measures price levels only; guarantee claims are covered by separate HUG data." } },
    ],
    related: ["apartment-price-index", "unsold-housing", "population"],
  },
  {
    slug: "gdp-per-capita",
    indicatorId: "gdp_per_capita_usd",
    category: "economy-income",
    title: { ko: "1인당 GDP (당해년 US$)", en: "GDP per capita (current US$)" },
    eyebrow: "INDICATOR EXPLAINER · ECONOMY",
    description: { ko: "World Bank WDI 1인당 GDP의 정의와 환율 효과, 1960–2025년 한국의 변화, 소득·구매력 지표와의 차이를 해설합니다.", en: "World Bank WDI GDP per capita in current US dollars: definition, exchange-rate effects, Korea's path since 1960, and how it differs from income and PPP measures." },
    summary: { ko: "1인당 GDP는 한 나라의 국내총생산을 인구로 나눈 값으로, 생산 활동의 규모를 사람 수로 환산한 지표입니다. 당해년 US$ 기준은 그 해의 환율과 물가를 반영하므로, 장기 비교에서는 물가 조정 지표와 구분해 읽어야 합니다.", en: "GDP per capita divides gross domestic product by population. In current US dollars it reflects that year's exchange rate and prices, so it is not the same as constant-price growth or household income." },
    definition: { ko: "국내총생산(GDP)은 한 나라 안에서 일정 기간 생산된 최종 재화와 서비스의 시장 가치입니다. 1인당 GDP는 이를 총인구로 나눈 값으로, 한 사람이 평균적으로 얼마만큼의 생산 가치를 만들어 냈는지를 보여 줍니다. 당해년(current) US$ 기준은 각 해의 시장 환율로 달러 환산한 명목 값입니다.", en: "GDP is the market value of final goods and services produced in a country in a period. GDP per capita divides it by population. The current US$ series converts each year at that year's market exchange rate." },
    calculation: { ko: "1인당 GDP = 명목 GDP ÷ 총인구. World Bank WDI의 NY.GDP.PCAP.CD 지표를 사용하며, 한국은 1960년부터 2025년까지 66개 연간 관측값이 있습니다. 같은 해의 값이라도 이후 GDP 개정이나 인구 추계 개정이 있으면 달라질 수 있습니다.", en: "GDP per capita = nominal GDP ÷ total population, from WDI NY.GDP.PCAP.CD. Korea has 66 annual observations from 1960 to 2025; both GDP and population revisions can change a given year." },
    analysis: {
      ko: [
        "1960년 한국의 1인당 GDP는 약 159달러였습니다. 1960년대와 1970년대의 수출 주도 성장으로 1970년 282달러, 1980년 1,746달러, 1990년 6,813달러로 빠르게 올랐습니다. 1996년에는 1만 3,865달러까지 상승했지만, 1997년 외환위기와 1998년 환율 급등으로 8,583달러까지 떨어졌습니다. 달러 기준 값이 실물 생산의 감소보다 더 크게 흔들린 대표적인 사례입니다.",
        "2000년대 이후에는 1만 달러대에서 2만 달러대로 올라섰고, 2017년 3만 3,297달러, 2018년 3만 5,364달러를 기록했습니다. 2020년 코로나19 충격으로 3만 3,646달러로 잠시 낮아졌다가 2021년 3만 7,518달러로 반등했습니다. 2022년에는 원화 약세와 성장 둔화가 겹쳐 3만 4,822달러로 다시 내려갔고, 2023년 3만 5,674달러, 2024년 3만 6,239달러, 2025년 3만 6,227달러로 회복했습니다.",
        "이 지표를 읽을 때 가장 중요한 것은 환율 효과입니다. 당해년 US$ 값은 원화로 표시된 GDP를 그 해의 평균 환율로 나눈 것이므로, 원화 GDP가 늘어도 원화 가치가 떨어지면 달러 값은 줄어들 수 있습니다. 1998년과 2008~2009년, 2022년의 하락에는 이런 환율 요인이 크게 작용했습니다. 따라서 실질 성장을 보려면 불변가격 GDP나 PPP 기준 지표를 함께 봐야 합니다.",
        "1인당 GDP는 평균 생산성 지표이지 개인의 소득이 아닙니다. GDP에는 법인 이익, 감가상각, 세금이 포함되어 있고, 해외로 빠져나가는 소득과 국내로 들어오는 소득도 반영되지 않습니다. 따라서 가계의 실제 구매력을 보려면 1인당 가처분소득, 중위소득, 소비 지출 같은 지표를 별도로 확인해야 합니다.",
        "국가 간 비교에는 구매력평가(PPP) 기준이 더 적합한 경우가 많습니다. 같은 3만 달러라도 물가 수준이 다른 나라에서는 실제로 살 수 있는 재화와 서비스가 다르기 때문입니다. INDEX WORLD는 당해년 US$ 기준과 PPP 기준을 별도 지표로 제공하며, 두 값을 섞어 하나의 순위로 만들지 않습니다.",
        "인구가 분모라는 점도 중요합니다. GDP가 그대로여도 인구가 줄면 1인당 GDP는 올라갈 수 있습니다. 실제로 인구 감소가 시작된 최근 몇 년의 1인당 GDP에는 생산 증가뿐 아니라 분모 감소의 효과가 일부 섞여 있습니다. 따라서 1인당 GDP의 상승을 곧바로 국민 생활 수준의 개선으로 해석하지 말고, 총 GDP, 고용, 임금, 소득분배 지표를 함께 확인해야 합니다.",
        "또한 1인당 GDP의 단기 등락에는 환율과 인구 추계 개정이 함께 작용합니다. 같은 해의 값이 나중에 수정될 수 있으므로, 최근 2~3년 값은 확정치가 아니라 잠정치로 보고 추세를 판단하는 것이 안전합니다.",
      ],
      en: [
        "Korea's GDP per capita rose from about 159 dollars in 1960 to 13,865 dollars in 1996, fell to 8,583 dollars in 1998 during the currency crisis, and reached about 36,000 dollars in 2024–2025.",
        "The current-dollar series is strongly affected by exchange rates: won GDP can grow while the dollar value falls. It is an average output measure, not household income.",
        "For living standards and cross-country comparison, use PPP or income measures alongside it; INDEX WORLD keeps them as separate indicators.",
      ],
    },
    caveats: {
      ko: [
        "당해년 US$ 값은 환율과 물가에 민감합니다. 실질 성장은 불변가격 GDP로 확인해야 합니다.",
        "1인당 GDP는 평균 생산 가치이며 가계 소득, 임금, 자산을 뜻하지 않습니다.",
        "PPP 기준 값과 다릅니다. PPP는 각국의 물가 수준을 반영해 실제 구매력을 비교합니다.",
      ],
      en: [
        "Current US$ values are sensitive to exchange rates and prices; real growth needs constant-price GDP.",
        "It is average output, not household income, wages or wealth.",
        "It differs from PPP, which adjusts for price levels.",
      ],
    },
    faq: [
      { question: { ko: "1인당 GDP가 3만 6,000달러면 연봉이 3만 6,000달러인가요?", en: "Does 36,000 dollars per capita mean a 36,000 dollar salary?" }, answer: { ko: "아닙니다. 1인당 GDP는 국내 생산의 평균 가치로, 법인 이익·감가상각·세금이 포함되어 있고 개인에게 분배되는 금액이 아닙니다. 실제 임금과 가처분소득은 별도 지표로 확인해야 합니다.", en: "No. It is average domestic output including corporate profits, depreciation and taxes, not the amount paid to an individual." } },
      { question: { ko: "왜 1998년에 값이 크게 떨어졌나요?", en: "Why did the value fall sharply in 1998?" }, answer: { ko: "외환위기로 원화 가치가 급락해 달러로 환산한 GDP가 줄었고, 실질 생산도 위축되었습니다. 환율 효과와 실물 위축이 함께 나타난 해입니다.", en: "The currency crisis slashed the won's dollar value while real output contracted, combining exchange-rate and real effects." } },
      { question: { ko: "PPP 기준과 어떤 것을 써야 하나요?", en: "When should I use PPP?" }, answer: { ko: "국가 간 생활 수준을 비교할 때는 PPP가 적합하고, 국제 거래·달러 표시 계약·외채 부담을 볼 때는 당해년 US$가 적합합니다. 목적에 따라 두 지표를 함께 보는 것이 좋습니다.", en: "Use PPP for living-standard comparisons and current US$ for trade, dollar contracts or external debt. Read both when possible." } },
    ],
    related: ["consumer-price-inflation", "unemployment-rate", "life-expectancy"],
  },
  {
    slug: "consumer-price-inflation",
    indicatorId: "consumer_price_inflation_wdi",
    category: "economy-income",
    title: { ko: "소비자물가 상승률", en: "Consumer price inflation" },
    eyebrow: "INDICATOR EXPLAINER · PRICES",
    description: { ko: "World Bank WDI 소비자물가 상승률의 정의, CPI 지수와의 차이, 1960–2025년 한국의 물가 흐름을 해설합니다.", en: "World Bank WDI annual consumer price inflation: definition, difference from the CPI level, and Korea's inflation history since 1960." },
    summary: { ko: "소비자물가 상승률은 가계가 구입하는 재화와 서비스의 가격이 1년 동안 얼마나 올랐는지를 보여 주는 비율입니다. CPI 지수 자체와 다르며, 두 연도의 차이는 퍼센트포인트(%p)로 읽어야 합니다.", en: "Consumer price inflation is the annual percentage change in prices of goods and services households buy. It is not the CPI level; differences between rates are percentage points." },
    definition: { ko: "소비자물가 상승률은 소비자물가지수(CPI)의 전년 대비 변화율입니다. CPI는 가계가 주로 구입하는 재화와 서비스 묶음의 가격 수준을 지수화한 것이고, 상승률은 그 지수가 1년 동안 몇 % 변했는지를 나타냅니다. World Bank WDI의 FP.CPI.TOTL.ZG 지표를 사용하며, 한국은 1960년부터 2025년까지 관측값이 있습니다.", en: "Inflation is the year-on-year change in the consumer price index. The CPI levels a basket of household goods and services; inflation is its annual percentage change. The series is WDI FP.CPI.TOTL.ZG for Korea, 1960–2025." },
    calculation: { ko: "상승률 = (당해연도 CPI − 전년도 CPI) ÷ 전년도 CPI × 100. 물가가 내려가면 음수가 될 수 있습니다. 두 해의 상승률 차이는 %p이며, 상승률 자체의 상대 변화율과 혼동하지 않아야 합니다. 예를 들어 상승률이 5%에서 2%로 낮아진 것은 3%p 하락이지 60% 하락이 아닙니다.", en: "Inflation = (current CPI − previous CPI) ÷ previous CPI × 100; it can be negative. Differences between two rates are percentage points, not relative percentage changes." },
    analysis: {
      ko: [
        "1960년대와 1970년대 한국의 소비자물가 상승률은 두 자릿수가 흔했습니다. 1963년 20.7%, 1964년 29.5%, 1974년 24.3%, 1975년 25.3%, 1980년 28.7%처럼 유가 파동과 경제 개발기의 수요 압력이 겹치며 높은 물가가 이어졌습니다. 이 시기의 높은 성장률은 상당 부분 물가 상승과 함께 나타난 명목 성장이었습니다.",
        "1980년대 이후에는 안정세로 접어들었습니다. 1982년 7.2%, 1983년 3.4%, 1984년 2.3%로 낮아졌고, 1990년대에도 4~9% 범위에서 움직였습니다. 1998년 외환위기 때는 환율 급등으로 7.5%까지 올랐지만, 1999년에는 0.8%로 떨어졌습니다. 이후 2000년대와 2010년대에는 대부분 1~4%대의 낮은 물가가 유지되었습니다.",
        "2020년 코로나19 초기에는 0.5% 수준으로 매우 낮았습니다. 2021년 2.5%, 2022년 5.1%로 다시 올랐는데, 이는 에너지 가격 상승, 공급망 병목, 팬데믹 이후 수요 회복이 겹친 결과입니다. 2023년 3.6%, 2024년 2.3%, 2025년 2.1%로 낮아지며 목표 범위에 가까워졌지만, 2022년의 급등은 물가 안정이 자동으로 유지되는 것이 아님을 보여 줍니다.",
        "물가 상승률은 명목 금리와 실질 금리의 차이를 만듭니다. 명목 금리가 3%이고 물가가 5% 오르면 실질 금리는 약 −2%가 되어 저축의 구매력이 줄어듭니다. 반대로 물가가 1%로 낮아지면 같은 명목 금리도 실질적으로 더 높은 수익을 의미합니다. 그래서 금리, 임금, 연금을 읽을 때 물가 상승률을 함께 봐야 합니다.",
        "이 지표는 전국 평균 소비자물가이므로 개인의 체감 물가와 다를 수 있습니다. 소비 묶음의 가중치는 가구마다 다르고, 주거비·교육비·의료비 비중이 높은 가구는 평균보다 높은 물가를 체감할 수 있습니다. 또한 CPI는 품질 조정을 거치므로 같은 상품의 가격이 그대로여도 성능이 좋아지면 지수가 낮아질 수 있습니다.",
        "물가를 볼 때는 전체 상승률과 함께 품목별 기여도를 확인하는 것이 좋습니다. 에너지·식품 가격이 전체 물가를 끌어올리는 경우와 서비스 가격이 오르는 경우는 정책 대응이 다릅니다. 변동성이 큰 식품·에너지를 제외한 근원물가는 추세를 판단하는 데 도움이 되며, 기대인플레이션은 임금과 금리 협상에 영향을 줍니다. 이 페이지는 전체 소비자물가 상승률만 제공합니다.",
      ],
      en: [
        "Korea saw double-digit inflation in the 1960s and 1970s, low inflation from the 1980s, a spike in 1998, and mostly 1–4% inflation in the 2000s and 2010s. The 2022 rate of 5.1% was a reminder that price stability is not automatic.",
        "Inflation changes the gap between nominal and real interest rates. A 3% nominal rate with 5% inflation is roughly −2% real.",
        "The CPI basket is an average; household experience differs, and quality adjustment can move the index even when sticker prices do not change.",
      ],
    },
    caveats: {
      ko: [
        "소비자물가 상승률은 CPI 지수 수준이 아닙니다. 지수가 110이라는 것과 상승률이 10%라는 것은 다른 의미입니다.",
        "두 해 상승률의 차이는 %p입니다. 5%에서 2%로의 변화는 3%p 하락입니다.",
        "체감 물가는 가구의 소비 구조에 따라 다릅니다. 평균 CPI는 주거·교육·의료 지출 비중이 다른 가구를 구분하지 않습니다.",
      ],
      en: [
        "Inflation is not the CPI level; an index of 110 is not a 10% rate.",
        "Differences between rates are percentage points.",
        "Average CPI does not reflect each household's spending mix.",
      ],
    },
    faq: [
      { question: { ko: "물가가 내려가면 상승률은 어떻게 되나요?", en: "What happens to inflation when prices fall?" }, answer: { ko: "상승률이 음수가 됩니다. 이를 디플레이션이라고 하며, 소비 지연과 부채 부담 증가로 이어질 수 있습니다. 다만 상승률이 낮아지는 것(디스인플레이션)과 가격이 실제로 내려가는 것은 다릅니다.", en: "Inflation turns negative, which is deflation. Falling inflation (disinflation) is not the same as falling prices." } },
      { question: { ko: "CPI와 이 지표는 같은 것인가요?", en: "Is this the same as the CPI?" }, answer: { ko: "이 지표는 CPI의 연간 변화율입니다. CPI 지수 자체는 별도 지표이며, INDEX WORLD는 소비자물가지수 후보를 아직 공개하지 않고 상승률만 검증해 제공합니다.", en: "This is the annual change in the CPI. The CPI level is a separate indicator that INDEX WORLD has not yet published." } },
      { question: { ko: "2022년 물가가 왜 급등했나요?", en: "Why did inflation spike in 2022?" }, answer: { ko: "에너지와 원자재 가격 상승, 공급망 병목, 팬데믹 이후 수요 회복이 겹쳤습니다. 2023년 이후에는 국제 유가 안정과 수요 둔화로 상승률이 낮아졌습니다.", en: "Energy and commodity prices, supply bottlenecks and post-pandemic demand combined. Rates eased as energy prices and demand cooled." } },
    ],
    related: ["gdp-per-capita", "unemployment-rate", "apartment-price-index"],
  },
  {
    slug: "unemployment-rate",
    indicatorId: "unemployment_ilo_modelled",
    category: "jobs-employment",
    title: { ko: "실업률 (ILO 모형 추정치)", en: "Unemployment rate (ILO modelled estimate)" },
    eyebrow: "INDICATOR EXPLAINER · LABOUR",
    description: { ko: "ILO 모형 추정 실업률의 정의와 한국 월간 공식 실업률과의 차이, 1991–2025년 흐름을 해설합니다.", en: "The ILO modelled unemployment estimate: definition, difference from Korea's monthly official survey rate, and the 1991–2025 path." },
    summary: { ko: "실업률은 노동력 중 일자리가 없고 구직 중인 사람의 비율입니다. 이 페이지의 값은 ILO가 국가 간 비교를 위해 만든 모형 추정치로, 한국 통계청의 월간 조사 실업률과 정의와 산출 방식이 다릅니다.", en: "The unemployment rate is the share of the labour force without work and looking for it. This page uses the ILO modelled estimate for cross-country comparison, which differs from Korea's monthly survey rate." },
    definition: { ko: "실업률 = 실업자 ÷ 노동력 × 100. 노동력은 취업자와 실업자를 합한 개념이며, 일할 의사가 없거나 구직 활동을 하지 않는 사람은 포함되지 않습니다. ILO 모형 추정치는 각국 조사 자료를 바탕으로 결측과 정의 차이를 보정해 국가 간 비교가 가능하도록 만든 값입니다.", en: "Unemployment rate = unemployed ÷ labour force × 100. The labour force includes employed and unemployed people; those not seeking work are excluded. The ILO modelled estimate harmonises national surveys for cross-country comparison." },
    calculation: { ko: "World Bank WDI의 SL.UEM.TOTL.ZS 지표를 사용하며, 한국은 1991년부터 2025년까지 35개 연간 관측값이 있습니다. 모형 추정치는 원자료 조사치를 그대로 옮긴 것이 아니라 정의·기간·결측을 보정한 값이므로, 통계청의 월간 실업률과 수치가 다를 수 있습니다.", en: "The series is WDI SL.UEM.TOTL.ZS, with 35 annual observations for Korea from 1991 to 2025. It is a modelled, harmonised value rather than a direct copy of the monthly survey." },
    analysis: {
      ko: [
        "1990년대 초 한국의 모형 추정 실업률은 2%대 초반이었습니다. 1997년 2.6%에서 1998년 7.0%로 급등했는데, 외환위기로 대규모 구조조정과 실직이 발생한 해입니다. 1999년에도 6.3%로 높았고, 2000년 4.1%, 2001년 3.7%로 내려오며 위기 이전 수준에 가까워졌습니다.",
        "2000년대 중반에는 3.0~3.5%대에서 안정되었습니다. 2008~2009년 글로벌 금융위기 때 3.4% 안팎으로 소폭 올랐고, 2010년대에는 3% 내외를 유지했습니다. 2020년 코로나19 충격으로 3.9%까지 올랐지만, 2021년 3.6%, 2022년 2.9%, 2023년 2.7%, 2024년 2.8%, 2025년 2.7%로 낮아졌습니다.",
        "이 값이 낮다고 해서 노동시장이 완전히 건강하다는 뜻은 아닙니다. 실업률은 구직 활동을 포기한 사람(비경제활동인구)을 포함하지 않습니다. 고용률, 경제활동참가율, 시간제·플랫폼 노동 비중, 청년층 실업률을 함께 봐야 노동시장의 실제 상태를 알 수 있습니다. 특히 청년층과 고령층은 평균보다 높거나 낮은 실업률을 보일 수 있습니다.",
        "한국 통계청의 월간 실업률과 이 값은 서로 다릅니다. 통계청은 매월 표본 가구를 조사해 실업률을 발표하며, 계절조정 여부와 정의에 따라 ILO 모형 추정치와 차이가 납니다. 국내 정책·뉴스와 맞춰 볼 때는 통계청 값을, 국가 간 비교에는 ILO 모형 값을 사용하는 것이 일반적입니다.",
        "실업률은 경기 후행 지표에 가깝습니다. 기업이 구조조정을 결정하고 실제 실직으로 이어지기까지 시간이 걸리기 때문입니다. 따라서 실업률의 방향은 경기 회복이나 둔화를 확인하는 데 유용하지만, 미래를 예측하는 선행 지표로 쓰기에는 한계가 있습니다.",
        "고용률과 경제활동참가율을 함께 보면 실업률의 착시를 줄일 수 있습니다. 실업률이 낮아도 고용률이 함께 낮아지면 구직을 포기한 사람이 늘었을 수 있고, 반대로 실업률이 높아도 고용률이 유지되면 인구 증가로 노동력이 늘었을 수 있습니다. 계절 요인도 무시할 수 없습니다. 농번기와 졸업 시즌, 연말 채용 시기에 따라 월별 지표가 흔들리므로 연간 값이나 계절조정 값을 함께 보는 것이 안정적입니다.",
        "또한 실업률은 노동력 규모가 작은 지역이나 산업에서 변동이 크게 나타납니다. 전국 평균은 이런 지역 충격을 상쇄하므로, 지역 고용 정책을 볼 때는 시도별 실업률과 고용률을 함께 확인해야 합니다.",
      ],
      en: [
        "Korea's modelled unemployment rate was around 2% in the early 1990s, jumped to 7.0% in 1998, stayed near 3% through the 2000s and 2010s, rose to 3.9% in 2020 and fell to 2.7% in 2025.",
        "A low rate does not capture people who stopped looking for work. Read it with the employment rate, participation rate and youth unemployment.",
        "This harmonised ILO estimate differs from Korea's monthly survey rate; use the national survey for domestic policy context and this series for cross-country comparison.",
      ],
    },
    caveats: {
      ko: [
        "ILO 모형 추정치는 통계청 월간 실업률과 다릅니다. 정의·조사 방식·계절조정이 다르기 때문입니다.",
        "구직을 포기한 비경제활동인구는 실업자로 계산되지 않습니다. 실업률이 낮아도 고용 사정이 나쁠 수 있습니다.",
        "국가 간 비교에는 유용하지만, 국가별 노동시장 제도와 복지 체계 차이는 반영하지 않습니다.",
      ],
      en: [
        "It differs from Korea's monthly survey rate in definition, method and adjustment.",
        "Discouraged workers are not counted as unemployed.",
        "It supports cross-country comparison but does not capture institutional differences.",
      ],
    },
    faq: [
      { question: { ko: "실업률이 낮으면 좋은 건가요?", en: "Is a lower unemployment rate always better?" }, answer: { ko: "단순히 낮다고 좋은 것은 아닙니다. 구직 포기자가 늘면 실업률이 낮아질 수 있고, 시간제·단기 계약이 늘어도 실업률은 낮게 유지됩니다. 고용의 질과 함께 봐야 합니다.", en: "Not necessarily. Discouraged workers or a shift to part-time work can lower the rate without improving job quality." } },
      { question: { ko: "청년 실업률은 어디서 보나요?", en: "Where can I find youth unemployment?" }, answer: { ko: "이 지표는 전체 노동력 기준입니다. 연령별 실업률은 통계청 경제활동인구조사나 KOSIS에서 확인할 수 있으며, INDEX WORLD는 아직 연령별 시계열을 검증해 공개하지 않았습니다.", en: "This is the total labour force rate. Age-specific rates are in Statistics Korea's survey; INDEX WORLD has not yet published a verified age breakdown." } },
      { question: { ko: "1998년 실업률이 7%까지 오른 이유는 무엇인가요?", en: "Why did unemployment reach 7% in 1998?" }, answer: { ko: "외환위기로 기업 구조조정과 대량 정리가 일어나 실직자가 급증했고, 금리 급등과 소비 위축이 고용 회복을 늦췄습니다. 이후 2001년까지 서서히 낮아졌습니다.", en: "The currency crisis forced corporate restructuring and mass layoffs, while high rates and weak consumption delayed recovery until 2001." } },
    ],
    related: ["gdp-per-capita", "population-change", "consumer-price-inflation"],
  },
  {
    slug: "life-expectancy",
    indicatorId: "life_expectancy",
    category: "health-medical",
    title: { ko: "출생시 기대수명", en: "Life expectancy at birth" },
    eyebrow: "INDICATOR EXPLAINER · HEALTH",
    description: { ko: "World Bank WDI 출생시 기대수명의 정의, 산출 방식, 1960–2024년 한국의 변화와 코로나19의 영향을 해설합니다.", en: "World Bank WDI life expectancy at birth: definition, calculation, Korea's rise since 1960 and the COVID-19 effect." },
    summary: { ko: "출생시 기대수명은 현재의 연령별 사망률이 그대로 유지된다고 가정할 때 태어난 아이가 살 것으로 기대되는 평균 연수입니다. 개인의 수명을 예측하는 값이 아니라, 한 사회의 사망 수준을 요약하는 지표입니다.", en: "Life expectancy at birth is the average years a newborn would live if current age-specific mortality stayed constant. It summarises a society's mortality level; it does not predict an individual's lifespan." },
    definition: { ko: "기대수명은 출생 코호트가 각 연령에서 관측된 사망률을 경험한다고 가정해 계산한 평균 생존 연수입니다. 영아 사망률, 연령별 사망률, 성별 차이가 모두 반영됩니다. World Bank WDI의 SP.DYN.LE00.IN 지표를 사용하며, 한국은 1960년부터 2024년까지 65개 연간 관측값이 있습니다.", en: "Life expectancy averages survival across observed age-specific mortality, including infant mortality and sex differences. The series is WDI SP.DYN.LE00.IN, with 65 annual observations for Korea from 1960 to 2024." },
    calculation: { ko: "생명표(life table) 방식으로 산출합니다. 각 연령의 사망 확률을 이용해 생존자 수와 생존 연수를 구하고, 출생시점의 평균 기대 여명을 계산합니다. 전년 대비 값의 변화는 사망률 변화, 의료 접근성, 생활 수준, 사고·질병 발생의 영향을 받습니다.", en: "A life-table method converts age-specific death probabilities into survivors and person-years, yielding expected years at birth. Year-to-year changes reflect mortality, health care, living standards and accidents or disease." },
    analysis: {
      ko: [
        "1960년 한국의 기대수명은 53.8세였습니다. 1960년대 후반과 1970년대에 의료 접근성과 영양 상태가 개선되면서 빠르게 올라 1970년 62.2세, 1980년 66.1세, 1990년 71.6세가 되었습니다. 같은 기간 영아 사망률이 크게 낮아진 것이 기대수명 상승에 큰 몫을 했습니다.",
        "2000년에는 75.9세, 2010년 80.1세, 2019년 83.2세로 꾸준히 올랐습니다. 2020년 83.4세, 2021년 83.5세로 정점을 기록한 뒤 2022년 82.7세로 0.9년가량 낮아졌습니다. 코로나19로 인한 사망 증가와 의료 이용 변화가 반영된 것으로 해석되며, 2023년 83.4세, 2024년 83.6세로 다시 회복했습니다.",
        "기대수명은 성별 차이가 큽니다. 이 지표는 남녀 전체 평균이므로, 남성과 여성의 차이를 보려면 성별 기대수명을 따로 확인해야 합니다. 한국은 여성 기대수명이 남성보다 수년 높은 것으로 알려져 있으며, 이 차이는 흡연율, 직업 위험, 사고 사망 등 여러 요인과 관련됩니다.",
        "기대수명이 늘어난다고 건강하게 사는 기간이 같은 비율로 늘어나는 것은 아닙니다. 건강수명(healthy life expectancy)은 질병이나 장애 없이 사는 기간을 따로 측정한 지표입니다. 기대수명과 건강수명의 차이는 의료비와 돌봄 수요를 가늠하는 데 중요합니다.",
        "국가 간 비교에서는 기대수명이 높은 나라가 의료 제도가 우수하다고 단정하기 어렵습니다. 사고 사망, 생활 습관, 소득 수준, 환경 요인이 함께 작용하기 때문입니다. 이 지표는 다른 보건·경제 지표와 함께 해석해야 하며, 단일 순위로 국가의 의료 수준을 평가해서는 안 됩니다.",
        "생명표는 연령별 사망률을 기반으로 하므로, 영아 사망률이 낮아지는 초기 단계에서 기대수명이 빠르게 오르는 경향이 있습니다. 한국의 1960~1980년대 상승에는 영아 사망 감소가 크게 기여했습니다. 이후에는 중장년층의 만성질환 관리와 고령층 사망률이 중요해집니다. 기대수명이 정체되거나 소폭 하락할 때는 특정 질병, 사고, 감염병의 영향을 먼저 확인하고, 장기 추세와 단기 충격을 구분해 읽어야 합니다.",
        "성별 격차도 함께 봐야 합니다. 남성과 여성의 기대수명 차이는 흡연·음주·직업 위험·사고 사망 등 서로 다른 요인에서 비롯되며, 전체 평균만 보면 이러한 차이가 드러나지 않습니다.",
      ],
      en: [
        "Life expectancy rose from 53.8 years in 1960 to 71.6 in 1990, 80.1 in 2010 and 83.2 in 2019. It fell to 82.7 in 2022, during COVID-19, and recovered to 83.6 in 2024.",
        "The series is a sex-combined average and summarises mortality, not healthy years lived. Compare it with healthy life expectancy and sex-specific values.",
        "Higher life expectancy does not by itself prove a better health system; accidents, lifestyle, income and environment also matter.",
      ],
    },
    caveats: {
      ko: [
        "출생시 기대수명은 개인의 수명 예측이 아닙니다. 현재 사망률이 유지된다는 가정 아래의 사회 평균입니다.",
        "이 지표는 남녀 전체 평균입니다. 성별 차이는 별도 지표로 확인해야 합니다.",
        "기대수명과 건강수명은 다릅니다. 오래 사는 것과 건강하게 사는 것은 별개의 문제입니다.",
      ],
      en: [
        "It is a population average under constant mortality, not an individual forecast.",
        "It is a sex-combined average.",
        "Longevity and healthy life years are different measures.",
      ],
    },
    faq: [
      { question: { ko: "기대수명 83.6세는 지금 태어난 아이가 83.6년 산다는 뜻인가요?", en: "Does 83.6 years mean a baby born now will live 83.6 years?" }, answer: { ko: "현재의 연령별 사망률이 앞으로도 계속된다고 가정했을 때의 평균입니다. 의료 기술과 생활 조건이 개선되면 실제 수명은 더 길어질 수 있고, 반대로 악화되면 짧아질 수 있습니다.", en: "It assumes today's age-specific mortality continues. Future improvements or deterioration can change actual survival." } },
      { question: { ko: "2022년에 기대수명이 왜 떨어졌나요?", en: "Why did life expectancy fall in 2022?" }, answer: { ko: "코로나19 사망 증가와 의료 이용 변화가 주요 원인으로 해석됩니다. 2023년 이후 다시 회복된 것은 사망률이 안정되었음을 시사합니다.", en: "COVID-19 mortality and changed health-care use are the main explanations; recovery since 2023 suggests mortality stabilised." } },
      { question: { ko: "한국의 기대수명은 세계에서 높은 편인가요?", en: "Is Korea's life expectancy high globally?" }, answer: { ko: "높은 편입니다. 다만 이 페이지는 한국 단일 국가 시계열만 제공하며, 국가 간 순위는 별도의 검증된 비교 데이터가 필요해 아직 공개하지 않습니다.", en: "Yes, relatively high. This page provides only the Korean series; cross-country ranking needs separately verified comparison data, which is not yet published." } },
    ],
    related: ["population", "gdp-per-capita", "population-change"],
  },
  {
    slug: "housing-permits",
    indicatorId: "housing_permits",
    category: "real-estate-housing",
    title: { ko: "주택 인허가 (연간)", en: "Housing permits (annual)" },
    eyebrow: "INDICATOR EXPLAINER · HOUSING SUPPLY",
    description: { ko: "국토교통부 주택 인허가 실적의 정의, 착공·준공과의 차이, 2014–2024년 흐름을 해설합니다.", en: "MOLIT annual housing permits: definition, difference from starts and completions, and the 2014–2024 path." },
    summary: { ko: "주택 인허가 실적은 새로 주택을 지을 수 있도록 허가를 받은 호수입니다. 실제 착공과 준공까지는 시간이 걸리므로, 인허가는 미래 공급의 선행 지표로 읽습니다.", en: "Housing permits count dwellings approved for construction. Because building takes time, permits are a leading indicator of future supply." },
    definition: { ko: "주택 인허가는 사업자가 주택 건설을 위해 지방자치단체 등에서 허가·승인을 받은 실적입니다. 단위는 호(dwelling)이며, 아파트뿐 아니라 단독·다세대·연립 등 주택 유형을 포함합니다. 국토교통부의 주택건설 실적 통계를 사용하며, 이 페이지는 2014년부터 2024년까지 확정된 연간 값을 제공합니다.", en: "Housing permits are approvals granted to build dwellings, measured in dwellings and covering apartments and other housing types. The series is MOLIT's annual final data for 2014–2024." },
    calculation: { ko: "연간 인허가 호수는 해당 연도에 허가된 주택 호수의 합계입니다. 착공은 실제 공사를 시작한 호수, 준공은 공사를 마치고 사용 승인을 받은 호수입니다. 인허가 → 착공 → 준공 순서로 진행되며, 각 단계 사이에는 사업성·자금·분양 조건에 따라 시차가 생깁니다.", en: "Annual permits sum dwellings approved in the year. Starts are dwellings where construction began; completions are finished and approved. The chain is permit → start → completion, with lags that depend on financing and sales." },
    analysis: {
      ko: [
        "2014년 주택 인허가는 52만 9,100호였습니다. 2015년 78만 8,314호로 크게 늘었는데, 이는 2010년대 중반의 주택 공급 확대와 재건축·재개발 사업이 본격화된 결과입니다. 2016년 74만 6,441호, 2017년 68만 5,003호로 높은 수준을 유지했습니다.",
        "2018년 54만 9,184호, 2019년 50만 4,908호, 2020년 46만 6,404호로 줄었습니다. 2021년 53만 5,971호로 반등했지만 2022년 50만 6,139호, 2023년 42만 5,634호로 다시 낮아졌고, 2024년 43만 5,234호를 기록했습니다. 2015년 정점과 비교하면 2024년 인허가는 약 45% 적습니다.",
        "인허가는 착공과 준공보다 먼저 움직입니다. 2021년 인허가 반등은 2022~2023년 착공으로 이어졌지만, 2022년 이후 금리 상승과 분양 시장 위축으로 착공은 인허가보다 더 크게 줄었습니다. 2023년 착공은 24만 6,265호로 2014년 이후 가장 낮았고, 2024년에는 30만 3,433호로 소폭 회복했습니다.",
        "인허가가 줄면 2~4년 뒤 준공 물량이 줄어 공급 부족으로 이어질 수 있습니다. 반대로 인허가가 급증한 시기에는 몇 년 뒤 입주 물량이 몰려 전세·매매 시장에 영향을 줄 수 있습니다. 이 지표를 볼 때는 인허가뿐 아니라 착공·준공·미분양을 함께 봐야 실제 공급 흐름을 알 수 있습니다.",
        "연간 값은 확정치를 사용하므로, 연도 중 발표되는 잠정치와 다를 수 있습니다. INDEX WORLD는 확정된 연간 값만 표시하고, 공개되지 않은 월별 값이나 추정치는 만들지 않습니다. 2025년 이후 값은 원자료가 확정되는 시점에 갱신합니다.",
        "지역별로는 수도권과 지방의 인허가 격차가 큽니다. 수도권은 재건축·재개발과 택지 개발로 인허가가 집중되는 반면, 지방은 미분양과 분양 시장 위축으로 인허가가 줄어드는 경우가 많습니다. 전국 합계만 보면 이런 차이가 보이지 않으므로, 공급 정책을 해석할 때는 시도별 인허가와 착공, 준공, 미분양을 함께 확인해야 합니다. 주택 유형별로도 아파트와 비아파트의 흐름이 다릅니다.",
        "인허가 통계는 사업 승인 기준이므로, 금리와 분양가 상승이 이어지면 허가를 받은 사업이 착공으로 이어지지 않을 수 있습니다. 따라서 인허가와 착공의 격차를 함께 보면 사업성이 얼마나 악화되었는지 가늠할 수 있습니다.",
      ],
      en: [
        "Permits peaked at 788,314 dwellings in 2015 and fell to 435,234 in 2024, about 45% below the peak. Permits lead starts and completions, so the decline points to weaker supply two to four years later.",
        "Starts fell even faster than permits after 2021 as rates rose, reaching 246,265 in 2023 before a partial recovery in 2024.",
        "Read permits with starts, completions and unsold stock; annual final values only are published, with no monthly estimates.",
      ],
    },
    caveats: {
      ko: [
        "인허가는 실제 공급이 아닙니다. 허가를 받아도 착공하지 않거나 사업이 취소될 수 있습니다.",
        "주택 유형과 지역을 구분하지 않은 전국 합계입니다. 아파트와 비아파트, 수도권과 지방의 공급 흐름은 다릅니다.",
        "연간 확정치만 제공하므로 최근 연도의 잠정 실적과 차이가 날 수 있습니다.",
      ],
      en: [
        "A permit is not supply: projects can be delayed or cancelled.",
        "It is a national total across housing types and regions.",
        "Only final annual values are used, so the latest year may differ from provisional releases.",
      ],
    },
    faq: [
      { question: { ko: "인허가가 늘면 집값이 내려가나요?", en: "Do more permits lower home prices?" }, answer: { ko: "단기적으로는 아닙니다. 인허가가 실제 입주로 이어지기까지 2~4년이 걸리고, 그 사이 금리·수요·분양 조건이 바뀔 수 있습니다. 공급 효과는 준공과 입주 시점에 나타납니다.", en: "Not immediately. Permits become homes in two to four years, and rates and demand can change in between." } },
      { question: { ko: "착공과 준공은 어떻게 다른가요?", en: "How do starts differ from completions?" }, answer: { ko: "착공은 공사를 시작한 호수, 준공은 공사를 마치고 사용 승인을 받은 호수입니다. 인허가를 받은 뒤 착공까지, 착공 뒤 준공까지 각각 시차가 있습니다.", en: "Starts begin construction; completions finish and receive approval. Each stage has its own lag." } },
      { question: { ko: "미분양과 함께 보면 무엇을 알 수 있나요?", en: "What does unsold stock add?" }, answer: { ko: "인허가·착공이 늘어도 미분양이 많으면 공급이 소화되지 않고 있다는 뜻입니다. 반대로 인허가가 줄고 미분양도 줄면 향후 공급 부족 가능성을 점검할 필요가 있습니다.", en: "Rising permits with high unsold stock means supply is not being absorbed; falling permits with falling stock can signal future shortage." } },
    ],
    related: ["unsold-housing", "apartment-price-index", "population"],
  },
  {
    slug: "unsold-housing",
    indicatorId: "unsold_housing",
    category: "real-estate-housing",
    title: { ko: "미분양 주택 (월말 재고)", en: "Unsold housing (month-end stock)" },
    eyebrow: "INDICATOR EXPLAINER · HOUSING",
    description: { ko: "국토교통부 미분양 주택 통계의 정의, 준공 후 미분양과의 차이, 2024년 1월–2026년 9월 흐름을 해설합니다.", en: "MOLIT unsold housing stock: definition, difference from completed unsold homes, and the January 2024–September 2026 path." },
    summary: { ko: "미분양 주택은 분양했지만 아직 계약되지 않은 주택의 월말 재고입니다. 시장의 수요와 공급이 맞지 않는 정도를 보여 주며, 준공 후 미분양은 그중에서도 입주가 가능한데 팔리지 않은 주택입니다.", en: "Unsold housing is the month-end stock of homes offered for sale but not yet contracted. It shows the mismatch between supply and demand; completed unsold homes are those ready to move in but still unsold." },
    definition: { ko: "미분양 주택은 사업자가 분양을 시작했지만 계약이 체결되지 않은 주택입니다. 국토교통부가 매월 발표하는 전국 재고이며, 단위는 호입니다. 준공 후 미분양은 건물이 완공되어 입주가 가능한데도 계약되지 않은 주택으로, 사업자의 자금 부담이 더 큰 상태입니다.", en: "Unsold housing counts homes offered for sale without a contract, reported monthly by MOLIT in dwellings. Completed unsold homes are finished and ready to occupy but still unsold, a heavier burden for developers." },
    calculation: { ko: "월말 재고는 해당 월 말에 남아 있는 미분양 호수입니다. 신규 분양과 계약 해지, 계약 체결이 매달 더해지고 빠지면서 재고가 변합니다. 준공 후 미분양은 전체 미분양의 부분집합이며, 두 값은 같은 기준시점의 월말 자료입니다.", en: "The stock is the number of unsold dwellings at month end, changed by new sales, cancellations and contracts. Completed unsold homes are a subset of the total at the same month end." },
    analysis: {
      ko: [
        "2024년 1월 전국 미분양 주택은 6만 3,755호였습니다. 2024년 4월 7만 1,997호, 5월 7만 2,129호, 6월 7만 4,037호로 늘며 연중 최고를 기록했습니다. 이후 2024년 9월 6만 6,776호, 10월 6만 5,836호로 줄었지만, 12월 7만 173호로 다시 늘었습니다.",
        "2025년에는 1월 7만 2,624호로 시작해 5월 6만 6,678호, 6월 6만 3,734호, 7월 6만 2,244호까지 낮아졌습니다. 8월 6만 6,613호, 9월 6만 6,762호, 10월 6만 9,069호로 다시 늘었고, 12월 6만 6,510호로 마감했습니다. 2026년에는 1월 6만 6,576호, 2월 6만 6,208호, 3월 6만 5,283호, 4월 6만 5,179호, 5월 6만 5,239호로 6만 5천 호대가 이어졌습니다.",
        "2026년 6월 6만 7,464호, 7월 6만 8,217호, 8월 6만 9,134호로 다시 늘었다가 9월 6만 5,941호로 줄었습니다. 2024년 6월 정점과 비교하면 2026년 9월 재고는 약 8,000호 적지만, 2026년 여름의 증가세는 분양 시장이 아직 안정되지 않았음을 보여 줍니다.",
        "준공 후 미분양은 2026년 7월 2만 9,152호, 8월 2만 8,080호, 9월 2만 7,549호로 석 달 연속 줄었습니다. 전체 미분양의 약 40%가 준공 후 미분양이라는 점은, 팔리지 않은 주택이 단순한 분양 대기 물량이 아니라 즉시 입주 가능한 재고로 남아 있다는 뜻입니다. 이는 사업자의 이자 부담과 할인 분양 압력으로 이어질 수 있습니다.",
        "미분양은 지역별 편차가 큽니다. 전국 값이 줄어도 특정 지역에서는 늘 수 있고, 반대로 전국 값이 늘어도 수요가 강한 지역은 영향을 받지 않을 수 있습니다. 이 페이지는 전국 값만 제공하며, 지역별 미분양은 국토교통부 통계누리에서 확인해야 합니다. 미분양이 늘면 신규 인허가와 착공이 줄어드는 경향이 있어, 주택 공급 사이클을 읽는 데 유용합니다.",
        "미분양 통계를 볼 때는 절대 수준과 함께 증감 방향, 준공 후 미분양 비율, 지역 분포를 확인하는 것이 좋습니다. 재고가 줄어도 준공 후 미분양이 늘면 사업자의 부담은 커질 수 있고, 반대로 전체 재고가 늘어도 준공 전 분양 대기 물량이 많으면 시간이 지나 해소될 수 있습니다. 금리와 분양가, 청약 경쟁률도 미분양의 향후 방향을 가늠하는 보조 지표입니다.",
        "미분양은 분양가와 금리에 민감합니다. 분양가가 주변 시세보다 높거나 대출 금리가 오르면 계약이 지연되어 재고가 늘고, 반대로 할인 분양과 금리 인하가 나타나면 재고가 빠르게 줄 수 있습니다.",
      ],
      en: [
        "Unsold stock rose from 63,755 in January 2024 to a peak of 74,037 in June 2024, fell to 62,244 in July 2025, and stood at 65,941 in September 2026. Completed unsold homes fell to 27,549 in September 2026, about 40% of the total.",
        "Completed unsold homes are immediately occupiable and weigh more on developers, pointing to discount pressure and financing costs.",
        "The national figure hides large regional differences; MOLIT's regional tables are needed for local reading.",
      ],
    },
    caveats: {
      ko: [
        "미분양은 분양 계약이 없는 주택이며, 임대·보류 물량과는 다릅니다. 통계 정의에 따라 포함 범위가 달라질 수 있습니다.",
        "전국 합계이므로 지역별 편차를 보여 주지 않습니다. 특정 지역의 미분양 위험은 별도 자료로 확인해야 합니다.",
        "준공 후 미분양은 전체 미분양의 부분집합입니다. 두 값을 더해 해석하면 안 됩니다.",
      ],
      en: [
        "Unsold means uncontracted, not rental or withheld stock; definitions can vary.",
        "The national total hides regional variation.",
        "Completed unsold is a subset, not an additional category to add.",
      ],
    },
    faq: [
      { question: { ko: "미분양이 많으면 집값이 내려가나요?", en: "Does high unsold stock lower prices?" }, answer: { ko: "압력이 커지는 것은 맞지만 자동으로 가격이 내려가지는 않습니다. 사업자의 자금 사정, 할인 분양, 지역 수요, 금리에 따라 다르게 나타납니다. 준공 후 미분양 비중이 높을수록 할인 압력이 커질 수 있습니다.", en: "It increases pressure but does not mechanically lower prices; financing, discounts, local demand and rates matter. A higher completed share raises discount pressure." } },
      { question: { ko: "준공 후 미분양은 왜 따로 보나요?", en: "Why look at completed unsold separately?" }, answer: { ko: "입주가 가능한데 팔리지 않은 주택은 사업자의 이자와 관리 비용이 바로 발생하고, 시장에 즉시 공급될 수 있기 때문입니다. 전체 미분양보다 시장 부담을 더 직접적으로 보여 줍니다.", en: "They are ready to occupy, so financing and management costs are immediate and supply can hit the market at once." } },
      { question: { ko: "미분양 통계는 얼마나 자주 갱신되나요?", en: "How often is it updated?" }, answer: { ko: "국토교통부가 매월 발표하며, INDEX WORLD는 공개된 월말 값만 표시합니다. 2026년 9월이 현재 공개된 마지막 달입니다.", en: "MOLIT publishes monthly; INDEX WORLD shows only released month-end values. September 2026 is the latest available." } },
    ],
    related: ["housing-permits", "apartment-price-index", "jeonse-price-index"],
  },
];

export const explainerSlugs = explainers.map(item => item.slug);
export function getExplainer(slug: string) { return explainers.find(item => item.slug === slug); }
