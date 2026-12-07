import { hasDictionary, type Locale } from "./config";
import en, { type TranslationKey } from "./dictionaries/en";

type DictionaryOverrides = Partial<Record<TranslationKey, string>>;
export type Dictionary = Record<TranslationKey, string>;

/**
 * 13개 언어의 번역 사전. 나머지 57개 언어는 선택기에서 고를 수 있고, 본문은
 * 영어 사전으로 폴백한다(빈 객체를 돌려주면 아래 merge가 영어를 그대로 쓴다).
 */
const loaders: Partial<Record<Locale, () => Promise<{ default: DictionaryOverrides }>>> = {
  en: async () => ({ default: {} }),
  ko: () => import("./dictionaries/ko"),
  ja: () => import("./dictionaries/ja"),
  es: () => import("./dictionaries/es"),
  pt: () => import("./dictionaries/pt"),
  de: () => import("./dictionaries/de"),
  fr: () => import("./dictionaries/fr"),
  "zh-CN": () => import("./dictionaries/zh-CN"),
  "zh-TW": () => import("./dictionaries/zh-TW"),
  hi: () => import("./dictionaries/hi"),
  id: () => import("./dictionaries/id"),
  it: () => import("./dictionaries/it"),
  vi: () => import("./dictionaries/vi"),
};

export async function loadDictionary(locale: Locale): Promise<Dictionary> {
  if (!hasDictionary(locale)) return { ...en };
  const loader = loaders[locale];
  if (!loader) return { ...en };
  const localized = await loader();
  return { ...en, ...localized.default };
}

export const englishDictionary: Dictionary = en;
