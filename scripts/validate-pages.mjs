import { readFileSync, existsSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const adsenseScript=/<script[^>]+src="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=ca-pub-6775676862232694"[^>]*><\/script>/g;

function htmlPages(root) {
  return readdirSync(root, { recursive: true })
    .filter(file => typeof file === 'string' && file.endsWith('.html'))
    .sort();
}

for (const prefix of ['', '/preview']) {
 const root = `pages-artifact${prefix}`;
 for (const page of htmlPages(root).filter(page => prefix || !page.startsWith('preview/'))) {
  const html = readFileSync(`${root}/${page}`, 'utf8');
  const adsenseCount=(html.match(adsenseScript)??[]).length;
  assert.equal(adsenseCount,prefix?0:1,`${prefix||'production'}/${page}: AdSense snippet count ${adsenseCount}`);
  assert.ok(html.includes('https://indexworld.app/'));
  if (prefix || page === 'embed/index.html') assert.ok(html.includes('noindex'));
  else assert.ok(html.includes('index, follow'));
  assert.ok(!html.includes('/INDEX_WORLD/'));
  const urls = [...html.matchAll(/(?:src|href)="([^"?#]+)"/g)].map(m => m[1]);
  const assets = urls.filter(u => u.startsWith('/') && (u.includes('/_next/') || /\.(webp|jpg|jpeg|png|ico|svg|webmanifest)$/.test(u)));
  assert.ok(assets.length > 0);
  for (const asset of assets) {
   assert.ok(asset.startsWith(`${prefix}/`), `Wrong asset scope: ${asset}`);
   if (!prefix) assert.ok(!asset.startsWith('/preview/'), `Production uses Preview asset: ${asset}`);
   assert.ok(existsSync(`pages-artifact${asset}`), `Missing asset: ${asset}`);
  }
 }
 for (const page of ['index.html', 'contact/index.html', 'korea/population/index.html', 'korea/unsold-housing/index.html']) {
  assert.ok(existsSync(`${root}/${page}`), `${prefix||'production'}: missing ${page}`);
 }
 const manifest = JSON.parse(readFileSync(`${root}/manifest.webmanifest`, 'utf8'));
 assert.equal(manifest.scope, `${prefix}/`);
 for (const icon of manifest.icons) assert.ok(existsSync(`pages-artifact${icon.src}`));
 const robots=readFileSync(`${root}/robots.txt`, 'utf8');
 if(prefix) assert.ok(robots.includes('Disallow: /')); else {assert.ok(robots.includes('Allow: /'));assert.ok(robots.includes('Sitemap: https://indexworld.app/sitemap.xml'));}
}
const adsTxt = readFileSync('pages-artifact/ads.txt', 'utf8').trim();
assert.equal(adsTxt, 'google.com, pub-6775676862232694, DIRECT, f08c47fec0942fa0');
assert.ok(existsSync('pages-artifact/sitemap.xml'));
assert.equal(readFileSync('pages-artifact/CNAME', 'utf8').trim(), 'indexworld.app');
console.log('Pages artifact PASS: one Production AdSense head snippet per page, zero in Preview, index policy, every HTML page, contact and indicator pages, ads.txt authorized seller, sitemap, assets, canonical host, CNAME');
