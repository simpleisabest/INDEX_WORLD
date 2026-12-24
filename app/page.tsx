import { PopularDataBlock, ShareBlock } from "@/components/blocks";
import { KoAeoBlock } from "@/components/ko-aeo-block";
import { IndexHeader } from "@/components/index-header";
import { WorldBoard } from "@/components/world-board";
import { reviewedMolitSeries } from "@/lib/data/verified-molit";
import { SearchBlock } from "@/components/search-block";
import { KPIBlock } from "@/components/kpi-block";
import { AdSlot } from "@/components/ad-slot";
import { PopulationTimeSeriesBlock } from "@/components/population-timeseries-block";
import { CompareBlock } from "@/components/compare-block";

import { ContentAnchor } from "@/components/content-anchor";
import { DiscoveryBlock } from "@/components/discovery-block";
import { QuestionDeck } from "@/components/question-deck";
import { CategoryCatalog } from "@/components/category-catalog";
import { IndicatorExplorer } from "@/components/indicator-explorer";
import { DataSnapshot } from "@/components/data-snapshot";
import { RadarBlock } from "@/components/radar-block";
import { ExplainerIndex } from "@/components/explainer-index";
import { PartnerCta } from "@/components/partner-cta";
import { latestPopulationObservation, populationObservations, populationSource } from "@/lib/data/population";

const structuredData = [
  { "@context":"https://schema.org", "@type":"WebSite", name:"INDEX WORLD", url:"https://indexworld.app/", description:"공식 데이터를 검색하고 비교하고 발견하는 글로벌 데이터 플랫폼", inLanguage:["ko","en","ja","es","pt","de","fr","zh-CN","zh-TW","hi","id","it","vi"] },
  { "@context":"https://schema.org", "@type":"Dataset", name:"Korea total population time series", description:"Annual total population of the Republic of Korea from World Development Indicators.", url:"https://indexworld.app/#population-timeseries", sameAs:populationSource.source_url, creator:{"@type":"Organization",name:populationSource.source_org}, license:populationSource.license_url, temporalCoverage:`${populationObservations[0].reference_period}/${latestPopulationObservation.reference_period}`, spatialCoverage:{"@type":"Place",name:"Korea, Rep."}, variableMeasured:"Total population (SP.POP.TOTL)" },
  { "@context":"https://schema.org", "@type":"Dataset", name:"World Development Indicators radar readings", description:"Latest official annual World Bank WDI readings for the world and the Republic of Korea, collected automatically every day.", url:"https://indexworld.app/#radar", sameAs:"https://datacatalog.worldbank.org/search/dataset/0037712/world-development-indicators", creator:{"@type":"Organization",name:"World Bank"}, license:"https://creativecommons.org/licenses/by/4.0/", spatialCoverage:[{"@type":"Place",name:"World"},{"@type":"Place",name:"Korea, Rep."}], variableMeasured:"Economy, technology, population and infrastructure indicators" },
];

// Korea's unsold housing is a monthly verified series, not a World Bank one:
// the board shows it beside the country matrix but never mixes the two layers.
function housingPanel() {
  const unsold = reviewedMolitSeries("unsold_housing");
  const completed = reviewedMolitSeries("unsold_completed_housing");
  const latest = unsold.at(-1);
  const latestCompleted = completed.at(-1);
  if (!latest || !latestCompleted) throw new Error("home: verified housing series missing");
  const yearAgoPeriod = `${Number(latest.reference_period.slice(0, 4)) - 1}${latest.reference_period.slice(4)}`;
  const yearAgo = unsold.find((point) => point.reference_period === yearAgoPeriod) ?? null;
  return {
    unsold: {
      period: latest.reference_period,
      value: latest.value,
      series: unsold.slice(-13).map((point) => ({ period: point.reference_period, value: point.value })),
      yearAgo: yearAgo && yearAgo.value ? Number((((latest.value - yearAgo.value) / yearAgo.value) * 100).toFixed(1)) : null,
    },
    completed: { period: latestCompleted.reference_period, value: latestCompleted.value, yearAgo: null },
  };
}

export default function Home() {
  const housing = housingPanel();
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}} />
      <ContentAnchor />
      <IndexHeader />
      <WorldBoard housing={housing} />
      <SearchBlock />
      <CategoryCatalog />
      <AdSlot id="A" placement="after-search" format="responsive" />
      <DataSnapshot />
      <RadarBlock />
      <ExplainerIndex />
      <IndicatorExplorer />
      <QuestionDeck />
      <KPIBlock />
      <CompareBlock />
      <PopulationTimeSeriesBlock />
      <AdSlot id="B" placement="after-map" format="responsive" />
      <PopularDataBlock />
      <AdSlot id="C" placement="before-related-data" format="adaptive-banner" />
      <DiscoveryBlock />
      <PartnerCta />
      <ShareBlock />
      <KoAeoBlock />
    </main>
  );
}
