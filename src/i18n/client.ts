// Only the current page's interactive strings are sent to the browser.
// Prose stays in server-rendered HTML; no translation request or DOM observer.
import publicPaths from './publicPaths.json';
import {englishPath,type Locale} from './routes';
import {arabicMessage} from './arabicMessage.mjs';
import {translatePhotoSelection} from './translatePhotoSelection.mjs';
const paths = new Set([...publicPaths, '/thank-you/']);
let messages: Record<string,string> | undefined;
export const isSpanish = () => typeof document !== 'undefined' && document.documentElement.lang === 'es';
export const currentLocale = ():Locale => typeof document!=='undefined'&&['es','ar'].includes(document.documentElement.lang)?document.documentElement.lang as Locale:'en';
export const isArabic = () => currentLocale()==='ar';
export const isLocalized = () => currentLocale()!=='en';
const normalized=(value:string)=>value.replace(/\s+/g,' ').trim();
export function t(value:string):string {
  if(!isLocalized()||!value)return value;
  messages ??= JSON.parse(document.getElementById('hx-locale-messages')?.textContent || '{}');
  if(isArabic())return arabicMessage(value,messages||{});
  const text=normalized(value);const direct=messages?.[text];
  if(direct)return (value.match(/^\s*/)?.[0]||'')+direct+(value.match(/\s*$/)?.[0]||'');
  let match;
  const patterns:[RegExp,string][]=[
    [/^Enlarge (.+)$/,'Ampliar: '],[/^Expand (.+)$/,'Desplegar '],[/^Collapse (.+)$/,'Plegar '],
    [/^Play (.+)$/,'Reproducir: '],[/^Replay (.+)$/,'Repetir: '],[/^Loading (.+)$/,'Cargando: '],[/^Retry (.+)$/,'Reintentar: '],
    [/^Sample reference: (.+)$/,'Referencia de muestra: '],[/^Photograph: (.+)$/,'Fotografía: '],[/^Application: (.+)$/,'Aplicación: '],
    [/^Product: (.+)$/,'Producto: '],[/^Guide: (.+)$/,'Guía: '],[/^Request: (.+)$/,'Solicitud: '],[/^Series: (.+)$/,'Serie: '],
    [/^Return to (CBB6[015]|CD60)$/,'Volver a '],
  ];
  for(const [regex,prefix]of patterns)if((match=text.match(regex)))return prefix+t(match[1]);
  const selection=translatePhotoSelection(text,t);
  if(selection)return selection;
  if((match=text.match(/^View photograph (P\d+): (.+)$/)))return `Ver fotografía ${match[1]}: ${t(match[2])}`;
  if((match=text.match(/^(CBB6[015]|CD60) product view$/)))return `Vista del producto ${match[1]}`;
  if((match=text.match(/^(CBB6[015]|CD60) sample photographs$/)))return `Fotografías de muestras ${match[1]}`;
  if((match=text.match(/^View (CBB6[015]|CD60) details$/)))return `Ver detalles del ${match[1]}`;
  if((match=text.match(/^(CBB6[015]|CD60) published series ranges$/)))return `Intervalos publicados de la serie ${match[1]}`;
  if((match=text.match(/^(Run|Start) duty$/)))return match[1]==='Run'?'Servicio de marcha':'Servicio de arranque';
  if((match=text.match(/^(Run|Start|Motor run|Motor start|Fan run|HVAC run) capacitor$/)))return `${t(match[1])}: condensador`;
  if((match=text.match(/^(P\d{3} · )(.+)$/)))return match[1]+t(match[2]);
  if((match=text.match(/^(.+) Reference: (.+)$/)))return `${t(match[1])} Referencia: ${match[2]}`;
  if((match=text.match(/^Configuration ID: (.+)$/)))return `ID de configuración: ${match[1]}`;
  if((match=text.match(/^Photograph ID: (.+)$/)))return `ID de fotografía: ${match[1]}`;
  return value;
}
export function localHref(value:string):string {
  if(!isLocalized()||!value||value.startsWith('#')||/^(?:mailto:|tel:)/.test(value))return value;
  const url=new URL(value,typeof location==='undefined'?'https://www.hanxingcapacitor.com':location.href);
  if(!['www.hanxingcapacitor.com','hanxingcapacitor.com',typeof location==='undefined'?'':location.hostname].includes(url.hostname))return value;
  const source=englishPath(url.pathname);
  return paths.has(source)?'/'+currentLocale()+source+url.search+url.hash:value;
}
export function initLanguageLinks(){
  const disclosures = [...document.querySelectorAll<HTMLDetailsElement>('.hx-language-disclosure')];
  disclosures.forEach(disclosure => {
    const trigger = disclosure.querySelector<HTMLElement>('summary')!;
    const options = [...disclosure.querySelectorAll<HTMLAnchorElement>('a')];
    disclosure.addEventListener('toggle', () => {
      if (disclosure.open) disclosures.forEach(other => { if (other !== disclosure) other.open = false; });
    });
    disclosure.addEventListener('keydown', event => {
      if (event.key === 'Escape' && disclosure.open) {
        event.preventDefault(); disclosure.open = false; trigger.focus();
      }
      const index = options.indexOf(document.activeElement as HTMLAnchorElement);
      if (event.target === trigger && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault(); disclosure.open = true;
        options[event.key === 'ArrowDown' ? 0 : options.length - 1]?.focus();
      } else if (index >= 0 && ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        options[event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length]?.focus();
      }
    });
    disclosure.addEventListener('focusout', event => { if (!disclosure.contains(event.relatedTarget as Node | null)) disclosure.open = false; });
    disclosure.addEventListener('click', event => { if ((event.target as Element).closest('a')) disclosure.open = false; });
    document.addEventListener('pointerdown', event => { if (!disclosure.contains(event.target as Node)) disclosure.open = false; });
  });

  document.addEventListener('click',event=>{
    const link=event.target instanceof Element?event.target.closest<HTMLAnchorElement>('[data-language-switch] a[href]'):null;
    if(!link)return;
    const url=new URL(link.href);url.search=location.search;url.hash=location.hash;link.href=url.href;
  });
}
