"use client";

/**
 * One sparkline: a pure SVG polyline over the last readings of a series.
 * It carries no meaning on its own, so it is decorative for assistive tech;
 * the value and period beside it are the real information.
 */
export function Spark({ values, className = "", width = 92, height = 26 }: { values: number[]; className?: string; width?: number; height?: number }) {
  if (values.length < 2) return <span className={`ix-spark ix-spark-empty ${className}`} aria-hidden="true" />;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const step = width / (values.length - 1);
  const points = values.map((value, index) => `${(index * step).toFixed(2)},${(height - 2 - ((value - min) / span) * (height - 5)).toFixed(2)}`);
  const line = `M${points.join(" L")}`;
  const area = `${line} L${width},${height} L0,${height} Z`;
  return (
    <svg className={`ix-spark ${className}`} viewBox={`0 0 ${width} ${height}`} width={width} height={height} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="ix-spark-area" d={area} />
      <path className="ix-spark-line" d={line} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
