import assert from 'node:assert/strict';
import { readFile, writeFile, access } from 'node:fs/promises';
import { load } from 'cheerio';
import { assertAdminProtection, readAdminConfig } from './admin-protection.mjs';

const date = process.argv[2];
assert.match(date ?? '', /^\d{4}-\d{2}-\d{2}$/);
const live = process.argv.includes('--live');
const deployment = process.argv.find(arg => arg.startsWith('--deployment='))?.slice(13);
if (live) assert.ok(deployment, 'Name the actual deployment being verified.');
const state = JSON.parse(await readFile('docs/daily-articles/publication-state.json', 'utf8'));
const run = state.runs.find(item => item.date === date);
assert.ok(run, 'No prepared batch for date.');
const origin = state.site;
const normalize = value => value.replace(/\s+/g, ' ').trim();
const get = async path => {
  if (!live) return readFile('.cloudflare-site' + path + (path.endsWith('/') ? 'index.html' : ''), 'utf8');
  const response = await fetch(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, path);
  return response.text();
};
const sitemap = await get('/sitemap.xml');
const pages = [], images = new Set(), articleUrls = [];
const languages = run.articles.every(article => article.arabicUrl) ? ['en','es','ar'] : ['en','es'];
for (const article of run.articles) for (const language of languages) {
  const urls = { en: article.englishUrl, es: article.spanishUrl, ar: article.arabicUrl, 'x-default': article.englishUrl };
  const url = urls[language];
  const path = new URL(url).pathname;
  const $ = load(await get(path));
  const local = load(await readFile('.cloudflare-site' + path + 'index.html', 'utf8'));
  assert.equal($('html').attr('lang'), language, path + ' language');
  assert.equal($('link[rel=canonical]').attr('href'), url, path + ' canonical');
  assert.equal($('h1').length, 1, path + ' H1');
  assert.match($('meta[name=robots]').attr('content') ?? '', /^index,follow/, path + ' indexing');
  assert.equal(normalize($('main').text()), normalize(local('main').text()), path + ' current content');
  for (const lang of [...languages, 'x-default']) {
    assert.equal($(`link[hreflang="${lang}"]`).attr('href'), urls[lang], path + ' alternate ' + lang);
  }
  const schemas = $('script[type="application/ld+json"]').toArray().flatMap(el => {
    const json = JSON.parse($(el).text()); return json['@graph'] ?? [json];
  });
  const tech = schemas.find(item => item['@type'] === 'TechArticle');
  assert.equal(tech?.inLanguage, language, path + ' article language');
  if (article.action === 'update') {
    assert.equal(tech?.datePublished?.slice(0, 10) ?? null, article.expectedPublishedAt ?? null, path + ' original publication date');
    assert.equal(tech?.dateModified?.slice(0, 10), date, path + ' revision date');
  } else assert.equal(tech?.datePublished?.slice(0, 10), date, path + ' publication date');
  assert.equal($('form.inquiry-callout-form input[name=guide]').attr('value'), article.slug, path + ' inquiry context');
  assert.ok(sitemap.includes('<loc>' + url + '</loc>'), path + ' sitemap');
  for (const el of $('main a[href]').toArray()) {
    const raw = $(el).attr('href');
    if (!raw || /^(?:mailto:|tel:)/.test(raw)) continue;
    const link = new URL(raw, url);
    if (link.origin !== origin || !link.pathname.endsWith('/')) continue;
    const target = '.cloudflare-site' + link.pathname + 'index.html';
    await access(target);
    if (link.hash && !link.hash.startsWith('#:~:')) {
      const targetPage = load(await readFile(target, 'utf8'));
      assert.ok(targetPage('[id]').toArray().some(node => targetPage(node).attr('id') === decodeURIComponent(link.hash.slice(1))), path + ' fragment ' + raw);
    }
  }
  for (const el of $('main img[src]').toArray()) {
    const src = $(el).attr('src');
    assert.ok($(el).attr('alt')?.trim(), path + ' image description');
    if (src?.startsWith('/')) images.add(src);
  }
  pages.push({ url, title: $('h1').text(), language }); articleUrls.push(url);
}
for (const language of languages) {
  const prefix = language === 'en' ? '' : '/' + language;
  const path = prefix + '/buying-guide/';
  const $ = load(await get(path));
  for (const article of run.articles) assert.ok($(`a[href="${prefix}/resources/${article.slug}/"]`).length, path + ' listing ' + article.slug);
}
for (const path of images) {
  if (live) {
    const response = await fetch(origin + path, { method: 'HEAD', signal: AbortSignal.timeout(15000) });
    assert.equal(response.status, 200, path); assert.match(response.headers.get('content-type') ?? '', /^image\//, path);
  } else await access('.cloudflare-site' + path);
}
if (live) {
  assert.equal((await (await fetch(origin + '/api/health', { signal: AbortSignal.timeout(15000) })).json()).ready, true);
  const config = await readAdminConfig();
  for (const path of ['/api/admin/inquiries/', '/api/admin/inquiries/export/']) {
    const response = await fetch(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
    assertAdminProtection(response, origin + path, config); await response.body?.cancel();
  }
}
const report = { checkedAt: new Date().toISOString(), deployment: deployment ?? null, mode: live ? 'production' : 'local-artifact', pages, sitemapCount: [...sitemap.matchAll(/<loc>/g)].length, imagesVerified: images.size, buyerGuideListings: true, guideContextVerified: true, ...(live ? { healthReady: true, adminProtected: true } : {}) };
await writeFile(`.qa/daily-articles-${date}-${live ? 'live' : 'local'}.json`, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report));
