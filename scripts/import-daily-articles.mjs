import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const date = process.argv[2];
assert.match(date ?? '', /^\d{4}-\d{2}-\d{2}$/);
const directory = join('docs', 'daily-articles');
const statePath = join(directory, 'publication-state.json');
const state = JSON.parse(await readFile(statePath, 'utf8'));
const existingRun = state.runs.find(run => run.date === date);
assert.notEqual(existingRun?.status, 'published', 'This date has already been published.');
const inventory = JSON.parse(await readFile(join(directory, 'source-inventory.json'), 'utf8'));
for (const source of inventory.sources) {
  source.sha256 = createHash('sha256').update(await readFile(source.sourcePath)).digest('hex');
}
inventory.capturedAt = new Date().toISOString();

const batchPath = join(directory, 'batches', date);
const files = (await readdir(batchPath)).filter(file => file.endsWith('.mjs')).sort();
assert.ok(files.length > 0 && files.length <= state.selectionLimit, 'Batch outside the daily publication limit.');
const batch = await Promise.all(files.map(async file => (await import(pathToFileURL(join(process.cwd(), batchPath, file)).href)).default));
const sources = batch.map(article => {
  const source = inventory.sources.find(item => item.id === article.sourceId);
  assert.ok(source, article.sourceId);
  assert.equal(source.suggestedSlug, article.guide.slug);
  assert.ok(!state.sourceRevisions.some(published => published.sourcePath === source.sourcePath && published.sourceSha256 === source.sha256 && published.status === 'published'), 'This source revision is already published: ' + source.id);
  return source;
});
assert.equal(new Set(sources.map(source => source.theme)).size, files.length);
assert.equal(new Set(batch.map(article => article.guide.slug)).size, files.length);
if (existingRun) {
  assert.deepEqual(existingRun.articles.map(article => article.slug).sort(), batch.map(article => article.guide.slug).sort());
}

const articlePath = 'src/data/editorialArticles.json';
const articles = JSON.parse(await readFile(articlePath, 'utf8'));
const dictionaryPath = 'src/i18n/es-extra.json';
const dictionary = JSON.parse(await readFile(dictionaryPath, 'utf8'));
function english(value) {
  if (Array.isArray(value)) return value.map(english);
  if (!value || typeof value !== 'object') return value;
  if (typeof value.en === 'string' && typeof value.es === 'string') {
    const key = value.en.replace(/\s+/g, ' ').trim();
    if (!dictionary[key]) dictionary[key] = value.es.replace(/\s+/g, ' ').trim();
    return value.en;
  }
  return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, english(child)]));
}

const revisionsPath = 'src/data/contentRevisions.json';
const revisions = JSON.parse(await readFile(revisionsPath, 'utf8'));
const localeMetadataPath = 'src/i18n/es-metadata.json';
const localeMetadata = JSON.parse(await readFile(localeMetadataPath, 'utf8'));
const pathsPath = 'src/i18n/publicPaths.json';
const paths = JSON.parse(await readFile(pathsPath, 'utf8'));
const selected = [];
await mkdir('src/content/resource-articles',{recursive:true});
for (const [index, entry] of batch.entries()) {
  const article = english({ guide: entry.guide, layout: entry.layout });
  // Original Markdown, including FAQ and examples, controls the published body.
  await writeFile(`src/content/resource-articles/${article.guide.slug}.md`,await readFile(sources[index].sourcePath));
  dictionary[`${entry.guide.seoTitle.en} | Hanxing Capacitor`] = `${entry.guide.seoTitle.es} | Hanxing Capacitor`;
  for (const label of entry.preservedText ?? []) dictionary[label] = label;
  const previous = articles.findIndex(item => item.guide.slug === article.guide.slug);
  assert.ok(previous === -1 || existingRun || (entry.action === 'update' && entry.updateReason?.trim()), 'An existing page requires a documented update decision.');
  if (entry.action === 'update') assert.ok(previous !== -1, 'An update must retain an existing article URL.');
  const original = previous === -1 ? undefined : articles[previous];
  const originalPublishedAt = existingRun?.articles.find(item => item.slug === article.guide.slug)?.expectedPublishedAt ?? original?.guide.publishedAt ?? null;
  // Updating a legacy guide cannot establish its original publication day.
  if (entry.action === 'update') {
    if (originalPublishedAt) article.guide.publishedAt = originalPublishedAt;
    else delete article.guide.publishedAt;
  }
  if (previous === -1) articles.push(article);
  else articles[previous] = article;
  const path = `/resources/${article.guide.slug}/`;
  if (!paths.includes(path)) paths.push(path);
  revisions[path] = date;
  localeMetadata.pageModifiedAt[path] = date;
  selected.push({
    theme: sources[index].theme,
    sourceId: entry.sourceId,
    sourcePath: sources[index].sourcePath,
    sourceSha256: sources[index].sha256,
    slug: article.guide.slug,
    keywords: entry.keywords,
    action: entry.action ?? 'new',
    ...(entry.updateReason ? { updateReason: entry.updateReason } : {}),
    expectedPublishedAt: entry.action === 'update' ? originalPublishedAt : article.guide.publishedAt ?? date,
    ...(original && !existingRun ? { previousContentSha256: createHash('sha256').update(JSON.stringify(original)).digest('hex') } : {}),
    englishUrl: state.site + path,
    spanishUrl: state.site + '/es' + path,
    arabicUrl: state.site + '/ar' + path,
    status: 'prepared',
  });
}
for (const path of ['/buying-guide/', '/resources/']) {
  revisions[path] = date;
  localeMetadata.pageModifiedAt[path] = date;
}
const run = { ...existingRun, date, status: 'prepared', preparedAt: new Date().toISOString(), articles: selected };
if (existingRun) state.runs[state.runs.indexOf(existingRun)] = run;
else state.runs.push(run);
for (const [path, data] of [
  [articlePath, articles], [dictionaryPath, dictionary], [revisionsPath, revisions],
  [localeMetadataPath, localeMetadata], [pathsPath, paths],
  [join(directory, 'source-inventory.json'), inventory], [statePath, state],
]) {
  await writeFile(path, JSON.stringify(data, null, 2) + '\n');
}
console.log(JSON.stringify({ date, articles: selected.map(article => article.slug), prepared: selected.length, published: 0 }));
