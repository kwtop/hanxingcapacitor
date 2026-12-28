// Restore pinned Noto variable subsets. The SIL OFL license and unicode
// ranges are kept alongside the fonts in public/fonts/arabic.
import {createHash} from 'node:crypto';
import {mkdir,writeFile} from 'node:fs/promises';
const output = new URL('../public/fonts/arabic/v6/',import.meta.url);
const source = 'https://cdn.jsdelivr.net/npm/@fontsource-variable/noto-sans-arabic@6.0.0/files/';
const checksums = {
  arabic: '899a613561d969e720ee279c74fdc881bacad016e494ea350b5b3544c7d8abf1',
  latin: '2deffd58a94bbcdc629582955483d63c1df642d68fb2fe18e59017e3a6c888bb',
};
await mkdir(output,{recursive:true});
for(const [subset,hash] of Object.entries(checksums)){
  const name = 'noto-sans-arabic-'+subset+'-wght-normal.woff2';
  const response = await fetch(source+name,{signal:AbortSignal.timeout(30000)});
  if(!response.ok) throw new Error('Font download '+response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  if(createHash('sha256').update(bytes).digest('hex') !== hash) throw new Error('Unexpected font data for '+name);
  await writeFile(new URL(name,output),bytes);
}
