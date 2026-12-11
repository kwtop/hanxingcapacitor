import publicPaths from './publicPaths.json';
export const locales = ['en', 'es', 'ar'] as const;
export type Locale = typeof locales[number];
export const localeLabels: Record<Locale,string> = {en:'English',es:'Español',ar:'العربية'};
export const translatedPaths = new Set([...publicPaths, '/thank-you/', '/404/']);
export function englishPath(path: string) { return path.replace(/^\/(?:es|ar)(?=\/|$)/,'') || '/'; }
export const localePath = (path:string,locale:Locale) => (locale==='en'?'':'/'+locale)+englishPath(path);
export const spanishPath = (path: string) => localePath(path,'es');
export const arabicPath = (path: string) => localePath(path,'ar');
export function alternates(path: string, origin: string) {
  const source=englishPath(path);
  return publicPaths.includes(source) ? [
    ...locales.map(lang=>({lang,href:new URL(localePath(source,lang),origin).href})),
    {lang:'x-default',href:new URL(source,origin).href},
  ] : [];
}
