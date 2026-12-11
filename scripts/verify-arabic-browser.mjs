import {createRequire} from 'node:module';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
const require=createRequire('C:/Users/Administrator/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const {chromium}=require('playwright');
const base=process.argv[2]||'http://127.0.0.1:4341';
const folder='docs/arabic-localization',dictionary={...JSON.parse(await readFile('src/i18n/ar.generated.json','utf8')),...JSON.parse(await readFile('src/i18n/ar-ui.json','utf8'))};
await mkdir(folder,{recursive:true});
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const errors=[],rows=[],interactions=[],payloads=[];let activePage;
const paths=['/ar/','/ar/products/','/ar/products/cbb65-air-conditioner-capacitor/','/ar/products/washing-machine-capacitors/','/ar/about/','/ar/resources/','/ar/resources/read-motor-capacitor-label/','/ar/resources/cbb65-capacitor-temperature-ratings/','/ar/contact/'];
try{
  for(const width of [1440,1024,768,390]){
    const context=await browser.newContext({viewport:{width,height:1000},locale:'ar-SA',deviceScaleFactor:1});
    await context.route('**/api/**',async route=>{
      const path=new URL(route.request().url()).pathname;
      if(path.includes('inquiries')&&route.request().method()==='POST'){payloads.push(route.request().postDataJSON());await route.fulfill({status:201,contentType:'application/json',body:JSON.stringify({saved:true,reference:'HX-AR-LOCAL-001'})});}
      else await route.fulfill({status:path.includes('public-config')?200:204,contentType:'application/json',body:path.includes('public-config')?JSON.stringify({siteKey:'',formToken:'isolated-arabic-ui-token'}):''});
    });
    const page=await context.newPage();
    activePage=page;
    page.on('pageerror',error=>errors.push({width,path:page.url(),type:'pageerror',message:error.message}));
    page.on('console',message=>{if(message.type()==='error'&&/hydration|Hydration|Minified React|server rendered|did not match/.test(message.text()))errors.push({width,path:page.url(),type:'hydration',message:message.text().slice(0,16000)});});
    for(const path of paths){
      const response=await page.goto(base+path,{waitUntil:'domcontentloaded'});assert.equal(response.status(),200,path);await page.waitForTimeout(600);
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
      const geometry=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,font:getComputedStyle(document.body).fontFamily,loaded:document.fonts.check('16px "Noto Sans Arabic"')}));
      if(geometry.scrollWidth>width+1)errors.push({width,path,type:'overflow',geometry});
      if(!geometry.loaded||!geometry.font.includes('Noto Sans Arabic'))errors.push({width,path,type:'font',geometry});
      const texts=await page.locator('body').evaluate(body=>{const out=[],walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){if(!node.parentElement.closest('script,style')){const value=node.textContent.replace(/\s+/g,' ').trim();if(value)out.push(value);}}for(const node of body.querySelectorAll('[aria-label],[placeholder],img[alt]'))for(const name of ['aria-label','placeholder','alt'])if(node.getAttribute(name))out.push(node.getAttribute(name).trim());return out;});
      const leaked=[...new Set(texts.filter(text=>dictionary[text]&&dictionary[text]!==text))];if(leaked.length)errors.push({width,path,type:'English',leaked});
      if(path==='/ar/'||path==='/ar/products/washing-machine-capacitors/'||path==='/ar/resources/read-motor-capacitor-label/')await page.screenshot({path:`${folder}/${path==='/ar/'?'home':path.includes('washing-machine')?'washing-machine':'label-guide'}-${width}.png`,fullPage:path!=='/ar/'});
      rows.push({width,path,...geometry});
    }
    await page.goto(base+'/ar/products/washing-machine-capacitors/',{waitUntil:'domcontentloaded'});await page.waitForTimeout(600);
    await page.locator('.pg-main').click();const viewer=page.locator('dialog.interactive-photo-viewer');await viewer.waitFor({state:'visible'});
    const initial=await viewer.locator('.photo-viewer-controls [role="status"]').textContent();await viewer.press('ArrowLeft');
    assert.notEqual(await viewer.locator('.photo-viewer-controls [role="status"]').textContent(),initial);assert.match(await viewer.locator('img').getAttribute('alt'),/[\u0600-\u06ff]/);
    await viewer.press('Escape');assert.ok(!await viewer.isVisible());interactions.push({width,check:'label zoom, RTL gallery keyboard and Escape',passed:true});
    await page.goto(base+'/ar/products/',{waitUntil:'domcontentloaded'});await page.waitForTimeout(600);
    await page.locator('input[type="search"]').fill('كابستور مروحة');
    await page.waitForTimeout(250);assert.ok(await page.locator('.series-catalog .product-card').count()>0,'Arabic product search');
    assert.match(await page.locator('.series-catalog').textContent(),/CBB61/);interactions.push({width,check:'Arabic regional keyword product search',passed:true});
    if(width<1170){await page.locator('.menu-toggle').click();const language=page.locator('.mobile-language-switch a[hreflang="ar"]');await language.waitFor({state:'visible'});await language.scrollIntoViewIfNeeded();assert.ok(await language.isVisible());await page.locator('.menu-toggle').click();interactions.push({width,check:'mobile three-language navigation',passed:true});}
    await page.goto(base+'/ar/contact/?series=CBB60&product=washing-machine-capacitors&configuration=washer-cbb60a-28-14',{waitUntil:'domcontentloaded'});await page.waitForTimeout(600);
    await page.locator('#contact-inquiry-form button[type="submit"]').click();
    const validation=await page.locator('[name="name"]').evaluate(input=>input.validationMessage);assert.match(validation,/[\u0600-\u06ff]/);
    await page.locator('[name="name"]').fill('اختبار محلي');await page.locator('[name="company"]').fill('شركة اختبار');
    await page.locator('[name="email"]').fill('arabic-qa@example.invalid');await page.locator('[name="country"]').fill('السعودية');
    await page.locator('[name="message"]').fill('طلب اختبار محلي لمكثفات الغسالات بكمية 1000 قطعة.');
    await page.locator('#contact-inquiry-form button[type="submit"]').click();
    await page.waitForFunction(()=>!document.getElementById('inquiry-result').hidden);
    assert.match(await page.locator('#inquiry-result').textContent(),/وصلنا طلبك/);
    assert.equal(payloads.at(-1).language,'ar');assert.match(payloads.at(-1).context,/CBB60A/);assert.match(payloads.at(-1).context,/28 \+ 14 µF/);assert.match(payloads.at(-1).context,/250 VAC/);
    interactions.push({width,check:'Arabic validation and inquiry payload',passed:true});
    await context.close();
  }
}catch(error){const diagnostic=activePage&&!activePage.isClosed()?await activePage.evaluate(()=>({url:location.href,status:document.getElementById('prepare-status')?.textContent,result:document.getElementById('inquiry-result')?.textContent,fields:[...document.querySelectorAll('#contact-inquiry-form input,#contact-inquiry-form textarea')].map(input=>({name:input.name,value:input.value,valid:input.validity.valid,message:input.validationMessage,checked:input.checked}))})):null;errors.push({type:'assertion',message:error.stack,diagnostic});}finally{await browser.close();}
const report={checkedAt:new Date().toISOString(),base,viewports:[1440,1024,768,390],rows,interactions,errors,inquiryTests:'browser API mocked; actual persistence tested separately in isolated local D1',payloads};
await writeFile(folder+'/browser-validation.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({pages:rows.length,interactions:interactions.length,errors},null,2));if(errors.length)process.exitCode=1;
