/**
 * 70개 언어 레지스트리 — FIX WORLD와 같은 목록·같은 국기를 쓴다.
 *
 * 규칙(대표님 지시): 국기와 나라 이름은 절대 틀리면 안 된다. 그래서 국기 이모지를
 * 손으로 적지 않고, 언어마다 대표 국가의 ISO 3166-1 alpha-2 코드 하나만 두고
 * 국기를 그 코드에서 계산한다. 국기와 나라가 어긋날 수 없다.
 *
 * 13개 언어(ko·en·ja·es·pt·de·fr·zh-CN·zh-TW·hi·id·it·vi)는 완전 번역 사전을 가지고,
 * 나머지 57개 언어는 선택기에서 고를 수 있고 본문은 영어 사전으로 폴백한다.
 */

export const LOCALES = [
  { code: "en", native: "English", english: "English", country: "US", countryName: "United States", dir: "ltr", tier: 1 },
  { code: "ko", native: "한국어", english: "Korean", country: "KR", countryName: "South Korea", dir: "ltr", tier: 1 },
  { code: "ja", native: "日本語", english: "Japanese", country: "JP", countryName: "Japan", dir: "ltr", tier: 1 },
  { code: "zh-CN", native: "简体中文", english: "Chinese (Simplified)", country: "CN", countryName: "China", dir: "ltr", tier: 1 },
  { code: "zh-TW", native: "繁體中文", english: "Chinese (Traditional)", country: "TW", countryName: "Taiwan", dir: "ltr", tier: 1 },
  { code: "es", native: "Español", english: "Spanish", country: "ES", countryName: "Spain", dir: "ltr", tier: 1 },
  { code: "pt", native: "Português", english: "Portuguese", country: "PT", countryName: "Portugal", dir: "ltr", tier: 1 },
  { code: "de", native: "Deutsch", english: "German", country: "DE", countryName: "Germany", dir: "ltr", tier: 1 },
  { code: "fr", native: "Français", english: "French", country: "FR", countryName: "France", dir: "ltr", tier: 1 },
  { code: "hi", native: "हिन्दी", english: "Hindi", country: "IN", countryName: "India", dir: "ltr", tier: 1 },
  { code: "id", native: "Bahasa Indonesia", english: "Indonesian", country: "ID", countryName: "Indonesia", dir: "ltr", tier: 1 },
  { code: "it", native: "Italiano", english: "Italian", country: "IT", countryName: "Italy", dir: "ltr", tier: 1 },
  { code: "vi", native: "Tiếng Việt", english: "Vietnamese", country: "VN", countryName: "Vietnam", dir: "ltr", tier: 1 },
  { code: "ar", native: "العربية", english: "Arabic", country: "SA", countryName: "Saudi Arabia", dir: "rtl", tier: 2 },
  { code: "ru", native: "Русский", english: "Russian", country: "RU", countryName: "Russia", dir: "ltr", tier: 2 },
  { code: "tr", native: "Türkçe", english: "Turkish", country: "TR", countryName: "Türkiye", dir: "ltr", tier: 2 },
  { code: "th", native: "ไทย", english: "Thai", country: "TH", countryName: "Thailand", dir: "ltr", tier: 2 },
  { code: "nl", native: "Nederlands", english: "Dutch", country: "NL", countryName: "Netherlands", dir: "ltr", tier: 2 },
  { code: "pl", native: "Polski", english: "Polish", country: "PL", countryName: "Poland", dir: "ltr", tier: 2 },
  { code: "uk", native: "Українська", english: "Ukrainian", country: "UA", countryName: "Ukraine", dir: "ltr", tier: 2 },
  { code: "fa", native: "فارسی", english: "Persian", country: "IR", countryName: "Iran", dir: "rtl", tier: 2 },
  { code: "he", native: "עברית", english: "Hebrew", country: "IL", countryName: "Israel", dir: "rtl", tier: 2 },
  { code: "ms", native: "Bahasa Melayu", english: "Malay", country: "MY", countryName: "Malaysia", dir: "ltr", tier: 2 },
  { code: "fil", native: "Filipino", english: "Filipino", country: "PH", countryName: "Philippines", dir: "ltr", tier: 2 },
  { code: "bn", native: "বাংলা", english: "Bangla", country: "BD", countryName: "Bangladesh", dir: "ltr", tier: 2 },
  { code: "sw", native: "Kiswahili", english: "Swahili", country: "TZ", countryName: "Tanzania", dir: "ltr", tier: 2 },
  { code: "ur", native: "اردو", english: "Urdu", country: "PK", countryName: "Pakistan", dir: "rtl", tier: 2 },
  { code: "af", native: "Afrikaans", english: "Afrikaans", country: "ZA", countryName: "South Africa", dir: "ltr", tier: 3 },
  { code: "sq", native: "Shqip", english: "Albanian", country: "AL", countryName: "Albania", dir: "ltr", tier: 3 },
  { code: "am", native: "አማርኛ", english: "Amharic", country: "ET", countryName: "Ethiopia", dir: "ltr", tier: 3 },
  { code: "hy", native: "Հայերեն", english: "Armenian", country: "AM", countryName: "Armenia", dir: "ltr", tier: 3 },
  { code: "az", native: "Azərbaycan dili", english: "Azerbaijani", country: "AZ", countryName: "Azerbaijan", dir: "ltr", tier: 3 },
  { code: "eu", native: "Euskara", english: "Basque", country: "ES", countryName: "Spain", dir: "ltr", tier: 3 },
  { code: "be", native: "Беларуская", english: "Belarusian", country: "BY", countryName: "Belarus", dir: "ltr", tier: 3 },
  { code: "bg", native: "Български", english: "Bulgarian", country: "BG", countryName: "Bulgaria", dir: "ltr", tier: 3 },
  { code: "my", native: "မြန်မာ", english: "Burmese", country: "MM", countryName: "Myanmar", dir: "ltr", tier: 3 },
  { code: "ca", native: "Català", english: "Catalan", country: "AD", countryName: "Andorra", dir: "ltr", tier: 3 },
  { code: "hr", native: "Hrvatski", english: "Croatian", country: "HR", countryName: "Croatia", dir: "ltr", tier: 3 },
  { code: "cs", native: "Čeština", english: "Czech", country: "CZ", countryName: "Czechia", dir: "ltr", tier: 3 },
  { code: "da", native: "Dansk", english: "Danish", country: "DK", countryName: "Denmark", dir: "ltr", tier: 3 },
  { code: "et", native: "Eesti", english: "Estonian", country: "EE", countryName: "Estonia", dir: "ltr", tier: 3 },
  { code: "fi", native: "Suomi", english: "Finnish", country: "FI", countryName: "Finland", dir: "ltr", tier: 3 },
  { code: "gl", native: "Galego", english: "Galician", country: "ES", countryName: "Spain", dir: "ltr", tier: 3 },
  { code: "ka", native: "ქართული", english: "Georgian", country: "GE", countryName: "Georgia", dir: "ltr", tier: 3 },
  { code: "el", native: "Ελληνικά", english: "Greek", country: "GR", countryName: "Greece", dir: "ltr", tier: 3 },
  { code: "gu", native: "ગુજરાતી", english: "Gujarati", country: "IN", countryName: "India", dir: "ltr", tier: 3 },
  { code: "hu", native: "Magyar", english: "Hungarian", country: "HU", countryName: "Hungary", dir: "ltr", tier: 3 },
  { code: "is", native: "Íslenska", english: "Icelandic", country: "IS", countryName: "Iceland", dir: "ltr", tier: 3 },
  { code: "kn", native: "ಕನ್ನಡ", english: "Kannada", country: "IN", countryName: "India", dir: "ltr", tier: 3 },
  { code: "kk", native: "Қазақ тілі", english: "Kazakh", country: "KZ", countryName: "Kazakhstan", dir: "ltr", tier: 3 },
  { code: "km", native: "ខ្មែរ", english: "Khmer", country: "KH", countryName: "Cambodia", dir: "ltr", tier: 3 },
  { code: "ky", native: "Кыргызча", english: "Kyrgyz", country: "KG", countryName: "Kyrgyzstan", dir: "ltr", tier: 3 },
  { code: "lo", native: "ລາວ", english: "Lao", country: "LA", countryName: "Laos", dir: "ltr", tier: 3 },
  { code: "lv", native: "Latviešu", english: "Latvian", country: "LV", countryName: "Latvia", dir: "ltr", tier: 3 },
  { code: "lt", native: "Lietuvių", english: "Lithuanian", country: "LT", countryName: "Lithuania", dir: "ltr", tier: 3 },
  { code: "mk", native: "Македонски", english: "Macedonian", country: "MK", countryName: "North Macedonia", dir: "ltr", tier: 3 },
  { code: "ml", native: "മലയാളം", english: "Malayalam", country: "IN", countryName: "India", dir: "ltr", tier: 3 },
  { code: "mr", native: "मराठी", english: "Marathi", country: "IN", countryName: "India", dir: "ltr", tier: 3 },
  { code: "mn", native: "Монгол", english: "Mongolian", country: "MN", countryName: "Mongolia", dir: "ltr", tier: 3 },
  { code: "ne", native: "नेपाली", english: "Nepali", country: "NP", countryName: "Nepal", dir: "ltr", tier: 3 },
  { code: "no", native: "Norsk", english: "Norwegian", country: "NO", countryName: "Norway", dir: "ltr", tier: 3 },
  { code: "pa", native: "ਪੰਜਾਬੀ", english: "Punjabi", country: "IN", countryName: "India", dir: "ltr", tier: 3 },
  { code: "ro", native: "Română", english: "Romanian", country: "RO", countryName: "Romania", dir: "ltr", tier: 3 },
  { code: "sr", native: "Српски", english: "Serbian", country: "RS", countryName: "Serbia", dir: "ltr", tier: 3 },
  { code: "si", native: "සිංහල", english: "Sinhala", country: "LK", countryName: "Sri Lanka", dir: "ltr", tier: 3 },
  { code: "sk", native: "Slovenčina", english: "Slovak", country: "SK", countryName: "Slovakia", dir: "ltr", tier: 3 },
  { code: "sl", native: "Slovenščina", english: "Slovenian", country: "SI", countryName: "Slovenia", dir: "ltr", tier: 3 },
  { code: "sv", native: "Svenska", english: "Swedish", country: "SE", countryName: "Sweden", dir: "ltr", tier: 3 },
  { code: "ta", native: "தமிழ்", english: "Tamil", country: "IN", countryName: "India", dir: "ltr", tier: 3 },
  { code: "te", native: "తెలుగు", english: "Telugu", country: "IN", countryName: "India", dir: "ltr", tier: 3 },
] as const;

export type LocaleCode = (typeof LOCALES)[number]["code"];
/** 완전 번역 사전을 가진 13개 언어. */
export type Locale = LocaleCode;

export type LocaleEntry = (typeof LOCALES)[number];

/** ISO 3166-1 alpha-2 → 국기 이모지 (두 지역 표시 문자). */
export function flagEmoji(country: string): string {
  if (!/^[A-Z]{2}$/.test(country)) return "";
  return String.fromCodePoint(...[...country].map((letter) => 0x1f1e6 + letter.charCodeAt(0) - 65));
}

export const locales = LOCALES.map((entry) => entry.code) as unknown as readonly Locale[];
export const defaultLocale: Locale = "ko";
export const localeStorageKey = "index-world-locale";

export const localeEntry = (code: string): LocaleEntry | undefined => LOCALES.find((entry) => entry.code === code);
export const localeNames: Record<Locale, string> = Object.fromEntries(LOCALES.map((entry) => [entry.code, entry.native])) as Record<Locale, string>;
export const localeEnglishNames: Record<Locale, string> = Object.fromEntries(LOCALES.map((entry) => [entry.code, entry.english])) as Record<Locale, string>;
export const localeCountries: Record<Locale, string> = Object.fromEntries(LOCALES.map((entry) => [entry.code, entry.countryName])) as Record<Locale, string>;
export const localeFlags: Record<Locale, string> = Object.fromEntries(LOCALES.map((entry) => [entry.code, flagEmoji(entry.country)])) as Record<Locale, string>;
export const localeDirections: Record<Locale, "ltr" | "rtl"> = Object.fromEntries(LOCALES.map((entry) => [entry.code, entry.dir])) as Record<Locale, "ltr" | "rtl">;

export function isLocale(value: string): value is Locale {
  return LOCALES.some((entry) => entry.code === value);
}

/** 완전 번역 사전이 있는 언어인가 (없으면 영어 사전으로 폴백). */
export const DICTIONARY_LOCALES = ["en", "ko", "ja", "es", "pt", "de", "fr", "zh-CN", "zh-TW", "hi", "id", "it", "vi"] as const;
export function hasDictionary(code: string): boolean {
  return (DICTIONARY_LOCALES as readonly string[]).includes(code);
}

const fold = (value: string) => value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();

/** 자국어명·영어명·코드·나라 이름으로 70개 언어를 검색한다. */
export function searchLocales(query: string): readonly LocaleEntry[] {
  const needle = fold(query.trim());
  if (!needle) return LOCALES;
  return LOCALES.filter((entry) => [entry.code, entry.native, entry.english, entry.countryName].some((field) => fold(field).includes(needle)));
}

function normalizeLanguageTag(value: string) {
  return value.trim().replaceAll("_", "-").toLowerCase();
}

/** 브라우저 언어 목록에서 첫 지원 로케일을 고른다(70개 기준). */
export function matchSupportedLocale(preferredLanguages: readonly string[]): Locale {
  for (const language of preferredLanguages) {
    const normalized = normalizeLanguageTag(language);

    const exactLocale = LOCALES.find((entry) => normalizeLanguageTag(entry.code) === normalized);
    if (exactLocale) return exactLocale.code;

    const [baseLanguage, ...subtags] = normalized.split("-");
    if (baseLanguage === "zh") {
      const prefersTraditional = subtags.some((tag) => ["hant", "tw", "hk", "mo"].includes(tag));
      return prefersTraditional ? "zh-TW" : "zh-CN";
    }

    const baseLocale = LOCALES.find((entry) => normalizeLanguageTag(entry.code) === baseLanguage);
    if (baseLocale) return baseLocale.code;
  }

  return "en";
}

export function getFutureLocalePath(locale: Locale, path = "korea/") {
  return `/${locale}/${path.replace(/^\//, "")}`;
}

export function getHreflangFoundation(path = "korea/") {
  return [
    ...LOCALES.map((entry) => ({ hrefLang: entry.code, href: getFutureLocalePath(entry.code, path) })),
    { hrefLang: "x-default", href: getFutureLocalePath("en", path) },
  ];
}
