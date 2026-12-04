"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { categoryRegistry, catalogSummary, indicatorRegistry, type CategoryDefinition, type CategoryId } from "@/lib/data/catalog";
import { explainers } from "@/lib/content/explainers";

import { indicatorContentId, liveSprintIds } from "@/lib/data/indicator-tools";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function CategoryVisual({ category }: { category: CategoryDefinition }) {
  const bars = [34 + category.order % 3 * 7, 55 + category.order % 4 * 6, 42 + category.order % 5 * 5, 76 - category.order % 3 * 4];
  return <span className="catalog-visual" aria-hidden="true"><i>{category.icon.slice(0,1).toUpperCase()}</i><span>{bars.map((height,index)=><b key={index} style={{height:`${height}%`}} />)}</span></span>;
}

// Only categories with at least one verified, connected indicator are shown on
// the home page. Research categories stay in the data layer, not in navigation.
const visibleCategories = categoryRegistry.filter(item => catalogSummary(item.id).connected > 0);

export function CategoryCatalog() {
  const { t, locale } = useLocale();
  const [selected, setSelected] = useState<CategoryId>(visibleCategories[0].id);
  const category=visibleCategories.find(item=>item.id===selected) ?? visibleCategories[0];
  const indicators=useMemo(()=>indicatorRegistry.filter(item=>item.categoryId===selected&&item.status==="CONNECTED"),[selected]);
  const copy = <T,>(value:{en:T;ko:T}) => locale === "ko" ? value.ko : value.en;
  const guideFor = (id: string) => explainers.find(item => item.indicatorId === id);
  return <section id="data-catalog" className="catalog-section" aria-labelledby="catalog-heading"><div className="shell">
    <div className="catalog-heading"><div><p>EXPLORE BY CATEGORY · {visibleCategories.length}</p><h2 id="catalog-heading">{t("catalog.heading")}</h2></div><p>{t("catalog.description")}</p></div>
    <div className="catalog-grid" role="group" aria-label={t("catalog.heading")}>{visibleCategories.map((item,position)=>{const summary=catalogSummary(item.id);return <button type="button" key={item.id} className={`catalog-card tone-${item.color}`} aria-pressed={selected===item.id} onClick={()=>setSelected(item.id)}>
      <span className="catalog-card-top"><span>{String(position+1).padStart(2,"0")}</span><CategoryVisual category={item} /></span>
      <strong>{t(item.labelKey)}</strong><p>{copy(item.description)}</p>
      <span className="catalog-examples">{copy(item.examples).slice(0,3).map(example=><small key={example}>{example}</small>)}</span>
      <span className="catalog-card-foot"><small>{locale==="ko"?`검증 지표 ${summary.connected}개`:`${summary.connected} verified`}</small><b aria-hidden="true">→</b></span>
    </button>})}</div>
    <aside className={`catalog-detail tone-${category.color}`} aria-live="polite">
      <div className="catalog-detail-head"><span>{String(visibleCategories.findIndex(item=>item.id===category.id)+1).padStart(2,"0")} · {locale==="ko"?"연결된 지표":"CONNECTED"}</span><div><h3>{t(category.labelKey)}</h3><p>{copy(category.description)}</p></div></div>
      <div className="indicator-list">{indicators.map(item=>{const guide=guideFor(item.id);return <article key={item.id} className="indicator-row status-connected"><div><span>VERIFIED</span><strong>{locale==="ko"?item.title.ko:item.title.en}</strong><small>{item.sourceOrg} · {item.cadence}</small></div><a href={guide?`${basePath}/korea/${guide.slug}/`:liveSprintIds.includes(item.id)?`?content=${indicatorContentId(item.id)}&region=kr#${indicatorContentId(item.id)}`:item.id==="population_total"?"#population-kpi":"#population-timeseries"}>{guide?(locale==="ko"?"해설":"Guide"):t("catalog.open")} ↗</a></article>})}</div>
    </aside>
  </div></section>;
}
