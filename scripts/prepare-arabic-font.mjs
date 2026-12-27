import {mkdir,writeFile} from 'node:fs/promises';
const root=new URL('../public/fonts/arabic/',import.meta.url);await mkdir(root,{recursive:true});
const response=await fetch('https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400..700&display=swap',{headers:{'User-Agent':'Mozilla/5.0 Chrome/130.0.0.0 Safari/537.36'},signal:AbortSignal.timeout(30000)});
if(!response.ok)throw new Error('Font CSS '+response.status);let css=await response.text();
let index=0;for(const url of new Set([...css.matchAll(/url\((https:\/\/[^)]+)\)/g)].map(match=>match[1]))){
  const file='noto-sans-arabic-'+(++index)+'.woff2',font=await fetch(url,{signal:AbortSignal.timeout(30000)});if(!font.ok)throw new Error('Font download '+font.status);
  const bytes=Buffer.from(await font.arrayBuffer());
  if(bytes.toString('ascii',0,4)!=='wOF2')throw new Error('Expected WOFF2 data. Keep the verified local fonts until the source is converted.');
  await writeFile(new URL(file,root),bytes);css=css.replaceAll(url,'/fonts/arabic/'+file);
}
await writeFile(new URL('noto-sans-arabic.css',root),css);
const license=await fetch('https://raw.githubusercontent.com/google/fonts/main/ofl/notosansarabic/OFL.txt',{signal:AbortSignal.timeout(30000)});if(!license.ok)throw new Error('Font license '+license.status);await writeFile(new URL('OFL.txt',root),await license.text());
console.log(JSON.stringify({font:'Noto Sans Arabic',selfHostedSubsets:index,license:'SIL Open Font License 1.1'}));
