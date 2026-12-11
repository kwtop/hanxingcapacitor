import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {load} from 'cheerio';
import ts from 'typescript';

const root=new URL('../',import.meta.url), output=new URL('.cloudflare-site/',root);
const paths=JSON.parse(await readFile(new URL('src/i18n/publicPaths.json',root),'utf8'));
const segments=new Map(),blocks=new Map();
const normalize=s=>s.replace(/\s+/g,' ').trim();
const textKeys=new Set(['name','headline','description','abstract','text','caption','category','contactType','value','imageAlt','alt','label','summary','intro','tagline','note','title','prompt','answer','question','body','shortName','seriesDescription']);
function add(text,path,kind){
  text=normalize(text||'');
  if(!text||!/[A-Za-z]/.test(text)||/^(?:https?:|\/|mailto:|tel:|#)/.test(text)||/^[\w.+-]+@[\w.-]+$/.test(text))return;
  const entry=segments.get(text)||{text,paths:[],kinds:[]};
  if(!entry.paths.includes(path))entry.paths.push(path);
  if(!entry.kinds.includes(kind))entry.kinds.push(kind);
  segments.set(text,entry);
}
function deep(value,path,key=''){
  if(typeof value==='string'){if(textKeys.has(key))add(value,path,key);}
  else if(Array.isArray(value)){
    if(value.length===2&&typeof value[0]==='number')deep(value[1],path,key);
    else for(const item of value)deep(item,path,key);
  }else if(value&&typeof value==='object')for(const[k,v]of Object.entries(value))deep(v,path,k);
}
for(const path of [...paths,'/thank-you/']){
  const $=load(await readFile(new URL(path.slice(1)+'index.html',output),'utf8'),{scriptingEnabled:false});
  function walk(node){
    if(node.type==='text'&&!['script','style'].includes(node.parent?.name))add(node.data,path,'text');
    for(const child of node.children||[])walk(child);
  }
  walk($.root()[0]);
  $('*').each((_,node)=>{for(const attr of ['alt','aria-label','placeholder','title','data-noun','data-label'])if(node.attribs?.[attr])add(node.attribs[attr],path,attr);});
  $('meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[property="og:image:alt"],meta[name="twitter:title"],meta[name="twitter:description"]').each((_,node)=>add(node.attribs.content,path,'meta'));
  $('script[type="application/ld+json"]').each((_,node)=>deep(JSON.parse($(node).text()),path));
  $('astro-island').each((_,node)=>deep(JSON.parse(node.attribs.props||'{}'),path));
  for(const attr of ['data-configurations','data-photo-references','data-guides'])$('['+attr+']').each((_,node)=>deep(JSON.parse(node.attribs[attr]),path));
  // Preserve inline links/emphasis as movable placeholders while translating a complete sentence.
  $('p,h1,h2,h3,h4,h5,h6,li,dt,dd,th,td,figcaption,summary').each((_,node)=>{
    const el=$(node),inner=normalize(el.html()||'');
    if(!/<(?:a|strong|em|span|small|br|sup|sub|b|i|abbr|code|time)\b/.test(inner))return;
    if(el.find('*').toArray().some(child=>!['a','strong','em','span','small','br','sup','sub','b','i','abbr','code','time','bdi'].includes(child.name)))return;
    if(!/[A-Za-z]{2}/.test(el.text()))return;
    const entry=blocks.get(inner)||{text:inner,paths:[]};if(!entry.paths.includes(path))entry.paths.push(path);blocks.set(inner,entry);
  });
}
for(const file of ['es-ui.json','es-react-ui.generated.json'])for(const text of Object.keys(JSON.parse(await readFile(new URL('src/i18n/'+file,root),'utf8'))))add(text,'runtime','runtime');
// Include user-facing literals used only after hydration, not selectors or API keys.
for(const folder of ['src/components/','src/lib/'])for(const file of (await readdir(new URL(folder,root))).filter(f=>/\.tsx?$/.test(f))){
  const source=ts.createSourceFile(file,await readFile(new URL(folder+file,root),'utf8'),ts.ScriptTarget.Latest,true,file.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);
  function visit(node){if(ts.isJsxText(node))add(node.text,'runtime','runtime');ts.forEachChild(node,visit);}visit(source);
}
await mkdir(new URL('docs/arabic-localization/',root),{recursive:true});
await writeFile(new URL('docs/arabic-localization/source-inventory.json',root),JSON.stringify({paths,segments:[...segments.values()],blocks:[...blocks.values()]},null,2)+'\n');
console.log(JSON.stringify({publicPages:paths.length,segments:segments.size,richTextBlocks:blocks.size,characters:[...segments.keys(),...blocks.keys()].reduce((sum,text)=>sum+text.length,0)}));
