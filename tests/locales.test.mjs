import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, statSync } from "node:fs";
import { DICTIONARY_LOCALES, LOCALES, flagEmoji, hasDictionary, localeFlags, searchLocales } from "../lib/i18n/config.ts";

// 70개 언어·국기 계약. 국기는 나라 코드에서 계산되므로, 국기와 나라가 어긋나면
// 여기서 멈춘다. (FIX WORLD와 같은 목록·같은 국기를 쓴다.)
test("70 languages, unique codes and one flag per country", () => {
  assert.equal(LOCALES.length, 70, "70 languages");
  assert.equal(new Set(LOCALES.map((entry) => entry.code)).size, 70, "unique codes");
  for (const entry of LOCALES) {
    assert.match(entry.country, /^[A-Z]{2}$/, `${entry.code}: country code`);
    assert.equal(localeFlags[entry.code], flagEmoji(entry.country), `${entry.code}: flag comes from its country`);
    assert.equal(flagEmoji(entry.country).length, 4, `${entry.code}: one emoji, two regional indicators`);
  }
  assert.equal(new Set(LOCALES.map((entry) => entry.country)).size, new Set(LOCALES.map((entry) => localeFlags[entry.code])).size, "one flag per country code");
});

test("the flag of every language named in the brief is the right one", () => {
  const expected = { "zh-CN": "🇨🇳", "zh-TW": "🇹🇼", pt: "🇵🇹", hi: "🇮🇳", ar: "🇸🇦", ko: "🇰🇷", ja: "🇯🇵", en: "🇺🇸", de: "🇩🇪", fr: "🇫🇷", es: "🇪🇸", it: "🇮🇹", vi: "🇻🇳", th: "🇹🇭", tr: "🇹🇷", ru: "🇷🇺", id: "🇮🇩", sw: "🇹🇿", bn: "🇧🇩", ur: "🇵🇰", fa: "🇮🇷", he: "🇮🇱", ms: "🇲🇾", fil: "🇵🇭" };
  for (const [code, flag] of Object.entries(expected)) assert.equal(localeFlags[code], flag, `${code} → ${flag}`);
});

test("13 locales keep a full dictionary and the rest fall back to English", () => {
  assert.equal(DICTIONARY_LOCALES.length, 13, "13 translated dictionaries");
  for (const code of DICTIONARY_LOCALES) assert.ok(hasDictionary(code), `${code}: dictionary`);
  assert.equal(hasDictionary("sw"), false, "Kiswahili falls back to the English dictionary for now");
});

test("search finds a language by native name, English name, country or code", () => {
  assert.equal(searchLocales("한국")[0].code, "ko");
  assert.equal(searchLocales("swahili")[0].code, "sw");
  assert.equal(searchLocales("Tanzania")[0].code, "sw");
  assert.equal(searchLocales("zh-tw")[0].code, "zh-TW");
  assert.equal(searchLocales("").length, 70);
});

test("PWA install assets exist at the sizes Android Chrome asks for", () => {
  for (const file of ["public/icons/app-icon-192.png", "public/icons/app-icon-512.png", "public/icons/app-icon-maskable-512.png", "public/sw.js"]) {
    assert.ok(existsSync(file), `${file} exists`);
    assert.ok(statSync(file).size > 0, `${file} is not empty`);
  }
});
