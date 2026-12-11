import type { APIRoute } from 'astro';
import { indexablePages, xmlEscape } from '../lib/seoRoutes';
import { publicSiteReady } from '../lib/publicSite';
import { contentModifiedAt } from '../data/contentRevisions';
import esMetadata from '../i18n/es-metadata.json';
import arMetadata from '../i18n/ar-metadata.json';
import {locales,localePath,alternates} from '../i18n/routes';
export const prerender = false;
export const GET: APIRoute = ({ site }) => {
  const pages = publicSiteReady(site) ? indexablePages : [];
  // Dates come from actual editorial changes, never from the build clock.
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${pages.flatMap(page=>locales.map(lang=>{
    const path=localePath(page.path,lang),metadata=lang==='ar'?arMetadata:esMetadata;
    const modified=lang==='en'?contentModifiedAt[page.path]:(metadata.pageModifiedAt as Record<string,string>)[page.path]||metadata.modifiedAt;
    return `<url><loc>${xmlEscape(new URL(path,site).toString())}</loc>${modified?`<lastmod>${xmlEscape(modified)}</lastmod>`:''}${alternates(page.path,site!.origin).map(link=>`<xhtml:link rel="alternate" hreflang="${link.lang}" href="${xmlEscape(link.href)}"/>`).join('')}</url>`;
  })).join('')}</urlset>`;
  return new Response(body,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
