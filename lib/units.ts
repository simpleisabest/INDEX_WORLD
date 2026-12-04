// Display-only Korean labels for the raw English unit strings preserved in the
// verified data records. The stored unit is never changed.
const koreanLabels: Record<string, string> = {
  person: "명",
  dwelling: "호",
  year: "세",
  percent: "%",
  "index (2026.06=100)": "지수 (2026.06=100)",
  "current USD/person": "달러/명",
  "current international dollar/person": "국제달러/명",
  "kWh/person": "kWh/명",
  household: "가구",
  establishment: "개소",
  business: "개",
};

export function displayUnit(unit: string) {
  return koreanLabels[unit] ?? unit;
}
