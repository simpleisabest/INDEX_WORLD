import type { BoardIndicator } from "./core.ts";

const COMPACT_UNITS = new Set(["person"]);

/** Formats one board reading for the reader's language and the column's unit. */
export function formatBoardValue(indicator: BoardIndicator, value: number, locale: string) {
  const ko = locale === "ko";
  const digits = indicator.decimals;
  const options: Intl.NumberFormatOptions = COMPACT_UNITS.has(indicator.unit)
    ? { notation: "compact", maximumFractionDigits: 1 }
    : { maximumFractionDigits: digits, minimumFractionDigits: digits > 0 && indicator.unit !== "percent" ? digits : 0 };
  const number = new Intl.NumberFormat(ko ? "ko-KR" : "en-US", options).format(value);
  switch (indicator.unit) {
    case "intl_dollar":
    case "usd":
    case "usd_const_2015":
      return `$${number}`;
    case "percent":
      return `${number}%`;
    case "year":
      return `${number}${ko ? "세" : ""}`;
    default:
      return number;
  }
}

/** +2.4% / −0.8% — the sign always travels with the number. */
export function formatBoardDelta(value: number | null, locale: string, digits = 1) {
  if (value === null || !Number.isFinite(value)) return "—";
  const number = new Intl.NumberFormat(locale === "ko" ? "ko-KR" : "en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
    signDisplay: "exceptZero",
  }).format(value);
  return `${number}%`;
}

/** 8.6% — an unsigned percentage for places where an arrow already shows direction. */
export function formatBoardMagnitude(value: number | null, locale: string, digits = 1) {
  if (value === null || !Number.isFinite(value)) return "—";
  return `${new Intl.NumberFormat(locale === "ko" ? "ko-KR" : "en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(Math.abs(value))}%`;
}

/** Percentage change between two readings, or null when it cannot be computed. */
export function changePercent(latest: number, previous: number | null) {
  if (previous === null || previous === 0 || !Number.isFinite(previous)) return null;
  return (latest - previous) / Math.abs(previous) * 100;
}

export function boardRankLabel(rank: { rank: number | null; total: number }, locale: string) {
  if (rank.rank === null) return "—";
  return locale === "ko" ? `${rank.total}개국 중 ${rank.rank}위` : `#${rank.rank} of ${rank.total}`;
}
