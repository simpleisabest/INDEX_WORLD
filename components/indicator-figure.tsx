import type { CatalogObservation } from "@/lib/data/catalog";
import { periodPositions } from "@/lib/data/periods";

const nf = (value: number, digits = 2) => new Intl.NumberFormat("ko-KR", { maximumFractionDigits: digits }).format(value);

export function IndicatorFigure({ points, title, unit }: { points: CatalogObservation[]; title: string; unit: string }) {
  const values = points.map(point => point.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = max - min || 1;
  const positions = periodPositions(points.map(point => point.reference_period));
  const line = points.map((point, index) => `${index ? "L" : "M"}${90 + positions[index] * 780},${24 + (max - point.value) / spread * 240}`).join(" ");
  return <figure className="timeseries-chart indicator-chart">
    <svg viewBox="0 0 900 310" role="img" aria-labelledby="explainer-chart-title">
      <title id="explainer-chart-title">{`${title}, ${points[0].reference_period}–${points.at(-1)!.reference_period}, ${unit}`}</title>
      {[0, .5, 1].map(step => <g key={step}><line x1="90" x2="870" y1={24 + step * 240} y2={24 + step * 240} stroke="currentColor" opacity=".15" /><text x="80" y={28 + step * 240} textAnchor="end" fontSize="13">{nf(max - step * spread)}</text></g>)}
      <path d={line} fill="none" stroke="currentColor" strokeWidth="3" />
      <text x="90" y="300" fontSize="13">{points[0].reference_period}</text>
      <text x="870" y="300" textAnchor="end" fontSize="13">{points.at(-1)!.reference_period}</text>
    </svg>
    <figcaption>{unit} · 세로축 범위: {nf(min)}–{nf(max)} · 출처 값 그대로 표시</figcaption>
  </figure>;
}

export function IndicatorTable({ points, unit }: { points: CatalogObservation[]; unit: string }) {
  return <details className="explainer-table">
    <summary>전체 관측값 표 보기 ({points.length}개)</summary>
    <div className="compare-table-wrap"><table className="compare-table">
      <caption>{unit}</caption>
      <thead><tr><th scope="col">기준시점</th><th scope="col">값</th></tr></thead>
      <tbody>{points.map(point => <tr key={point.reference_period}><th scope="row">{point.reference_period}</th><td>{nf(point.value, 4)}</td></tr>)}</tbody>
    </table></div>
  </details>;
}
