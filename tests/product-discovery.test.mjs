import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { load } from 'cheerio';

const root = '.cloudflare-site';
const origin = 'https://www.hanxingcapacitor.com';
const xml = load(fs.readFileSync(root+'/sitemap.xml','utf8'), {xml:true});
const images = load(fs.readFileSync(root+'/sitemap-images.xml','utf8'), {xml:true});
const pages = new Map();
const language = path => path.match(/^\/(ar|es)\//)?.[1] || 'en';
const product = p => /^\/(?:(?:es|ar)\/)?products\/(?:cbb|cd60|washing-machine)/.test(p);
const variants = ['en','es','ar'];
const dates = new Map(xml('url').toArray().map(node => [new URL(xml(node).find('loc').text()).pathname,xml(node).find('lastmod').text()]));
const groups = new Map();

for(const path of dates.keys()){
  const html=fs.readFileSync(root+path+'index.html','utf8');
  const $=load(html);
  const article=$('script[type="application/ld+json"]').toArray().flatMap(n=>JSON.parse($(n).text())['@graph']??[]).find(x=>x['@type']==='TechArticle');
  const entries= $('main a[href]').toArray().flatMap(n=>{
    const link=$(n);
    if(link.closest('.guide-editorial-meta,.inquiry-callout,.breadcrumbs,.pdr-breadcrumbs,[data-language-switch]').length) return [];
    const url=new URL(link.attr('href'),origin+path);
    return url.origin===origin && product(url.pathname) ? [[url.pathname,url.hash]]:[];
  });
  const locale=language(path);
  const alternates=Object.fromEntries($('link[rel=alternate][hreflang]').toArray().map(n=>[$(n).attr('hreflang'),$(n).attr('href')]));
  const bodyLinks=$('.reader-copy a[href],.review-guide-section-body a[href]').toArray().flatMap(n=>{
    const url=new URL($(n).attr('href'),origin+path);
    return url.origin===origin && product(url.pathname) ? [url.pathname.replace(/^\/(?:ar|es)\//,'/')+url.hash] : [];
  });
  const data={locale,article,entries,bodyLinks,alternates,canonical:$('link[rel=canonical]').attr('href'),lang:$('html').attr('lang'),
    h1:$('h1').length,title:$('title').text().trim(),meta:$('meta[name=description]').attr('content'),
    ids:new Set($('[id]').toArray().map(n=>$(n).attr('id'))),visible:$('.guide-editorial-meta time[data-updated]').text().trim(),
    published:$('.guide-editorial-meta time:not([data-updated])').text().trim(),
    anchorCount:$('.chapter-product-link').length,css:$('style').text().length,
    indexable:!$('meta[name=robots]').attr('content')?.includes('noindex')};
  data.missingAlt=$('img:not([alt]),.sample-photo-open img[alt=""]').length;
  data.repeatedAlt=$('img[alt]').toArray().some(n=>/wider view|sample:.*sample\b/i.test($(n).attr('alt')));
  data.shareImage=$('meta[property="og:image"]').attr('content');
  data.shareAlt=$('meta[property="og:image:alt"]').attr('content');
  data.firstImage=$('main img').first().attr('src');
  pages.set(path,data);
  const key=path.replace(/^\/(?:ar|es)\//,'/');
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(data);
}

test('Public HTML, dates and metadata agree across all three languages',()=>{
  for(const [base,rows] of groups){
    assert.equal(rows.length,3,base);
    assert.equal(new Set(rows.map(row=>row.title)).size,3,base+' localized titles');
    for (const row of rows){
      const path=(row.locale==='en'?'':'/'+row.locale)+base;
      assert.equal(row.canonical,origin+path,path);
      assert.equal(row.h1,1,path);
      assert.equal(row.lang,row.locale,path);
      assert.ok(row.indexable&&row.meta&&row.title,path);
      for(const l of [...variants,'x-default'])assert.equal(row.alternates[l],origin+(l==='es'||l==='ar'?'/'+l:'')+base,path);
      if(row.article){
        assert.equal(row.visible,row.article.dateModified.slice(0,10),path);
        assert.equal(row.published,row.article.datePublished?.slice(0,10)??'',path);
        assert.equal(row.published,rows[0].published,path);
        assert.ok(row.article.author?.name,path);
        assert.equal(row.visible,dates.get(path).slice(0,10),path);
        assert.equal(row.anchorCount,rows[0].anchorCount,path);
        assert.ok(row.bodyLinks.length, path+' lacks an in-text product link');
        assert.deepEqual(row.bodyLinks,rows[0].bodyLinks,path+' translated product references');
      }
    }
  }
});

test('All guide-to-product paths preserve locale and land on a real target',()=>{
  const linked = new Set();
  for(const [path,row] of pages) {
    if(path.endsWith('/products/photographs/')) {
      const anchors = new Set(row.entries.map(([,hash])=>hash));
      for(const id of ['label-p003-25','label-p029-20','label-p034-50plus5','label-p038-500','washer-cbb60a-28','washer-cbb60a-28-14'])assert.ok(anchors.has('#'+id),path+' → '+id);
    }
    if(!row.article)continue;
    assert.ok(row.article.citation?.length,path+' needs documented sources');
    for (const source of row.article.citation) {
      const {origin:host,pathname,hash}=new URL(source);
      if(host===origin && /^#(?:label-|washer-cbb60a-)/.test(hash)) {
        assert.ok(row.entries.some(([p,h])=>p===pathname && h===hash),path+' missing sample link '+source);
      }
    }
    assert.ok(row.entries.length, path+' needs an appropriate product reference');
    for(const [to,hash] of row.entries){
      assert.equal(language(to),row.locale,path+' → '+to);
      assert.ok(pages.has(to),to);
      if(hash)assert.ok(pages.get(to).ids.has(hash.slice(1)),path+' → '+to+hash);
      linked.add(to);
    }
  }
  for(const path of pages.keys())if(product(path))assert.ok(linked.has(path),path);
});

test('Product detail preloads match the displayed gallery and both section links resolve',()=>{
  for(const [path,row] of pages) {
    if(!product(path))continue;
    const $=load(fs.readFileSync(root+path+'index.html','utf8'));
    const hero=$('.pg-main img').first(), preload=$('link[rel=preload][as=image]');
    assert.equal(preload.length,1,path);
    assert.ok(hero.attr('srcset') && hero.attr('sizes'),path);
    assert.equal(preload.attr('imagesrcset'),hero.attr('srcset'),path);
    assert.equal(preload.attr('imagesizes'),hero.attr('sizes'),path);
    const jumps=$('.pdr-hero-actions a.spec-jump').toArray().map(n=>$(n).attr('href'));
    assert.deepEqual(jumps,['#specifications',path.includes('washing-machine')?'#sample-ratings':'#sample-configurations'],path);
    for(const href of jumps)assert.ok(row.ids.has(href.slice(1)),path+href);
  }
});

test('Image sitemap contains product and workshop photos delivered as WebP',()=>{
  for(const entry of images('url').toArray()){
    const path=new URL(images(entry).children('loc').text()).pathname;
    const sources=images(entry).find('image\\:loc').toArray().map(n=>images(n).text());
    if(product(path)||path.endsWith('/factory/process-gallery/'))assert.ok(sources.length>1,path);
    assert.equal(sources.length,new Set(sources).size,path);
    for(const src of sources){
      const url=new URL(src);
      assert.equal(url.origin,origin);
      assert.ok(url.pathname.endsWith('.webp')&&fs.existsSync(root+decodeURIComponent(url.pathname)),src);
    }
  }
  for(const route of ['interaction-preview','previews/buyer-guide-v4','previews/satechi-home'])assert.ok(!fs.existsSync(root+'/'+route+'/index.html'));
  assert.ok(fs.existsSync(root+'/404.html'));
});

test('Arabic diameter symbols and dimensions stay in the same left-to-right group',()=>{
  const $=load(fs.readFileSync(root+'/ar/resources/cbb60-capacitor-dimensions-chart/index.html','utf8'));
  const measurements=$('.resource-article-heading bdi[dir=ltr]').toArray().map(el=>$(el).text());
  assert.ok(measurements.some(text=>/^Ø45\s*×\s*90\s*mm$/.test(text)));
});

test('P018 guide rows and washer quotation forms lead to the matching sample series',()=>{
  for(const prefix of ['', '/es', '/ar']){
    const get=route=>load(fs.readFileSync(root+prefix+'/resources/'+route+'/index.html','utf8'));
    const fan=get('cbb61-capacitor-ratings-replacement');
    const links=fan('main table a[href*="#label-p018-"]').toArray();
    assert.deepEqual(links.map(a=>new URL(fan(a).attr('href'),origin).pathname+new URL(fan(a).attr('href'),origin).hash),
      ['4p5','5','6'].map(id=>prefix+'/products/cbb61-fan-capacitor/#label-p018-'+id));
    for(const guide of ['washing-machine-capacitor-harness-fit-and-bulk-order','washing-machine-motor-capacitor-selection']){
      const $=get(guide);
      assert.equal($('#details-to-send select[name=series]').val(),'CBB60A');
      assert.equal($('#details-to-send input[name=application]').val(),'appliances-and-small-motors');
      assert.equal($('#details-to-send input[name=guide]').val(),guide);
    }
  }
});

test('A connection and a rating must belong to one sample, in all three languages',async()=>{
  const { build } = await import('esbuild');
  const bundle=await build({entryPoints:['src/lib/sampleQuery.ts'],bundle:true,write:false,format:'esm',platform:'node'});
  const {sampleQuery}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'));
  const tests=[
    ['CBB60','25 µF wire leads stud','label-p003-25'],['CBB60','35 µF stud',null],
    ['CBB61','5 µF wire leads',null],['CBB61','4.5 MFD blade terminals','label-p018-4p5'],
    ['CBB65','single 50 + 5 µF',null],['CBB65','dual run 20uF',null],
    ['CBB65','dual 50+5 µF 450 VAC','label-p034-50plus5'],['CBB65','50/5 µF','label-p034-50plus5'],['CBB65','45/5 440VAC',null],
    ['CBB60A','28+14µF 4-wire','washer-cbb60a-28-14'],['CBB60A','28µF 4-wire',null],
    ['CBB61','4,5 µF terminales planos','label-p018-4p5','es'],['CBB61','6 µF cables',null,'es'],
    ['CBB65','doble 20 µF',null,'es'],['CBB60','25µF espárrago','label-p003-25','es'],
    ['CBB61','٤٫٥ ميكروفاراد أطراف مسطحة','label-p018-4p5','ar'],['CBB61','٥ ميكروفاراد أسلاك',null,'ar'],
    ['CBB65','مزدوج ٢٠ ميكروفاراد',null,'ar'],['CD60','٥٠٠ ميكروفاراد ٣٠٠ فولت','label-p038-500','ar'],
  ];
  for (const [series,query,id,locale='en'] of tests){
    const match=sampleQuery(series+' '+query,locale);
    assert.deepEqual(match(series,'wire leads stud single dual blade terminals'),id?{anchor:'#'+id}:null,query);
  }
  assert.equal(sampleQuery('CBB61 5 µF','en')('CBB61','', 'P023'),null);
});

test('Localized sample links, video sources and image sitemap match the actual page',()=>{
  const md=JSON.parse(fs.readFileSync('.backend-functions/public-markdown.json','utf8'));
  for(const prefix of ['', '/es', '/ar']){
    const read=path=>load(fs.readFileSync(root+prefix+path+'index.html','utf8'));
    const $=read('/applications/');
    assert.equal($('.app-product a[href="'+prefix+'/products/washing-machine-capacitors/#sample-ratings"]').length,1);
    assert.equal(read('/contact/')('#contact-inquiry-form input[value=CBB60A]').length,1);
    for(const path of ['/about/','/factory/','/factory/process-gallery/','/factory/packing-and-dispatch/']){
      const html=read(path);
      const videos=html('main video');
      assert.ok(videos.length);
      videos.each((_,el)=>{
        const src=html(el).find('source').attr('src'),poster=html(el).attr('poster');
        for(const asset of [src,poster]){
          assert.ok(asset && fs.existsSync(root+asset),asset);
          assert.ok(md[prefix+path].markdown.includes(origin+asset),asset);
        }
      });
    }
  }
  for(const node of images('url').toArray()){
    const path=new URL(images(node).children('loc').text()).pathname;
    const html=fs.readFileSync(root+path+'index.html','utf8').split('<main').at(-1).split('</main>')[0];
    for(const loc of images(node).find('image\\:loc').toArray())assert.ok(html.includes(new URL(images(loc).text()).pathname),path);
  }
});

test('Product photographs and application previews have descriptive, consistent text',()=>{
  for(const [path,page] of pages){
    assert.equal(page.missingAlt,0,path);
    assert.ok(!page.repeatedAlt,path+' repeats a generic gallery label');
    if(/^\/(?:(?:ar|es)\/)?applications\/[^/]+\/$/.test(path)){
      assert.equal(page.shareImage,origin+page.firstImage,path);
      assert.ok(page.shareAlt?.trim(),path);
    }
  }
});
