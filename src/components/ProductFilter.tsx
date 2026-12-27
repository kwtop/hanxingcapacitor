import {localizeTree} from '../i18n/react';
import { useEffect, useRef } from 'react';
import { useCatalogQuery, type CatalogQuery } from '../lib/catalogQuery';
import ImageWithFeedback from './ImageWithFeedback';
import {t,isSpanish,isArabic,currentLocale} from '../i18n/client';
import {sampleQuery,requestedModel} from '../lib/sampleQuery';
import {arabicCount} from '../i18n/arabicSearch.mjs';

type Item = { code:string; slug:string; shortName:string; seriesDescription:string; tagline:string; image:string; imageAlt:string; function:'Run'|'Start'; capacitance:string; voltage:string };
const compactPurposes: Record<string, string> = {
  CBB60: 'Water pumps & single-phase motors',
  CBB61: 'Fans, blowers & appliance motors',
  CBB65: 'HVAC & refrigeration',
  CD60: 'Switched single-phase circuits',
};
const duties = ['All', 'Run', 'Start'] as const;

export default function ProductFilter({ items, children, compact = false, initial = { selection: 'All', query: '' } }: { items: Item[]; children?: React.ReactNode; compact?: boolean; initial?: CatalogQuery }) {
  const [filters, update] = useCatalogQuery(initial, 'duty', duties);
  const search = useRef<HTMLInputElement>(null);
  const match = sampleQuery(filters.query.trim(),currentLocale());
  const visibleItems = items.flatMap(item => {
    const terms = [
      item.code, item.shortName, item.tagline,
      t(item.shortName), t(item.tagline), t(compactPurposes[item.code] ?? ''),
      item.capacitance, item.voltage, item.seriesDescription, t(item.seriesDescription),
    ];
    const result = match(item.code, terms.join(' '));
    return result && (filters.selection === 'All' || item.function === filters.selection)
      ? [{...item, href: '/products/' + item.slug + '/' + result.anchor}] : [];
  });
  const washer = match('CBB60A','washing machine capacitor capacitors washer wash spin run 28 14 µF 250 VAC condensador condensadores capacitor lavadora lavadoras centrifugado lavado مكثف الغسالات غسيل عصر حوضين');
  const washerVisible = !!children && filters.selection !== 'Start' && !!washer;
  // The washer card is supplied by the Astro slot. Preserve its localized path.
  useEffect(() => {
    const link = search.current?.closest('astro-island')?.querySelector<HTMLAnchorElement>('a.washer-product-card');
    if (link) link.hash = washer?.anchor || '';
  }, [washerVisible, washer?.anchor]);
  const requested = requestedModel(filters.query,currentLocale());
  const range = [...items, { code: 'CBB60A', slug: 'washing-machine-capacitors' }].find(item => item.code === requested);
  const count = visibleItems.length + Number(washerVisible);
  return localizeTree(<>
    <div className="catalog-controls"><div className="filter-row" role="group" aria-label="Filter products by duty">{duties.map(label => <button key={label} className={'filter-chip ' + (filters.selection === label ? 'active' : '')} type="button" aria-pressed={filters.selection === label} onClick={() => update({ ...filters, selection: label }, true)}>{label === 'All' ? 'All series' : label + ' duty'}</button>)}</div>
    <p className="catalog-query-count" role="status" aria-live="polite">{isArabic()?arabicCount(count,'series'):<>{count} {isSpanish()&&count===1?'serie mostrada':'series shown'}</>}</p>
    <label className="catalog-query-field">
      <span className="visually-hidden">Search by series code or keyword</span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.8" /><path d="m16 16 5 5" />
      </svg>
      <input ref={search} type="search" value={filters.query} maxLength={120} placeholder="e.g. CBB65 or fan" onChange={event => update({ ...filters, query: event.target.value })} />
    </label></div>
    {count === 0 && <div className="catalog-empty">{range ? <>
      <h2>{isArabic()?'لا توجد عينة مصوّرة مطابقة':isSpanish()?'Ninguna muestra fotografiada coincide':'No exact photo match'}</h2>
      <p><a className="context-link" href={'/products/'+range.slug+'/#specifications'}>{isArabic()?'راجع مواصفات السلسلة':isSpanish()?'Ver las especificaciones de la serie':'See series specifications for'} <bdi>{range.code}</bdi></a></p>
    </> : <><h2>No matching series</h2><p>Try a series code or keyword, such as CBB60 or fan. For a specific capacitance, compare the series ranges below or <a href="/contact/">send your requirements</a>.</p></>}<button className="button secondary" type="button" onClick={() => { update({ selection: 'All', query: '' }, true); search.current?.focus(); }}>Clear filters</button></div>}
    {visibleItems.length > 0 && <div className={'grid four series-catalog' + (compact ? ' series-catalog-compact' : '')}>{visibleItems.map(p => <article className="card product-card" key={p.code}>
      <a className={'image-frame catalog-product-image sample-catalog-image sample-' + p.code} href={p.href} aria-label={'View ' + p.code + ' details'}><ImageWithFeedback src={p.image} alt={p.imageAlt} width={2000} height={2000} sizes="(max-width: 600px) calc((100vw - 64px) / 2), (max-width: 1199px) calc((100vw - 80px) / 2), 330px" retryable={false} errorActionLabel="Open series details to view photographs." /></a>
      <div className="card-body">
        {compact ? <div className="catalog-series-title"><h2 className="card-title"><a href={p.href}>{p.code}</a></h2><span className="catalog-series-duty">{p.seriesDescription}</span></div>
          : <><p className="catalog-duty">{p.function} duty</p><h2 className="card-title"><a href={p.href}>{p.code}<span className="series-name">{p.seriesDescription}</span></a></h2></>}
        <p className="catalog-purpose">{compact ? compactPurposes[p.code] ?? p.tagline : p.tagline}</p>
        <dl className="catalog-ratings" aria-label={`${p.code} published series ranges`}>{p.code === 'CBB65' ? <>
          <div className={compact ? 'catalog-rating-group' : undefined}><dt>{compact ? 'Single' : 'Single run'}</dt><dd><span>2–100 µF</span><span className={compact ? 'catalog-voltage' : undefined}>110–450 VAC</span></dd></div>
          <div className={compact ? 'catalog-rating-group' : undefined}><dt>{compact ? 'Dual' : 'Dual run'}</dt><dd><span>{compact ? <>1+15 to <span className="catalog-no-break">15+80 µF</span></> : '1+15 to 15+80 µF'}</span><span className={compact ? 'catalog-voltage' : undefined}>370–450 VAC</span></dd></div>
        </> : <>
          <div><dt>Capacitance</dt><dd>{p.capacitance}</dd></div>
          <div><dt>AC voltage</dt><dd className={compact ? 'catalog-voltage' : undefined}>{p.voltage}</dd></div>
        </>}</dl>
        <a className={compact ? 'catalog-series-link' : 'card-link'} href={p.href} aria-label={compact ? `View ${p.code} details` : undefined}>{compact ? 'View details' : `View ${p.code} details`}</a>
      </div>
    </article>)}</div>}
    {washerVisible && children}
  </>);
}
