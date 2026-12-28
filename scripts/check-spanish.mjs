import {readFile,writeFile,access} from 'node:fs/promises';
import {load}from'cheerio';
import {translatePhotoSelection} from '../src/i18n/translatePhotoSelection.mjs';
const directory='.cloudflare-site';
const paths=JSON.parse(await readFile('src/i18n/publicPaths.json','utf8'));
const dictionary={...JSON.parse(await readFile('src/i18n/es.generated.json','utf8')),...JSON.parse(await readFile('src/i18n/es-ui.json','utf8')),...JSON.parse(await readFile('src/i18n/es-extra.json','utf8'))};
const revisions=JSON.parse(await readFile('src/i18n/es-metadata.json','utf8'));
const sourceEntries=JSON.parse(await readFile('docs/spanish-localization-20261106/source-inventory.json','utf8'));
const articleContext=JSON.parse(await readFile('src/i18n/es-article-context.json','utf8'));
const articleBlocks=JSON.parse(await readFile('src/i18n/es-article-blocks.json','utf8'));
const normal=s=>s.replace(/\s+/g,' ').trim();
const tr=s=>dictionary[normal(s)]??translatePhotoSelection(normal(s),caption=>dictionary[caption])
  ??(normal(s).startsWith('/ ')?'/ '+tr(normal(s).slice(2)):s);
const errors=[],unknown=new Map(),numericDifferences=[],rows=[];
const numbers=s=>[...s.matchAll(/[−-]?\d+(?:[.,]\d+)*/g)].map(m=>m[0].replace(/[.,]/g,'')).sort();
for(const [en,es]of [dictionary,articleBlocks,...Object.values(articleContext)].flatMap(table=>Object.entries(table))){
 if(JSON.stringify(numbers(en))!==JSON.stringify(numbers(es)))numericDifferences.push({en,es});
}
function texts($,reviewed){const values=[];function walk(n){if(reviewed.has(n))return;if(n.type==='text'&&!['script','style'].includes(n.parent?.name)){if(normal(n.data))values.push({text:n.data,languageCurrent:n.parent?.attribs?.['data-language-current']!==undefined});}for(const c of n.children||[])walk(c);}walk($.root()[0]);return values;}
for(const path of [...paths,'/thank-you/']){
 const en=load(await readFile(directory+path+'index.html','utf8'),{scriptingEnabled:false}),es=load(await readFile(directory+'/es'+path+'index.html','utf8'),{scriptingEnabled:false});
 if(es('html').attr('lang')!=='es')errors.push(path+': document language');
 // Whole paragraphs can move text across a link boundary. Check their complete
 // text, ordered labels and destinations separately from single text nodes.
 const reviewed=new Set(),targets=es('main p');
 en('main p').each((i,node)=>{
   const source=normal(en(node).text()),copy=articleBlocks[source];
   if(typeof copy!=='string')return;
   const target=targets.eq(i),anchors=target.find('a'),original=en(node).find('a');
   const labels=[...copy.matchAll(/\[([^\]]+)\]/g)].map(m=>m[1]);
   if(normal(target.text())!==normal(copy.replace(/\[([^\]]+)\]/g,'$1'))||
      labels.length!==anchors.length||labels.length!==original.length)
     errors.push({path,source,expected:copy,actual:target.text()});
   labels.forEach((label,j)=>{
     const url=new URL(original.eq(j).attr('href'), 'https://www.hanxingcapacitor.com');
     if(['www.hanxingcapacitor.com','hanxingcapacitor.com'].includes(url.hostname)&&paths.includes(url.pathname))
       url.href='https://www.hanxingcapacitor.com/es'+url.pathname+url.search+url.hash;
     const link=anchors.eq(j);
     if(normal(link.text())!==label||new URL(link.attr('href'),'https://www.hanxingcapacitor.com').href!==url.href)
       errors.push({path,source,label,expected:url.href,actual:link.attr('href')});
   });
   reviewed.add(node);
   reviewed.add(target[0]);
 });
 // Translation dates are editorial records, independent of the original date.
 const originalDates=en('.guide-editorial-meta time'),localizedDates=es('.guide-editorial-meta time');
 if(originalDates.length!==localizedDates.length)errors.push(path+': translated update date missing');
 originalDates.each((i,element)=>{
   const target=localizedDates.eq(i),date=en(element).is('[data-updated]') ? revisions.pageModifiedAt[path]||revisions.modifiedAt : en(element).attr('datetime');
   if(target.attr('datetime')!==date||target.text().trim()!==date.slice(0,10)) errors.push(path+': incorrect Spanish revision date');
   reviewed.add(element);
   if(target.length)reviewed.add(target[0]);
 });
 const enTexts=texts(en,reviewed),esTexts=texts(es,reviewed);
 if(enTexts.length!==esTexts.length)errors.push(path+': text nodes differ '+enTexts.length+'/'+esTexts.length);
 for(let i=0;i<Math.min(enTexts.length,esTexts.length);i++){
  const source=enTexts[i].text,expected=articleContext[path]?.[normal(source)]??normal(source.split('\n').map(tr).join('\n')),actual=normal(esTexts[i].text);
  // The trigger names the current locale; language options remain native names.
  if(enTexts[i].languageCurrent||esTexts[i].languageCurrent){
   if(!enTexts[i].languageCurrent||!esTexts[i].languageCurrent||normal(source)!=='EN'||actual!=='ES')errors.push({path,source:normal(source),expected:'ES',actual,context:'current language trigger'});
   continue;
  }
  const optionLabels={'CBB60 · Motor run':'CBB60 · Marcha','CBB61 · Fan run':'CBB61 · Ventiladores','CBB65 · HVAC run':'CBB65 · Climatización','CD60 · Motor start':'CD60 · Arranque'};
  if(expected!==actual&&optionLabels[normal(source)]!==actual)errors.push({path,source:normal(source),expected,actual});
  if(/[a-z]{3}/i.test(normal(source))&&!dictionary[normal(source)]&&normal(source)===actual&&source!=='English'&&source!=='Español'&&!/^[\w.-]+@[\w.-]+$/.test(normal(source)))unknown.set(normal(source),path);
 }
 for(const control of es('[data-language-switch]').toArray()){
  const selected=es(control).find('a[aria-current=page]');
  if(selected.length!==1||selected.attr('hreflang')!=='es')errors.push(path+': language switch selected locale');
 }
 for(const attr of ['alt','aria-label','placeholder','title','data-label']){
  const a=en('['+attr+']').toArray(),b=es('['+attr+']').toArray();if(a.length!==b.length)errors.push(path+': '+attr+' count');
  for(let i=0;i<Math.min(a.length,b.length);i++){
   const source=en(a[i]).attr(attr),actual=es(b[i]).attr(attr);if(normal(tr(source))!==normal(actual))errors.push({path,attribute:attr,source,actual});
   if(/[a-z]{3}/i.test(source)&&!dictionary[normal(source)]&&source===actual&&!/^[\w.-]+@[\w.-]+$/.test(source))unknown.set(source,path);
  }
 }
 if(paths.includes(path)){
  const origin='https://www.hanxingcapacitor.com',url=origin+'/es'+path;
  if(es('link[rel=canonical]').attr('href')!==url)errors.push(path+': canonical');
  const links=es('link[hreflang]');for(const language of ['en','es','x-default'])if(links.filter((_,el)=>es(el).attr('hreflang')===language&&es(el).attr('href')===origin+(language==='es'?'/es':'')+path).length!==1)errors.push(path+': '+language+' alternate');
  if(es('h1').length!==1)errors.push(path+': H1');
  if(!es('meta[name=robots]').attr('content')?.startsWith('index,follow'))errors.push(path+': indexability');
 }
 for(const el of es('a[href]').toArray()){
  if(es(el).closest('[data-language-switch]').length)continue;
  const href=es(el).attr('href');if(href.startsWith('#')||/^(?:mailto:|tel:)/.test(href))continue;
  const u=new URL(href,'https://www.hanxingcapacitor.com');if(u.hostname==='www.hanxingcapacitor.com'&&paths.includes(u.pathname))errors.push(path+': link leaves Spanish '+href);
  if(u.pathname.startsWith('/downloads/es/'))await access('public'+u.pathname);
 }
 const schemas=[];es('script[type="application/ld+json"]').each((_,el)=>{const data=JSON.parse(es(el).text());schemas.push(...(data['@graph']||[data]));});
 for(const node of schemas){if(['TechArticle','WebPage','AboutPage','ContactPage','CollectionPage','FAQPage','ImageGallery'].includes(node['@type'])&&node.inLanguage!=='es')errors.push(path+': schema language');}
 const website=schemas.find(node=>node['@type']==='WebSite');if(paths.includes(path)&&JSON.stringify(website?.inLanguage)!==JSON.stringify(['en','es','ar']))errors.push(path+': shared WebSite languages');
 const organization=schemas.find(n=>n['@type']==='Organization');if(paths.includes(path)&&(organization?.name!=='Hangzhou Zebang Refrigeration Equipment Co., Ltd.'||organization?.address?.addressLocality!=='Hangzhou'))errors.push(path+': organization identity changed');
 const englishFigures=en('figure').length,spanishFigures=es('figure').length;if(englishFigures!==spanishFigures)errors.push(path+': missing figure');
 if(en('table').length!==es('table').length)errors.push(path+': missing technical table');
 rows.push({sourcePath:path,path:'/es'+path,title:es('head > title').text(),h1:es('h1').text(),paragraphs:es('main p').length,tables:es('table').length,figures:spanishFigures,initialWords:es('main').text().split(/\s+/).length,interactiveMessagesBytes:Buffer.byteLength(es('#hx-locale-messages').text())});
}
// Proper names, units and literal sample-label strings are reviewed exceptions.
const known=new Set(sourceEntries.filter(e=>dictionary[e.text]===e.text).map(e=>e.text));
const unresolved=[...unknown].filter(([s])=>!known.has(s)&&!/^© \d{4} Hangzhou Zebang/.test(s)&&!/^WhatsApp(?:[ ·+\d-]|$)/.test(s));
const report={checkedAt:new Date().toISOString(),publicPairs:paths.length,utilityPairs:1,sourceSegments:sourceEntries.length,rows,numericDifferences,unresolved:unresolved.map(([text,path])=>({text,path})),errors};
await writeFile('docs/spanish-localization-20261106/static-validation.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({...report,rows:undefined,validatedPagePairs:rows.length},null,2));
if(errors.length||numericDifferences.length||unresolved.length)process.exitCode=1;
