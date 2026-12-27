import { readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { load } from 'cheerio';
import { completesRequest, revisionOf } from './article-gsc-revisions.mjs';

const [date, receiptPath] = process.argv.slice(2);
assert.match(date ?? '', /^\d{4}-\d{2}-\d{2}$/);
const receipt = JSON.parse(await readFile(receiptPath, 'utf8'));
assert.equal(receipt.account.account, 'w17670743808@gmail.com');
assert.equal(receipt.account.resource, 'sc-domain:hanxingcapacitor.com');
const statePath = 'docs/daily-articles/publication-state.json';
const base = 'C:/Users/Administrator/Documents/ChatGPT/New project';
const sharedPath = `${base}/hanxingcapacitor-gsc-state-${date}.json`;
const state = JSON.parse(await readFile(statePath, 'utf8'));
const shared = JSON.parse(await readFile(sharedPath, 'utf8'));
assert.equal(shared.date, date);
const byUrl = new Map((shared.results ?? []).map(result => [result.url, result]));
for (const result of receipt.results) {
  assert.ok(new URL(result.url).origin === state.site);
  if (result.status === 'requested') {
    assert.ok(['已请求编入索引', 'Indexing requested'].includes(result.confirmation));
    assert.ok(['网址可编入 Google 索引', 'URL is available to Google'].includes(result.liveTest));
    assert.ok(result.confirmedAt && result.requestAt);
  }
  byUrl.set(result.url, result);
}
shared.results = [...byUrl.values()];
shared.confirmed = shared.results.filter(result => result.status === 'requested').length;
assert.ok(shared.confirmed <= 10, 'Daily success limit exceeded.');
shared.inspected = shared.results.length;
shared.liveTests = shared.results.filter(result => result.liveTest).length;
shared.liveTestsCompleted = shared.liveTests;
shared.requestAttempts = shared.results.filter(result => result.requestAt).length;
shared.sitemapSubmission = receipt.sitemap;
shared.sitemapChecked = Boolean(receipt.sitemap);
shared.accountVerified = receipt.account.account;
shared.accountVerifiedAtUtc = receipt.account.verifiedAt;
shared.pending = receipt.pending ?? null;
shared.stop = receipt.stop ?? null;
shared.updatedAtUtc = new Date().toISOString();
shared.runComplete = Boolean(receipt.finished);
shared.complete = false;
shared.activeRun = receipt.finished ? null : '4-gsc';
shared.remainingToDailyTarget = 10 - shared.confirmed;
shared.historicalSuccessfulUrls = [...new Set([...shared.historicalSuccessfulUrls, ...shared.results.filter(r => r.status === 'requested').map(r => r.url)])];
state.pendingGsc = state.pendingGsc.filter(entry => !completesRequest(entry, byUrl.get(entry.url))).map(entry => {
  const result = byUrl.get(entry.url);
  if (entry.revision && result?.revision !== entry.revision) return entry;
  return { ...entry, ...(result ? { lastAttemptStatus: result.status } : {}), ...(receipt.stop ? { notBefore: receipt.notBefore, holdReason: receipt.stop } : {}) };
});
shared.articlePublicationQueue = state.pendingGsc;
shared.nextUrl = state.pendingGsc[0]?.url ?? null;
shared.finishReason = receipt.stop ?? (receipt.finished ? 'batch_complete' : null);
if (receipt.stop) shared.notBefore = receipt.notBefore;
const $ = load(await readFile('.cloudflare-site/sitemap.xml', 'utf8'), { xmlMode: true });
shared.entries = $('url').map((index, node) => ({ position: index + 1, url: $(node).find('loc').text(), lastmod: $(node).find('lastmod').text() })).get();
for (const run of state.runs) {
  const versions = new Map(run.articles.flatMap(article =>
    [article.englishUrl, article.spanishUrl, article.arabicUrl].filter(Boolean).map(url => [url, revisionOf(article)])));
  const urls = new Set(versions.keys());
  const matches = item => urls.has(item.url) && (run.date >= '2026-12-21'
    ? Boolean(item.revision) && versions.get(item.url) === item.revision : !item.revision);
  if (!shared.results.some(matches)) continue;
  const old = new Map((run.gsc?.results ?? []).map(result => [result.url, result]));
  for (const result of shared.results) if (matches(result)) old.set(result.url, result);
  const results = [...old.values()];
  const remaining = state.pendingGsc.filter(matches).length;
  run.gsc = {
    ...run.gsc,
    status: remaining ? (receipt.stop ? 'partial_' + receipt.stop : 'in_progress') : 'complete',
    total: urls.size, requested: results.filter(r => r.status === 'requested').length,
    alreadyIndexed: results.filter(r => r.status === 'indexed').length,
    remaining, results, checkedAt: shared.updatedAtUtc,
    ...(remaining && receipt.stop ? { stop: receipt.stop, nextUrl: state.pendingGsc.find(matches)?.url } : {}),
  };
  if (run.date === date) run.sitemapSubmission = receipt.sitemap;
}
await writeFile(statePath, JSON.stringify(state, null, 2) + '\n');
await writeFile(sharedPath, JSON.stringify(shared, null, 2) + '\n');
const log = `# ${date} 韩兴发布后 GSC 记录\n\n账号 ${receipt.account.account}，资源 ${receipt.account.resource}，核对时间 ${receipt.account.verifiedAt}。\n\n站点地图 ${receipt.sitemap?.url}：${receipt.sitemap?.confirmation}；显示上次读取 ${receipt.sitemap?.displayedLastRead}，状态 ${receipt.sitemap?.displayedStatus}。当前新文章发现情况仍待 Google 更新。\n\n` + shared.results.map(result => `- ${result.url} | ${result.language} | ${result.status} | ${result.confirmation ?? result.inspection} | ${result.confirmedAt ?? result.observedAt}`).join('\n') + `\n\n今日成功请求 ${shared.confirmed}，已收录跳过 ${shared.results.filter(r => r.status === 'indexed').length}，待处理 ${state.pendingGsc.length}。停止原因：${shared.stop ?? '仍在处理'}。下一网址：${shared.nextUrl ?? '无'}。请求成功不代表已经收录。\n`;
await writeFile(`${base}/hanxingcapacitor-gsc-run-${date}.md`, log);
console.log(JSON.stringify({ confirmed: shared.confirmed, indexed: shared.results.filter(r => r.status === 'indexed').length, pending: state.pendingGsc.length, stop: shared.stop }));
