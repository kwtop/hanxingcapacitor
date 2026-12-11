import type { APIRoute } from 'astro';
import { indexablePages, xmlEscape } from '../lib/seoRoutes';
import { publicSiteReady } from '../lib/publicSite';
import { pageSeo } from '../lib/pageSeo';
import {guides} from '../data/guides';
import markdownArticles from '../data/markdownArticles.generated.json';
import {markdownGuideImageUrls} from '../data/markdownGuidePhotography';
import {locales,localePath} from '../i18n/routes';

export const prerender = false;
export const GET: APIRoute = ({ site }) => {
  const pages = publicSiteReady(site) ? indexablePages : [];
  // Include each page's actual cover and the delivered Markdown article photos.
  // English and Spanish share photographs; no private routes or invented captions.
  const entries = pages.flatMap(page => {
    const canonical = new URL(page.path, site).toString();
    const { image } = pageSeo(page.path, page.title, page.description, canonical);
    const guide=guides.find(item=>page.path===`/resources/${item.slug}/`);
    const article=guide&&(markdownArticles as Record<string,{sections:unknown[]}>)[guide.slug];
    const photos=[...new Set([image,...(guide&&article?markdownGuideImageUrls(guide.slug,guide.defaultSeries,article.sections.length).map(src=>new URL(src,site).href):[])])];
    return locales.map(locale=>localePath(page.path,locale)).map(path=>`<url><loc>${xmlEscape(new URL(path,site).href)}</loc>${photos.map(src=>`<image:image><image:loc>${xmlEscape(src)}</image:loc></image:image>`).join('')}</url>`);
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${entries.join('')}</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
