export const revisionOf = article =>
  article.publishedMarkdownSha256 || article.editedMarkdownSha256 || article.sourceSha256;

export function completesRequest(entry, result) {
  if (!result || entry.url !== result.url) return false;
  if (!entry.revision) return ['requested', 'indexed', 'already_requested'].includes(result.status);
  return result.revision === entry.revision && result.status === 'requested'
    && ['已请求编入索引', 'Indexing requested'].includes(result.confirmation)
    && ['网址可编入 Google 索引', 'URL is available to Google'].includes(result.liveTest)
    && Date.parse(result.confirmedAt) >= Date.parse(entry.publishedAt);
}
