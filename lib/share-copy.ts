/**
 * Share copy (2026-12-06 대표님 지시).
 * A bare link gives no reason to tap, so every share carries one quiet sentence about what
 * this page shows and when it helps. Pasted as plain text: no markdown, no exclamation marks,
 * nothing that reads like an advert or a smishing link.
 */
export const SHARE_COPY: Record<string, string> = {
  en: "Economic, population and search indicators side by side, each with its source. Useful when you want to read the trend behind a number rather than the number alone.",
  ko: "경제·인구·검색 지표를 출처와 함께 나란히 비교해 볼 수 있는 곳이에요. 숫자 하나보다 그 뒤의 흐름을 읽고 싶을 때 참고가 됩니다.",
  ja: "経済・人口・検索の指標を出典付きで並べて比べられるサイトです。数字そのものより、その背景の流れを見たいときに役立ちます。",
  es: "Indicadores económicos, de población y de búsqueda comparados lado a lado, con su fuente. Útil cuando quieres leer la tendencia detrás de una cifra.",
  pt: "Indicadores econômicos, de população e de busca lado a lado, com a fonte de cada um. Útil quando você quer ler a tendência por trás do número.",
  de: "Wirtschafts-, Bevölkerungs- und Suchindikatoren nebeneinander, jeweils mit Quelle. Hilfreich, wenn du den Trend hinter einer Zahl lesen willst.",
  fr: "Des indicateurs économiques, démographiques et de recherche côte à côte, chacun avec sa source. Utile pour lire la tendance derrière un chiffre.",
  "zh-CN": "把经济、人口和搜索指标连同出处并排比较的网站。想看懂数字背后的走势时很有用。",
  "zh-TW": "把經濟、人口和搜尋指標連同出處並排比較的網站。想看懂數字背後的走勢時很有用。",
  hi: "आर्थिक, जनसंख्या और खोज संकेतक स्रोत के साथ एक जगह तुलना करने के लिए। किसी आंकड़े के पीछे की प्रवृत्ति समझनी हो तो काम आता है।",
  id: "Indikator ekonomi, populasi, dan pencarian berdampingan lengkap dengan sumbernya. Berguna saat ingin membaca tren di balik angka.",
  it: "Indicatori economici, demografici e di ricerca affiancati, ognuno con la sua fonte. Utile per leggere la tendenza dietro un numero.",
  vi: "Các chỉ số kinh tế, dân số và tìm kiếm được đặt cạnh nhau kèm nguồn. Hữu ích khi muốn đọc xu hướng phía sau một con số.",
};

export function shareTextFor(locale: string): string {
  return SHARE_COPY[locale] ?? SHARE_COPY["en"] ?? "";
}

/** Text body followed by the address on its own line. */
export function buildShareText(locale: string, url: string): string {
  return `${shareTextFor(locale)}\n${url}`;
}
