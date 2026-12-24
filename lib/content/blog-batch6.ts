// Sixth editorial batch (2026-12-13). 성장률과 침체 판단, 소비자물가와 GDP 디플레이터, 청년실업률.
// 작성 원칙은 blog.ts와 같다: 정의와 구조를 설명하고, 전망·목표가·추천은 쓰지 않는다.
// 수치가 발표마다 달라지는 지표는 본문에 고정값으로 적지 않고, 확인 경로만 안내한다.

import type { BlogPost } from "./blog.ts";

export const batch6Posts: BlogPost[] = [
  {
    slug: "negative-growth-not-recession",
    title: "성장률이 마이너스인데 왜 '침체 아니다'라고 할까요?",
    description:
      "같은 분기 성장률도 전기 대비와 전년 동기 대비가 다르게 나오고, '침체'는 한 숫자로 정해지지 않아요. 두 숫자의 차이와 침체를 판단할 때 함께 보는 지표를 정리했어요.",
    category: "성장률",
    publishedAt: "2026-12-13",
    revisedAt: "2026-12-13",
    readingMinutes: 6,
    keywords: ["성장률 마이너스", "기술적 침체", "전기 대비 성장률", "전년 동기 대비", "경기 침체 판단"],
    summary: [
      "성장률은 '무엇과 비교했는지'에 따라 값이 달라져요. 전기 대비는 바로 앞 분기와, 전년 동기 대비는 작년 같은 분기와 비교해요.",
      "'기술적 침체'는 두 분기 연속 전기 대비 마이너스라는 민간의 관습적 표현이에요. 공식 판정 기준이 아니라서, 이것만으로 침체라고 단정하지 않아요.",
      "침체 판단에는 성장률보다 고용·소득·생산·소비가 함께 움직였는지가 중요해요. 그래서 같은 발표를 두고 해석이 갈려요.",
    ],
    sections: [
      {
        id: "two-numbers",
        heading: "같은 분기, 다른 숫자 — 비교 대상이 달라요",
        blocks: [
          { type: "p", text: "성장률 기사를 읽다가 같은 분기를 두고 서로 다른 숫자를 보게 되는 이유는 비교 대상이 다르기 때문이에요. 전기 대비는 바로 앞 분기와, 전년 동기 대비는 1년 전 같은 분기와 비교해요." },
          { type: "table", caption: "두 지표의 성격", head: ["구분", "비교 대상", "잘 보이는 것", "주의점"], rows: [
            ["전기 대비(속보)", "직전 분기", "최근의 방향 전환", "계절·일회성 요인에 흔들림"],
            ["전년 동기 대비", "1년 전 같은 분기", "계절을 걷어낸 흐름", "변화가 늦게 보임"],
          ] },
          { type: "p", text: "전기 대비는 방향을 빨리 보여 주지만 흔들림이 커요. 전년 동기 대비는 안정적이지만 최근의 꺾임을 늦게 알려 줘요. 그래서 두 숫자를 함께 봐요." },
          { type: "image", src: "/blog/growth-rate-reading-photo-1.webp", alt: "분기별 성장률 그래프를 살펴보는 화면", caption: "같은 분기도 비교 기준에 따라 다르게 보여요.", credit: "사진: Pexels" },
        ],
      },
      {
        id: "annualized",
        heading: "연율화하면 숫자가 커 보여요",
        blocks: [
          { type: "p", text: "국가마다 발표 방식이 달라요. 어떤 나라는 전기 대비를 '연율'로 환산해 발표해요. 한 분기의 변화율을 1년치로 늘려 계산하기 때문에, 같은 상황이라도 숫자가 크게 보여요." },
          { type: "p", text: "예를 들어 전기 대비 0.5% 하락은 연율로 환산하면 대략 2% 안팎의 하락처럼 표시될 수 있어요. 계산 방식이 다를 뿐, 실제로 1년 동안 그만큼 줄었다는 뜻은 아니에요." },
          { type: "note", title: "숫자를 비교할 때", text: "다른 나라 성장률을 나란히 놓을 때는 전기 대비인지, 전년 동기 대비인지, 연율인지부터 확인하세요. 기준이 다르면 비교가 성립하지 않아요." },
        ],
      },
      {
        id: "recession-definition",
        heading: "'침체'는 한 숫자로 정해지지 않아요",
        blocks: [
          { type: "p", text: "흔히 말하는 '기술적 침체'는 두 분기 연속 전기 대비 마이너스 성장을 가리키는 민간의 관습적 표현이에요. 법이나 공식 기준으로 정해진 것은 아니에요." },
          { type: "p", text: "그래서 성장률이 마이너스여도 고용이 버티고 소비가 유지되면 '침체로 보기 어렵다'는 해석이 나올 수 있어요. 반대로 성장률이 플러스여도 소득과 고용이 함께 나빠지면 체감은 침체에 가까워요." },
          { type: "table", caption: "함께 보는 지표", head: ["지표", "확인할 점"], rows: [
            ["고용", "실업률·고용률이 함께 움직였는지"],
            ["소득", "실질 임금이 물가를 따라가는지"],
            ["생산", "산업생산·서비스 생산이 줄었는지"],
            ["소비", "소매판매가 유지되는지"],
          ] },
          { type: "image", src: "/blog/growth-rate-reading-photo-2.webp", alt: "경제 지표를 정리한 표와 노트", caption: "성장률 하나보다 여러 지표의 방향이 판단에 중요해요.", credit: "사진: Pexels" },
        ],
      },
      {
        id: "how-to-read",
        heading: "기사를 읽는 순서",
        blocks: [
          { type: "steps", items: [
            "비교 기준을 확인해요 — 전기 대비인지 전년 동기 대비인지.",
            "연율인지 아닌지 확인해요.",
            "속보인지 확정인지 확인해요 — 속보는 나중에 수정될 수 있어요.",
            "다른 지표(고용·소비·생산)가 같은 방향인지 봐요.",
            "해석 문장은 발표 기관이 아니라 기사 작성자의 판단일 수 있다는 점을 기억해요.",
          ] },
          { type: "checklist", title: "읽을 때 확인", items: [
            "숫자 뒤에 '전기 대비'가 붙어 있는가",
            "'연율'이라는 단어가 있는가",
            "속보·잠정·확정 중 무엇인가",
            "같은 기사에서 다른 지표를 함께 언급하는가",
          ] },
          { type: "image", src: "/blog/growth-rate-reading-photo-3.webp", alt: "노트북으로 통계 자료를 확인하는 장면", caption: "발표 원문과 기사 해석을 나눠서 읽으면 판단이 흔들리지 않아요.", credit: "사진: Pexels" },
          { type: "p", text: "이 글은 지표를 읽는 방법을 설명하는 것이지 경기 전망이나 투자 권유가 아니에요. 실제 판단에는 발표 기관의 원문과 여러 지표를 함께 확인하세요." },
          {
            type: "links",
            title: "도움이 필요할 때",
            items: [
              { label: "오토액션 — 매일 검색 유입 글이 자동 발행되는 시스템", href: "https://autoaction.site" },
              { label: "온라인 세일즈맨 365 — 지점·사업자 홈페이지 구조", href: "https://www.bizaito.com/salesman365" },
              { label: "비자이토 스토어 — 업무 도구·전자책", href: "https://www.bizaito.com/store" },
              { label: "당근 모임 ‘AI·ChatGPT·Codex·Claude’", href: "https://www.daangn.com/kr/group/791226/" },
              { label: "문의 메일 support@indexworld.app", href: "mailto:support@indexworld.app" },
            ],
          },
        ],
      },
      {
        id: "one-quarter",
        heading: "한 분기 숫자로 침체를 말할 수 없는 이유",
        blocks: [
          { type: "p", text: "성장률은 한 분기의 변화를 연율로 환산해 발표되는 경우가 많아요. 재고·수출처럼 변동이 큰 항목이 섞이면 같은 경기라도 숫자가 크게 흔들려요." },
          { type: "p", text: "그래서 한 번의 마이너스 성장만으로 침체라고 부르지 않아요. 여러 분기가 이어지는지, 고용과 소비가 함께 약해지는지를 같이 봐요." },
        ],
      },
    ],
    faq: [
      { q: "두 분기 연속 마이너스면 침체인가요?", a: "그렇게 부르는 관습이 있지만 공식 기준은 아니에요. 고용·소득·생산·소비가 함께 나빠졌는지를 보는 것이 일반적이에요." },
      { q: "속보와 확정치는 왜 다른가요?", a: "속보는 일부 자료만으로 먼저 계산하고, 이후 추가 자료가 들어오면 수정돼요. 그래서 속보 숫자가 나중에 바뀌는 경우가 있어요." },
      { q: "연율로 보면 왜 숫자가 커 보이나요?", a: "한 분기의 변화율을 1년치로 환산했기 때문이에요. 실제 1년 동안 그만큼 변했다는 뜻은 아니에요." },
      { q: "성장률이 플러스면 괜찮은 건가요?", a: "그렇게 단정할 수 없어요. 인구와 물가, 소득 분배에 따라 체감은 달라요. 성장률은 여러 지표 중 하나예요." },
    ],
    sources: [
      { publisher: "한국은행", title: "국민소득(분기) 통계", url: "https://ecos.bok.or.kr" },
      { publisher: "OECD", title: "Quarterly GDP data", url: "https://data.oecd.org/gdp/quarterly-gdp.htm" },
    ],
    related: ["growth-rate-reading", "leading-coincident-lagging", "why-markets-move-before-rates"],
    image: { src: "/blog/negative-growth-not-recession.jpg", alt: "성장률 비교 기준과 침체 판단 지표를 정리한 포스터" },
    hashtags: ["#성장률", "#기술적침체", "#GDP", "#경제지표", "#INDEXWORLD"],
  },
  {
    slug: "cpi-vs-gdp-deflator",
    title: "물가가 올랐는데 GDP는 그대로? — 소비자물가와 GDP 디플레이터의 차이",
    description:
      "뉴스의 물가와 GDP 안의 물가는 다른 자로 재요. 무엇을 담는지, 가중치가 언제 바뀌는지가 달라서 같은 분기에도 다른 숫자가 나와요.",
    category: "소비자물가",
    publishedAt: "2026-12-13",
    revisedAt: "2026-12-13",
    readingMinutes: 6,
    keywords: ["소비자물가", "GDP 디플레이터", "물가지수 차이", "실질 GDP", "명목 GDP"],
    summary: [
      "소비자물가는 가계가 사는 고정된 장바구니를 기준으로 재요. 수입품도 들어가고, 투자·수출은 빠져요.",
      "GDP 디플레이터는 국내에서 생산된 모든 것의 가격을 재요. 투자·수출은 들어가고 수입은 빠져요. 가중치도 해마다 바뀌어요.",
      "그래서 소비자물가는 장바구니 체감에 가깝고, 디플레이터는 생산 전체의 가격 흐름에 가까워요. 두 숫자가 다른 건 정상이에요.",
    ],
    sections: [
      {
        id: "basket",
        heading: "소비자물가는 '장바구니'를 잽니다",
        blocks: [
          { type: "p", text: "소비자물가는 가계가 자주 사는 품목을 묶어 만든 장바구니의 가격 변화를 재요. 품목과 가중치는 소비 실태를 반영해 일정 주기로 바뀌어요." },
          { type: "p", text: "장바구니에는 수입 과일, 원유에서 만든 연료처럼 외국에서 온 것도 들어가요. 반대로 기업이 사는 기계나 우리가 외국에 파는 물건은 빠져요." },
          { type: "image", src: "/blog/cpi-basket-weights-photo-1.webp", alt: "장바구니에 담긴 생활용품", caption: "소비자물가는 가계가 실제로 사는 품목을 기준으로 해요.", credit: "사진: Pexels" },
          { type: "table", caption: "무엇을 담는가", head: ["구분", "소비자물가", "GDP 디플레이터"], rows: [
            ["수입 소비재", "포함", "제외"],
            ["수출품", "제외", "포함"],
            ["기업 투자재", "제외", "포함"],
            ["가중치", "주기적으로 개편", "매년 국민소득 구조에 따라 변동"],
          ] },
        ],
      },
      {
        id: "deflator",
        heading: "GDP 디플레이터는 '생산 전체'를 잽니다",
        blocks: [
          { type: "p", text: "GDP 디플레이터는 명목 GDP를 실질 GDP로 나눈 값이에요. 국내에서 생산된 재화와 서비스 전체의 가격이 어떻게 변했는지를 보여 줘요." },
          { type: "p", text: "그래서 수출품 가격이 크게 오르면 디플레이터는 올라가지만, 소비자물가는 별 영향이 없을 수 있어요. 반대로 수입 원자재 가격이 오르면 소비자물가가 먼저 반응해요." },
          { type: "note", title: "실질 GDP는 어떻게 계산하나요", text: "명목 GDP에서 가격 변화를 걷어낸 값이 실질 GDP예요. 그래서 실질 성장률을 볼 때는 어떤 물가 지수를 쓰는지가 중요해요." },
        ],
      },
      {
        id: "why-different",
        heading: "두 숫자가 벌어질 때",
        blocks: [
          { type: "table", caption: "흔한 차이의 원인", head: ["상황", "소비자물가", "디플레이터"], rows: [
            ["수입 원자재 가격 급등", "상승 압력", "상대적으로 작음"],
            ["수출품 가격 상승", "작은 영향", "상승 압력"],
            ["장바구니 구성 변경", "개편 시 반영", "해당 없음"],
          ] },
          { type: "p", text: "그래서 '물가는 올랐는데 GDP는 그대로'라는 기사가 틀린 게 아니에요. 두 지표가 재는 대상이 다를 뿐이에요." },
          { type: "image", src: "/blog/cpi-basket-weights-photo-2.webp", alt: "물가 지표를 비교한 표", caption: "두 지표는 재는 대상이 달라서 같은 분기에도 다르게 움직여요.", credit: "사진: Pexels" },
        ],
      },
      {
        id: "read",
        heading: "내가 볼 때는",
        blocks: [
          { type: "checklist", title: "목적별로 고르기", items: [
            "생활비 체감이 궁금하면 소비자물가(특히 생활물가지수)",
            "기업 원가·수출입 구조가 궁금하면 GDP 디플레이터",
            "실질 임금·실질 소득을 볼 때는 어떤 지수를 썼는지 확인",
            "국제 비교는 같은 기준의 지수인지 확인",
          ] },
          { type: "p", text: "지수는 목적에 따라 골라야 해요. 하나의 숫자로 물가 전체를 설명하려 하면 해석이 어긋나요." },
          { type: "image", src: "/blog/cpi-basket-weights-photo-3.webp", alt: "통계 자료를 비교하는 노트북 화면", caption: "같은 기준의 지수인지 확인하는 것이 첫 단계예요.", credit: "사진: Pexels" },
          { type: "p", text: "이 글은 지표의 정의를 설명하는 것이지 물가 전망이나 투자 판단을 권하는 내용이 아니에요." },
          {
            type: "links",
            title: "도움이 필요할 때",
            items: [
              { label: "오토액션 — 매일 검색 유입 글이 자동 발행되는 시스템", href: "https://autoaction.site" },
              { label: "온라인 세일즈맨 365 — 지점·사업자 홈페이지 구조", href: "https://www.bizaito.com/salesman365" },
              { label: "비자이토 스토어 — 업무 도구·전자책", href: "https://www.bizaito.com/store" },
              { label: "당근 모임 ‘AI·ChatGPT·Codex·Claude’", href: "https://www.daangn.com/kr/group/791226/" },
              { label: "문의 메일 support@indexworld.app", href: "mailto:support@indexworld.app" },
            ],
          },
        ],
      },
      {
        id: "which",
        heading: "두 숫자가 다른 답을 줄 때 어느 쪽을 볼까",
        blocks: [
          { type: "p", text: "장바구니 물가를 알고 싶으면 소비자물가를, 경제 전체의 물가 흐름을 알고 싶으면 GDP 디플레이터를 봐요. 두 지표가 벌어지는 것은 이상한 일이 아니라, 재는 대상이 다르기 때문이에요." },
          { type: "p", text: "기사에서 '물가가 둔화됐다'고 할 때 어떤 지표를 말하는지 확인하면, 왜 체감과 다를 수 있는지 이해하기 쉬워져요." },
        ],
      },
    ],
    faq: [
      { q: "소비자물가가 오르면 GDP도 같이 오르나요?", a: "명목 GDP는 오를 수 있지만 실질 GDP는 가격 변화를 걷어내기 때문에 다를 수 있어요. 두 값의 관계는 생산량 변화에 따라 달라져요." },
      { q: "왜 가중치가 바뀌나요?", a: "사람들이 사는 품목과 비중이 시간이 지나면 달라지기 때문이에요. 장바구니를 오래 고정하면 실제 소비와 어긋나요." },
      { q: "수입품이 소비자물가에 들어가나요?", a: "네. 가계가 사는 수입 소비재는 포함돼요. 반면 GDP 디플레이터는 국내 생산 기준이라 수입은 빠져요." },
      { q: "어느 지수가 더 정확한가요?", a: "우열의 문제가 아니에요. 무엇을 재는지가 다른 두 자이기 때문에, 보려는 목적에 맞는 지수를 골라야 해요." },
    ],
    sources: [
      { publisher: "통계청 국가통계포털", title: "소비자물가지수", url: "https://kosis.kr" },
      { publisher: "한국은행", title: "국민계정(GDP 디플레이터)", url: "https://ecos.bok.or.kr" },
    ],
    related: ["cpi-basket-weights", "gdp-vs-gni", "variance-across-categories"],
    image: { src: "/blog/cpi-vs-gdp-deflator.jpg", alt: "소비자물가와 GDP 디플레이터의 차이를 정리한 포스터" },
    hashtags: ["#소비자물가", "#GDP디플레이터", "#실질GDP", "#물가지수", "#INDEXWORLD"],
  },
  {
    slug: "youth-vs-overall-unemployment",
    title: "청년실업률과 전체 실업률은 왜 따로 움직일까요?",
    description:
      "두 지표는 분모가 달라요. 청년실업률은 청년 경제활동인구를, 전체 실업률은 전체 경제활동인구를 기준으로 계산해요. 그래서 인구 구조와 구직 단념이 숫자를 다르게 만들어요.",
    category: "고용",
    publishedAt: "2026-12-13",
    revisedAt: "2026-12-13",
    readingMinutes: 6,
    keywords: ["청년실업률", "전체 실업률", "경제활동인구", "구직단념", "고용지표"],
    summary: [
      "실업률은 '일할 의사와 능력이 있는 사람(경제활동인구)' 중 일자리가 없는 비율이에요. 청년과 전체는 이 분모가 달라요.",
      "청년층은 인구가 줄고 비경제활동인구가 늘면 실업률이 낮게 보일 수 있어요. 일자리를 구하지 않으면 실업자로 세지 않기 때문이에요.",
      "그래서 실업률 하나보다 고용률·경제활동참가율·구직단념자를 함께 봐야 실제 상황에 가까워져요.",
    ],
    sections: [
      {
        id: "definition",
        heading: "실업률의 분모는 '경제활동인구'예요",
        blocks: [
          { type: "p", text: "실업자는 일할 능력과 의사가 있는데 일자리가 없는 사람이에요. 학생, 육아 중인 사람, 구직을 포기한 사람은 대개 실업자로 세지 않아요." },
          { type: "table", caption: "분모가 다르면 값도 달라져요", head: ["지표", "분모", "보여 주는 것"], rows: [
            ["청년실업률", "청년 경제활동인구", "청년 중 구직 중인 사람의 비율"],
            ["전체 실업률", "전체 경제활동인구", "전체 노동시장의 실업 비율"],
            ["고용률", "생산연령인구", "일하는 사람의 비율"],
            ["경제활동참가율", "생산연령인구", "일하거나 구직 중인 사람의 비율"],
          ] },
          { type: "image", src: "/blog/unemployment-three-rates-photo-1.webp", alt: "고용 지표를 정리한 표", caption: "같은 '실업'도 분모가 다르면 다른 그림을 보여 줘요.", credit: "사진: Pexels" },
        ],
      },
      {
        id: "youth",
        heading: "청년 숫자가 낮아 보이는 이유",
        blocks: [
          { type: "p", text: "청년층은 학교·취업 준비·시험 준비 등으로 경제활동인구에 들어가지 않는 사람이 많아요. 구직을 포기하면 실업자가 아니라 비경제활동인구로 빠져요." },
          { type: "p", text: "그래서 청년실업률이 내려가도 좋아졌다고 단정할 수 없어요. 구직을 포기한 사람이 늘어도 실업률은 내려갈 수 있기 때문이에요." },
          { type: "note", title: "구직단념자", text: "일자리를 찾지 못해 구직을 포기한 사람을 따로 집계해요. 실업률과 함께 보면 청년 노동시장의 실제 상황이 더 잘 보여요." },
        ],
      },
      {
        id: "compare",
        heading: "두 지표를 같이 볼 때",
        blocks: [
          { type: "table", caption: "상황별 해석", head: ["상황", "실업률", "참가율", "해석"], rows: [
            ["구직 포기 증가", "하락 가능", "하락", "좋아졌다고 단정하기 어려움"],
            ["취업자 증가", "하락", "상승 또는 유지", "실질 개선 가능성"],
            ["인구 감소", "변동 작음", "하락", "분모 효과 주의"],
          ] },
          { type: "p", text: "숫자가 움직인 이유가 '사람이 늘어서'인지 '사람이 빠져서'인지 구분하는 것이 핵심이에요." },
          { type: "image", src: "/blog/unemployment-three-rates-photo-2.webp", alt: "노트북으로 고용 통계를 확인하는 장면", caption: "실업률과 참가율을 함께 보면 이유가 보여요.", credit: "사진: Pexels" },
        ],
      },
      {
        id: "how",
        heading: "기사에서 확인할 것",
        blocks: [
          { type: "checklist", title: "확인 순서", items: [
            "실업률인지 고용률인지",
            "청년의 연령 기준(만 15~29세 등)이 무엇인지",
            "경제활동참가율이 함께 움직였는지",
            "구직단념자·쉬었음 인구가 언급되는지",
            "원자료가 통계청 발표인지 인용인지",
          ] },
          { type: "p", text: "같은 발표에서도 어떤 지표를 앞세우느냐에 따라 제목이 달라져요. 원자료의 표를 직접 보는 습관이 가장 정확해요." },
          { type: "image", src: "/blog/unemployment-three-rates-photo-3.webp", alt: "통계 원자료를 확인하는 화면", caption: "원자료의 표를 보면 제목과 다른 그림이 보일 때가 있어요.", credit: "사진: Pexels" },
          { type: "p", text: "이 글은 지표 정의를 설명하는 내용이며, 고용 전망이나 정책 판단을 권하는 것이 아니에요." },
          {
            type: "links",
            title: "도움이 필요할 때",
            items: [
              { label: "오토액션 — 매일 검색 유입 글이 자동 발행되는 시스템", href: "https://autoaction.site" },
              { label: "온라인 세일즈맨 365 — 지점·사업자 홈페이지 구조", href: "https://www.bizaito.com/salesman365" },
              { label: "비자이토 스토어 — 업무 도구·전자책", href: "https://www.bizaito.com/store" },
              { label: "당근 모임 ‘AI·ChatGPT·Codex·Claude’", href: "https://www.daangn.com/kr/group/791226/" },
              { label: "문의 메일 support@indexworld.app", href: "mailto:support@indexworld.app" },
            ],
          },
        ],
      },
      {
        id: "caveat",
        heading: "청년실업률을 읽을 때 주의할 점",
        blocks: [
          { type: "p", text: "청년층은 졸업·입대·구직 준비로 경제활동인구에서 빠지는 사람이 많아요. 그래서 청년실업률은 전체 실업률보다 크게 움직이고, 한 달 숫자만으로 추세를 말하기 어려워요." },
          { type: "list", items: ["분모인 경제활동인구가 줄었는지 확인", "고용률과 함께 보기", "여러 달 흐름으로 보기"] },
        ],
      },
    ],
    faq: [
      { q: "청년실업률이 낮으면 청년 취업이 잘되는 건가요?", a: "그렇게 단정할 수 없어요. 구직을 포기한 사람이 늘면 실업률은 낮아질 수 있어요. 고용률과 참가율을 함께 봐야 해요." },
      { q: "실업률과 고용률은 무엇이 다른가요?", a: "실업률은 경제활동인구 중 실업자 비율이고, 고용률은 생산연령인구 중 취업자 비율이에요. 분모가 달라요." },
      { q: "청년의 연령 기준은 나라마다 다른가요?", a: "네. 국제기구와 국가마다 기준이 달라요. 기사에서 어떤 기준을 썼는지 확인해야 비교가 성립해요." },
      { q: "구직단념자는 실업자에 포함되나요?", a: "대개 포함되지 않아요. 별도 지표로 집계되며, 실업률과 함께 봐야 노동시장 상황을 더 정확히 알 수 있어요." },
    ],
    sources: [
      { publisher: "통계청 국가통계포털", title: "경제활동인구조사", url: "https://kosis.kr" },
      { publisher: "OECD", title: "Unemployment rate data", url: "https://data.oecd.org/unemp/unemployment-rate.htm" },
    ],
    related: ["unemployment-three-rates", "participation-rate-with-unemployment", "real-wage-basics"],
    image: { src: "/blog/youth-vs-overall-unemployment.jpg", alt: "청년실업률과 전체 실업률의 분모 차이를 정리한 포스터" },
    hashtags: ["#청년실업률", "#실업률", "#경제활동인구", "#고용지표", "#INDEXWORLD"],
  },
];
