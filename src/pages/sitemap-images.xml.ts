import type { APIRoute } from 'astro';
import { indexablePages, xmlEscape } from '../lib/seoRoutes';
import { publicSiteReady } from '../lib/publicSite';
import { pageSeo } from '../lib/pageSeo';
import {products} from '../data/site';
import {getProductGallery, featuredSamples} from '../data/productReference';
import {washingMachineSamples, washingMachineDetails, washingMachineProduct} from '../data/washingMachineCapacitors';
import {oemProcessGallery} from '../data/oemWorkshopPhotography';
import {displayImageUrl} from '../data/imageDelivery';
import {guides} from '../data/guides';
import markdownArticles from '../data/markdownArticles.generated.json';
import {markdownGuideImageUrls} from '../data/markdownGuidePhotography';
import {locales,localePath} from '../i18n/routes';

// Use the same public WebP renditions as the galleries, one URL per photo.
function galleryImages(path: string): string[] {
  const product = products.find(p => path === '/products/'+p.slug+'/');
  if (product) return getProductGallery(product.code).map(p => p.src);
  const labels = washingMachineSamples.map(sample => sample.image);
  switch(path) {
    case washingMachineProduct.path: return [...labels,...washingMachineDetails.map(p => p.image)];
    case '/products/photographs/': return [...featuredSamples.map(p=>p.src), ...labels];
    case '/factory/process-gallery/': return oemProcessGallery.filter(c=>c.id!=='dispatch').flatMap(c=>c.photos.map(p=>p.src ?? p.fullSrc));
    case '/factory/': return ['/images/real/film-rolls.jpg','/images/real/winding-equipment.jpg'];
    default: return [];
  }
}
export const prerender = false;
export const GET: APIRoute = ({ site }) => {
  const pages = publicSiteReady(site) ? indexablePages : [];
  // Include each page's actual cover and the delivered Markdown article photos.
  // The three locales share photographs; no private routes or invented captions.
  const entries = pages.flatMap(page => {
    const canonical = new URL(page.path, site).toString();
    const { image } = pageSeo(page.path, page.title, page.description, canonical);
    const guide=guides.find(item=>page.path===`/resources/${item.slug}/`);
    const article=guide&&(markdownArticles as Record<string,{sections:unknown[]}>)[guide.slug];
    const photos=[...new Set([image,...galleryImages(page.path).map(displayImageUrl).filter(src=>src.endsWith('.webp')).map(src=>new URL(src,site).href),...(guide&&article?markdownGuideImageUrls(guide.slug,guide.defaultSeries,article.sections.length).map(src=>new URL(src,site).href):[])])];
    return locales.map(locale=>localePath(page.path,locale)).map(path=>`<url><loc>${xmlEscape(new URL(path,site).href)}</loc>${photos.map(src=>`<image:image><image:loc>${xmlEscape(src)}</image:loc></image:image>`).join('')}</url>`);
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${entries.join('')}</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
