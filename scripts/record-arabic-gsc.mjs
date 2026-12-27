import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {completesRequest} from './article-gsc-revisions.mjs';
const date=process.argv[2];assert.match(date||'',/^\d{4}-\d{2}-\d{2}$/);
const read=async path=>JSON.parse((await readFile(path,'utf8')).replace(/^\uFEFF/,''));
const runPath=`docs/arabic-localization/gsc-runs/${date}.json`,queuePath='docs/arabic-localization/gsc-queue.json';
const run=await read(runPath),queue=await read(queuePath);
assert.equal(run.account,'w17670743808@gmail.com');assert.equal(run.resource,'sc-domain:hanxingcapacitor.com');
const base='C:/Users/Administrator/Documents/ChatGPT/New project';
const sharedPath=`${base}/hanxingcapacitor-gsc-state-${date}.json`,logPath=`${base}/hanxingcapacitor-gsc-run-${date}.md`;
const shared=await read(sharedPath),statePath='docs/daily-articles/publication-state.json',state=await read(statePath);
assert.equal(shared.date,date);
const results=new Map((shared.results||[]).map(result=>[result.url,result]));
for(const result of run.results){
  assert.ok(result.url.startsWith('https://www.hanxingcapacitor.com/ar/'));
  if(result.status==='requested'){
    assert.ok(['网址可编入 Google 索引','URL is available to Google'].includes(result.liveTest));assert.ok(['已请求编入索引','Indexing requested'].includes(result.confirmation));assert.ok(result.confirmedAt);
    result.requestAt ||= result.confirmedAt;
  }
  results.set(result.url,result);
}
shared.results=[...results.values()];shared.confirmed=shared.results.filter(x=>x.status==='requested').length;
assert.ok(shared.confirmed<=10,'Shared site-wide daily successful request limit exceeded');
state.pendingGsc=state.pendingGsc.filter(x=>!completesRequest(x,results.get(x.url)));
const history=new Map((queue.results||[]).map(x=>[x.url,x]));
for(const result of run.results)history.set(result.url,result);
queue.results=[...history.values()];
for(const row of queue.urls){
  const pending=state.pendingGsc.find(x=>x.url===row.url && x.revision);
  const result=history.get(row.url);
  if(pending){row.status=pending.status||'ready';row.revision=pending.revision;continue;}
  if(result)Object.assign(row,{status:result.status,lastObservedAt:result.confirmedAt||result.observedAt});
}
queue.nextUrl=queue.urls.find(x=>!['requested','indexed','already_requested'].includes(x.status))?.url||null;
queue.updatedAt=new Date().toISOString();run.confirmed=run.results.filter(x=>x.status==='requested').length;run.nextUrl=queue.nextUrl;
if(shared.stop&&run.accountVerifiedAt){
  shared.priorStops ||= [];
  if(!shared.priorStops.some(x=>JSON.stringify(x.stop)===JSON.stringify(shared.stop)))shared.priorStops.push({stop:shared.stop,resolvedAt:run.accountVerifiedAt,evidence:run.accountEvidence});
}
shared.stop=run.stop||null;shared.pending=run.pending||null;shared.nextUrl=queue.nextUrl;
shared.updatedAtUtc=queue.updatedAt;shared.accountVerified=run.account;shared.accountVerifiedAtUtc=run.accountVerifiedAt;
shared.historicalSuccessfulUrls=[...new Set([...(shared.historicalSuccessfulUrls||[]),...shared.results.filter(x=>x.status==='requested').map(x=>x.url)])];
shared.remainingToDailyTarget=10-shared.confirmed;shared.inspected=shared.results.length;
shared.liveTests=shared.results.filter(x=>x.liveTest).length;shared.liveTestsCompleted=shared.liveTests;
shared.requestAttempts=shared.results.filter(x=>x.requestAt).length;shared.runComplete=Boolean(run.finished);shared.activeRun=run.finished?null:'arabic-release-20261211';
shared.articlePublicationQueue=state.pendingGsc;
if(run.sitemap)shared.sitemapSubmission=run.sitemap;
for(const[path,value]of [[runPath,run],[queuePath,queue],[statePath,state],[sharedPath,shared]])await writeFile(path,JSON.stringify(value,null,2)+'\n');
const section=`## 阿语发布后 GSC 更新\n\n账号 ${run.account}；域资源 ${run.resource}。当前会话核验：${run.accountVerifiedAt||'待记录'}。\n\n`+run.results.map(x=>`- ${x.url} | ${x.status} | ${x.confirmation||x.inspection} | ${x.confirmedAt||x.observedAt}`).join('\n')+`\n\n阿语本轮成功 ${run.confirmed}，全站当日成功 ${shared.confirmed}/10。下一条：${run.nextUrl||'无'}。停止原因：${run.stop?JSON.stringify(run.stop):'继续处理'}。请求成功不代表已收录。\n`;
const marker='<!-- arabic-release-20261211 -->',end='<!-- /arabic-release-20261211 -->';
let oldLog='';try{oldLog=await readFile(logPath,'utf8');}catch{}
oldLog=oldLog.replace(new RegExp(marker+'[\\s\\S]*?'+end,'g'),'').trimEnd();
await writeFile(logPath,oldLog+'\n\n'+marker+'\n'+section+end+'\n');
await writeFile(`docs/arabic-localization/gsc-runs/${date}.md`,section);
console.log(JSON.stringify({arabicRequested:run.confirmed,siteDailyRequested:shared.confirmed,pendingArabic:queue.urls.filter(x=>!['requested','indexed','already_requested'].includes(x.status)).length,nextUrl:queue.nextUrl}));
