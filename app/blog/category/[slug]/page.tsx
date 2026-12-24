import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogShell } from "@/components/blog-shell";
import { BlogCategoryGuide } from "@/components/blog-category-guide";
import "@/app/blog-categories.css";
import {
  blogChrome,
  blogDisclaimer,
  INDEX_CATEGORIES,
  indexCategory,
  indexCategoryPath,
  postPath,
  postsInCategory,
} from "@/lib/content/blog";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const origin = "https://indexworld.app";

export const dynamicParams = false;

export function generateStaticParams() {
  return INDEX_CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = indexCategory(slug);
  if (!category) return {};
  return {
    title: `${category.name} | INDEX WORLD`,
    description: category.description,
    keywords: category.keywords,
    alternates: { canonical: indexCategoryPath(category.slug) },
    openGraph: {
      type: "website",
      url: `${origin}${indexCategoryPath(category.slug)}`,
      title: `${category.name} | INDEX WORLD`,
      description: category.description,
      siteName: "INDEX WORLD",
      locale: "ko_KR",
      images: [{ url: `${origin}/og-image.png`, width: 1200, height: 630, alt: `${category.name} | INDEX WORLD` }],
    },
  };
}

function readableDate(date: string) {
  return date.replaceAll("-", ".");
}

export default async function BlogCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = indexCategory(slug);
  if (!category) notFound();
  const posts = postsInCategory(category.slug);
  if (!posts.length) notFound();

  return (
    <BlogShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${category.name} — INDEX WORLD`,
            description: category.description,
            url: `${origin}${indexCategoryPath(category.slug)}`,
            inLanguage: "ko-KR",
            hasPart: posts.map((post) => ({
              "@type": "Article",
              headline: post.title,
              url: `${origin}${postPath(post.slug)}`,
              datePublished: `${post.publishedAt}T09:00:00+09:00`,
              dateModified: `${post.revisedAt}T09:00:00+09:00`,
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <article className="policy-content shell blog-index">
        <nav className="blog-crumb" aria-label="현재 위치">
          <a href={`${basePath}/blog/`}>블로그</a>
          <span aria-hidden="true">/</span>
          <span>{category.name}</span>
        </nav>
        <p className="policy-eyebrow">{category.group}</p>
        <h1>{category.name}</h1>
        <p className="policy-summary">{category.lead}</p>

        <section>
          {category.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 20)}>{paragraph}</p>
          ))}
        </section>

        <section>
          <h2>{category.name} 글 {posts.length}편</h2>
          <ul className="blog-list">
            {posts.map((post) => (
              <li key={post.slug}>
                <a className="blog-list-thumb" href={`${basePath}${postPath(post.slug)}`} tabIndex={-1} aria-hidden="true">
                  <img src={`${basePath}${post.image.src}`} alt="" width={1200} height={630} loading="lazy" />
                </a>
                <a href={`${basePath}${postPath(post.slug)}`}>{post.title}</a>
                <span className="blog-list-cat">{category.name}</span>
                <p>{post.description}</p>
                <div className="blog-list-meta">
                  <time dateTime={post.revisedAt}>{readableDate(post.revisedAt)}</time>
                  <span>{post.readingMinutes}{blogChrome.minutesLabel}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>다른 주제</h2>
          <nav className="blog-cat-strip" aria-label="다른 주제">
            {INDEX_CATEGORIES.filter((item) => item.slug !== category.slug).map((item) => (
              <a key={item.slug} className="blog-cat-chip" href={`${basePath}${indexCategoryPath(item.slug)}`}>
                {item.name}
              </a>
            ))}
          </nav>
        </section>

        <BlogCategoryGuide category={category} posts={posts} />

        <p className="policy-note">{blogDisclaimer}</p>
      </article>
    </BlogShell>
  );
}
