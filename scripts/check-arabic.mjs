import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {load} from 'cheerio';
const base=process.argv.find(arg=>arg.startsWith('--base='))?.slice(7);
const root=process.argv.find(arg=>arg.startsWith('--directory='))?.slice(12)||'.cloudflare-site';
const paths=JSON.parse(await readFile('src/i18n/publicPaths.json','utf8'));
const revisions=JSON.parse(await readFile('src/i18n/ar-metadata.json','utf8'));
const dictionary={...JSON.parse(await readFile('src/i18n/ar.generated.json','utf8')),...JSON.parse(await readFile('src/i18n/ar-ui.json','utf8'))};
const origin='https://www.hanxingcapacitor.com',errors=[],rows=[],leaks=[];
async function get(path){if(base){const response=await fetch(new URL(path,base),{signal:AbortSignal.timeout(30000)});if(response.status!==200)throw new Error(path+' HTTP '+response.status);return response.text();}return readFile(join(root,path.replace(/^\//,''),path.endsWith('/')?'index.html':''),'utf8');}
// The localized H1 is an editorial SEO headline; numeric parity applies to the
// source article and specifications, not to added terms in that headline.
const text=($)=>{const main=$('main').clone();main.find('script,style,h1,.guide-editorial-meta time,.catalog-query-count,.sample-library-footer').remove();const parts=[];function walk(node){if(node.type==='text')parts.push(node.data);for(const child of node.children||[])walk(child);}walk(main[0]);return parts.join(' ');};
const numbers=value=>{const counts={};for(const match of value.matchAll(/\d+(?:[.,]\d+)*/g)){const key=match[0].replace(/,(?=\d{3}(?:\D|$))/g,'');counts[key]=(counts[key]||0)+1;}return counts;};
for(const path of paths){
  const [en,ar]=await Promise.all([get(path),get('/ar'+path)]),$=load(ar,{scriptingEnabled:false}),source=load(en,{scriptingEnabled:false});
  const fail=message=>errors.push({path,message});
  if($('html').attr('lang')!=='ar'||$('html').attr('dir')!=='rtl')fail('Document language/direction');
  if($('[data-language-current]').length!==source('[data-language-current]').length)fail('Language trigger count');
  $('[data-language-current]').each((_,node)=>{if($(node).text().trim()!=='العربية'||$(node).attr('lang')!=='ar')fail('Current language trigger');});
  $('[data-language-switch]').each((_,node)=>{const selected=$(node).find('a[aria-current=page]');if(selected.length!==1||selected.attr('hreflang')!=='ar')fail('Language switch selected locale');});
  if($('link[rel="canonical"]').attr('href')!==origin+'/ar'+path)fail('Canonical');
  const alternatives=$('link[rel="alternate"][hreflang]');
  for(const language of ['en','es','ar','x-default'])if(alternatives.filter((_,node)=>$(node).attr('hreflang')===language&&$(node).attr('href')===origin+(['es','ar'].includes(language)?'/'+language:'')+path).length!==1)fail('Alternate '+language);
  if(alternatives.length!==4)fail('Alternate count');
  for(const selector of ['head>title','h1'])if($(selector).length!==1||!/[\u0600-\u06ff]/.test($(selector).text()))fail('Arabic '+selector);
  const description=$('meta[name="description"]').attr('content')||'';if(!/[\u0600-\u06ff]/.test(description))fail('Arabic description');
  for(const selector of ['main h2','main h3','main h4','main table','main figure'])if($(selector).length!==source(selector).length)fail('Structure '+selector);
  // Translation revisions can postdate the source. Check the localized date
  // against its own record and keep every technical numeral in the parity test.
  const dates=$('.guide-editorial-meta time'),revision=revisions.pageModifiedAt[path]||revisions.modifiedAt;
  if(dates.length!==source('.guide-editorial-meta time').length)fail('Missing translated update date');
  dates.each((i,el)=>{
    const original=source('.guide-editorial-meta time').eq(i);
    const expectedDate=original.is('[data-updated]') ? revision : original.attr('datetime');
    if($(el).attr('datetime')!==expectedDate||$(el).text().trim()!==expectedDate.slice(0,10))fail('Incorrect Arabic revision date');
  });
  const expected=numbers(text(source)),actual=numbers(text($));
  for(const number of new Set([...Object.keys(expected),...Object.keys(actual)]))if(expected[number]!==actual[number])fail(`Numeric parity ${number}: ${expected[number]||0} / ${actual[number]||0}`);
  $('body').find('*').contents().each((_,node)=>{
    if(node.type!=='text'||['script','style'].includes(node.parent?.name))return;
    const value=node.data.replace(/\s+/g,' ').trim();if(dictionary[value]&&dictionary[value]!==value)leaks.push({path,value});
  });
  for(const attr of ['alt','aria-label','placeholder'])$('['+attr+']').each((_,node)=>{const value=$(node).attr(attr);if(dictionary[value]&&dictionary[value]!==value)leaks.push({path,attribute:attr,value});});
  for(const script of $('script[type="application/ld+json"]').toArray()){
    try{JSON.parse($(script).text());}catch{fail('Invalid JSON-LD');}
  }
  if(/HXPH\d|HXSEG\d|فائق التوهج|الشفاء الذاتي/.test(ar))fail('Unresolved placeholder or terminology');
  const literalErrors=/يمكن الجثث|العينة الصحيحة|الأشياء بأسمائها الحقيقية|تحديد العميل المحتمل|رسم الخرائط يتطلب الرسم|سينظف الجسم|أربع محطات|إصدار العرض|رمز سهم|معجبيك|المعجبين|المعجب الموجود|الإفراج عن الكثير|صندوق الأمتعة|توجيه العميل المتوقع|تصنيفات التصنيف|فئة الحياة|فئة حياة|ضبط النفس|مسند الطول|الملعب|اتصالًا صوتيًا|اتصال صوتي|يقلل من النبات|مخرج رصاص|عينة البدلاء|اختيار القضية|حماية القضية|مدة المقعد|ياقتران|سلك سلك التوصيل/;
  if(literalErrors.test(text($)))fail('Literal translation needs editorial review: '+text($).match(literalErrors)?.[0]);
  $('main a[href]').each((_,node)=>{
    const link=$(node);
    if(!link.text().trim()&&!link.find('img,svg').length&&(!link.attr('aria-label')||link.hasClass('sample-evidence-action')))fail('Empty link text '+link.attr('href'));
  });
  $('main a[href]').each((_,node)=>{const href=$(node).attr('href');if(!href||href.startsWith('#'))return;try{const url=new URL(href,origin);if(url.origin===origin&&paths.includes(url.pathname)&&!$(node).closest('[data-language-switch]').length)fail('Unlocalized internal link '+href);}catch{fail('Invalid link '+href);}});
  rows.push({path:'/ar'+path,title:$('head>title').text(),description,headings:$('main h2,main h3,main h4').length,tables:$('main table').length,arabicCharacters:(text($).match(/[\u0600-\u06ff]/g)||[]).length});
}
const sitemap=await get('/sitemap.xml'),sitemapPaths=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>new URL(match[1]).pathname);
if(!base||sitemapPaths.length)for(const path of paths)for(const prefix of ['','/es','/ar'])if(!sitemapPaths.includes(prefix+path))errors.push({path,message:'Missing sitemap '+prefix});
const report={sourcePages:paths.length,arabicPages:rows.length,sitemapPages:sitemapPaths.length,rows,errors,englishLeaks:leaks};
await mkdir('docs/arabic-localization',{recursive:true});await writeFile('docs/arabic-localization/static-validation.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({...report,rows:undefined},null,2));if(errors.length||leaks.length)process.exitCode=1;
