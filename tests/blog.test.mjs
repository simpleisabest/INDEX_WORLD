import test from 'node:test';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import {
  articleJsonLd,
  blogChrome,
  blogDisclaimer,
  blogIndexJsonLd,
  blogPost,
  blogPosts,
  breadcrumbJsonLd,
  faqJsonLd,
  postPath,
  relatedPosts,
  sortedPosts
} from '../lib/content/blog.ts';

test('blog: every guide has a unique slug and the fields the page reads', () => {
  const slugs = blogPosts.map((post) => post.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const post of blogPosts) {
    assert.match(post.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.equal(blogPost(post.slug)?.slug, post.slug);
    assert.equal(postPath(post.slug), `/blog/${post.slug}/`);
    assert.ok(post.title.length > 8, post.slug);
    assert.ok(post.description.length > 50, post.slug);
    assert.ok(post.summary.length >= 3, post.slug);
    assert.ok(post.sections.length >= 5, post.slug);
    assert.ok(post.faq.length >= 3, post.slug);
    assert.ok(post.sources.length >= 2, post.slug);
    assert.equal(new Set(post.sections.map((section) => section.id)).size, post.sections.length, `${post.slug}: duplicate section id`);
    for (const section of post.sections) assert.ok(section.blocks.length > 0, `${post.slug}: empty section`);
  }
});

test('blog: related guides resolve and the index is newest first', () => {
  for (const post of blogPosts) {
    for (const slug of post.related) assert.ok(blogPost(slug), `${post.slug} -> ${slug}`);
    assert.equal(relatedPosts(post).length, post.related.length);
  }
  const sorted = sortedPosts();
  assert.equal(sorted.length, blogPosts.length);
  for (let index = 1; index < sorted.length; index++) assert.ok(sorted[index - 1].publishedAt >= sorted[index].publishedAt);
});

test('blog: Article and BreadcrumbList point at the canonical trailing-slash URL', () => {
  for (const post of blogPosts) {
    const article = articleJsonLd(post);
    assert.equal(article['@type'], 'Article');
    assert.equal(article.inLanguage, 'ko-KR');
    assert.equal(article.mainEntityOfPage['@id'], `https://indexworld.app${postPath(post.slug)}`);
    assert.equal(article.datePublished, `${post.publishedAt}T09:00:00+09:00`);
    assert.equal(article.isAccessibleForFree, true);
    assert.ok(!('offers' in article));
    assert.ok(!('aggregateRating' in article));

    const crumb = breadcrumbJsonLd(post);
    assert.equal(crumb['@type'], 'BreadcrumbList');
    assert.deepEqual(crumb.itemListElement.map((item) => item.position), [1, 2, 3]);
    assert.equal(crumb.itemListElement[2].item, `https://indexworld.app${postPath(post.slug)}`);
  }
  const index = blogIndexJsonLd();
  assert.equal(index['@type'], 'Blog');
  assert.equal(index.blogPost.length, blogPosts.length);
});

test('blog: FAQ markup mirrors the visible questions', () => {
  for (const post of blogPosts) {
    const faq = faqJsonLd(post);
    assert.equal(faq['@type'], 'FAQPage');
    assert.deepEqual(faq.mainEntity.map((item) => item.name), post.faq.map((entry) => entry.q));
  }
});

test('blog: no investment recommendation, forecast or target price in the copy', () => {
  assert.ok(blogDisclaimer.includes('투자 자문이 아닙니다'));
  const text = JSON.stringify(blogPosts);
  for (const banned of ['매수하세요', '매도하세요', '목표가', '수익 보장', '유망 종목', '추천 종목', '지금 사야']) {
    assert.ok(!text.includes(banned), banned);
  }
});

test('blog: chrome links resolve to the existing site sections', () => {
  assert.equal(blogChrome.blogHref, '/blog/');
  assert.equal(blogChrome.guidesHref, '/guides/');
  assert.equal(blogChrome.methodologyHref, '/methodology/');
  for (const item of blogChrome.nav) assert.ok(item.href.startsWith('/') && item.href.endsWith('/'), item.href);
});

test('blog: in-body figures and recommendation cards point at real files', () => {
  for (const post of blogPosts) {
    const blocks = post.sections.flatMap((section) => section.blocks);
    const figures = blocks.filter((block) => block.type === 'image');
    assert.equal(new Set(figures.map((figure) => figure.src)).size, figures.length, `${post.slug}: duplicate figure`);
    for (const figure of figures) {
      assert.match(figure.src, /^\/blog\/[a-z0-9-]+\.(svg|webp|png|jpg)$/, figure.src);
      assert.ok(existsSync(`public${figure.src}`), `${post.slug}: figure missing ${figure.src}`);
      assert.ok(figure.alt.length > 10, `${post.slug}: figure alt`);
      assert.ok(figure.caption.length > 10, `${post.slug}: figure caption`);
    }
    for (const card of post.recommends ?? []) {
      assert.match(card.icon, /^\/family-icons\/[a-z0-9-]+\.png$/, `${post.slug}: ${card.icon}`);
      assert.ok(existsSync(`public${card.icon}`), `${post.slug}: recommend logo missing`);
      assert.ok(existsSync(`public${card.shot}`), `${post.slug}: recommend screen missing ${card.shot}`);
      assert.ok(card.shotAlt.length > 10, `${post.slug}: recommend screen alt`);
      assert.ok(card.points.length > 0, `${post.slug}: recommend points`);
    }
    for (const block of blocks.filter((item) => item.type === 'links')) {
      for (const item of block.items) {
        // 다른 운영자 서비스 안내는 외부 절대 주소를 쓴다(2026-12-10 패밀리 교차 안내).
        if (/^https:\/\/[a-z0-9.-]+(\/|$)/i.test(item.href)) continue;
        // A contact mail is not a page: 2026-12-13 글 묶음이 문의 메일 링크를 쓴다.
        if (/^mailto:[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(item.href)) continue;
        assert.match(item.href, /^\/(blog|korea|guides|methodology)\/[a-z0-9-]+\/$/, item.href);
      }
    }
    assert.ok(!JSON.stringify(post).toLowerCase().includes('ohmyrental'), `${post.slug}: ohmyrental must not appear`);
  }
  const guide = blogPost('nominal-vs-ppp-gdp-guide');
  assert.ok(guide, 'nominal-vs-ppp-gdp-guide');
  const figures = guide.sections.flatMap((section) => section.blocks).filter((block) => block.type === 'image');
  assert.ok(figures.length >= 3 && figures.length <= 5, `${figures.length} figures`);
  assert.equal(guide.recommends.length, 2);
});

test('blog: every guide ships a unique thumbnail and hashtag chips', () => {
  for (const post of blogPosts) {
    // 썸네일은 가벼운 SVG 포스터가 기본이지만, 2026-12-13 글 묶음부터
    // 생성형 래스터 포스터(jpg/webp)도 같은 자리에 쓰인다.
    assert.match(post.image.src, /^\/blog\/[a-z0-9-]+\.(svg|jpg|webp)$/, post.slug);
    assert.ok(post.image.alt.length > 10, `${post.slug}: alt`);
    assert.ok(existsSync(`public${post.image.src}`), `${post.slug}: thumbnail missing`);
    assert.ok(post.hashtags.length >= 5 && post.hashtags.length <= 8, `${post.slug}: hashtags`);
    assert.ok(post.hashtags.every((tag) => tag.startsWith('#')), `${post.slug}: hashtag prefix`);
    const blocks = post.sections.flatMap((section) => section.blocks);
    assert.ok(blocks.some((block) => block.type === 'table'), `${post.slug}: table`);
  }
});
