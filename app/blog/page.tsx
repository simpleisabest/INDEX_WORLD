import type { Metadata } from "next";
import { BlogShell } from "@/components/blog-shell";
import { blogChrome, blogDisclaimer, blogIndexJsonLd, INDEX_CATEGORIES, indexCategoryOfPost, indexCategoryPath, postPath, postsInCategory, sortedPosts } from "@/lib/content/blog";
import { PartnerCtaKo } from "@/components/partner-cta-ko";
import "@/app/blog-categories.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "블로그 | INDEX WORLD",
  description: blogChrome.lead,
  alternates: { canonical: "/blog/" },
};

function readableDate(date: string) {
  return date.replaceAll("-", ".");
}

export default function BlogIndexPage() {
  const posts = sortedPosts();
  return (
    <BlogShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogIndexJsonLd()).replace(/</g, "\\u003c") }} />
      <article className="policy-content shell blog-index">
        <p className="policy-eyebrow">{blogChrome.eyebrow}</p>
        <h1>{blogChrome.title}</h1>
        <p className="policy-summary">{blogChrome.lead}</p>

        <section>
          <h2>주제별로 찾기</h2>
          <nav className="blog-cat-strip" aria-label="블로그 주제">
            {INDEX_CATEGORIES.map((category) => (
              <a key={category.slug} className="blog-cat-chip" href={`${basePath}${indexCategoryPath(category.slug)}`}>
                {category.name}
                <span>{postsInCategory(category.slug).length}</span>
              </a>
            ))}
          </nav>
        </section>

        <section>
          <h2>전체 글</h2>
          <ul className="blog-list">
            {posts.map((post) => (
              <li key={post.slug}>
                <a className="blog-list-thumb" href={`${basePath}${postPath(post.slug)}`} tabIndex={-1} aria-hidden="true">
                  <img src={`${basePath}${post.image.src}`} alt="" width={1200} height={630} loading="lazy" />
                </a>
                <a href={`${basePath}${postPath(post.slug)}`}>{post.title}</a>
                <span className="blog-list-cat">{indexCategoryOfPost(post.slug)?.name ?? post.category}</span>
                <p>{post.description}</p>
                <div className="blog-list-meta">
                  <time dateTime={post.publishedAt}>{readableDate(post.publishedAt)}</time>
                  <span>
                    {post.readingMinutes}
                    {blogChrome.minutesLabel}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>읽는 순서</h2>
          <p>
            지수는 시장의 결과를, 환율과 금리는 자금의 가격을 보여 줍니다. 성장·물가·고용은 그 결과가 실물에서 어떻게
            나타나는지를 보여 줍니다. 지수 → 환율 → 금리 → 거시 지표 순으로 읽으면 개념이 서로 연결됩니다.
          </p>
          <p>
            각 글은 정의와 구조를 설명하며, 특정 시점의 값을 인용하지 않습니다. 실제 값은 지표 해설과 데이터 페이지에서
            출처·기준시점과 함께 확인하세요.
          </p>
        </section>

        <section>
          <h2>다른 자료</h2>
          <ul>
            <li>
              <a href={`${basePath}${blogChrome.guidesHref}`}>지표 해설</a> — 검증된 지표의 정의, 산출 방식, 최신 값
            </li>
            <li>
              <a href={`${basePath}${blogChrome.methodologyHref}`}>데이터 방법론</a> — 출처, 검증 절차, 라이선스
            </li>
          </ul>
        </section>

        <p className="blog-disclaimer">{blogDisclaimer}</p>
        <p className="policy-updated">{blogChrome.updatedLabel} · {readableDate(posts[0]?.revisedAt ?? "2026-12-06")}</p>
        <PartnerCtaKo />
      </article>
    </BlogShell>
  );
}
