// Explicit maintenance command. Builds a translation draft from public source
// text; it never runs in the browser, development server or release pipeline.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {arabicTerms,preservedNames} from '../src/i18n/arabicGlossary.mjs';
const root=new URL('../',import.meta.url);
const technicalPass=process.argv.includes('--technical-pass');
const commercialPass=process.argv.includes('--commercial-pass');
const mechanicalPass=process.argv.includes('--mechanical-pass');
const inventory=JSON.parse(await readFile(new URL('docs/arabic-localization/source-inventory.json',root),'utf8'));
const target=new URL('src/i18n/ar.generated.json',root),blockTarget=new URL('src/i18n/ar-blocks.generated.json',root);
let messages={},blocks={};
try{messages=JSON.parse(await readFile(target,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
try{blocks=JSON.parse(await readFile(blockTarget,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
const escaped=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const names=new RegExp(preservedNames.sort((a,b)=>b.length-a.length).map(escaped).join('|'),'gi');
const terms=new RegExp('\\b(?:'+arabicTerms.map(([en])=>escaped(en)).sort((a,b)=>b.length-a.length).join('|')+')\\b','gi');
const glossary=new Map(arabicTerms.map(([en,ar])=>[en.toLowerCase(),ar]));
function protect(text){
  const values=[];const token=value=>{const key='HXPH'+String(values.length).padStart(5,'0');values.push([key,value]);return key;};
  let prepared=text.replace(/<[^>]+>/g,token).replace(/https?:\/\/[^\s<]+|[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi,token);
  prepared=prepared.replace(names,token).replace(terms,value=>token(glossary.get(value.toLowerCase())));
  prepared=prepared.replace(/(?:CBB\d+[A-Z]?|CD\d+|IEC\s*\d+(?:-\d+)?|EN\s*\d+(?:-\d+)?|GB\s*\/\s*T\s*\d+(?:\.\d+)?|P\d{3}|(?:µF|μF|uF|°C|MΩ|Ω)|\b(?:CQC|CE|SH|OEM|HVAC|AC|DC|VAC|VDC|Hz|kHz|mm|cm|mfd|FAN|HERM|COMMON)\b|\d+(?:[.,]\d+)?|[±µμ°])/g,(value,offset,whole)=>{
    // Digits inside placeholders must never be masked a second time.
    const before=whole.slice(Math.max(0,offset-4),offset);return before==='HXPH'?value:token(value);
  });
  return {prepared,restore(value){
    for(const[key,original]of values){const count=value.split(key).length-1;if(count!==1)throw new Error('Placeholder mismatch '+key+' ('+count+')');value=value.replace(key,original);}
    if(/HXPH\d/.test(value))throw new Error('Unresolved translation placeholder');
    return value;
  }};
}
function preserve(text){return !/[a-z]{2}/i.test(text.replace(names,'').replace(/(?:CBB\d+[A-Z]?|CD\d+|VAC|AC|DC|IEC|EN|µF|μF|Hz|mm|SH|CQC|CE|P\d+|OEM|HVAC|\b[LDWHCV]\b)/g,''))||/^© \d{4} Hangzhou Zebang/.test(text);}
const reviewed=JSON.parse(await readFile(new URL('src/i18n/ar-ui.json',root),'utf8'));
const edited=JSON.parse(await readFile(new URL('src/i18n/ar-blocks.edited.json',root),'utf8'));
const jobs=[...inventory.segments.map(({text})=>({text,out:messages})),...inventory.blocks.map(({text})=>({text,out:blocks}))].filter(job=>{
  if(technicalPass)return !reviewed[job.text]&&!edited[job.text]&&/\b(?:leads?|terminals?|wound|winding|can|case|duty|relay)\b/i.test(job.text)&&/يؤدي|الرصاص|الخيوط|المحطة|المحطات|الجرح|المجروح|متعرج|الواجب|واجب|التتابع|حالة|قضية|يمكن التعامل|المعادن العمل/.test(job.out[job.text]||'');
  if(commercialPass)return !reviewed[job.text]&&!edited[job.text]&&/\b(?:quotations?|quote|quoted|ratings?|clearance|envelope|revision|lead|order)\b/i.test(job.text)&&/اقتباس|المقتبس|السائبة|مغلف|التقييمات|تقييمات|تصاريح|تحمل الرصاص|مراجعة الرسم|محتويات الاقتباس|من الاقتباس إلى النظام/.test(job.out[job.text]||'');
  if(mechanicalPass)return !reviewed[job.text]&&!edited[job.text]&&/\b(?:nuts?|threads?|boots?|spades?|receptacles?|crimp|stack|mating|leads?|terminal)\b/i.test(job.text)&&/الجوز|جوز|خيط|خيوط|حذاء|أحذية|مجرفة|المجارف|أوعية|وعاء|العقص|تزاوج|كومة|مكدس|التمهيد|الرصاص|المحطة|الخيوط/.test(job.out[job.text]||'');
  return !job.out[job.text]&&!reviewed[job.text]&&!edited[job.text];
});
let done=0;const failures=[];let saving=Promise.resolve();
async function save(){saving=saving.then(async()=>{await writeFile(target,JSON.stringify(messages,null,2)+'\n');await writeFile(blockTarget,JSON.stringify(blocks,null,2)+'\n');});await saving;}
async function translate(job){
  if(preserve(job.text)){job.out[job.text]=job.text;return;}
  const {prepared,restore}=protect(job.text);
  for(let attempt=0;attempt<5;attempt++){
    try{
      const url=new URL('https://translate.googleapis.com/translate_a/single');for(const[k,v]of Object.entries({client:'gtx',sl:'en',tl:'ar',dt:'t',q:prepared}))url.searchParams.set(k,v);
      const response=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!response.ok)throw new Error('Translation HTTP '+response.status);
      const result=await response.json();const translated=restore(result[0].map(item=>item[0]||'').join(''));
      if(!/[\u0600-\u06ff]/.test(translated)&&/[a-z]{3}/i.test(job.text.replace(names,'')))throw new Error('No Arabic text in translation');
      job.out[job.text]=translated;return;
    }catch(error){if(attempt===4){failures.push({text:job.text,error:error.message});return;}await new Promise(resolve=>setTimeout(resolve,Math.min(10000,500*2**attempt)));}
  }
}
const batches=[];let batch=[],size=0;
for(const job of jobs){if(preserve(job.text)){job.out[job.text]=job.text;done++;continue;}const item={job,...protect(job.text)};if(size+item.prepared.length>3600&&batch.length){batches.push(batch);batch=[];size=0;}batch.push(item);size+=item.prepared.length+25;}
if(batch.length)batches.push(batch);
let index=0,lastSaved=0;
await Promise.all(Array.from({length:technicalPass||commercialPass||mechanicalPass?2:4},async()=>{while(index<batches.length){const items=batches[index++];
  try{
    const q=items.map((item,i)=>`HXSEG${String(i).padStart(4,'0')}\n${item.prepared}`).join('\n\n');
    const url=new URL('https://translate.googleapis.com/translate_a/single');for(const[k,v]of Object.entries({client:'gtx',sl:'en',tl:'ar',dt:'t',q}))url.searchParams.set(k,v);
    const response=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!response.ok)throw new Error('Translation HTTP '+response.status);
    const result=await response.json(),text=result[0].map(item=>item[0]||'').join('');
    const parts=text.split(/HXSEG\s*\d{4}\s*\n?/).slice(1);
    if(parts.length!==items.length)throw new Error('Batch boundary mismatch');
    const values=items.map((item,i)=>item.restore(parts[i].trim()));
    for(let i=0;i<items.length;i++)items[i].job.out[items[i].job.text]=values[i];
  }catch{for(const item of items)await translate(item.job);}
  done+=items.length;if(done-lastSaved>=100){lastSaved=done;await save();console.log(JSON.stringify({completed:done,total:jobs.length,failed:failures.length}));}
  await new Promise(resolve=>setTimeout(resolve,technicalPass||commercialPass||mechanicalPass?1000:100));
}}));
await save();
await writeFile(new URL('docs/arabic-localization/translation-failures.json',root),JSON.stringify(failures,null,2)+'\n');
console.log(JSON.stringify({completed:done,total:jobs.length,failed:failures.length,segments:Object.keys(messages).length,blocks:Object.keys(blocks).length}));
if(failures.length)process.exitCode=1;
