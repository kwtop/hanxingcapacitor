import {readFile,writeFile} from 'node:fs/promises';
import {load} from 'cheerio';
import {createHash} from 'node:crypto';
const read=async name=>JSON.parse(await readFile(name,'utf8'));
const inventory=await read('docs/arabic-localization/source-inventory.json');
const dictionary=await read('src/i18n/ar.generated.json'),ui=await read('src/i18n/ar-ui.json');
const blocks=await read('src/i18n/ar-blocks.generated.json'),edits=await read('src/i18n/ar-blocks.edited.json');
const editorial=await read('docs/arabic-localization/editorial-blocks.json');
const prose=await read('src/i18n/ar-prose.edited.json');
for(const[index,value]of Object.entries(editorial)){
  const entry=inventory.blocks[Number(index)];if(!entry)throw new Error('Missing rich-text source '+index);edits[entry.text]=value;
}
for(const entry of inventory.segments){
  if(entry.paths.every(path=>path==='runtime')&&(/[\u4e00-\u9fff]/.test(entry.text)||/^--font-/.test(entry.text)))dictionary[entry.text]=entry.text;
}
// Correct technical terminology only where the source establishes its meaning.
for(const table of [dictionary,blocks,edits])for(const[key,value]of Object.entries(table)){
  let text=value;
  if(/\btolerances?\b/i.test(key))text=text.replace(/للتسامح/g,'للتفاوت المسموح').replace(/التسامح/g,'التفاوت المسموح').replace(/تسامح/g,'تفاوت مسموح');
  if(/\bratings?\b/i.test(key)&&!/\b(?:reviews?|stars?|feedback)\b/i.test(key))text=text.replace(/التقييمات/g,'القيم المقننة').replace(/تقييمات/g,'قيم مقننة');
  if(/\b(?:quotations?|quotes?|quoted)\b/i.test(key)&&!/quotation marks|quoted (?:text|passage|standard)/i.test(key))text=text.replace(/يتم اقتباس التغييرات/g,'تُسعّر التعديلات').replace(/لاقتباس/g,'لتقديم عرض سعر').replace(/الاقتباسات/g,'عروض الأسعار').replace(/الاقتباس/g,'عرض السعر').replace(/اقتباس/g,'عرض سعر').replace(/المقتبس/g,'المعروض');
  if(/\bdut(?:y|ies)\b/i.test(key)&&!/customs|import|tax/i.test(key))text=text.replace(/واجبات دائرة/g,'أنماط عمل الدائرة').replace(/واجبات/g,'أنماط التشغيل').replace(/الواجب/g,'نمط التشغيل').replace(/واجب/g,'نمط التشغيل');
  if(/\bconnections?\b/i.test(key))text=text.replace(/الاتصالات/g,'التوصيلات');
  if(/\brelays?\b/i.test(key))text=text.replace(/التتابع/g,'المرحل');
  if(/\bmating\b/i.test(key))text=text.replace(/التزاوج/g,'الاقتران').replace(/تزاوج/g,'اقتران');
  if(/\bthreads?\b/i.test(key))text=text.replace(/الخيوط/g,'السنون اللولبية').replace(/الخيط/g,'اللولب');
  if(/\bnuts?\b/i.test(key))text=text.replace(/الجوز/g,'الصامولة');
  if(/\bleads?\b/i.test(key)&&!/(?:lead-free|lead content|RoHS)/i.test(key))text=text.replace(/الرصاص/g,'سلك التوصيل').replace(/الخيوط/g,'أسلاك التوصيل');
  if(/\b(?:lead|leads|leaded)\b/i.test(key)&&!/(?:lead-free|lead content|RoHS)/i.test(key))text=text.replace(/توجيه العميل المتوقع/g,'توجيه سلك التوصيل').replace(/العميل المتوقع/g,'سلك التوصيل').replace(/العملاء المتوقعين/g,'أسلاك التوصيل').replace(/المحتوي على الرصاص/g,'المجهز بأسلاك توصيل');
  if(/\blife.class\b/i.test(key))text=text.replace(/فئة الحياة/g,'فئة العمر التصميمي').replace(/فئة عمر الخدمة/g,'فئة العمر التصميمي');
  if(/\bfilm\b/i.test(key))text=text.replace(/الأفلام/g,'الأغشية العازلة');
  if(/\bboots?\b/i.test(key))text=text.replace(/صندوق الأمتعة/g,'الغطاء العازل للأطراف');
  if(/\bpitch\b/i.test(key))text=text.replace(/الملعب/g,'التباعد بين المراكز');
  if(/\bmatch\b/i.test(key))text=text.replace(/المباراة/g,'المطابقة').replace(/مباراة/g,'مطابقة');
  if(/\bbench\b/i.test(key))text=text.replace(/عينة البدلاء/g,'عينة على طاولة الاختبار').replace(/المقعد/g,'طاولة الاختبار');
  if(/\bplants?\b/i.test(key))text=text.replace(/(?<!\p{L})النباتات(?!\p{L})/gu,'المصانع').replace(/(?<!\p{L})النبات(?!\p{L})/gu,'المصنع');
  if(/\bwound[ -]cores?\b/i.test(key))text=text.replace(/نوى الجروح/g,'عناصر المكثفات الملفوفة');
  if(/\bmou?lds?\b/i.test(key))text=text.replace(/العفن/g,'قالب التصنيع');
  if(/\bharness\b/i.test(key))text=text.replace(/الحزام/g,'ضفيرة الأسلاك').replace(/تسخير/g,'ضفيرة أسلاك');
  if(/\bcrimp(?:ed|ing)?\b/i.test(key))text=text.replace(/التجعيد/g,'الكبس').replace(/تجعيد/g,'كبس').replace(/مجعد/g,'مكبوس');
  if(/\btinned\b/i.test(key))text=text.replace(/معلب/g,'مقصدَر');
  if(/\bclearance\b/i.test(key)&&!/customs/i.test(key))text=text.replace(/التخليص/g,'الخلوص').replace(/التصريح/g,'الخلوص');
  if(/\bmat(?:e|es|ing)\b/i.test(key))text=text.replace(/ياقتران/g,'يقترن');
  if(/\b(?:lead|leads|leaded)\b/i.test(key)&&!/(?:lead-free|lead content|RoHS)/i.test(key))text=text.replace(/أسلاك رصاص/g,'أسلاك توصيل').replace(/سلك سلك التوصيل/g,'سلك توصيل');
  text=text.replace(/مواتير/g,'محركات');
  if(/\bMOQ\b/.test(key))text=text.replace(/موك/g,'الحد الأدنى للطلب');
  if(/\brevisions?\b/i.test(key))text=text.replace(/مراجعات/g,'إصدارات');
  if(/\bterminal(?:s)?\b/i.test(key))text=text.replace(/المحطات الطرفية/g,'أطراف التوصيل').replace(/المحطة الطرفية/g,'طرف التوصيل').replace(/المحطات/g,'أطراف التوصيل').replace(/المحطة/g,'طرف التوصيل').replace(/(?<!\p{L})محطة(?!\p{L})/gu,'طرف توصيل');
  if(/\bblade(?:s)?\b/i.test(key))text=text.replace(/الشفرات/g,'ألسنة التوصيل').replace(/الشفرة/g,'لسان التوصيل');
  if(/\benvelope\b/i.test(key))text=text.replace(/أقصى مغلف/g,'الحيز الأقصى بعد التركيب').replace(/المغلف/g,'الحيز المشغول');
  if(/\bcase\b/i.test(key))text=text.replace(/(أبعاد|ابعاد|قطر|طول|حجم|رسم|مادة) الحالة/g,'$1 الغلاف').replace(/علبة معدنية/g,'غلاف معدني');
  text=text.replace(/الشفاء الذاتي/g,'الإصلاح الذاتي').replace(/المحطة الطرفية/g,'طرف التوصيل').replace(/المحطات الطرفية/g,'أطراف التوصيل');
  table[key]=text;
}
for(const entry of prose){
  const sources=entry.kind==='block'?inventory.blocks:inventory.segments;
  const matching=sources.filter(source=>source.text.startsWith(entry.startsWith));
  if(matching.length!==1)throw new Error('Ambiguous/missing Arabic editorial source: '+entry.startsWith+' ('+matching.length+')');
  if(entry.sourceSha256&&createHash('sha256').update(matching[0].text).digest('hex')!==entry.sourceSha256)throw new Error('Arabic paragraph source changed; review the translation: '+entry.startsWith);
  (entry.kind==='block'?edits:dictionary)[matching[0].text]=entry.translation;
}
// Keep reviewed page copy out of the UI dictionary embedded on every page.
Object.assign(dictionary, await read('src/i18n/ar-copy.json'));
// Photo references share the same edited caption as the gallery controls.
for(const[key,value]of Object.entries(dictionary)){
  const photo=key.match(/^(P\d{3} · )(.+)$/);
  if(photo&&ui[photo[2]])dictionary[key]=photo[1]+ui[photo[2]];
  if(key.includes('Right sample'))dictionary[key]=dictionary[key].replace(/العينة الصحيحة/g,'العينة اليمنى');
}
const messages={...dictionary,...ui},missing=inventory.segments.filter(entry=>!messages[entry.text]);
const missingBlocks=[];
for(const entry of inventory.blocks){
  if(blocks[entry.text]||edits[entry.text])continue;
  // Short labels and literal ratings retain their structure. Prose requires
  // an explicit complete-block translation, not word substitution.
  const $=load('<div id="fragment">'+entry.text+'</div>'),fragment=$('#fragment');
  if(fragment.text().split(/\s+/).length>15){missingBlocks.push(entry.text);continue;}
  function walk(node){if(node.type==='text'){const key=node.data.replace(/\s+/g,' ').trim();if(messages[key])node.data=messages[key];}for(const child of node.children||[])walk(child);}
  walk(fragment[0]);edits[entry.text]=fragment.html();
}
// A standalone action must keep its label inside the link. Translation engines
// can move text outside a protected tag, leaving an empty, unclickable button.
for(const[source,translation]of Object.entries({...blocks,...edits})){
  const original=load('<div id="fragment">'+source+'</div>'),target=load('<div id="fragment">'+translation+'</div>');
  const fragment=original('#fragment'),anchor=fragment.children('a');
  if(anchor.length===1&&fragment.contents().length===1&&target('a').length===1&&(ui[anchor.text().trim()]||!target('a').text().trim())){
    const label=anchor.text().trim();
    if(!messages[label])throw new Error('Missing Arabic link label: '+label);
    anchor.text(messages[label]);edits[source]=fragment.html();
  }
}
for(const[source,translation]of Object.entries({...blocks,...edits})){
  const original=load('<div id="fragment">'+source+'</div>'),target=load('<div id="fragment">'+translation+'</div>');
  const links=$=>$('#fragment a[href]').map((_,el)=>$(el).attr('href')).get().sort();
  if(JSON.stringify(links(original))!==JSON.stringify(links(target)))throw new Error('Arabic rich-text links changed: '+source);
  if(target('#fragment a').toArray().some(anchor=>!target(anchor).text().trim()))throw new Error('Empty Arabic rich-text link: '+source);
  if(target('#fragment').find('script,iframe,style,object,embed,img,video,form,input').length)throw new Error('Unexpected Arabic rich-text element');
}
await writeFile('src/i18n/ar.generated.json',JSON.stringify(dictionary,null,2)+'\n');
await writeFile('src/i18n/ar-blocks.generated.json',JSON.stringify(blocks,null,2)+'\n');
await writeFile('src/i18n/ar-blocks.edited.json',JSON.stringify(edits,null,2)+'\n');
const report={sourcePages:inventory.paths.length,sourceSegments:inventory.segments.length,richTextBlocks:inventory.blocks.length,editorialLabels:Object.keys(ui).length,editedBlocks:Object.keys(edits).length,missing:missing.map(entry=>entry.text),missingBlocks};
await writeFile('docs/arabic-localization/coverage.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report));if(missing.length||missingBlocks.length)process.exitCode=1;
