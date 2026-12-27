import {localizeTree} from '../i18n/react';
import { useEffect, useRef, useState } from 'react';
import { useCatalogQuery, type CatalogQuery } from '../lib/catalogQuery';
import ImageWithFeedback from './ImageWithFeedback';
import PhotoViewer from './PhotoViewer';
import {t,isSpanish,isArabic,currentLocale} from '../i18n/client';
import {sampleQuery,requestedModel} from '../lib/sampleQuery';
import {arabicCount} from '../i18n/arabicSearch.mjs';
import { sampleEvidence } from '../data/sampleEvidence';
import { getImageDelivery, zoomImageUrl } from '../data/imageDelivery';

type SamplePhoto = { id: string; series: string; label: string; alt?: string; thumb: string; src: string; originalSrc?: string; zoomSrc?: string; thumbWidth?: number; thumbHeight?: number };
const destinations: Record<string,string> = {
  CBB60: 'cbb60-motor-run-capacitor', CBB61: 'cbb61-fan-capacitor',
  CBB65: 'cbb65-air-conditioner-capacitor', CD60: 'cd60-start-capacitor',
  CBB60A: 'washing-machine-capacitors',
};
const knownSeries = Object.keys(destinations);
function detailLink(photo: SamplePhoto) {
  const labels=sampleEvidence.filter(item=>item.reference===photo.id && item.series===photo.series);
  const anchor = photo.series==='CBB60A' ? photo.id : labels.length===1 ? labels[0].id : 'sample-configurations';
  return '/products/'+destinations[photo.series]+'/#'+anchor;
}
const groups = ['All', ...knownSeries, 'Additional samples'];
const displaySeries = (group: string) => group === 'Additional samples' ? 'Other / unidentified samples' : group;

export default function SamplePhotoLibrary({ photographs, series, initial = { selection: 'All', query: '' }, previewState }: { photographs: SamplePhoto[]; series?: string; initial?: CatalogQuery; previewState?: 'loading' | 'error' }) {
  const [filters, update] = useCatalogQuery(initial, 'series', groups);
  const [limit,setLimit] = useState(8);
  const [active, setActive] = useState<number | null>(null);
  const search = useRef<HTMLInputElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const focusNext = useRef<number | null>(null);
  const filter = series || filters.selection;
  const requested = requestedModel(filters.query,currentLocale());
  const match = sampleQuery(filters.query.trim(),currentLocale());
  const items = photographs.flatMap(photo => {
    if (filter !== 'All' && photo.series !== filter) return [];
    const result = match(photo.series, [photo.id, photo.series, photo.label, t(photo.label), photo.alt,
      photo.series === 'CBB60A' ? t('Washing machine capacitors') : ''].join(' '), photo.id);
    if (!result) return [];
    const href = !destinations[photo.series] ? undefined : result.anchor ? '/products/'+destinations[photo.series]+'/'+result.anchor : detailLink(photo);
    return [{...photo, href}];
  });
  useEffect(() => { setLimit(8); setActive(null); }, [filters.selection, filters.query]);
  useEffect(() => {
    if (focusNext.current !== null) { grid.current?.querySelectorAll<HTMLButtonElement>('.sample-photo-open')[focusNext.current]?.focus(); focusNext.current = null; }
  }, [limit]);
  const viewerPhotos = items.map(photo => ({ ...photo, id: photo.series==='CBB60A' ? 'CBB60A' : photo.id, src: photo.zoomSrc ?? zoomImageUrl(photo.src), note: photo.series==='CBB60A' ? undefined : 'A P reference identifies the photograph, not an approved model or stock item.', inquiryHref: photo.series==='CBB60A' ? '/contact/?product=washing-machine-capacitors&application=appliances-and-small-motors&series=unknown&request=quote&configuration='+photo.id+'#inquiry-form' : `/contact/?${knownSeries.includes(photo.series) ? 'series=' + photo.series + '&' : ''}photo=${encodeURIComponent(photo.id)}` }));
  return localizeTree(<div className="sample-library">
    {!series && <div className="sample-library-filters" role="group" aria-label="Filter sample photographs">{groups.map(group => <button type="button" key={group} aria-pressed={filter === group} onClick={() => update({ ...filters, selection: group }, true)}>{displaySeries(group)}<span>{group === 'All' ? photographs.length : photographs.filter(x => x.series === group).length}</span></button>)}</div>}
    <div className="catalog-query-toolbar"><label className="catalog-query-field"><span>Search photo reference or description</span><input ref={search} type="search" value={filters.query} maxLength={120} placeholder="e.g. P034 or CBB65" onChange={event => update({ ...filters, query: event.target.value })} /></label><p className="catalog-query-count" role="status">{isArabic()?arabicCount(items.length):<>{items.length} {items.length === 1 ? 'photograph' : 'photographs'} {isSpanish()?(items.length===1?'encontrada':'encontradas'):'found'}</>}</p></div>
    {items.length === 0 && <div className="catalog-empty"><h2>No matching photographs</h2>{destinations[requested] ? <p><a className="context-link" href={'/products/'+destinations[requested]+'/#specifications'}>{isArabic()?'راجع مواصفات السلسلة':isSpanish()?'Ver las especificaciones de la serie':'See series specifications for'} <bdi>{requested}</bdi></a></p> : <p>Try a P reference, choose another series, or clear the filters.</p>}<button type="button" className="button secondary" onClick={() => { update({ selection: 'All', query: '' }, true); search.current?.focus(); }}>Clear filters</button></div>}
    <div ref={grid} className="sample-library-grid">{items.slice(0,limit).map((photo, index) => <figure key={photo.id}>
      <button className="sample-photo-open" type="button" aria-label={photo.series==='CBB60A' ? photo.label : `View photograph ${photo.id}: ${photo.label}`} onClick={() => setActive(index)}><ImageWithFeedback key={photo.src} src={getImageDelivery(photo.src) ? photo.src : photo.thumb} sizes="(max-width: 600px) calc(100vw - 48px), 320px" alt={photo.alt || photo.label} width={640} height={640} loading="lazy" retryable={false} previewState={index === 0 ? previewState : undefined} /></button>
      <figcaption>{photo.series!=='CBB60A' && <strong>{photo.id}</strong>}{knownSeries.includes(photo.series) ? <a className="context-link" href={photo.href}>{photo.series}</a> : <span>{displaySeries(photo.series)}</span>}<span>{photo.label}</span></figcaption>
    </figure>)}</div>
    <div className="sample-library-footer"><p aria-live="polite">{isArabic()?`الصور المعروضة: ${Math.min(limit,items.length)} من ${items.length}`:<>Showing {Math.min(limit,items.length)} of {items.length} {items.length === 1 ? 'photograph' : 'photographs'}</>}</p>{limit < items.length && <button type="button" className="button secondary" onClick={() => { focusNext.current = limit; setLimit(n => n + 12); }}>Show more photographs</button>}</div>
    <p className="sample-library-reference-note">Include the photograph reference, required rating and connection details in your inquiry.</p>
    <PhotoViewer photos={viewerPhotos} active={active} onSelect={setActive} onClose={() => setActive(null)} previewState={previewState} />
  </div>);
}
