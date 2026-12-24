import type { MetadataRoute } from "next";
import { verifiedDataRecords } from "@/lib/data/verified-records";
import { populationObservations } from "@/lib/data/population";
import { explainers } from "@/lib/content/explainers";
import { blogPosts, INDEX_CATEGORIES, indexCategoryPath, postPath } from "@/lib/content/blog";
import radarLatest from "@/data/radar/latest.json";

export const dynamic = "force-static";

const origin = "https://indexworld.app";
// Editorial pages are revised by hand; data pages follow the retrieval date of
// their verified source record so crawlers see the real freshness of each value.
const editorialRevision = new Date("2026-12-05T00:00:00+09:00");

function retrievedAt(indicatorIds: string[]) {
  const stamps = indicatorIds.map(id => {
    const record = verifiedDataRecords.find(item => item.id === id);
    const raw = record?.ingested_at ?? populationObservations[0].ingested_at;
    const time = Date.parse(raw);
    if (Number.isNaN(time)) throw new Error(`Unparsable retrieval date for ${id}`);
    return time;
  });
  return new Date(Math.max(...stamps));
}

export default function sitemap(): MetadataRoute.Sitemap {
  if ((process.env.NEXT_PUBLIC_BASE_PATH ?? "") === "/preview") return [];
  const latestData = retrievedAt([...verifiedDataRecords.map(record => record.id), "population_total"]);
  const radarGenerated = new Date((radarLatest as { generated_at: string }).generated_at);
  const radarModified = Number.isNaN(radarGenerated.getTime()) ? latestData : radarGenerated;
  return [
    { url: `${origin}/`, lastModified: latestData, changeFrequency: "weekly", priority: 1 },
    {
      url: `${origin}/ko/radar/`,
      lastModified: radarModified,
      changeFrequency: "daily" as const,
      priority: 0.8,
      alternates: { languages: { ko: `${origin}/ko/radar/`, en: `${origin}/en/radar/` } },
    },
    {
      url: `${origin}/en/radar/`,
      lastModified: radarModified,
      changeFrequency: "daily" as const,
      priority: 0.8,
      alternates: { languages: { ko: `${origin}/ko/radar/`, en: `${origin}/en/radar/` } },
    },
    { url: `${origin}/guides/`, lastModified: editorialRevision, changeFrequency: "monthly", priority: 0.8 },
    { url: `${origin}/blog/`, lastModified: editorialRevision, changeFrequency: "monthly", priority: 0.8 },
    ...INDEX_CATEGORIES.map(category => ({
      url: `${origin}${indexCategoryPath(category.slug)}`,
      lastModified: editorialRevision,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    ...blogPosts.map(post => ({
      url: `${origin}${postPath(post.slug)}`,
      lastModified: new Date(`${post.revisedAt}T09:00:00+09:00`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...explainers.map(explainer => ({
      url: `${origin}/korea/${explainer.slug}/`,
      lastModified: retrievedAt([explainer.indicatorId]),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${origin}/about/`, lastModified: editorialRevision, changeFrequency: "monthly", priority: 0.5 },
    { url: `${origin}/methodology/`, lastModified: editorialRevision, changeFrequency: "monthly", priority: 0.6 },
    { url: `${origin}/contact/`, lastModified: editorialRevision, changeFrequency: "monthly", priority: 0.5 },
    { url: `${origin}/privacy/`, lastModified: editorialRevision, changeFrequency: "yearly", priority: 0.3 },
    { url: `${origin}/terms/`, lastModified: editorialRevision, changeFrequency: "yearly", priority: 0.3 },
  ];
}
