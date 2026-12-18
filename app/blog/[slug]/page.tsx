import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { BlogShell } from "@/components/blog-shell";
import { BlogInteractiveDock, type DockNextTool } from "@/components/BlogInteractiveDock";
import { PartnerCtaKo } from "@/components/partner-cta-ko";
import {
  articleJsonLd,
  blogChrome,
  blogDisclaimer,
  blogPost,
  blogPosts,
  breadcrumbJsonLd,
  faqJsonLd,
  postPath,
  relatedPosts,
  type BlogBlock,
} from "@/lib/content/blog";


const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const DOCK_SKIP = /자주 묻는 질문|이어서 읽기|함께 보면|관련 글|목차|마무리|\?$/i;
const DOCK_FALLBACK = [
  "이 글에서 설명한 지표의 정의와 산출 방식을 내 언어로 다시 정리해 봤다",
  "숫자를 볼 때 기준시점과 단위를 먼저 확인했다",
  "발표처가 어디인지 원문 출처를 확인했다",
  "전년·전월 대비 변화를 직접 계산해 봤다",
  "아래 지표 해설에서 다음 개념을 확인했다",
];
const DOCK_NEXT: DockNextTool[] = [
  { href: "/guides/", label: "지표 해설", note: "정의·산출 방식·최신 값을 해설로 확인", badge: "해설" },
  { href: "/methodology/", label: "데이터 방법론", note: "출처·기준시점·품질 상태 공개", badge: "근거" },
  { href: "/", label: "전체 지표 보드", note: "국가별 인구·주거·경제·고용 지표 검색", badge: "지표" },
];
/** 도크 색을 사이트 테마(라이트·다크) 변수에 맞춘다. */
const DOCK_STYLE = {
  "--bid-bg": "var(--card)",
  "--bid-surface": "var(--panel-soft)",
  "--bid-ink": "var(--ink)",
  "--bid-muted": "var(--muted)",
  "--bid-line": "var(--line)",
} as CSSProperties;

type DocSection = { id: string; heading: string; blocks: BlogBlock[] };

/** 글 내용(섹션 제목·짧은 목록)에서 자가진단 5~8문항을 뽑는다(2026-12-19). */
function checklistItems(sections: readonly DocSection[]): string[] {
  const out: string[] = [];
  const add = (raw: string, max = 44) => {
    const t = raw.replace(/^\d+[.)]\s*/, "").replace(/\s+/g, " ").trim().replace(/[.。]+$/, "");
    if (t.length < 4 || t.length > max || DOCK_SKIP.test(t)) return;
    if (out.some((x) => x === t || x.includes(t) || t.includes(x))) return;
    out.push(t);
  };
  for (const s of sections) add(s.heading);
  if (out.length < 5) {
    for (const s of sections) {
      for (const b of s.blocks) {
        if (b.type !== "list" && b.type !== "steps" && b.type !== "checklist") continue;
        for (const item of b.items) if (out.length < 8) add(item, 36);
      }
    }
  }
  for (const f of DOCK_FALLBACK) {
    if (out.length >= 5) break;
    out.push(f);
  }
  return out.slice(0, 8);
}

/** 본문 40% 지점의 섹션 앞에 위젯을 끼워 넣는다. */
function dockInsertIndex(sections: readonly DocSection[]): number {
  const n = sections.length;
  if (n < 2) return n;
  return Math.max(1, Math.min(n - 1, Math.round(n * 0.4)));
}

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | INDEX WORLD`,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: postPath(post.slug) },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: postPath(post.slug),
      siteName: "INDEX WORLD",
      locale: "ko_KR",
      publishedTime: `${post.publishedAt}T09:00:00+09:00`,
      modifiedTime: `${post.revisedAt}T09:00:00+09:00`,
      images: [{ url: "https://indexworld.app/og-image.png", width: 1200, height: 630, alt: post.title }],
    },
  };
}

function readableDate(date: string) {
  return date.replaceAll("-", ".");
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "list":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "note":
      return (
        <div className="blog-note">
          <strong>{block.title}</strong>
          <p>{block.text}</p>
        </div>
      );
    case "checklist":
      return (
        <div className="blog-checklist">
          <strong>{block.title}</strong>
          <ul>
            {block.items.map((item) => (
              <li key={item}>
                <span aria-hidden="true">☑</span> {item}
              </li>
            ))}
          </ul>
        </div>
      );
    case "links":
      return (
        <div className="blog-links">
          <strong>{block.title}</strong>
          <ul>
            {block.items.map((item) => (
              <li key={item.href}>
                <a href={`${basePath}${item.href}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
      );
    case "image":
      return (
        <figure className="blog-figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${basePath}${block.src}`} alt={block.alt} width={1400} height={933} loading="lazy" decoding="async" />
          <figcaption>
            {block.caption}
            {block.credit ? <span className="blog-figure__credit">{block.credit}</span> : null}
          </figcaption>
        </figure>
      );
    case "table":
      return (
        <table>
          <caption>{block.caption}</caption>
          <thead>
            <tr>
              {block.head.map((cell) => (
                <th key={cell} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell, index) => (index === 0 ? <th key={cell} scope="row">{cell}</th> : <td key={`${cell}-${index}`}>{cell}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
      );
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPost(slug);
  if (!post) notFound();
  const related = relatedPosts(post);
  const faq = faqJsonLd(post);
  const dockAt = dockInsertIndex(post.sections);
  const dockItems = checklistItems(post.sections);

  return (
    <BlogShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(post)).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(post)).replace(/</g, "\\u003c") }} />
      {faq ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq).replace(/</g, "\\u003c") }} /> : null}

      <article className="policy-content shell blog-article">
        <p className="policy-eyebrow">{post.category}</p>
        <h1>{post.title}</h1>
        <p className="policy-summary">{post.description}</p>
        <p className="blog-meta">
          <time dateTime={post.publishedAt}>{readableDate(post.publishedAt)}</time>
          <span>
            {post.readingMinutes}
            {blogChrome.minutesLabel}
          </span>
          <span>{blogChrome.updatedLabel} {readableDate(post.revisedAt)}</span>
        </p>

        <figure className="blog-hero-figure">
          <img src={`${basePath}${post.image.src}`} alt={post.image.alt} width={1200} height={630} />
        </figure>

        <section className="blog-summary-block" aria-labelledby="blog-summary-title">
          <h2 id="blog-summary-title">{blogChrome.summaryTitle}</h2>
          <ul>
            {post.summary.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <nav className="blog-toc" aria-labelledby="blog-toc-title">
          <strong id="blog-toc-title">{blogChrome.tocTitle}</strong>
          <ol>
            {post.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.heading}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="blog-body">
          {post.sections.slice(0, dockAt).map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.heading}</h2>
              {section.blocks.map((block, index) => (
                <Block key={`${section.id}:${block.type}:${index}`} block={block} />
              ))}
            </section>
          ))}
        </div>

        <BlogInteractiveDock
          slug={post.slug}
          accent="var(--blue)"
          style={DOCK_STYLE}
          checklist={{
            title: `${post.category} 자가진단 — 이 글 핵심만 체크`,
            items: dockItems,
          }}
          nextTools={DOCK_NEXT}
        />

        <div className="blog-body">
          {post.sections.slice(dockAt).map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.heading}</h2>
              {section.blocks.map((block, index) => (
                <Block key={`${section.id}:${block.type}:${index}`} block={block} />
              ))}
            </section>
          ))}
        </div>

        <section className="blog-faq" aria-labelledby="blog-faq-title">
          <h2 id="blog-faq-title">{blogChrome.faqTitle}</h2>
          {post.faq.map((entry) => (
            <details key={entry.q}>
              <summary>{entry.q}</summary>
              <p>{entry.a}</p>
            </details>
          ))}
        </section>

        <section aria-labelledby="blog-sources-title">
          <h2 id="blog-sources-title">{blogChrome.sourcesTitle}</h2>
          <ul>
            {post.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">
                  {source.publisher} — {source.title}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <ul className="blog-hashtags" aria-label={blogChrome.hashtagsLabel}>
          {post.hashtags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {post.recommends?.length ? (
          <section className="blog-recommend" aria-labelledby="blog-recommend-title">
            <h2 id="blog-recommend-title">{post.recommendHeading}</h2>
            {post.recommendLead ? <p className="blog-recommend__lead">{post.recommendLead}</p> : null}
            <ul className="blog-recommend__list">
              {post.recommends.map((card) => (
                <li key={card.name}>
                  <a className="blog-recommend__card" href={card.href} target="_blank" rel="noopener noreferrer">
                    <figure className="blog-recommend__shot">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`${basePath}${card.shot}`}
                        alt={card.shotAlt}
                        width={1400}
                        height={875}
                        loading="lazy"
                        decoding="async"
                        style={{ objectFit: card.shotFit ?? "cover" }}
                      />
                    </figure>
                    <div className="blog-recommend__text">
                      <p className="blog-recommend__ident">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="blog-recommend__icon" src={`${basePath}${card.icon}`} alt={`${card.name} 로고`} width={28} height={28} loading="lazy" decoding="async" />
                        <strong>{card.name}</strong>
                      </p>
                      <p className="blog-recommend__tagline">{card.tagline}</p>
                      <p className="blog-recommend__body">{card.body}</p>
                      <ul className="blog-recommend__points">
                        {card.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                      <span className="blog-recommend__cta">{card.cta}</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : post.recommend ? (
          <p className="blog-cta">
            <strong>{post.recommend.heading}</strong>
            {post.recommend.body}
            <span>
              <a href={post.recommend.href} target="_blank" rel="noopener noreferrer">
                {post.recommend.name} — {post.recommend.tagline} {post.recommend.cta}
              </a>
            </span>
          </p>
        ) : null}

        <p className="blog-disclaimer">{blogDisclaimer}</p>

        <section className="blog-related" aria-labelledby="blog-related-title">
          <h2 id="blog-related-title">{blogChrome.relatedTitle}</h2>
          <ul>
            {related.map((item) => (
              <li key={item.slug}>
                <a href={`${basePath}${postPath(item.slug)}`}>{item.title}</a>
              </li>
            ))}
          </ul>
          <p className="blog-cta">
            <strong>{blogChrome.ctaTitle}</strong>
            {blogChrome.ctaBody}
            <span>
              <a href={`${basePath}${blogChrome.guidesHref}`}>지표 해설</a>
              <a href={`${basePath}${blogChrome.methodologyHref}`}>데이터 방법론</a>
              <a href={`${basePath}${blogChrome.blogHref}`}>{blogChrome.backToBlog}</a>
            </span>
          </p>
        </section>
        <PartnerCtaKo />
      </article>
    </BlogShell>
  );
}
