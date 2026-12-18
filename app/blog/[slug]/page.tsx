import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogShell } from "@/components/blog-shell";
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
          {post.sections.map((section) => (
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
