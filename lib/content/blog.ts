import { batch2Posts } from "./blog-batch2.ts";
import { batch3Posts } from "./blog-batch3.ts";
import { batch4Posts } from "./blog-batch4.ts";
import { batch5Posts } from "./blog-batch5.ts";
import { batch6Posts } from "./blog-batch6.ts";
import { batch7Posts } from "./blog-batch7.ts";
import { batch8Posts } from "./blog-batch8.ts";
import { batch9Posts } from "./blog-batch9.ts";
import { batch10Posts } from "./blog-batch10.ts";
import { batch11Posts } from "./blog-batch11.ts";
import { batch12Posts } from "./blog-batch12.ts";
import { batch13Posts } from "./blog-batch13.ts";
import { batch14Posts } from "./blog-batch14.ts";
import { batch15Posts } from "./blog-batch15.ts";
import { INDEX_CATEGORIES } from "./blog-categories.ts";
import { withBlogUpgrade202612 } from "./upgrade-2026-12-p1.ts";
import { withBlogUpgrade202612P2 } from "./upgrade-2026-12-p2.ts";

// Static editorial content for /blog.
//
// These are explanatory articles about how macro data is built and read. They are
// intentionally free of forecasts, target prices and recommendations: the section
// explains definitions and mechanisms, and every article repeats the notice that it
// is information, not investment advice. Values that change with each release are
// not quoted here; the verified data pages remain the single source for numbers.


/** Kept local so node --test can import this module without the "@/*" alias resolver. */
export const blogOrigin = "https://indexworld.app";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] }
  | { type: "note"; title: string; text: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "checklist"; title: string; items: string[] }
  /** Internal links to this site's own indicator pages or related guides. */
  | { type: "links"; title: string; items: { label: string; href: string }[] }
  /** In-body figure. `src` is a file under /public (photo or a chart drawn for this site). */
  | { type: "image"; src: string; alt: string; caption: string; credit?: string };

export type BlogSection = { id: string; heading: string; blocks: BlogBlock[] };
export type BlogFaq = { q: string; a: string };
export type BlogSource = { publisher: string; title: string; url: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  revisedAt: string;
  readingMinutes: number;
  keywords: string[];
  summary: string[];
  sections: BlogSection[];
  faq: BlogFaq[];
  sources: BlogSource[];
  related: string[];
  /** Static SVG illustration served from /public. */
  image: { src: string; alt: string };
  /** Light tag chips under the article. */
  hashtags: string[];
  /**
   * One optional recommendation card for a sister site run by the same operator.
   * All visible words live in the post data so the layout stays free of copy.
   */
  recommend?: { heading: string; name: string; tagline: string; body: string; href: string; cta: string };
  /**
   * Recommendation cards that show the service itself: the official transparent
   * logo plus a real screen capture, so the card is not a plain text box.
   */
  recommends?: BlogRecommendCard[];
  recommendHeading?: string;
  recommendLead?: string;
};

export type BlogRecommendCard = {
  name: string;
  tagline: string;
  body: string;
  href: string;
  cta: string;
  /** Transparent PNG logo of the recommended service, under /public. */
  icon: string;
  /** Real screen capture of the recommended service, under /public. */
  shot: string;
  shotAlt: string;
  /** Wide captures fill the frame; tall captures are letterboxed. */
  shotFit?: "cover" | "contain";
  points: string[];
};

export const blogDisclaimer =
  "이 글은 경제 지표와 제도의 정의를 설명하는 정보 제공 목적의 글이며, 특정 상품의 매수·매도 권유나 투자 자문이 아닙니다. 투자 판단과 그 결과는 투자자 본인에게 있습니다.";

export const blogChrome = {
  eyebrow: "INDEX WORLD · BLOG",
  title: "숫자를 읽는 기초",
  lead: "지수, 환율, 금리, 성장과 물가. 뉴스에 매일 나오지만 정확히 설명하기 어려운 개념을 정의와 구조 중심으로 정리했습니다. 값은 발표처와 기준시점에 따라 달라지므로, 이 글은 숫자 대신 읽는 방법을 다룹니다.",
  countLabel: "편",
  updatedLabel: "최근 개정",
  minutesLabel: "분",
  summaryTitle: "핵심 요약",
  tocTitle: "목차",
  faqTitle: "자주 묻는 질문",
  sourcesTitle: "참고 자료",
  relatedTitle: "이어서 읽기",
  hashtagsLabel: "태그",
  backToBlog: "← 블로그 전체 글",
  blogHref: "/blog/",
  guidesHref: "/guides/",
  methodologyHref: "/methodology/",
  homeHref: "/",
  nav: [
    { href: "/blog/", label: "블로그" },
    { href: "/guides/", label: "지표 해설" },
    { href: "/methodology/", label: "데이터 방법론" },
    { href: "/about/", label: "About" },
  ],
  ctaTitle: "숫자를 직접 확인해 보세요",
  ctaBody: "INDEX WORLD의 지표 페이지는 값과 함께 출처, 기준시점, 라이선스를 표시합니다. 정의를 확인한 뒤 실제 값을 비교해 보세요.",
} as const;

const basePosts: BlogPost[] = [
  {
    slug: "stock-index-basics",
    title: "주가지수는 어떻게 만들어지고, 무엇을 말하나",
    description:
      "지수가 오르고 내린다는 말은 무엇을 뜻할까요. 기준시점과 산출 방식, 시가총액 가중과 동일가중, 가격지수와 총수익지수의 차이를 정의부터 정리했습니다.",
    category: "지수",
    publishedAt: "2026-12-05",
    revisedAt: "2026-12-05",
    readingMinutes: 9,
    keywords: ["주가지수", "코스피", "지수 산출", "시가총액 가중", "총수익지수", "지수 읽는 법"],
    summary: [
      "지수는 여러 종목의 가격을 하나의 숫자로 요약한 값이며, 특정 시점을 기준(보통 100)으로 삼아 이후 변화를 비교합니다.",
      "같은 종목이라도 가중 방식(시가총액·동일·가격)에 따라 지수의 움직임이 달라집니다.",
      "가격지수는 배당을 반영하지 않고, 총수익지수는 배당을 재투자했다고 가정합니다.",
      "지수 수준보다 변화율과 구성 종목을 함께 보아야 시장의 움직임을 오해하지 않습니다."
    ],
    sections: [
      {
        id: "definition",
        heading: "지수는 '요약'이지 '평균 가격'이 아닙니다",
        blocks: [
          {
            type: "image",
            src: "/blog/stock-index-basics-photo-1.webp",
            alt: "지수는 개별 종목의 가격을 하나의 숫자로 묶은 결과입니다. 화면의 숫자보다 구성과 가중치를 먼저 봅니다.",
            caption: "지수는 개별 종목의 가격을 하나의 숫자로 묶은 결과입니다. 화면의 숫자보다 구성과 가중치를 먼저 봅니다.",
            credit: "사진: Alesiakozik / Pexels"
          },
          {
            type: "p",
            text: "주가지수는 여러 종목의 가격을 하나의 숫자로 요약한 값입니다. 기준이 되는 시점의 지수를 100으로 두고, 이후 종목 가격의 변화를 반영해 다시 계산합니다. 그래서 지수가 3,000이라는 숫자 자체에는 의미가 없고, 기준시점 대비 얼마나 변했는지가 의미를 가집니다."
          },
          {
            type: "p",
            text: "지수는 시장 전체의 방향을 빠르게 보여 주지만, 모든 종목의 평균 가격과 같지는 않습니다. 큰 회사의 가격 변화가 작은 회사보다 지수에 더 크게 반영되도록 설계하는 경우가 많기 때문입니다. 어떤 회사가 지수를 얼마나 움직이는지는 가중 방식이 정합니다."
          },
          {
            type: "note",
            title: "지수를 볼 때 함께 보는 것",
            text: "지수 수준, 전일 대비 변화율, 거래대금, 상승·하락 종목 수, 그리고 지수를 크게 움직인 상위 종목입니다. 이 다섯 가지를 함께 보면 '시장이 올랐다'는 문장이 실제로 무엇을 뜻하는지 알 수 있습니다."
          }
        ]
      },
      {
        id: "weighting",
        heading: "가중 방식이 지수의 성격을 정합니다",
        blocks: [
          {
            type: "table",
            caption: "대표적인 가중 방식과 특징",
            head: ["방식", "계산의 핵심", "나타나는 성격"],
            rows: [
              ["시가총액 가중", "기업 가치(주가 × 상장주식 수)에 비례해 반영", "대형주 움직임이 지수를 좌우"],
              ["동일 가중", "모든 종목에 같은 비중 부여", "중소형주 비중이 상대적으로 커짐"],
              ["가격 가중", "주가가 높은 종목에 더 큰 비중", "주가 수준이 낮은 종목의 영향이 작음"],
              ["유동시가총액 가중", "실제 거래 가능한 주식만 반영", "지배주주 지분이 큰 종목의 왜곡을 줄임"]
            ]
          },
          {
            type: "p",
            text: "시가총액 가중 지수는 시장을 가장 넓게 대표하지만, 소수 대형주의 움직임에 민감합니다. 동일 가중 지수는 특정 종목의 영향이 줄어드는 대신 중소형주의 변동성이 더 크게 드러납니다. 같은 날 같은 시장에서도 어느 지수를 보느냐에 따라 '올랐다'와 '내렸다'가 갈릴 수 있는 이유입니다."
          }
        ]
      },
      {
        id: "price-vs-total-return",
        heading: "가격지수와 총수익지수",
        blocks: [
          {
            type: "image",
            src: "/blog/stock-index-basics-photo-3.webp",
            alt: "같은 날에도 지수마다 오르내림이 다릅니다. 어떤 종목을 얼마나 담았는지가 다르기 때문입니다.",
            caption: "같은 날에도 지수마다 오르내림이 다릅니다. 어떤 종목을 얼마나 담았는지가 다르기 때문입니다.",
            credit: "사진: Weekendplayer / Pexels"
          },
          {
            type: "p",
            text: "가격지수는 주가만 반영합니다. 배당으로 지급된 금액은 지수에서 빠집니다. 반면 총수익지수는 배당을 지수 구성 종목에 다시 투자했다고 가정해, 배당까지 포함한 성과를 보여 줍니다. 장기 수익률을 비교할 때 두 지수를 섞으면 배당만큼의 차이가 생깁니다."
          },
          {
            type: "list",
            items: [
              "가격지수: 뉴스에서 흔히 인용하는 지수. 배당 미반영",
              "총수익지수: 배당 재투자 가정. 장기 성과 비교에 적합",
              "순수익지수: 배당 원천징수 등 세금을 반영한 지수",
              "실질지수: 물가를 반영해 구매력 기준으로 환산한 지수"
            ]
          }
        ]
      },
      {
        id: "reading",
        heading: "지수를 읽는 네 가지 습관",
        blocks: [
          {
            type: "steps",
            items: [
              "기준시점과 산출 방식을 확인합니다. 같은 이름의 지수라도 개편 이력이 있습니다.",
              "변화율을 봅니다. 지수 수준은 기준시점이 바뀌면 비교가 어렵습니다.",
              "상위 기여 종목을 확인합니다. 지수 상승이 소수 종목 때문인지 넓게 퍼졌는지 봅니다.",
              "거래대금과 함께 봅니다. 거래가 적은 상승은 지속성 판단에 주의가 필요합니다."
            ]
          },
          {
            type: "p",
            text: "지수는 시장 참여자의 기대를 빠르게 반영하지만, 미래를 예고하는 지표는 아닙니다. 지수가 오늘 올랐다는 사실은 오늘의 가격 형성 결과일 뿐, 다음 달의 방향을 보장하지 않습니다."
          }
        ]
      },
      {
        id: "limits",
        heading: "지수가 보여 주지 않는 것",
        blocks: [
          {
            type: "image",
            src: "/blog/stock-index-basics-photo-2.webp",
            alt: "지수 발표치는 기준 시점과 산출 방식이 함께 공개됩니다. 숫자만 옮겨 적으면 비교가 어긋납니다.",
            caption: "지수 발표치는 기준 시점과 산출 방식이 함께 공개됩니다. 숫자만 옮겨 적으면 비교가 어긋납니다.",
            credit: "사진: Aedrian / Pexels"
          },
          {
            type: "list",
            items: [
              "개별 종목의 위험: 지수가 올라도 특정 종목은 크게 하락할 수 있습니다.",
              "구성 종목 변경: 정기 변경과 편입·편출은 지수 수준에 영향을 줍니다.",
              "환율 효과: 해외 자산을 원화로 환산하면 환율 변동이 성과에 더해집니다.",
              "유동성: 거래가 적은 종목은 지수 가격과 실제 체결 가격이 다를 수 있습니다."
            ]
          }
        ]
      }
    ],
    faq: [
      {
        q: "지수가 높으면 주식이 비싼 건가요?",
        a: "아닙니다. 지수 수준은 기준시점 대비 누적 변화를 나타내는 값입니다. 기준시점과 구성 종목이 다르면 지수 수준끼리 직접 비교할 수 없습니다. 밸류에이션은 별도의 지표로 판단해야 합니다."
      },
      {
        q: "코스피와 코스닥은 무엇이 다른가요?",
        a: "두 지수는 서로 다른 시장의 종목을 담습니다. 구성 종목과 산출 방식이 다르므로 같은 날에도 방향이 다를 수 있습니다. 어떤 시장을 대표하는지 확인하고 비교해야 합니다."
      },
      {
        q: "배당을 포함한 지수는 따로 있나요?",
        a: "있습니다. 총수익지수는 배당을 재투자했다고 가정해 계산합니다. 장기 성과를 비교하거나 배당의 기여를 확인할 때 사용합니다."
      },
      {
        q: "지수만 보고 투자해도 되나요?",
        a: "지수는 시장의 방향을 요약한 값으로, 개별 상품의 위험과 비용을 알려 주지 않습니다. 이 글은 정보 제공 목적이며 투자 자문이 아닙니다. 투자 판단은 본인이 확인한 자료를 바탕으로 해야 합니다."
      }
    ],
    sources: [
      { publisher: "한국거래소 (KRX)", title: "주가지수 산출 및 관리", url: "https://www.krx.co.kr" },
      { publisher: "금융투자협회", title: "지수 및 펀드 공시 안내", url: "https://www.kofia.or.kr" },
      { publisher: "MSCI", title: "Index methodology", url: "https://www.msci.com/indexes" }
    ],
    related: ["exchange-rate-basics", "interest-rate-basics", "macro-indicators-together"],
    image: { src: "/blog/stock-index-basics.svg", alt: "주가지수의 기준시점과 가중 방식으로 지수가 만들어지는 구조를 나타낸 그림" },
    hashtags: ["#주가지수", "#지수산출", "#시가총액", "#동일가중", "#총수익지수", "#INDEXWORLD"]
  },
  {
    slug: "exchange-rate-basics",
    title: "환율은 왜 움직이나: 원·달러 환율 읽는 법",
    description:
      "환율은 두 통화의 교환 비율입니다. 표시 방식, 수요와 공급, 금리 차, 무역수지, 위험 회피 심리가 환율에 반영되는 경로를 정의부터 설명합니다.",
    category: "환율",
    publishedAt: "2026-12-05",
    revisedAt: "2026-12-05",
    readingMinutes: 9,
    keywords: ["환율", "원달러 환율", "환율 결정 요인", "금리 차", "무역수지", "실질환율"],
    summary: [
      "환율은 두 통화의 교환 비율이며, 어느 통화를 기준으로 표시하느냐에 따라 숫자의 방향이 반대가 됩니다.",
      "환율은 외환 시장의 수요와 공급으로 결정되고, 금리 차·무역수지·자본 이동·위험 회피 심리가 주요 요인입니다.",
      "명목 환율은 실제 교환 비율이고, 실질 환율은 물가 수준을 반영해 구매력을 비교한 값입니다.",
      "환율 상승(원화 약세)은 수출 기업과 수입 물가에 서로 반대 방향으로 작용합니다."
    ],
    sections: [
      {
        id: "direction",
        heading: "먼저 방향을 정합니다",
        blocks: [
          {
            type: "image",
            src: "/blog/exchange-rate-basics-photo-1.webp",
            alt: "환율은 두 통화의 교환 비율입니다. 같은 달러도 어느 시점에 바꾸느냐에 따라 원화 표시가 달라집니다.",
            caption: "환율은 두 통화의 교환 비율입니다. 같은 달러도 어느 시점에 바꾸느냐에 따라 원화 표시가 달라집니다.",
            credit: "사진: Pratikxox 1643052 / Pexels"
          },
          {
            type: "p",
            text: "원·달러 환율이 1,300원에서 1,350원으로 올랐다면, 1달러를 사는 데 더 많은 원화가 필요해졌다는 뜻입니다. 원화 가치는 달러 대비 낮아졌습니다. 뉴스에서 '환율 상승'과 '원화 약세'가 같은 사건을 가리키는 이유입니다."
          },
          {
            type: "p",
            text: "반대로 유로·달러 환율은 달러를 기준으로 표시하는 경우가 많아, 숫자가 오르면 달러 대비 유로 가치가 오른 것입니다. 같은 '상승'이라도 기준 통화가 무엇인지에 따라 의미가 달라지므로, 기사를 읽을 때 기준 통화를 먼저 확인해야 합니다."
          }
        ]
      },
      {
        id: "supply-demand",
        heading: "환율을 움직이는 수요와 공급",
        blocks: [
          {
            type: "p",
            text: "외환 시장에서 달러를 사려는 사람이 많아지면 달러 가격(환율)이 오릅니다. 달러를 사려는 수요는 무역 결제, 해외 투자, 여행, 안전자산 선호 등에서 나옵니다. 반대로 달러를 팔려는 쪽은 수출 대금, 해외 자금 회수, 외국인 투자 자금 유입 등입니다."
          },
          {
            type: "table",
            caption: "주요 요인과 일반적인 방향",
            head: ["요인", "원화에 대한 일반적 영향", "설명"],
            rows: [
              ["국내 금리 상승", "원화 강세 요인", "원화 예금·채권의 매력이 커져 자금 유입"],
              ["미국 금리 상승", "원화 약세 요인", "달러 자산 선호가 커짐"],
              ["무역수지 흑자", "원화 강세 요인", "수출 대금의 달러 매도 수요"],
              ["위험 회피 확대", "원화 약세 요인", "안전자산인 달러 수요 증가"],
              ["외국인 주식 순매수", "원화 강세 요인", "투자 자금 유입과 환전 수요"]
            ]
          },
          {
            type: "note",
            title: "표는 방향의 예시입니다",
            text: "실제 환율은 여러 요인이 동시에 작용해 움직입니다. 금리가 올라도 위험 회피가 더 크면 원화가 약해질 수 있습니다. 하나의 요인만으로 환율을 설명하지 않습니다."
          }
        ]
      },
      {
        id: "rates-and-prices",
        heading: "금리와 물가가 환율에 닿는 경로",
        blocks: [
          {
            type: "image",
            src: "/blog/exchange-rate-basics-photo-2.webp",
            alt: "환전소의 표시판에는 살 때와 팔 때 가격이 다르게 적힙니다. 기준 환율과 실제 체감 환율이 갈리는 지점입니다.",
            caption: "환전소의 표시판에는 살 때와 팔 때 가격이 다르게 적힙니다. 기준 환율과 실제 체감 환율이 갈리는 지점입니다.",
            credit: "사진: Matreding / Pexels"
          },
          {
            type: "p",
            text: "금리 차는 자본 이동의 방향을 바꿉니다. 두 나라의 금리 차가 벌어지면 상대적으로 높은 금리의 통화로 자금이 이동하려 하고, 이 과정에서 환율이 조정됩니다. 다만 금리 차이는 기대 인플레이션과 경기 전망을 함께 반영하므로, 금리만 보고 환율을 예상하면 빗나가기 쉽습니다."
          },
          {
            type: "p",
            text: "물가도 환율과 연결됩니다. 한 나라의 물가가 오래 더 빠르게 오르면 같은 상품을 사는 데 더 많은 돈이 필요해져, 장기적으로 통화 가치에 압력이 생깁니다. 이를 반영한 개념이 실질 환율입니다."
          },
          {
            type: "list",
            items: [
              "명목 환율: 시장에서 실제로 거래되는 교환 비율",
              "실질 환율: 두 나라의 물가 수준을 반영해 구매력을 비교한 값",
              "실효 환율: 여러 교역 상대국 통화와의 환율을 교역 비중으로 가중한 값"
            ]
          }
        ]
      },
      {
        id: "who-is-affected",
        heading: "환율이 국내 경제에 미치는 영향",
        blocks: [
          {
            type: "p",
            text: "원화 약세는 수출 기업의 원화 환산 매출을 늘리는 방향으로 작용하지만, 원자재와 부품을 수입하는 기업의 비용을 높입니다. 소비자 입장에서는 수입 상품과 해외 여행 비용이 오릅니다. 그래서 환율 변화의 영향은 업종과 소비 구조에 따라 다르게 나타납니다."
          },
          {
            type: "list",
            items: [
              "수출 비중이 높은 기업: 원화 약세가 매출에 유리하게 작용할 수 있음",
              "수입 원자재 의존 기업: 원화 약세가 비용 상승으로 이어짐",
              "가계: 수입 소비재·해외 여행·유학 비용에 영향",
              "외화 부채가 많은 기업: 상환 부담이 커질 수 있음"
            ]
          }
        ]
      },
      {
        id: "watch",
        heading: "환율을 볼 때 확인하는 지표",
        blocks: [
          {
            type: "image",
            src: "/blog/exchange-rate-basics-photo-3.webp",
            alt: "유로·달러 같은 주요 통화는 서로 영향을 주고받습니다. 한 쌍만 보면 놓치는 흐름이 생깁니다.",
            caption: "유로·달러 같은 주요 통화는 서로 영향을 주고받습니다. 한 쌍만 보면 놓치는 흐름이 생깁니다.",
            credit: "사진: Ibrahimboran / Pexels"
          },
          {
            type: "steps",
            items: [
              "기준 환율과 시장 환율을 구분합니다. 발표 시각과 적용 대상이 다릅니다.",
              "달러 인덱스로 달러 자체의 강약을 확인합니다.",
              "국채 금리 차이를 함께 봅니다.",
              "무역수지와 외국인 투자 동향을 확인합니다.",
              "변동성이 큰 시기에는 하루 수치보다 여러 날의 흐름을 봅니다."
            ]
          }
        ]
      }
    ],
    faq: [
      {
        q: "환율이 오르면 수출 기업에 항상 좋은가요?",
        a: "항상 그렇지는 않습니다. 원화 환산 매출은 늘 수 있지만, 수입 부품과 원자재 비용도 함께 오릅니다. 환헤지 비율과 결제 통화에 따라 실제 영향이 달라집니다."
      },
      {
        q: "기준 환율과 실제 거래 환율은 왜 다른가요?",
        a: "기준 환율은 일정 시점의 시장 환율을 바탕으로 발표되는 참고 값이고, 은행의 실제 매매 환율에는 수수료와 스프레드가 반영됩니다. 환전할 때는 적용 환율과 수수료를 함께 확인해야 합니다."
      },
      {
        q: "환율을 예측할 수 있나요?",
        a: "단기 환율은 여러 요인이 동시에 작용해 예측이 어렵습니다. 금리 차, 무역수지, 위험 회피 심리, 정책 변화가 함께 움직이기 때문입니다. 이 글은 정보 제공 목적이며 투자 자문이 아닙니다."
      }
    ],
    sources: [
      { publisher: "한국은행", title: "경제통계시스템(ECOS) 환율 통계", url: "https://ecos.bok.or.kr" },
      { publisher: "국제통화기금 (IMF)", title: "Exchange rate data and concepts", url: "https://www.imf.org" },
      { publisher: "국제결제은행 (BIS)", title: "Effective exchange rate statistics", url: "https://www.bis.org" }
    ],
    related: ["interest-rate-basics", "macro-indicators-together", "stock-index-basics"],
    image: { src: "/blog/exchange-rate-basics.svg", alt: "환율이 외환 수급과 금리 차이로 움직이는 구조를 나타낸 그림" },
    hashtags: ["#환율", "#원달러", "#외환시장", "#금리차", "#환율변동", "#INDEXWORLD"]
  },
  {
    slug: "interest-rate-basics",
    title: "기준금리와 시장금리: 금리는 어디로 퍼지나",
    description:
      "중앙은행이 정하는 기준금리와 시장에서 형성되는 금리는 다릅니다. 정책금리가 예금·대출·채권·환율로 퍼지는 경로와 수익률곡선을 정리했습니다.",
    category: "금리",
    publishedAt: "2026-12-05",
    revisedAt: "2026-12-05",
    readingMinutes: 10,
    keywords: ["기준금리", "시장금리", "수익률곡선", "국고채 금리", "금리 인상", "통화정책"],
    summary: [
      "기준금리는 중앙은행이 정하는 정책금리이고, 시장금리는 채권 시장 등에서 수요와 공급으로 결정됩니다.",
      "정책금리 변화는 단기 시장금리에 먼저 반영되고, 장기 금리와 대출 금리에는 시차를 두고 퍼집니다.",
      "수익률곡선은 만기별 금리를 이은 선으로, 경기 기대와 위험 프리미엄을 함께 보여 줍니다.",
      "금리 인상은 저축에는 유리하고 차입에는 불리하지만, 물가와 성장에 대한 영향은 시차를 두고 나타납니다."
    ],
    sections: [
      {
        id: "two-rates",
        heading: "두 개의 금리",
        blocks: [
          {
            type: "image",
            src: "/blog/interest-rate-basics-photo-1.webp",
            alt: "금리는 자금을 빌리는 값입니다. 계산기와 동전이 놓인 책상처럼, 생활의 숫자로 바뀌어 나타납니다.",
            caption: "금리는 자금을 빌리는 값입니다. 계산기와 동전이 놓인 책상처럼, 생활의 숫자로 바뀌어 나타납니다.",
            credit: "사진: Tara Winstead / Pexels"
          },
          {
            type: "p",
            text: "기준금리는 중앙은행이 금융기관과 거래할 때 적용하는 정책금리입니다. 중앙은행이 물가와 경기를 보고 정합니다. 시장금리는 채권, 예금, 대출 시장에서 수요와 공급, 신용도, 만기에 따라 결정됩니다. 두 금리는 연결되어 있지만 같지 않습니다."
          },
          {
            type: "p",
            text: "정책금리가 내려가면 은행의 조달 비용이 낮아지고, 단기 시장금리가 따라 내려가는 경향이 있습니다. 그러나 주택담보대출 금리나 회사채 금리는 장기 금리와 신용 스프레드의 영향을 받으므로 정책금리 변화가 그대로 반영되지 않습니다."
          },
          {
            type: "note",
            title: "같은 '금리'라도",
            text: "예금금리, 대출금리, 국고채 금리, 회사채 금리는 서로 다른 시장에서 결정됩니다. 어느 금리가 올랐다는 말인지 확인하지 않으면 판단이 어긋납니다."
          }
        ]
      },
      {
        id: "transmission",
        heading: "금리가 퍼지는 경로",
        blocks: [
          {
            type: "steps",
            items: [
              "정책금리 결정: 중앙은행이 기준금리를 조정합니다.",
              "단기 시장금리: 콜금리와 단기 채권 금리가 먼저 반응합니다.",
              "은행 조달 비용: 예금·채권 발행 비용이 변합니다.",
              "대출·예금 금리: 가계와 기업이 실제로 적용받는 금리가 조정됩니다.",
              "실물 경제: 소비와 투자, 환율, 자산 가격이 시차를 두고 반응합니다."
            ]
          },
          {
            type: "p",
            text: "이 경로에는 시차가 있습니다. 정책금리를 바꾼 날 소비와 투자가 즉시 바뀌지 않습니다. 그래서 중앙은행은 앞으로의 물가와 경기를 예상해 미리 움직이고, 시장은 그 예상을 가격에 반영합니다."
          }
        ]
      },
      {
        id: "curve",
        heading: "수익률곡선이 보여 주는 것",
        blocks: [
          {
            type: "image",
            src: "/blog/interest-rate-basics-photo-2.webp",
            alt: "같은 금리라도 만기와 상환 방식이 다르면 실제 부담은 달라집니다.",
            caption: "같은 금리라도 만기와 상환 방식이 다르면 실제 부담은 달라집니다.",
            credit: "사진: Olia Danilevich / Pexels"
          },
          {
            type: "p",
            text: "수익률곡선은 만기가 다른 채권의 금리를 한 선으로 이은 것입니다. 보통 만기가 길수록 금리가 높지만, 반대로 뒤집히는 경우도 있습니다. 장단기 금리 역전은 시장이 미래의 성장 둔화나 금리 인하를 예상한다는 신호로 해석되기도 합니다."
          },
          {
            type: "list",
            items: [
              "우상향: 일반적인 모양. 장기 채권에 더 높은 금리",
              "평평: 단기와 장기 금리 차이가 작음",
              "역전: 단기 금리가 장기보다 높음. 경기 둔화 신호로 해석되기도 함",
              "가파른 상승: 장기 금리가 빠르게 오르는 구간"
            ]
          },
          {
            type: "p",
            text: "다만 역전이 항상 경기 침체로 이어지는 것은 아닙니다. 해석에는 신용 스프레드, 물가 기대, 중앙은행의 정책 경로를 함께 보아야 합니다."
          }
        ]
      },
      {
        id: "effects",
        heading: "금리 변화가 가계와 기업에 닿는 방식",
        blocks: [
          {
            type: "table",
            caption: "금리 인상의 일반적인 방향",
            head: ["대상", "영향", "주의할 점"],
            rows: [
              ["예금자", "이자 수입 증가", "물가 상승률을 뺀 실질 금리를 봐야 함"],
              ["변동금리 대출자", "이자 부담 증가", "금리 상한과 상환 일정 확인"],
              ["기업", "조달 비용 증가", "부채 만기 구조에 따라 영향이 다름"],
              ["채권 보유자", "기존 채권 가격 하락", "만기까지 보유하면 손익이 달라짐"]
            ]
          },
          {
            type: "p",
            text: "금리는 자산 가격에도 영향을 줍니다. 미래의 현금흐름을 현재 가치로 환산할 때 쓰는 할인율이 금리이기 때문입니다. 금리가 오르면 같은 현금흐름의 현재 가치가 낮아져 자산 가격에 하방 압력이 생깁니다."
          }
        ]
      },
      {
        id: "watch",
        heading: "금리를 볼 때 확인하는 것",
        blocks: [
          {
            type: "image",
            src: "/blog/interest-rate-basics-photo-3.webp",
            alt: "예금 금리와 대출 금리는 같은 기준금리에서 출발하지만 붙는 값이 다릅니다.",
            caption: "예금 금리와 대출 금리는 같은 기준금리에서 출발하지만 붙는 값이 다릅니다.",
            credit: "사진: Olia Danilevich / Pexels"
          },
          {
            type: "list",
            items: [
              "정책금리 결정문과 향후 경로에 대한 안내",
              "단기·장기 국고채 금리와 그 차이",
              "회사채 신용 스프레드",
              "물가 상승률과 기대 인플레이션",
              "환율과 자본 이동"
            ]
          }
        ]
      }
    ],
    faq: [
      {
        q: "기준금리가 내려가면 대출금리도 바로 내려가나요?",
        a: "아닙니다. 대출금리는 은행의 조달 비용, 장기 시장금리, 신용도, 상품 구조에 따라 정해집니다. 정책금리 변화가 반영되기까지 시차가 있고, 상품별로 반영 정도가 다릅니다."
      },
      {
        q: "장단기 금리 역전이 침체를 뜻하나요?",
        a: "역전은 경기 둔화 신호로 해석되기도 하지만, 그 자체로 침체를 확정하지는 않습니다. 물가 기대, 신용 스프레드, 정책 경로를 함께 보아야 합니다."
      },
      {
        q: "실질 금리는 어떻게 계산하나요?",
        a: "명목 금리에서 물가 상승률을 빼서 대략 구합니다. 정확한 계산에는 기대 인플레이션과 세금을 반영해야 하며, 발표 기관마다 기준이 다를 수 있습니다."
      }
    ],
    sources: [
      { publisher: "한국은행", title: "통화정책 및 기준금리 안내", url: "https://www.bok.or.kr" },
      { publisher: "한국은행", title: "경제통계시스템(ECOS) 금리 통계", url: "https://ecos.bok.or.kr" },
      { publisher: "국제결제은행 (BIS)", title: "Monetary policy and yield curve research", url: "https://www.bis.org" }
    ],
    related: ["exchange-rate-basics", "macro-indicators-together", "stock-index-basics"],
    image: { src: "/blog/interest-rate-basics.svg", alt: "기준금리에서 시장금리와 대출금리로 이어지는 경로를 나타낸 그림" },
    hashtags: ["#금리", "#기준금리", "#시장금리", "#통화정책", "#채권금리", "#INDEXWORLD"]
  },
  {
    slug: "macro-indicators-together",
    title: "GDP·물가·고용을 함께 읽는 법",
    description:
      "성장률, 물가 상승률, 실업률은 따로 보면 오해하기 쉽습니다. 세 지표의 정의와 기준, 발표 시차와 개정, 조합해서 읽는 방법을 정리했습니다.",
    category: "거시 지표",
    publishedAt: "2026-12-05",
    revisedAt: "2026-12-05",
    readingMinutes: 10,
    keywords: ["GDP", "물가 상승률", "실업률", "경제 지표 읽는 법", "명목 실질", "지표 개정"],
    summary: [
      "성장률·물가·고용은 서로 다른 기관이 다른 주기로 발표하며, 발표 후에도 개정됩니다.",
      "명목 성장률은 물가를 포함하고, 실질 성장률은 물가를 제거해 생산량 변화를 보여 줍니다.",
      "물가와 성장의 조합에 따라 경기 국면을 다르게 해석해야 하며, 한 지표만으로 단정하지 않습니다.",
      "지표를 읽을 때는 기준시점, 계절조정 여부, 속보치와 확정치의 차이를 함께 확인합니다."
    ],
    sections: [
      {
        id: "three",
        heading: "세 지표는 서로 다른 것을 잽니다",
        blocks: [
          {
            type: "image",
            src: "/blog/macro-indicators-together-photo-1.webp",
            alt: "성장·물가·고용은 따로 발표되지만 함께 읽어야 그림이 됩니다. 신문을 펼쳐 놓고 세 지표를 나란히 봅니다.",
            caption: "성장·물가·고용은 따로 발표되지만 함께 읽어야 그림이 됩니다. 신문을 펼쳐 놓고 세 지표를 나란히 봅니다.",
            credit: "사진: Karola G / Pexels"
          },
          {
            type: "table",
            caption: "세 지표의 기본 정의",
            head: ["지표", "무엇을 재는가", "대표 발표 기관"],
            rows: [
              ["GDP", "일정 기간 안에 생산된 최종 재화·서비스의 가치", "한국은행, 통계청"],
              ["소비자물가지수", "가계가 구입하는 대표 상품·서비스의 가격 변화", "통계청"],
              ["실업률", "경제활동인구 중 일자리가 없고 구직 중인 사람의 비율", "통계청"]
            ]
          },
          {
            type: "p",
            text: "GDP는 생산의 크기, 물가는 가격의 변화, 실업률은 노동시장의 상태를 보여 줍니다. 세 지표가 같은 방향으로 움직이지 않는 것이 정상이며, 그래서 함께 읽어야 합니다."
          }
        ]
      },
      {
        id: "nominal-real",
        heading: "명목과 실질을 구분합니다",
        blocks: [
          {
            type: "p",
            text: "명목 GDP는 그해의 가격으로 계산한 값입니다. 물가가 올라면 생산량이 그대로여도 명목 GDP는 커집니다. 실질 GDP는 기준 연도의 가격으로 계산해 생산량의 변화를 보여 줍니다. 성장률을 말할 때는 보통 실질 성장률을 가리킵니다."
          },
          {
            type: "note",
            title: "기준 연도가 바뀌면",
            text: "실질 GDP의 기준 연도는 일정 기간마다 개정됩니다. 기준 연도가 바뀌면 과거 성장률도 조정될 수 있으므로, 장기 비교에서는 같은 기준의 시계열인지 확인해야 합니다."
          }
        ]
      },
      {
        id: "combinations",
        heading: "조합해서 읽기",
        blocks: [
          {
            type: "image",
            src: "/blog/macro-indicators-together-photo-2.webp",
            alt: "한 지표만으로 경기를 단정하면 반대 신호를 놓칩니다. 발표 시점의 차이도 함께 고려합니다.",
            caption: "한 지표만으로 경기를 단정하면 반대 신호를 놓칩니다. 발표 시점의 차이도 함께 고려합니다.",
            credit: "사진: Lara Jameson / Pexels"
          },
          {
            type: "table",
            caption: "성장과 물가의 조합",
            head: ["성장", "물가", "일반적인 해석"],
            rows: [
              ["높음", "낮음", "생산이 늘고 가격 압력이 작은 국면"],
              ["높음", "높음", "수요가 강해 가격이 오르는 국면"],
              ["낮음", "높음", "생산은 둔한데 가격이 오르는 국면"],
              ["낮음", "낮음", "수요가 약하고 가격 압력도 작은 국면"]
            ]
          },
          {
            type: "p",
            text: "표는 방향을 정리한 것이지 처방이 아닙니다. 같은 조합이라도 원인이 공급 충격인지 수요 변화인지에 따라 정책 대응과 지속 기간이 달라집니다. 실업률도 함께 보아야 노동시장의 여유를 판단할 수 있습니다."
          }
        ]
      },
      {
        id: "timing",
        heading: "발표 시차와 개정",
        blocks: [
          {
            type: "p",
            text: "지표는 발표 주기가 다릅니다. 물가와 고용은 매달, GDP는 분기마다 발표됩니다. 게다가 GDP는 속보치, 잠정치, 확정치로 나뉘어 수치가 조정됩니다. 발표 당일의 숫자와 몇 달 뒤의 숫자가 다를 수 있다는 점을 전제로 읽어야 합니다."
          },
          {
            type: "steps",
            items: [
              "발표 주기와 기준 기간을 확인합니다.",
              "속보치인지 확정치인지 표시를 봅니다.",
              "계절조정 여부를 확인합니다. 전월 대비 비교에는 계절조정 값이 적합합니다.",
              "전년 동월 대비와 전월 대비를 구분합니다.",
              "한 번의 발표보다 여러 기간의 흐름을 봅니다."
            ]
          }
        ]
      },
      {
        id: "cross-check",
        heading: "다른 지표로 교차 확인",
        blocks: [
          {
            type: "image",
            src: "/blog/macro-indicators-together-photo-3.webp",
            alt: "기사에 인용된 숫자는 대개 잠정치입니다. 확정치와 다를 수 있다는 점을 기억해 둡니다.",
            caption: "기사에 인용된 숫자는 대개 잠정치입니다. 확정치와 다를 수 있다는 점을 기억해 둡니다.",
            credit: "사진: Pavel Danilyuk / Pexels"
          },
          {
            type: "list",
            items: [
              "소매판매와 산업생산: 소비와 생산의 흐름",
              "설비투자와 건설투자: 투자 사이클",
              "경상수지와 무역수지: 대외 거래",
              "가계부채와 연체율: 가계의 상환 부담",
              "기업 심리와 소비자 심리 지수: 기대의 방향"
            ]
          },
          {
            type: "p",
            text: "지표는 서로 다른 조사 대상과 방법으로 만들어집니다. 하나의 지표가 예상과 다르게 나왔을 때 다른 지표가 같은 방향을 보이는지 확인하면, 일시적 변동인지 추세인지 판단하는 데 도움이 됩니다."
          }
        ]
      },
      {
        id: "pitfalls",
        heading: "자주 생기는 오해",
        blocks: [
          {
            type: "list",
            items: [
              "물가 상승률이 낮아졌다≠물가가 내렸다: 상승 폭이 줄어든 것일 수 있습니다.",
              "실업률이 낮다≠모두 좋은 일자리다: 시간제·구직 단념 등 정의를 함께 봐야 합니다.",
              "GDP 성장≠소득 증가: 인구와 분배 구조에 따라 다릅니다.",
              "한 분기 성장률≠추세: 분기 변동이 큰 항목을 확인해야 합니다."
            ]
          }
        ]
      }
    ],
    faq: [
      {
        q: "성장률이 마이너스면 침체인가요?",
        a: "기술적으로 두 분기 연속 마이너스 성장을 침체로 부르는 경우가 있지만, 공식 판정은 여러 지표와 기간을 함께 봅니다. 한 분기의 수치만으로 단정하지 않습니다."
      },
      {
        q: "물가 상승률이 둔화되면 금리가 내려가나요?",
        a: "물가 상승률 둔화는 금리 인하 논의의 배경이 될 수 있지만, 중앙은행은 성장, 고용, 금융 안정을 함께 봅니다. 인과관계를 단정할 수 없습니다."
      },
      {
        q: "속보치와 확정치는 왜 다른가요?",
        a: "속보치는 일부 자료만으로 계산하고, 이후 추가 자료가 반영되며 수치가 조정됩니다. 정책과 시장은 속보치에 먼저 반응하지만, 최종 판단에는 확정치와 개정 이력을 봅니다."
      }
    ],
    sources: [
      { publisher: "통계청", title: "국가통계포털(KOSIS)", url: "https://kosis.kr" },
      { publisher: "한국은행", title: "국민계정 및 경제통계", url: "https://ecos.bok.or.kr" },
      { publisher: "국제통화기금 (IMF)", title: "World Economic Outlook database", url: "https://www.imf.org" },
      { publisher: "세계은행", title: "World Development Indicators", url: "https://databank.worldbank.org" }
    ],
    related: ["interest-rate-basics", "exchange-rate-basics", "stock-index-basics"],
    image: { src: "/blog/macro-indicators-together.svg", alt: "GDP·물가·고용 지표를 함께 읽는 구도를 나타낸 그림" },
    hashtags: ["#거시경제", "#GDP", "#물가", "#고용", "#경기지표", "#INDEXWORLD"]
  }
];

export const blogPosts: BlogPost[] = withBlogUpgrade202612P2(withBlogUpgrade202612([...basePosts, ...batch2Posts, ...batch3Posts, ...batch4Posts, ...batch5Posts, ...batch6Posts, ...batch7Posts, ...batch8Posts, ...batch9Posts, ...batch10Posts, ...batch11Posts, ...batch12Posts, ...batch13Posts, ...batch14Posts, ...batch15Posts]));

export function blogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function sortedPosts(): BlogPost[] {
  return [...blogPosts].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : a.slug.localeCompare(b.slug)));
}

export function relatedPosts(post: BlogPost): BlogPost[] {
  return post.related.map((slug) => blogPost(slug)).filter((item): item is BlogPost => Boolean(item));
}

export function blogUrl(path: string, withBasePath = "") {
  const clean = path.endsWith("/") ? path : `${path}/`;
  return `${blogOrigin}${withBasePath}${clean}`;
}

export function postPath(slug: string) {
  return `/blog/${slug}/`;
}

/** 세부 디렉토리 20개 — 글 주소는 그대로 두고 허브만 /blog/category/{slug}/로 모은다. */
export {
  INDEX_CATEGORIES,
  emptyIndexCategories,
  indexCategory,
  indexCategoryOfPost,
  indexCategoryPath,
  type IndexCategory,
} from "./blog-categories.ts";

export function postsInCategory(categorySlug: string): BlogPost[] {
  const category = INDEX_CATEGORIES.find((item) => item.slug === categorySlug);
  if (!category) return [];
  const wanted = new Set(category.posts);
  return sortedPosts().filter((post) => wanted.has(post.slug));
}

export function articleJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    inLanguage: "ko-KR",
    datePublished: `${post.publishedAt}T09:00:00+09:00`,
    dateModified: `${post.revisedAt}T09:00:00+09:00`,
    mainEntityOfPage: { "@type": "WebPage", "@id": blogUrl(postPath(post.slug)) },
    author: { "@type": "Organization", name: "INDEX WORLD", url: blogOrigin },
    publisher: {
      "@type": "Organization",
      name: "INDEX WORLD",
      url: blogOrigin,
      logo: { "@type": "ImageObject", url: `${blogOrigin}/icons/apple-touch-icon.png` },
    },
    articleSection: post.category,
    keywords: post.keywords.join(", "),
    timeRequired: `PT${post.readingMinutes}M`,
    isAccessibleForFree: true,
  };
}

export function breadcrumbJsonLd(post?: BlogPost) {
  const items = [
    { name: "INDEX WORLD", item: blogUrl("/") },
    { name: "블로그", item: blogUrl("/blog") },
    ...(post ? [{ name: post.title, item: blogUrl(postPath(post.slug)) }] : []),
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({ "@type": "ListItem", position: index + 1, name: entry.name, item: entry.item })),
  };
}

export function faqJsonLd(post: BlogPost) {
  if (post.faq.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faq.map((entry) => ({
      "@type": "Question",
      name: entry.q,
      acceptedAnswer: { "@type": "Answer", text: entry.a },
    })),
  };
}

export function blogIndexJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "INDEX WORLD 블로그",
    description: blogChrome.lead,
    inLanguage: "ko-KR",
    url: blogUrl("/blog"),
    publisher: { "@type": "Organization", name: "INDEX WORLD", url: blogOrigin },
    blogPost: sortedPosts().map((post) => ({ "@type": "BlogPosting", headline: post.title, url: blogUrl(postPath(post.slug)), datePublished: `${post.publishedAt}T09:00:00+09:00` })),
  };
}
