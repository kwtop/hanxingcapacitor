import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {marked} from 'marked';
import {load} from 'cheerio';
import {renderMarkdownArticle} from '../src/lib/renderMarkdownArticle.mjs';

const entries=JSON.parse(await readFile('src/data/markdownArticles.generated.json','utf8'));
const text=$=>{const values=[];function walk(n){if(n.type==='text'&&n.data.trim())values.push(n.data.replace(/\s+/g,' ').trim());for(const c of n.children||[])walk(c);}walk($.root()[0]);return values.join(' ');};
for(const [slug,entry]of Object.entries(entries))test(slug+': original prose, headings, FAQs, tables and links survive rendering',async()=>{
  const raw=await readFile(entry.path,'utf8');
  assert.equal(createHash('sha256').update(raw).digest('hex'),entry.sourceSha256);
  const $=load(marked.parse(raw.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---\r?\n/,'')),null,false);
  assert.equal($('h1').text(),entry.title);$('h1').remove();
  const rendered=load(renderMarkdownArticle(raw).map(s=>s.html).join('\n'),null,false);
  assert.equal(text(rendered),text($),'No source prose may be shortened or re-ordered');
  assert.deepEqual(rendered('h2,h3,h4').map((_,n)=>rendered(n).text()).get(),$('h2,h3,h4').map((_,n)=>$(n).text()).get());
  assert.equal(rendered('table').length,$('table').length);
  assert.deepEqual(rendered('a').map((_,n)=>rendered(n).attr('href')).get(),$('a').map((_,n)=>$(n).attr('href')).get());
  assert.ok(rendered('h2').toArray().some(n=>rendered(n).text()==='Frequently Asked Questions'));
  const ids=rendered('[id]').map((_,n)=>rendered(n).attr('id')).get();assert.equal(new Set(ids).size,ids.length);
});
