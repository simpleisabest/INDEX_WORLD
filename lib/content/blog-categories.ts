/**
 * 블로그 세부 디렉토리 — 20개.
 *
 * INDEX WORLD가 설명하는 거시 지표를 20개 주제로 나눈다. 글 주소(`/blog/{slug}`)는
 * 그대로 두고, 디렉토리는 `/blog/category/{slug}`로 모은다. 각 디렉토리는 최소 한 편을 갖는다.
 */
export type IndexCategory = {
  slug: string;
  name: string;
  group: string;
  lead: string;
  description: string;
  intro: string[];
  keywords: string[];
  posts: string[];
};

export const INDEX_CATEGORIES: IndexCategory[] = [
  {
    slug: "stock-index",
    name: "주가지수",
    group: "시장 지표",
    lead: "지수가 오른다는 말의 뜻",
    description: "지수가 어떻게 만들어지고 무엇을 말하는지, 가중 방식과 총수익지수까지 정의부터 정리했어요.",
    intro: [
      "뉴스에서 '지수가 올랐다'고 할 때, 무엇이 얼마나 올랐는지는 생각보다 자주 생략돼요. 지수는 종목 가격을 하나로 요약한 값이고, 요약하는 방식에 따라 움직임이 달라져요.",
      "기준시점과 가중 방식, 가격지수와 총수익지수의 차이를 다뤄요.",
    ],
    keywords: ["주가지수", "코스피", "시가총액 가중", "총수익지수"],
    posts: ["stock-index-basics"],
  },
  {
    slug: "exchange-rate",
    name: "환율",
    group: "시장 지표",
    lead: "1달러에 몇 원, 그 숫자의 의미",
    description: "환율이 무엇을 비교하는 값인지, 명목환율과 실질환율, 환율 변동이 물가와 수출에 어떻게 이어지는지 정리했어요.",
    intro: [
      "환율은 두 나라 돈의 교환 비율이에요. 그런데 같은 '환율'이라도 기준통화와 시점에 따라 숫자가 달라져요.",
      "환율을 읽는 기본과 자주 헷갈리는 지점을 다뤄요.",
    ],
    keywords: ["환율", "원달러", "명목환율", "실질환율"],
    posts: ["exchange-rate-basics"],
  },
  {
    slug: "ppp",
    name: "구매력평가",
    group: "시장 지표",
    lead: "환율과 물가를 함께 보는 방법",
    description: "구매력평가(PPP)가 무엇이고, 시장환율과 왜 다른지, 국가 간 소득을 비교할 때 왜 쓰는지 정리했어요.",
    intro: [
      "같은 커피가 나라마다 가격이 달라요. 환율만으로 소득을 비교하면 이 차이가 사라져요.",
      "PPP가 무엇을 맞추는 값인지 다뤄요.",
    ],
    keywords: ["구매력평가", "PPP", "빅맥지수", "실질소득 비교"],
    posts: ["purchasing-power-parity"],
  },
  {
    slug: "interest-basics",
    name: "금리 기초",
    group: "금리",
    lead: "금리가 오르면 누가 웃고 누가 운다",
    description: "금리가 무엇에 붙는 값인지, 예금·대출·채권에서 같은 금리가 다르게 작동하는 이유를 정리했어요.",
    intro: [
      "금리는 돈을 빌리는 값이에요. 그런데 같은 금리라도 예금자와 대출자, 채권 투자자에게는 방향이 반대로 작용해요.",
      "금리의 기본과 자주 틀리는 지점을 다뤄요.",
    ],
    keywords: ["금리", "이자율", "예금 금리", "대출 금리"],
    posts: ["interest-rate-basics"],
  },
  {
    slug: "policy-rate",
    name: "기준금리",
    group: "금리",
    lead: "정책금리는 어떻게 퍼지나",
    description: "중앙은행의 기준금리와 시장금리가 어떻게 연결되는지, 금리 인상이 대출·예금에 시간차를 두고 옮겨 가는 과정을 정리했어요.",
    intro: [
      "기준금리를 올리면 다음 날 대출금리가 바로 오르지는 않아요. 시장금리와 은행 조달 비용을 거쳐서 옮겨 가요.",
      "정책금리가 퍼지는 경로를 다뤄요.",
    ],
    keywords: ["기준금리", "시장금리", "금리 인상", "금리 인하"],
    posts: ["base-vs-market-rate"],
  },
  {
    slug: "bond-yield",
    name: "채권·금리",
    group: "금리",
    lead: "금리가 오르면 채권 가격이 내려가는 이유",
    description: "채권 가격과 금리가 반대로 움직이는 이유를 고정된 이자와 할인율로 설명했어요. 금리 변화가 채권 가격과 수익률에 옮겨 가는 구조를 정리했어요.",
    intro: [
      "채권은 발행할 때 이자가 정해져요. 시장금리가 오르면 새로 나오는 채권이 더 많은 이자를 주니, 예전 채권은 가격을 낮춰야 팔려요.",
      "이 관계를 숫자로 확인하는 방법을 다뤄요.",
    ],
    keywords: ["채권 가격", "금리와 채권", "채권 수익률", "듀레이션"],
    posts: ["bond-price-yield-inverse"],
  },
  {
    slug: "yield-curve",
    name: "수익률곡선",
    group: "금리",
    lead: "장단기 금리차가 말하는 것",
    description: "만기별 금리를 이은 수익률곡선이 무엇이고, 역전이 왜 경기 신호로 읽히는지, 한계는 무엇인지 정리했어요.",
    intro: [
      "수익률곡선은 3개월·1년·10년 금리를 한 줄로 이은 그림이에요. 보통은 만기가 길수록 금리가 높아요.",
      "이 선이 뒤집히는 현상과, 그것이 경기를 얼마나 잘 맞히는지 다뤄요.",
    ],
    keywords: ["수익률곡선", "장단기 금리차", "역전", "경기침체 신호"],
    posts: ["yield-curve-basics"],
  },
  {
    slug: "macro-overview",
    name: "지표 함께 읽기",
    group: "거시 기초",
    lead: "하나만 보면 틀린다",
    description: "성장·물가·고용·금리를 따로 보면 생기는 오해와, 네 지표를 함께 놓고 읽는 순서를 정리했어요.",
    intro: [
      "물가가 잡혔다고 좋은 뉴스일까요? 성장이 멈추면서 물가가 내려간 것이라면 좋은 뉴스가 아니에요.",
      "지표를 서로 견주어 읽는 방법을 다뤄요.",
    ],
    keywords: ["거시지표", "경제지표 읽기", "성장과 물가", "지표 해석"],
    posts: ["macro-indicators-together"],
  },
  {
    slug: "cpi",
    name: "소비자물가",
    group: "물가",
    lead: "바스켓과 가중치의 원리",
    description: "소비자물가지수가 무엇을 담고, 어떤 가중치로 계산되는지, 체감 물가와 왜 다른지 정리했어요.",
    intro: [
      "물가지수는 '평균적인 가계'가 사는 품목을 바구니에 담아 만든 값이에요. 내 장바구니와 다를 수밖에 없어요.",
      "바스켓과 가중치를 다뤄요.",
    ],
    keywords: ["소비자물가", "CPI", "물가 바스켓", "체감물가"],
    posts: ["cpi-basket-weights", "variance-across-categories", "cpi-vs-gdp-deflator", "producer-import-price-indices"],
  },
  {
    slug: "core-inflation",
    name: "근원물가",
    group: "물가",
    lead: "변동 큰 항목을 뺀 추세",
    description: "근원물가가 무엇을 빼고 계산하는지, 헤드라인 물가와 왜 다른지, 어느 쪽을 먼저 봐야 하는지 정리했어요.",
    intro: [
      "농산물과 기름값은 매달 크게 흔들려요. 이 항목을 빼고 보는 값이 근원물가예요.",
      "두 지표가 갈라질 때 무엇을 봐야 하는지 다뤄요.",
    ],
    keywords: ["근원물가", "헤드라인 물가", "core inflation", "물가 추세"],
    posts: ["core-inflation-basics"],
  },
  {
    slug: "growth",
    name: "성장률",
    group: "성장·생산",
    lead: "전기비·전년동기비·연율",
    description: "같은 성장률도 전기 대비인지 전년 동기 대비인지에 따라 숫자가 달라져요. 세 가지 기준을 정리했어요.",
    intro: [
      "성장률 0.6%가 반가운 뉴스인지 아닌지는 무엇과 비교했는지에 달려 있어요. 전기 대비 0.6%와 전년 대비 0.6%는 크기가 달라요.",
      "기준을 바꿔 읽는 순서를 다뤄요.",
    ],
    keywords: ["성장률", "GDP 성장률", "전기비", "연율"],
    posts: ["growth-rate-reading", "negative-growth-not-recession"],
  },
  {
    slug: "national-accounts",
    name: "GDP와 GNI",
    group: "성장·생산",
    lead: "국내에서 생산했는가, 국민이 벌었는가",
    description: "GDP와 GNI가 무엇을 재는지, 왜 두 값이 다른지, 소득을 비교할 때 어느 쪽을 쓰는지 정리했어요.",
    intro: [
      "외국인 투자 공장이 국내에서 벌어들인 돈은 GDP에 들어가지만 GNI에는 들어가지 않아요.",
      "두 지표의 경계를 다뤄요.",
    ],
    keywords: ["GDP", "GNI", "국민계정", "국내총생산"],
    posts: ["gdp-vs-gni", "gdp-three-approaches"],
  },
  {
    slug: "nominal-ppp",
    name: "1인당 GDP 비교",
    group: "성장·생산",
    lead: "명목과 PPP가 다른 이유",
    description: "명목 1인당 GDP와 PPP 기준 1인당 GDP가 왜 다른지, 환율과 물가가 만드는 착시를 정리했어요.",
    intro: [
      "같은 나라의 1인당 GDP가 기사마다 다른 숫자로 나와요. 명목인지 PPP인지, 환율을 언제 기준으로 했는지가 달라서예요.",
      "숫자를 비교할 때 기준을 맞추는 법을 다뤄요.",
    ],
    keywords: ["1인당 GDP", "명목 GDP", "PPP GDP", "소득 비교"],
    posts: ["nominal-vs-ppp-gdp-guide"],
  },
  {
    slug: "fiscal-debt",
    name: "재정·국가부채",
    group: "재정",
    lead: "숫자보다 구조를 봐야 한다",
    description: "국가부채비율이 무엇을 재는지, 부채의 크기보다 만기 구조와 이자 부담이 왜 중요한지 정리했어요.",
    intro: [
      "부채비율 100%인 나라와 50%인 나라를 비교할 때, 숫자만 보면 답이 정해진 것처럼 보여요. 하지만 만기와 통화가 다르면 이야기가 달라져요.",
      "부채를 읽는 구조를 다뤄요.",
    ],
    keywords: ["국가부채", "부채비율", "재정적자", "이자 부담"],
    posts: ["debt-to-gdp-meaning"],
  },
  {
    slug: "population",
    name: "인구·노동",
    group: "인구",
    lead: "생산가능인구와 부양비",
    description: "생산가능인구와 부양비를 인용할 때 흔히 틀리는 지점과, 나이 기준이 나라마다 다른 이유를 정리했어요.",
    intro: [
      "생산가능인구는 15~64세로 정의되는 경우가 많아요. 하지만 실제 취업자와는 다른 개념이에요.",
      "인구 지표를 정확히 인용하는 법을 다뤄요.",
    ],
    keywords: ["생산가능인구", "부양비", "고령화", "인구 지표"],
    posts: ["dependency-ratio-working-age"],
  },
  {
    slug: "current-account",
    name: "국제수지",
    group: "대외 거래",
    lead: "경상수지와 무역수지는 다르다",
    description: "경상수지가 무엇을 담는지, 무역수지와 어떻게 다른지, 흑자가 항상 좋은 것인지 정리했어요.",
    intro: [
      "경상수지는 상품뿐 아니라 서비스·소득·이전 거래까지 담아요. 무역수지는 상품만 봐요.",
      "두 숫자가 왜 다른 방향으로 갈 수 있는지 다뤄요.",
    ],
    keywords: ["경상수지", "무역수지", "국제수지", "흑자"],
    posts: ["current-account-basics"],
  },
  {
    slug: "cycle",
    name: "경기 지표",
    group: "경기",
    lead: "경기를 언제 알 수 있는가",
    description: "선행·동행·후행 지표가 무엇을 보는지, 지표마다 발표 시차가 왜 다른지 정리했어요. 경기 국면을 읽을 때 세 지표를 함께 보는 이유를 설명했어요.",
    intro: [
      "경기는 이미 지나간 뒤에 확실해져요. 선행지표는 미리 맞히려는 시도이고, 후행지표는 확인하는 값이에요.",
      "지표의 시차를 다뤄요.",
    ],
    keywords: ["선행지표", "동행지표", "후행지표", "경기순환"],
    posts: ["leading-coincident-lagging", "why-markets-move-before-rates", "sentiment-indices-csi-bsi"],
  },
  {
    slug: "data-reading",
    name: "데이터 읽기",
    group: "데이터",
    lead: "최신 연도가 나라마다 다르다",
    description: "세계은행 데이터에서 최신 연도가 나라마다 다른 이유와, 결측·집계 국가를 읽는 법을 정리했어요.",
    intro: [
      "같은 표에서 한 나라는 2023년, 다른 나라는 2021년 값이 있어요. 발표 시차와 집계 방식 때문이에요.",
      "데이터를 비교할 때 확인할 것을 다뤄요.",
    ],
    keywords: ["세계은행 데이터", "최신 연도", "결측값", "국가 비교"],
    posts: ["world-bank-data-latest-year", "seasonal-adjustment-explained", "money-supply-m2-monetary-base"],
  },
  {
    slug: "employment",
    name: "고용",
    group: "고용·소득",
    lead: "실업률·고용률·참가율",
    description: "실업률, 고용률, 경제활동참가율이 각각 무엇을 재는지와 세 숫자를 함께 봐야 하는 이유를 정리했어요.",
    intro: [
      "실업률이 내려갔는데 고용률도 내려갈 수 있어요. 일할 의사가 없는 사람이 늘면 실업률은 오히려 낮아져요.",
      "세 숫자의 관계를 다뤄요.",
    ],
    keywords: ["실업률", "고용률", "경제활동참가율", "고용 지표"],
    posts: ["unemployment-three-rates", "participation-rate-with-unemployment", "youth-vs-overall-unemployment"],
  },
  {
    slug: "real-wages",
    name: "실질임금",
    group: "고용·소득",
    lead: "월급은 늘었는데 왜 가난해졌나",
    description: "명목임금과 실질임금이 무엇이 다른지, 물가를 빼고 계산하는 이유를 정리했어요. 임금 상승이 체감 소득으로 이어졌는지 읽는 방법을 설명했어요.",
    intro: [
      "월급이 3% 올랐는데 물가가 4% 올랐다면, 실제로 살 수 있는 것은 줄었어요. 그 차이를 보여 주는 값이 실질임금이에요.",
      "명목과 실질을 구분하는 법을 다뤄요.",
    ],
    keywords: ["실질임금", "명목임금", "임금 상승률", "구매력"],
    posts: ["real-wage-basics"],
  },
];

const bySlug = new Map(INDEX_CATEGORIES.map((category) => [category.slug, category]));
const byPost = new Map<string, IndexCategory>();
for (const category of INDEX_CATEGORIES) for (const slug of category.posts) byPost.set(slug, category);

export function indexCategory(slug: string): IndexCategory | undefined {
  return bySlug.get(slug);
}

export function indexCategoryOfPost(slug: string): IndexCategory | undefined {
  return byPost.get(slug);
}

export function indexCategoryPath(slug: string): string {
  return `/blog/category/${slug}/`;
}

export function emptyIndexCategories(): string[] {
  return INDEX_CATEGORIES.filter((category) => category.posts.length === 0).map((category) => category.slug);
}
