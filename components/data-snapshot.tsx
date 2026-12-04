"use client";

import { useLocale } from "@/components/locale-provider";
import { connectedIndicatorSeries, indicatorRegistry } from "@/lib/data/catalog";

import { liveSprintIds, indicatorContentId } from "@/lib/data/indicator-tools";
import { validatePublication } from "@/lib/data/publication";
import { explainers } from "@/lib/content/explainers";
import { displayUnit } from "@/lib/units";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const connectedIds = ["population_total","population_change_annual","population_change_rate_annual"];
const snapshotIds = [...connectedIds, ...liveSprintIds];

export function DataSnapshot() {
  const { locale, format, t } = useLocale();
  return <section className="snapshot-section" id="data-snapshot" aria-labelledby="snapshot-heading"><div className="shell">
    <div className="snapshot-heading"><div><p>DATA SNAPSHOT · VERIFIED ONLY</p><h2 id="snapshot-heading">{locale==="ko"?"지금 연결된 데이터":"Data connected now"}</h2></div><p>{locale==="ko"?"숫자는 원자료와 대조한 검증 완료 데이터만 표시합니다. 모든 카드에서 원출처·기준시점·라이선스를 확인할 수 있습니다.":"Numbers appear only after verification against the original source. Every card links to its source, reference period and licence."}</p></div>
    <div className="snapshot-grid">
      {snapshotIds.map((id,index)=>{const indicator=indicatorRegistry.find(item=>item.id===id)!;const series=connectedIndicatorSeries(id);validatePublication(series);const point=series.at(-1)!;const values=series.slice(-8);const min=Math.min(...values.map(item=>item.value));const max=Math.max(...values.map(item=>item.value));const points=values.map((item,i)=>`${i/(values.length-1)*100},${36-(item.value-min)/Math.max(max-min,1)*30}`).join(" ");const guide=explainers.find(item=>item.indicatorId===id);return <a href={guide?`${basePath}/korea/${guide.slug}/`:liveSprintIds.includes(id)?`?content=${indicatorContentId(id)}&region=kr&period=${point.reference_period}#${indicatorContentId(id)}`:id==="population_total"?"#population-kpi":"#population-timeseries"} className={`snapshot-card verified snapshot-${index}`} key={id}><span>VERIFIED · {point.reference_period}</span><strong>{format.number(point.value,{maximumFractionDigits:point.unit==="person"?0:2,signDisplay:index===1||index===2?"always":"auto"})}<small>{point.unit==="person"?` ${t("data.people")}`:point.unit==="percent"?"%":` ${locale==="ko"?displayUnit(point.unit):point.unit}`}</small></strong><p>{locale==="ko"?indicator.title.ko:indicator.title.en}</p><svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><polyline points={points} /></svg><small>{point.source_org} ↗</small></a>})}
    </div>
  </div></section>;
}
