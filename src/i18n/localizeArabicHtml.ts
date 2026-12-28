import {load} from 'cheerio';
import type {AnyNode} from 'domhandler';
import dictionary from './ar.generated.json';
import richText from './ar-blocks.generated.json';
import editedBlocks from './ar-blocks.edited.json';
import ui from './ar-ui.json';
import reactUi from './es-react-ui.generated.json';
import esUi from './es-ui.json';
import metadata from './ar-metadata.json';
import pageMetadata from './ar-page-metadata.json';
import {translatedPaths,locales} from './routes';
import {localizeSchema,readableKeys} from './localizeSchema';
import {arabicCount} from './arabicSearch.mjs';
import {arabicMessage} from './arabicMessage.mjs';

const messages:Record<string,string>={...dictionary,...ui};
const blocks:Record<string,string>={...richText,...editedBlocks};
const normalize=(s:string)=>s.replace(/\s+/g,' ').trim();
export function arabicText(value:string):string { return arabicMessage(value,messages); }
export function arabicHref(value:string){
  if(!value||value.startsWith('#')||/^(?:mailto:|tel:)/.test(value))return value;
  const url=new URL(value,'https://www.hanxingcapacitor.com');
  if(!['www.hanxingcapacitor.com','hanxingcapacitor.com'].includes(url.hostname))return value;
  return translatedPaths.has(url.pathname)?'/ar'+url.pathname+url.search+url.hash:value;
}
/** Translate prose at block boundaries; translate leaf labels only as a fallback. */
export function localizeArabicHtml(html:string,sourcePath:string){
  const $=load(html,{scriptingEnabled:false});
  const sourceTitle=$('head>title').text(),sourceHeadline=$('h1').text();
  const page=(pageMetadata as Record<string,string[]>)[sourcePath];
  const heading=page?.[0].split(' | ')[0];
  function walk(node:AnyNode){
    if('name'in node&&['script','style'].includes(node.name))return;
    if('name'in node&&/^(?:p|h[1-6]|li|dt|dd|th|td|figcaption|summary)$/.test(node.name)){
      const el=$(node),key=normalize(el.html()||'');if(blocks[key]&&!el.closest('astro-island').length){el.html(blocks[key]);return;}
      // An in-page product target does not change the translated sentence.
      const original = key.replace(/(href="(?:https:\/\/www\.hanxingcapacitor\.com)?\/products\/[\w-]+\/)#[\w-]+"/g, '$1"');
      if(original!==key && blocks[original] && !el.closest('astro-island').length) {
        const targets = el.find('a').map((_,link)=>$(link).attr('href')).get();
        el.html(blocks[original]);
        el.find('a').each((_,link)=>{
          const url=$(link).attr('href');
          const target=targets.find(href=>href.startsWith(url+'#'));
          if(target)$(link).attr('href',target);
        });
        return;
      }
    }
    if(node.type==='text')node.data=arabicText(node.data);
    for(const child of 'children'in node?node.children:[])walk(child);
  }
  walk($.root()[0]);
  const revised = (metadata.pageModifiedAt as Record<string,string>)[sourcePath] || metadata.modifiedAt;
  if (revised) $('.guide-editorial-meta time[data-updated]').attr('datetime',revised).text(revised.slice(0,10));
  // A translated rich block can intentionally retain a literal model marking;
  // still resolve any standalone UI labels left inside its inline elements.
  $('body').find('*').contents().each((_,node)=>{if(node.type==='text'&&!['script','style'].includes(node.parent&&'name'in node.parent?node.parent.name:''))node.data=arabicText(node.data);});
  $('html').attr({lang:'ar',dir:'rtl'});
  $('*').each((_,node)=>{const el=$(node);for(const attr of ['alt','aria-label','placeholder','title','data-noun','data-label']){const value=el.attr(attr);if(value)el.attr(attr,arabicText(value));}});
  $('a[href]').each((_,node)=>{const el=$(node);if(!el.closest('[data-language-switch]').length)el.attr('href',arabicHref(el.attr('href')!));});
  $('form[action]').each((_,node)=>{const el=$(node);if((el.attr('method')||'get').toLowerCase()==='get')el.attr('action',arabicHref(el.attr('action')!));});
  const labels:Record<string,string>={CBB60:'CBB60 · تشغيل المحركات',CBB61:'CBB61 · المراوح',CBB65:'CBB65 · المكيفات',CD60:'CD60 · بدء التشغيل'};
  $('.su-inquiry option').each((_,node)=>{const label=labels[$(node).attr('value')||''];if(label)$(node).text(label);});
  const canonical='https://www.hanxingcapacitor.com/ar'+sourcePath;
  for(const file of ['oem-label-packing-brief.txt','model-document-request.txt'])$(`a[href="/downloads/${file}"]`).attr('href','/downloads/ar/'+file).attr('download','hanxing-'+file);
  $('link[rel="canonical"]').attr('href',canonical);
  for(const key of ['description','og:title','og:description','og:image:alt','twitter:title','twitter:description'])$(`meta[name="${key}"],meta[property="${key}"]`).each((_,node)=>{$(node).attr('content',arabicText($(node).attr('content')||''));});
  if(page){
    $('head>title').text(page[0]);
    $('meta[property="og:title"],meta[name="twitter:title"]').attr('content',page[0]);
    $('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]').attr('content',page[1]);
    if(sourcePath.startsWith('/resources/'))$('h1').text(heading!);
  }
  $('meta[property="og:url"]').attr('content',canonical);$('meta[property="og:locale"]').remove();
  $('[data-language-switch] a').each((_,node)=>{if($(node).attr('hreflang')==='ar')$(node).attr('aria-current','page');else $(node).removeAttr('aria-current');});
  $('[data-language-current]').text('العربية').attr('lang','ar');
  const runtime:Record<string,string>={};
  for(const key of new Set([...Object.keys(esUi),...Object.keys(reactUi),...Object.keys(ui)]))if(messages[key])runtime[key]=messages[key];
  function remember(value:unknown,key=''){
    if(typeof value==='string'&&readableKeys.has(key)){const text=normalize(value);if(messages[text])runtime[text]=messages[text];}
    else if(Array.isArray(value)){if(value.length===2&&typeof value[0]==='number')remember(value[1],key);else for(const item of value)remember(item,key);}
    else if(value&&typeof value==='object')for(const[k,v]of Object.entries(value))remember(v,k);
  }
  $('astro-island').each((_,node)=>remember(JSON.parse($(node).attr('props')||'{}')));
  $('astro-island').each((_,node)=>{
    const island=$(node),component=island.attr('component-url')||'';
    if(component.includes('ProductFilter'))island.find('.catalog-query-count').each((__,el)=>{const count=Number($(el).text().match(/\d+/)?.[0]||0);$(el).text(arabicCount(count,'series'));});
    if(component.includes('StaticPhotoLibrary')){
      island.find('.catalog-query-count').each((__,el)=>{const count=Number($(el).text().match(/\d+/)?.[0]||0);$(el).text(arabicCount(count));});
      island.find('.sample-library-footer p').each((__,el)=>{const counts=$(el).text().match(/\d+/g)||[];$(el).text(`الصور المعروضة: ${counts[0]||0} من ${counts[1]||0}`);});
    }
  });
  $('script[type="application/ld+json"]').each((_,node)=>{$(node).text(JSON.stringify(localizeSchema(JSON.parse($(node).text()),{
    pageTitle: normalize($('head > title').text()),
    pageDescription: $('meta[name="description"]').attr('content'),
    articleAbstract: normalize($('.reader-answer p').first().text()),
    sourcePath,locale:'ar',publishedLanguages:locales,modifiedAt:(metadata.pageModifiedAt as Record<string,string>)[sourcePath]||metadata.modifiedAt,translatedPaths,
    translate:value=>page&&normalize(value)===normalize(sourceTitle)?page[0]:page&&sourcePath.startsWith('/resources/')&&normalize(value)===normalize(sourceHeadline)?heading!:arabicText(value),
  })).replace(/</g,'\\u003c'));});
  for(const attr of ['data-configurations','data-photo-references','data-guides'])$('['+attr+']').each((_,node)=>{
    function context(value:unknown):unknown{if(typeof value==='string')return arabicText(value);if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([key,v])=>[key,context(v)]));return value;}
    $(node).attr(attr,JSON.stringify(context(JSON.parse($(node).attr(attr)!))));
  });
  // Technical markings keep their original units and reading direction. Never
  // mirror photographs, terminal diagrams, product markings or brand artwork.
  const numeric=String.raw`(?:[Ø⌀]\s*)?[+±−-]?\d+(?:[.,]\d+)*(?:\s*[+±/×–−-]\s*\d+(?:[.,]\d+)*)*(?:\s*(?:µF|μF|uF|mfd|VAC|VDC|AC|Hz|mm|cm|MΩ|Ω|°C|%))?`;
  const technical=new RegExp(String.raw`\b[A-Z][A-Z0-9.-]*\d[A-Z0-9.-]*\b|\b(?:FAN|HERM|COMMON|CQC|OEM|HVAC)\b|${numeric}`,'g');
  $('body').find('*').contents().each((_,node)=>{
    if(node.type!=='text'||!node.parent||!('name'in node.parent)||['script','style','option','textarea','code','pre','bdi'].includes(node.parent.name))return;
    if($(node).parents('svg,astro-island,[data-language-switch]').length)return;
    const value=node.data;if(!technical.test(value))return;technical.lastIndex=0;
    let cursor=0;const parts:AnyNode[]=[];for(const match of value.matchAll(technical)){
      if(match.index!>cursor)parts.push(...$.parseHTML($('<span>').text(value.slice(cursor,match.index)).html()||''));
      parts.push($('<bdi dir="ltr" class="hx-technical">').text(match[0])[0]);cursor=match.index!+match[0].length;
    }
    if(cursor<value.length)parts.push(...$.parseHTML($('<span>').text(value.slice(cursor)).html()||''));
    $(node).replaceWith(parts);
  });
  $('input[type="email"],input[type="tel"]').attr('dir','ltr');$('input[type="text"],input[type="search"],textarea').attr('dir','auto');
  $('link[rel="preload"][as="font"]').remove();
  $('head').append('<link rel="stylesheet" href="/fonts/arabic/noto-sans-arabic.css?v=6"><link rel="preload" href="/fonts/arabic/v6/noto-sans-arabic-arabic-wght-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles/arabic.css">');
  $('head').append(`<script id="hx-locale-messages" type="application/json">${JSON.stringify(runtime).replace(/</g,'\\u003c')}</script>`);
  return $.html();
}
