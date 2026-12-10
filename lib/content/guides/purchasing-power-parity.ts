import type { BlogPost } from "../blog.ts";

export const purchasingPowerParity: BlogPost = {
  slug: "purchasing-power-parity",
  title: "구매력평가(PPP)란 무엇인가: 환율과 물가를 함께 보는 방법",
  description:
    "같은 물건이 나라마다 다른 가격에 팔리는 이유, PPP 환율이 시장 환율과 다른 이유를 설명합니다. 국제 비교에서 PPP를 쓰는 경우와 쓰지 말아야 하는 경우도 정리했습니다.",
  category: "환율",
  publishedAt: "2026-12-06",
  revisedAt: "2026-12-06",
  readingMinutes: 9,
  keywords: ["구매력평가", "PPP 환율", "빅맥지수", "실질환율", "국제 비교", "물가 수준"],
  summary: [
    "구매력평가(PPP)는 같은 묶음의 물건을 각 나라에서 사는 데 드는 비용을 비교해 만든 환율입니다.",
    "시장 환율은 자본 이동과 기대에 따라 움직이지만, PPP 환율은 물가 수준 차이를 반영합니다.",
    "1인당 소득을 국제 비교할 때 PPP를 쓰면 물가가 낮은 나라의 생활 수준이 더 잘 드러납니다.",
    "PPP는 무역 장벽, 서비스 가격, 품질 차이를 반영하지 못하므로 보조 지표로 봐야 합니다."
  ],
  sections: [
    {
      id: "idea",
      heading: "하나의 가격 법칙이라는 생각",
      blocks: [
          {
            type: "image",
            src: "/blog/purchasing-power-parity-photo-1.webp",
            alt: "구매력평가는 같은 물건을 각 나라 돈으로 얼마에 살 수 있는지 비교합니다.",
            caption: "구매력평가는 같은 물건을 각 나라 돈으로 얼마에 살 수 있는지 비교합니다.",
            credit: "사진: Marina Zasorina / Pexels"
          },
        {
          type: "p",
          text: "PPP의 출발점은 ‘같은 물건은 어디서나 같은 가격이어야 한다’는 생각입니다. 무역이 자유롭고 운송비가 없다면, 값이 싼 나라에서 사서 비싼 나라에 팔려는 움직임이 생기고 가격이 맞춰진다는 논리입니다."
        },
        {
          type: "p",
          text: "현실에서는 그렇게 되지 않습니다. 운송비, 관세, 유통 구조, 세금, 브랜드 가격이 다르고, 이발·식사·집세 같은 서비스는 국경을 넘어 팔 수 없습니다. 그래서 PPP는 ‘법칙’이라기보다 비교를 위한 기준으로 씁니다."
        }
      ]
    },
    {
      id: "market-vs-ppp",
      heading: "시장 환율과 PPP 환율",
      blocks: [
        {
          type: "table",
          caption: "두 환율의 차이",
          head: ["구분", "시장 환율", "PPP 환율"],
          rows: [
            ["결정 요인", "외환 수급, 금리, 기대", "물가 수준 비교"],
            ["움직임", "매일 변동", "비교적 완만"],
            ["주 용도", "무역·투자·송금", "국제 소득 비교"],
            ["한계", "자본 이동에 민감", "서비스·품질 차이 미반영"]
          ]
        },
        {
          type: "p",
          text: "시장 환율은 하루에도 크게 움직입니다. 반면 PPP 환율은 물가 조사 결과를 바탕으로 만들어져 상대적으로 천천히 바뀝니다. 두 값이 크게 벌어지면 한쪽이 조정될 것이라고 단정하기는 어렵습니다. 자본 이동, 금리 차이, 정책 개입이 오래 유지될 수 있기 때문입니다."
        }
      ]
    },
    {
      id: "bigmac",
      heading: "빅맥지수는 무엇을 보여 주나",
      blocks: [
          {
            type: "image",
            src: "/blog/purchasing-power-parity-photo-2.webp",
            alt: "지구본과 지도는 나라별 물가 수준을 비교하는 작업의 출발점입니다.",
            caption: "지구본과 지도는 나라별 물가 수준을 비교하는 작업의 출발점입니다.",
            credit: "사진: Suzyhazelwood / Pexels"
          },
        {
          type: "p",
          text: "빅맥지수는 같은 버거의 가격을 여러 나라에서 비교해 PPP와 시장 환율의 차이를 보여 주는 대표적인 예입니다. 계산이 단순해 직관적이지만, 버거 가격에는 임대료, 인건비, 세금, 브랜드 전략이 섞여 있습니다. 하나의 상품으로 한 나라의 물가 전체를 대표할 수는 없습니다."
        },
        {
          type: "p",
          text: "그래도 유용한 이유는 ‘생활에서 체감하는 교환비’를 보여 주기 때문입니다. 환율 숫자만 보면 감이 오지 않는 경우에도, 같은 물건을 몇 개 살 수 있는지로 비교하면 차이가 눈에 들어옵니다."
        }
      ]
    },
    {
      id: "income-compare",
      heading: "소득 비교에서 PPP를 쓰는 이유",
      blocks: [
        {
          type: "p",
          text: "1인당 소득을 시장 환율로 환산하면 물가가 낮은 나라의 소득이 과소평가됩니다. 같은 돈으로 더 많은 물건을 살 수 있기 때문입니다. PPP로 환산하면 실제 구매 가능한 양에 가까워집니다."
        },
        {
          type: "checklist",
          title: "PPP 비교 시 확인할 것",
          items: [
            "어떤 물가 묶음을 썼는지 확인했다.",
            "시장 환율 기준인지 PPP 기준인지 표시를 봤다.",
            "1인당인지 가구 기준인지 확인했다.",
            "비교 연도와 기준 연도를 맞췄다.",
            "도시와 농촌의 차이는 반영되지 않는다는 점을 안다."
          ]
        }
      ]
    },
    {
      id: "limits",
      heading: "PPP가 놓치는 것",
      blocks: [
          {
            type: "image",
            src: "/blog/purchasing-power-parity-photo-3.webp",
            alt: "환율만으로 소득을 비교하면 물가 차이를 놓칩니다. PPP는 그 차이를 반영합니다.",
            caption: "환율만으로 소득을 비교하면 물가 차이를 놓칩니다. PPP는 그 차이를 반영합니다.",
            credit: "사진: Marina Zasorina / Pexels"
          },
        {
          type: "p",
          text: "공공 서비스의 질, 안전, 환경, 여가 시간은 가격에 잘 드러나지 않습니다. 의료비가 낮은 나라도 대기 시간이 길 수 있고, 집세가 낮은 도시도 교통비가 높을 수 있습니다. PPP는 ‘가격’을 비교하는 도구이지 ‘삶의 질’을 재는 도구가 아닙니다."
        },
        {
          type: "note",
          title: "정리",
          text: "PPP는 물가 수준을 반영한 비교 기준입니다. 시장 환율과 함께 보면 ‘얼마를 버는가’와 ‘얼마의 구매력을 갖는가’를 나눠서 볼 수 있습니다."
        }
      ]
    }
  ],
  faq: [
    {
      q: "PPP 환율이 시장 환율과 같아지나요?",
      a: "장기적으로 가까워지는 경향은 있지만 항상 같아지지는 않습니다. 운송비, 무역 장벽, 자본 이동, 정책 개입 때문에 차이가 오래 유지될 수 있습니다."
    },
    {
      q: "빅맥지수로 환율을 예측할 수 있나요?",
      a: "예측 도구로 쓰기에는 한계가 큽니다. 단일 상품 가격은 임대료와 인건비 등 여러 요인의 영향을 받습니다. 비교를 이해하는 예시로 보는 것이 적절합니다."
    },
    {
      q: "PPP로 비교하면 한국의 소득이 더 높아 보이는 이유는 무엇인가요?",
      a: "물가 수준이 상대적으로 낮으면 같은 소득으로 더 많은 것을 살 수 있어 PPP 기준 소득이 시장 환율 기준보다 높게 나타납니다. 다만 수입품 비중이 큰 소비는 체감이 다를 수 있습니다."
    },
    {
      q: "실질환율과 PPP는 같은 말인가요?",
      a: "관련은 있지만 같지 않습니다. 실질환율은 물가 수준을 반영해 조정한 환율로, 경쟁력 비교에 쓰입니다. PPP는 그중 하나의 기준입니다."
    }
  ],
  sources: [
    { publisher: "OECD", title: "Purchasing power parities", url: "https://www.oecd.org/sdd/prices-ppp/" },
    { publisher: "World Bank", title: "PPP conversion factors", url: "https://databank.worldbank.org" },
    { publisher: "한국은행", title: "환율과 물가의 관계", url: "https://www.bok.or.kr" }
  ],
  related: ["exchange-rate-basics", "gdp-vs-gni", "cpi-basket-weights"],
  image: { src: "/blog/purchasing-power-parity.svg", alt: "같은 물건의 나라별 가격을 비교해 PPP 환율을 구하는 개념을 나타낸 그림" },
  hashtags: ["#구매력평가", "#PPP", "#환율", "#빅맥지수", "#국제비교", "#INDEXWORLD"]
};
