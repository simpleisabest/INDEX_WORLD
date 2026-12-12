// INDEX WORLD BOARD — the multi-country comparison table on the home page.
//
// Source: World Bank World Development Indicators (WDI) open API v2.
//   * No key, no account, no paid tier (zero cost).
//   * Dataset licence: Creative Commons Attribution 4.0, re-verified on the
//     dataset page by every collection run (same gate as the radar).
//   * One API call per indicator carries every country at once, so a full
//     refresh costs 8 requests, not 88.
//
// The board is a SIGNAL layer like the radar: it shows the official API's
// latest annual readings with their own reference years, and it never feeds
// `lib/data/catalog.ts`, the verified publication gate or a ranking model that
// claims to be verified data.
//
// Pure functions only — no network, no filesystem — so the collector, the
// tests and the static build all exercise the same contracts.

export type BoardBilingual = { ko: string; en: string };

export type BoardRegion = "asia" | "europe" | "north-america" | "oceania";

export type BoardCountry = {
  id: string;
  iso2: string;
  iso3: string;
  label: BoardBilingual;
  region: BoardRegion;
};

export type BoardUnit = "intl_dollar" | "usd" | "usd_const_2015" | "percent" | "year" | "person";

export type BoardIndicator = {
  id: string;
  code: string;
  label: BoardBilingual;
  short: BoardBilingual;
  definition: BoardBilingual;
  unit: BoardUnit;
  decimals: number;
  // Rank 1 means "best" for the reader: higher income, lower inflation.
  direction: "asc" | "desc";
};

export type BoardObservation = { period: string; value: number };

export type BoardSeries = {
  latest: BoardObservation;
  previous: BoardObservation | null;
  observations: BoardObservation[];
};

export type BoardProvenance = {
  id: string;
  organization: string;
  apiBase: string;
  datasetUrl: string;
  documentationUrl: string;
  licence: string;
  licenceName: string;
  licenceUrl: string;
  attribution: string;
};

export type WorldBoard = {
  schema_version: 1;
  generated_at: string;
  source: BoardProvenance;
  licence_check: { checked_at: string; url: string; evidence_sha256: string };
  source_last_updated: string;
  countries: BoardCountry[];
  indicators: BoardIndicator[];
  readings: Record<string, Record<string, BoardSeries>>;
  counts: { countries: number; indicators: number; readings: number };
};

export const boardSource: BoardProvenance = {
  id: "world_bank_wdi",
  organization: "World Bank — World Development Indicators",
  apiBase: "https://api.worldbank.org/v2",
  datasetUrl: "https://datacatalog.worldbank.org/search/dataset/0037712/world-development-indicators",
  documentationUrl: "https://datahelpdesk.worldbank.org/knowledgebase/topics/125589",
  licence: "CC BY 4.0",
  licenceName: "Creative Commons Attribution 4.0",
  licenceUrl: "https://creativecommons.org/licenses/by/4.0/",
  attribution: "World Bank, World Development Indicators (CC BY 4.0)",
};

// Eleven economies whose annual WDI series are complete enough to compare on
// every board column. The list is fixed: adding a country without its full
// series would silently shrink the table, so validation rejects that.
export const boardCountries: BoardCountry[] = [
  { id: "korea", iso2: "KR", iso3: "KOR", label: { ko: "대한민국", en: "Korea, Rep." }, region: "asia" },
  { id: "japan", iso2: "JP", iso3: "JPN", label: { ko: "일본", en: "Japan" }, region: "asia" },
  { id: "china", iso2: "CN", iso3: "CHN", label: { ko: "중국", en: "China" }, region: "asia" },
  { id: "india", iso2: "IN", iso3: "IND", label: { ko: "인도", en: "India" }, region: "asia" },
  { id: "singapore", iso2: "SG", iso3: "SGP", label: { ko: "싱가포르", en: "Singapore" }, region: "asia" },
  { id: "united-states", iso2: "US", iso3: "USA", label: { ko: "미국", en: "United States" }, region: "north-america" },
  { id: "canada", iso2: "CA", iso3: "CAN", label: { ko: "캐나다", en: "Canada" }, region: "north-america" },
  { id: "germany", iso2: "DE", iso3: "DEU", label: { ko: "독일", en: "Germany" }, region: "europe" },
  { id: "united-kingdom", iso2: "GB", iso3: "GBR", label: { ko: "영국", en: "United Kingdom" }, region: "europe" },
  { id: "france", iso2: "FR", iso3: "FRA", label: { ko: "프랑스", en: "France" }, region: "europe" },
  { id: "australia", iso2: "AU", iso3: "AUS", label: { ko: "호주", en: "Australia" }, region: "oceania" },
];

export const boardIndicators: BoardIndicator[] = [
  {
    id: "gdp_per_capita_ppp", code: "NY.GDP.PCAP.PP.CD", unit: "intl_dollar", decimals: 0, direction: "desc",
    label: { ko: "1인당 GDP (구매력 기준)", en: "GDP per capita (PPP)" },
    short: { ko: "소득(PPP)", en: "Income (PPP)" },
    definition: { ko: "구매력평가 환율로 환산한 1인당 국내총생산. 나라마다 다른 물가를 걷어내고 소득 수준을 비교합니다.", en: "GDP per capita converted at purchasing power parity, so price differences between countries drop out." },
  },
  {
    id: "gdp_per_capita_usd", code: "NY.GDP.PCAP.CD", unit: "usd", decimals: 0, direction: "desc",
    label: { ko: "1인당 GDP (명목·달러)", en: "GDP per capita (current US$)" },
    short: { ko: "소득(달러)", en: "Income (US$)" },
    definition: { ko: "그 해 시장환율로 환산한 1인당 국내총생산. 환율이 바뀌면 실제 생활이 그대로여도 값이 달라집니다.", en: "GDP per capita at the market exchange rate of the year; a currency move changes the number even when daily life does not." },
  },
  {
    id: "household_spending_pc", code: "NE.CON.PRVT.PC.KD", unit: "usd_const_2015", decimals: 0, direction: "desc",
    label: { ko: "1인당 가계소비 (실질)", en: "Household spending per person (real)" },
    short: { ko: "가계소비", en: "Spending" },
    definition: { ko: "가계가 실제로 쓴 돈을 2015년 달러 가치로 환산해 1인당으로 나눈 값. 소득이 아니라 소비의 크기를 비교합니다.", en: "What households actually spent, in constant 2015 dollars per person — a measure of consumption, not income." },
  },
  {
    id: "inflation", code: "FP.CPI.TOTL.ZG", unit: "percent", decimals: 1, direction: "asc",
    label: { ko: "소비자물가 상승률", en: "Consumer price inflation" },
    short: { ko: "물가", en: "Inflation" },
    definition: { ko: "소비자물가지수의 한 해 변화율. 물가 수준 자체가 아니라 오르고 내린 속도입니다.", en: "Annual change in the consumer price index — the speed of price change, not the price level." },
  },
  {
    id: "unemployment", code: "SL.UEM.TOTL.ZS", unit: "percent", decimals: 1, direction: "asc",
    label: { ko: "실업률 (ILO 모형)", en: "Unemployment rate (ILO modelled)" },
    short: { ko: "실업률", en: "Unemployment" },
    definition: { ko: "노동력 가운데 일자리가 없고 구직 중인 사람의 비율. 국제 비교를 위해 ILO가 추정한 값입니다.", en: "Share of the labour force without work and looking for it, modelled by the ILO for cross-country comparison." },
  },
  {
    id: "life_expectancy", code: "SP.DYN.LE00.IN", unit: "year", decimals: 1, direction: "desc",
    label: { ko: "출생시 기대수명", en: "Life expectancy at birth" },
    short: { ko: "기대수명", en: "Life expectancy" },
    definition: { ko: "지금의 연령별 사망률이 유지된다고 가정할 때 태어난 아이가 살 것으로 기대되는 평균 연수.", en: "Average years a newborn would live if today's age-specific death rates held." },
  },
  {
    id: "population", code: "SP.POP.TOTL", unit: "person", decimals: 0, direction: "desc",
    label: { ko: "총인구", en: "Population" },
    short: { ko: "인구", en: "Population" },
    definition: { ko: "연중 기준 총인구. 주민등록인구가 아니라 국제 비교용 추계입니다.", en: "Mid-year total population; an international estimate, not a resident register." },
  },
  {
    id: "urban_share", code: "SP.URB.TOTL.IN.ZS", unit: "percent", decimals: 1, direction: "desc",
    label: { ko: "도시인구 비중", en: "Urban population share" },
    short: { ko: "도시화", en: "Urban" },
    definition: { ko: "전체 인구 가운데 도시 지역에 사는 사람의 비율. 나라마다 '도시'의 정의가 달라 근사치로 읽어야 합니다.", en: "Share of people living in urban areas; each country defines 'urban' differently, so read it as an approximation." },
  },
];

const YEAR = /^\d{4}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

export function boardApiUrl(code: string, iso3s: readonly string[]) {
  // One request per indicator: the API accepts a semicolon-separated country
  // list, and `pages=1` is required by the parser below.
  return `${boardSource.apiBase}/country/${iso3s.join(";")}/indicator/${code}?format=json&per_page=20000&date=1960:2100`;
}

export function boardMetadataUrl(code: string) {
  return `${boardSource.apiBase}/indicator/${code}?format=json`;
}

export function boardSourceUrl(code: string, iso3s: readonly string[]) {
  return `https://data.worldbank.org/indicator/${code}?locations=${iso3s.join("-")}`;
}

/**
 * Splits one multi-country API response into per-country series and applies
 * the same rules as the radar parser: WDI source only, one page, annual
 * periods, no provisional values.
 */
export function parseWorldBankMultiCountry(payload: unknown, options: { code: string; iso3s: readonly string[] }) {
  if (!Array.isArray(payload) || payload.length !== 2) throw new Error("board: unexpected API envelope");
  const header = asRecord(payload[0]);
  const rows = payload[1];
  if (!Array.isArray(rows)) throw new Error("board: unexpected API rows");
  if (Number(header.pages) !== 1) throw new Error("board: paginated response requires per_page review");
  if (String(header.sourceid) !== "2") throw new Error("board: series is not from the WDI source");
  if (Number(header.total) !== rows.length) throw new Error("board: incomplete series");
  const lastUpdated = String(header.lastupdated ?? "");
  if (!ISO_DATE.test(lastUpdated)) throw new Error("board: source last-updated date missing");

  const wanted = new Set(options.iso3s);
  const byCountry = new Map<string, Map<string, number>>();
  for (const raw of rows) {
    const row = asRecord(raw);
    const indicator = asRecord(row.indicator);
    if (String(indicator.id) !== options.code) throw new Error("board: indicator mismatch");
    const iso3 = String(row.countryiso3code);
    if (!wanted.has(iso3)) continue;
    const period = String(row.date);
    if (!YEAR.test(period)) throw new Error("board: non-annual period");
    if (row.value === null || row.value === undefined) continue;
    if (String(row.obs_status ?? "") !== "") continue; // provisional values stay out
    const series = byCountry.get(iso3) ?? new Map<string, number>();
    if (series.has(period)) throw new Error(`board: duplicate period ${iso3} ${period}`);
    const value = Number(row.value);
    if (!Number.isFinite(value)) throw new Error(`board: non-numeric value ${iso3} ${period}`);
    series.set(period, value);
    byCountry.set(iso3, series);
  }

  const result: Record<string, { observations: BoardObservation[]; lastUpdated: string }> = {};
  for (const iso3 of options.iso3s) {
    const series = byCountry.get(iso3);
    if (!series || series.size < 2) throw new Error(`board: series missing for ${iso3} ${options.code}`);
    const observations = [...series.entries()]
      .map(([period, value]) => ({ period, value }))
      .sort((a, b) => Number(a.period) - Number(b.period));
    result[iso3] = { observations, lastUpdated };
  }
  return result;
}

export function buildBoardSeries(observations: BoardObservation[], limit = 20): BoardSeries {
  const kept = observations.slice(-limit);
  const latest = kept.at(-1);
  if (!latest) throw new Error("board: series needs at least one observation");
  return { latest, previous: kept.at(-2) ?? null, observations: kept };
}

export function boardRank(board: WorldBoard, indicatorId: string, iso3: string) {
  const indicator = board.indicators.find((item) => item.id === indicatorId);
  if (!indicator) throw new Error(`board: unknown indicator ${indicatorId}`);
  const peers = board.countries
    .map((country) => ({ iso3: country.iso3, value: board.readings[country.iso3]?.[indicatorId]?.latest.value }))
    .filter((entry): entry is { iso3: string; value: number } => Number.isFinite(entry.value));
  const sign = indicator.direction === "desc" ? -1 : 1;
  peers.sort((a, b) => (a.value - b.value) * sign || a.iso3.localeCompare(b.iso3));
  const index = peers.findIndex((entry) => entry.iso3 === iso3);
  return { rank: index < 0 ? null : index + 1, total: peers.length };
}

const RANGES: Record<string, { min: number; max: number }> = {
  gdp_per_capita_ppp: { min: 100, max: 300000 },
  gdp_per_capita_usd: { min: 100, max: 300000 },
  household_spending_pc: { min: 50, max: 200000 },
  inflation: { min: -60, max: 500 },
  unemployment: { min: 0, max: 80 },
  life_expectancy: { min: 20, max: 100 },
  population: { min: 1000, max: 2_000_000_000 },
  urban_share: { min: 0, max: 100 },
};

export function validateWorldBoard(board: WorldBoard): true {
  if (board.schema_version !== 1) throw new Error("board: unsupported schema version");
  if (!ISO_DATE.test(board.generated_at.slice(0, 10))) throw new Error("board: generated_at missing");
  if (board.source.licence !== "CC BY 4.0") throw new Error("board: licence must be CC BY 4.0");
  if (!/world-development-indicators/.test(board.source.datasetUrl)) throw new Error("board: dataset URL is not WDI");
  if (!board.licence_check?.url || !/^[0-9a-f]{64}$/.test(board.licence_check.evidence_sha256)) {
    throw new Error("board: licence evidence missing");
  }
  if (!ISO_DATE.test(board.source_last_updated)) throw new Error("board: source_last_updated missing");

  for (const country of board.countries) {
    for (const indicator of board.indicators) {
      const series = board.readings[country.iso3]?.[indicator.id];
      if (!series) throw new Error(`board: missing ${country.iso3} ${indicator.id}`);
      if (series.observations.length < 10) throw new Error(`board: short series ${country.iso3} ${indicator.id}`);
      if (series.observations.length > 30) throw new Error(`board: unbounded series ${country.iso3} ${indicator.id}`);
      const previousPeriod = series.observations[0];
      const seen = new Set<string>();
      for (const point of series.observations) {
        if (!YEAR.test(point.period)) throw new Error(`board: bad period ${country.iso3} ${indicator.id}`);
        if (seen.has(point.period)) throw new Error(`board: duplicate period ${country.iso3} ${indicator.id}`);
        seen.add(point.period);
        if (Number(point.period) < Number(previousPeriod.period)) throw new Error(`board: unordered series ${country.iso3} ${indicator.id}`);
        if (!Number.isFinite(point.value)) throw new Error(`board: non-numeric value ${country.iso3} ${indicator.id}`);
        const range = RANGES[indicator.id];
        if (range && (point.value < range.min || point.value > range.max)) {
          throw new Error(`board: implausible value ${country.iso3} ${indicator.id} ${point.value}`);
        }
      }
      const last = series.observations.at(-1);
      if (!last || last.period !== series.latest.period || last.value !== series.latest.value) {
        throw new Error(`board: latest is not the last observation ${country.iso3} ${indicator.id}`);
      }
      if (Number(series.latest.period) < 2018) throw new Error(`board: stale reading ${country.iso3} ${indicator.id}`);
      const secondLast = series.observations.at(-2) ?? null;
      if (series.previous !== null && (!secondLast || secondLast.period !== series.previous.period)) {
        throw new Error(`board: previous is not the second observation ${country.iso3} ${indicator.id}`);
      }
    }
  }

  if (board.counts.countries !== board.countries.length) throw new Error("board: country count mismatch");
  if (board.counts.indicators !== board.indicators.length) throw new Error("board: indicator count mismatch");
  const readings = board.countries.length * board.indicators.length;
  if (board.counts.readings !== readings) throw new Error("board: reading count mismatch");
  return true;
}
