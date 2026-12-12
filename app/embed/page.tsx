"use client";
import {useEffect,useState} from "react";
import {CompareBlock} from "@/components/compare-block";
import {PopulationTimeSeriesBlock} from "@/components/population-timeseries-block";
import {populationObservations,populationSource} from "@/lib/data/population";
import {validatedEmbedSelection} from "@/lib/embed";
import {originalResultUrl} from "@/lib/share";
import {useLocale} from "@/components/locale-provider";
import {HeaderShareButton} from "@/components/header-share-button";
import {shareTextFor} from "@/lib/share-copy";

export default function EmbedPage(){
 const {t}=useLocale();const [selection,setSelection]=useState<"compare"|"series"|null>(null);const [original,setOriginal]=useState("");
 useEffect(()=>{const id=window.setTimeout(()=>{const url=new URL(window.location.href);const selected=validatedEmbedSelection(url.searchParams,populationObservations.map(p=>p.reference_period));if(populationObservations.every(p=>p.quality_status==="VERIFIED")){setSelection(selected);setOriginal(originalResultUrl(url.toString()).toString());}},0);return()=>clearTimeout(id);},[]);
 return <main className="embed-root"><header className="embed-header shell"><a href={original||`${process.env.NEXT_PUBLIC_BASE_PATH??""}/`} target="_blank" rel="noreferrer">INDEX WORLD ↗</a><HeaderShareButton label="공유" copied="링크를 복사했습니다" failed="복사하지 못했습니다" title="INDEX WORLD" text={shareTextFor("ko")} qr={false}/></header>{selection==="compare"?<CompareBlock/>:selection==="series"?<PopulationTimeSeriesBlock/>:<p className="shell">{t("discovery.embedUnavailable")}</p>}<footer className="shell">INDEX WORLD · <a href={populationSource.source_url} target="_blank" rel="noreferrer">World Bank · {populationSource.source_id}</a> · <a href={original} target="_blank" rel="noreferrer">{t("discovery.original")}</a></footer></main>;
}
