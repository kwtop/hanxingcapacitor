import {readFile, writeFile, mkdir, access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {marked} from 'marked';
import {load} from 'cheerio';

const directory='src/content/resource-articles';
await mkdir(directory,{recursive:true});
const state=JSON.parse(await readFile('docs/daily-articles/publication-state.json','utf8'));
const entries={};
const sources=new Map([...state.sourceRevisions,...state.runs.flatMap(run=>run.articles||[])].map(source=>[source.slug,source]));
// A clean checkout can have a shorter local publication log than the released
// catalogue. Retain only previously published entries that still have a source.
// Never import from an inferred path or include unpublished drafts.
const manifest = 'src/data/markdownArticles.generated.json';
if (!process.argv.includes('--import')) {
  const previous = JSON.parse(await readFile(manifest,'utf8').catch(error => {
    if (error.code === 'ENOENT') return '{}';
    throw error;
  }));
  for (const [slug, article] of Object.entries(previous)) {
    if (!sources.has(slug) && /^[a-z0-9-]+$/.test(slug) && article.path === directory+'/'+slug+'.md') {
      sources.set(slug,{slug,sourcePath:article.sourcePath});
    }
  }
}
for(const source of sources.values()){
  const path=`${directory}/${source.slug}.md`;
  if(process.argv.includes('--import'))await writeFile(path,await readFile(source.sourcePath));
  try{await access(path);}catch{continue;}
  const raw=await readFile(path,'utf8');
  const body=raw.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---\r?\n/,'');
  const $=load(marked.parse(body),null,false);
  const title=$('h1').first().text();
  $('h1').first().remove();
  const answer=$('h2').first().next('p').text();
  const sections=[];
  for(const h of $('h2').toArray()){
    const heading=$(h).text();const paragraphs=[];
    let next=$(h).next();
    while(next.length&&!next.is('h2')){if(!next.is('h3'))paragraphs.push(next.text());next=next.next();}
    sections.push({heading,paragraphs});
  }
  if(!title||!answer||!sections.length)throw new Error('Incomplete Markdown: '+path);
  // Use the same documents as the published Markdown, including PDF page anchors.
  const cited=$('h2').filter((_,h)=>$(h).text().trim()==='Sources').nextUntil('h2').find('a[href]');
  const citations=[...new Set(cited.add($('a[href^="https://"],a[href^="http://"]'))
    .toArray().map(node=>$(node).attr('href')).filter(url=>/^https?:|^\//.test(url)))];
  entries[source.slug]={path,title,answer,sections,citations,sourcePath:source.sourcePath,sourceSha256:createHash('sha256').update(raw).digest('hex')};
}
await writeFile(manifest,JSON.stringify(entries,null,2)+'\n');
console.log(JSON.stringify({markdownArticles:Object.keys(entries).length}));
