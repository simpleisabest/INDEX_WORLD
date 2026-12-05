// INDEX WORLD RADAR — zero-cost, unauthenticated official statistics.
//
// Source: World Bank World Development Indicators (WDI) open API v2.
//   * No API key, no account, no paid tier.
//   * Dataset licence: Creative Commons Attribution 4.0 (verified per run by
//     `collectRadar` against the World Bank Data Catalog page).
//   * Documentation: https://datahelpdesk.worldbank.org/knowledgebase/topics/125589
//
// The radar layer is a SIGNAL layer. It never feeds `lib/data/catalog.ts` or the
// verified publication gate; it stores the official API's latest readings with
// their own reference periods so the site can show how the world is moving.

export const radarCategories = ["economy", "population", "tech", "infrastructure", "energy"] as const;
export type RadarCategory = (typeof radarCategories)[number];

export const radarUnits = [
  "usd",
  "usd_per_person",
  "percent",
  "person",
  "per_100_people",
  "patent",
  "kwh_per_person",
  "passenger",
  "year",
] as const;
export type RadarUnit = (typeof radarUnits)[number];

export type Bilingual = { ko: string; en: string };

export type RadarIndicatorSpec = {
  id: string;
  code: string;
  category: RadarCategory;
  unit: RadarUnit;
  decimals: number;
  title: Bilingual;
  definition: Bilingual;
};

export const radarSource = {
  id: "world_bank_wdi",
  organization: "World Bank — World Development Indicators",
  apiBase: "https://api.worldbank.org/v2",
  datasetUrl: "https://datacatalog.worldbank.org/search/dataset/0037712/world-development-indicators",
  documentationUrl: "https://datahelpdesk.worldbank.org/knowledgebase/topics/125589",
  licence: "CC BY 4.0",
  licenceName: "Creative Commons Attribution 4.0",
  licenceUrl: "https://creativecommons.org/licenses/by/4.0/",
  attribution: "World Bank, World Development Indicators (CC BY 4.0)",
  cadence: { ko: "연간 · 매일 자동 수집", en: "Annual series · collected daily" },
} as const;

export const radarGeographies = [
  { id: "world", iso3: "WLD", label: { ko: "세계", en: "World" } },
  { id: "korea", iso3: "KOR", label: { ko: "대한민국", en: "Korea, Rep." } },
] as const;

export type RadarGeography = (typeof radarGeographies)[number]["id"];

export const radarIndicatorSpecs: RadarIndicatorSpec[] = [
  {
    id: "gdp_current_usd", code: "NY.GDP.MKTP.CD", category: "economy", unit: "usd", decimals: 0,
    title: { ko: "명목 GDP", en: "GDP (current US$)" },
    definition: { ko: "해당 연도 가격으로 계산한 국내총생산", en: "Gross domestic product at current prices" },
  },
  {
    id: "gdp_per_capita_current_usd", code: "NY.GDP.PCAP.CD", category: "economy", unit: "usd_per_person", decimals: 0,
    title: { ko: "1인당 GDP", en: "GDP per capita (current US$)" },
    definition: { ko: "명목 GDP를 인구로 나눈 값", en: "GDP divided by midyear population" },
  },
  {
    id: "gdp_growth_annual", code: "NY.GDP.MKTP.KD.ZG", category: "economy", unit: "percent", decimals: 1,
    title: { ko: "경제성장률", en: "GDP growth" },
    definition: { ko: "불변가격 기준 GDP의 연간 증가율", en: "Annual growth of constant-price GDP" },
  },
  {
    id: "inflation_cpi_annual", code: "FP.CPI.TOTL.ZG", category: "economy", unit: "percent", decimals: 1,
    title: { ko: "소비자물가 상승률", en: "Consumer price inflation" },
    definition: { ko: "소비자물가지수의 연간 변화율", en: "Annual change in the consumer price index" },
  },
  {
    id: "trade_share_of_gdp", code: "NE.TRD.GNFS.ZS", category: "economy", unit: "percent", decimals: 1,
    title: { ko: "무역 비중", en: "Trade (% of GDP)" },
    definition: { ko: "수출입 합계를 GDP로 나눈 비율", en: "Exports plus imports as a share of GDP" },
  },
  {
    id: "wdi_population_total", code: "SP.POP.TOTL", category: "population", unit: "person", decimals: 0,
    title: { ko: "총인구", en: "Total population" },
    definition: { ko: "연중 인구(모든 거주자)", en: "All residents, midyear estimate" },
  },
  {
    id: "urban_population_share", code: "SP.URB.TOTL.IN.ZS", category: "population", unit: "percent", decimals: 1,
    title: { ko: "도시인구 비율", en: "Urban population share" },
    definition: { ko: "국가 정의에 따른 도시 지역 거주자 비율", en: "People living in urban areas, national definition" },
  },
  {
    id: "life_expectancy_at_birth", code: "SP.DYN.LE00.IN", category: "population", unit: "year", decimals: 1,
    title: { ko: "기대수명", en: "Life expectancy at birth" },
    definition: { ko: "출생 시 기대수명", en: "Life expectancy at birth, all sexes" },
  },
  {
    id: "internet_users_share", code: "IT.NET.USER.ZS", category: "tech", unit: "percent", decimals: 1,
    title: { ko: "인터넷 사용자 비율", en: "Internet users" },
    definition: { ko: "최근 3개월 내 인터넷을 사용한 인구 비율", en: "People who used the internet in the last three months" },
  },
  {
    id: "mobile_subscriptions_per_100", code: "IT.CEL.SETS.P2", category: "tech", unit: "per_100_people", decimals: 1,
    title: { ko: "이동통신 가입", en: "Mobile subscriptions" },
    definition: { ko: "인구 100명당 이동통신 가입 수", en: "Mobile cellular subscriptions per 100 people" },
  },
  {
    id: "fixed_broadband_per_100", code: "IT.NET.BBND.P2", category: "tech", unit: "per_100_people", decimals: 1,
    title: { ko: "유선 초고속 인터넷", en: "Fixed broadband subscriptions" },
    definition: { ko: "인구 100명당 유선 초고속 가입 수", en: "Fixed broadband subscriptions per 100 people" },
  },
  {
    id: "research_spending_share_gdp", code: "GB.XPD.RSDV.GD.ZS", category: "tech", unit: "percent", decimals: 2,
    title: { ko: "R&D 지출", en: "Research and development expenditure" },
    definition: { ko: "GDP 대비 연구개발 지출" , en: "R&D expenditure as a share of GDP" },
  },
  {
    id: "patent_applications_residents", code: "IP.PAT.RESD", category: "tech", unit: "patent", decimals: 0,
    title: { ko: "내국인 특허 출원", en: "Patent applications, residents" },
    definition: { ko: "자국 거주자의 특허 출원 건수", en: "Patent applications filed by residents" },
  },
  {
    id: "high_tech_exports_share", code: "TX.VAL.TECH.MF.ZS", category: "tech", unit: "percent", decimals: 1,
    title: { ko: "첨단기술 수출 비중", en: "High-technology exports" },
    definition: { ko: "제조업 수출 중 첨단기술 제품 비율", en: "High-technology products as a share of manufactured exports" },
  },
  {
    id: "electricity_access_share", code: "EG.ELC.ACCS.ZS", category: "infrastructure", unit: "percent", decimals: 1,
    title: { ko: "전력 접근률", en: "Access to electricity" },
    definition: { ko: "전력을 이용할 수 있는 인구 비율", en: "Share of the population with electricity access" },
  },
  {
    id: "electricity_use_per_capita", code: "EG.USE.ELEC.KH.PC", category: "infrastructure", unit: "kwh_per_person", decimals: 0,
    title: { ko: "1인당 전력 소비", en: "Electricity use per capita" },
    definition: { ko: "1인당 연간 전력 소비량", en: "Annual electricity consumption per person" },
  },
  {
    id: "air_transport_passengers", code: "IS.AIR.PSGR", category: "infrastructure", unit: "passenger", decimals: 0,
    title: { ko: "항공 여객", en: "Air transport passengers" },
    definition: { ko: "국내선·국제선 항공 여객 수", en: "Passengers carried by domestic and international flights" },
  },
  {
    id: "renewable_energy_share", code: "EG.FEC.RNEW.ZS", category: "energy", unit: "percent", decimals: 1,
    title: { ko: "재생에너지 비중", en: "Renewable energy share" },
    definition: { ko: "최종 에너지 소비 중 재생에너지 비율", en: "Renewable energy as a share of final energy consumption" },
  },
];

export function radarEntryId(spec: RadarIndicatorSpec, geography: RadarGeography) {
  return `${geography}_${spec.id}`;
}

export function radarUnitLabels(unit: RadarUnit): Bilingual {
  switch (unit) {
    case "usd": return { ko: "달러", en: "USD" };
    case "usd_per_person": return { ko: "달러/명", en: "USD/person" };
    case "percent": return { ko: "%", en: "%" };
    case "person": return { ko: "명", en: "people" };
    case "per_100_people": return { ko: "건/100명", en: "per 100 people" };
    case "patent": return { ko: "건", en: "applications" };
    case "kwh_per_person": return { ko: "kWh/명", en: "kWh/person" };
    case "passenger": return { ko: "명", en: "passengers" };
    case "year": return { ko: "세", en: "years" };
  }
}
