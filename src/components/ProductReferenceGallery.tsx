import {localizeTree} from '../i18n/react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { ReferenceGalleryPhoto } from '../data/productReference';
import ImageWithFeedback from './ImageWithFeedback';
import PhotoViewer from './PhotoViewer';
import { findPolishedMedia } from '../data/imagePolish';
import { getImageDelivery, zoomImageUrl } from '../data/imageDelivery';

type GalleryPhoto = ReferenceGalleryPhoto & { inquiryHref?: string };
type GalleryDisplay = Pick<GalleryPhoto, 'src' | 'alt' | 'inquiryHref'> & { label?: string };

function frameStyle(framing: ReferenceGalleryPhoto['framing']): CSSProperties | undefined {
  if (!framing) return undefined;
  return {
    '--pg-frame-scale': framing.scale,
    '--pg-frame-origin': framing.origin,
  } as CSSProperties;
}

function galleryImageSizes(scale: number) {
  const width = (value: number) => Math.round(value * scale);
  return `(max-width: 800px) calc(${width(100)}vw - ${width(48)}px), (max-width: 1199px) ${width(54)}vw, (max-width: 1420px) ${width(58)}vw, ${width(800)}px`;
}

export default function ProductReferenceGallery({ photos: originals, code, display }: { photos: GalleryPhoto[]; code: string; display?: GalleryDisplay }) {
  const delivery = display && getImageDelivery(display.src);
  const photos: GalleryPhoto[] = display ? [{
    ...display,
    ...delivery,
    thumb: delivery?.thumb ?? findPolishedMedia(display.src)?.thumb,
    label: display.label ?? `${code} product view`,
  }, ...originals] : originals;
  const [active, setActive] = useState(0);
  const [viewing, setViewing] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const lastTracked = useRef(active);
  const photo = photos[active];

  function step(delta: number) { setActive(i => (i + delta + photos.length) % photos.length); }

  useEffect(() => {
    if(lastTracked.current!==active){if(!viewing)window.dispatchEvent(new CustomEvent('hx:track',{detail:{type:'image_view',options:{product:code,position:'product_gallery'}}}));lastTracked.current=active;}
    const track = rail.current;
    const thumb = track?.children[active] as HTMLElement | undefined;
    if (track && thumb) {
      if (thumb.offsetLeft < track.scrollLeft) track.scrollLeft = thumb.offsetLeft;
      else if (thumb.offsetLeft + thumb.offsetWidth > track.scrollLeft + track.clientWidth) track.scrollLeft = thumb.offsetLeft + thumb.offsetWidth - track.clientWidth;
    }
  }, [active,code,viewing]);

  if (!photo) return null;
  const viewerPhotos = photos.map((item, index) => ({
    ...item, src: item.zoomSrc ?? zoomImageUrl(item.src), series: code,
    note: display && index === 0 ? undefined : 'The photographed part is a reference, not a confirmed order configuration.',
    inquiryHref: item.inquiryHref ?? `/contact/?series=${code}${display && index === 0 ? '' : '&photo=' + encodeURIComponent(item.id || `${code}-photo-${index + 1 - (display ? 1 : 0)}`)}`,
  }));
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => { touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; },
    onTouchEnd: (e: React.TouchEvent) => {
      const start = touchStart.current; touchStart.current = null;
      if (!start || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - start.x, dy = e.changedTouches[0].clientY - start.y;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
    },
  };

  return localizeTree(<div className={'pdr-gallery pg-gallery' + (display ? ' ss-product-gallery' : '')} id="sample-photographs" data-photo-kind={display && active === 0 ? 'display' : 'sample'}>
    <div className="pg-stage" {...swipe}>
      <button
        type="button"
        className="pdr-main-photo pg-main"
        data-photo-framed={photo.framing ? true : undefined}
        style={frameStyle(photo.framing)}
        onClick={() => setViewing(true)}
        aria-label={`Enlarge ${photo.label}`}
      >
        <ImageWithFeedback key={photo.src} src={photo.src} alt={photo.alt}
          width={photo.width ?? 2000} height={photo.height ?? 2000}
          sizes={galleryImageSizes(photo.framing?.scale ?? 1)}
          fetchPriority={active === 0 ? 'high' : 'auto'} retryable={false} />
      </button>
      <button className="pg-step pg-previous" type="button" onClick={() => step(-1)} aria-label={display ? 'Previous product view' : 'Previous sample photograph'}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg></button>
      <button className="pg-step pg-next" type="button" onClick={() => step(1)} aria-label={display ? 'Next product view' : 'Next sample photograph'}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg></button>
    </div>
    <div ref={rail} className="pg-filmstrip" role="group" aria-label={`${code} sample photographs`} onKeyDown={event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? photos.length - 1 : (active + (event.key === 'ArrowRight' ? 1 : -1) + photos.length) % photos.length;
        setActive(next); (rail.current?.children[next] as HTMLElement | undefined)?.focus();
      }
    }}>
      {photos.map((item, index) => (
        <button key={item.src} type="button"
          aria-label={`Select photograph ${index + 1}: ${item.label}`}
          aria-pressed={active === index} data-photo-framed={item.framing ? true : undefined}
          style={frameStyle(item.framing)} onClick={() => setActive(index)}>
          <img src={item.thumb || item.src} srcSet={item.thumbSrcset}
            sizes={item.thumbSrcset && (item.framing ? '320px' : '(max-width: 800px) 80px, (max-width: 1199px) 104px, 144px')}
            alt="" width={item.thumbWidth ?? 120} height={item.thumbHeight ?? 120}
            loading="lazy" fetchPriority="low" decoding="async" />
        </button>
      ))}
    </div>
    <div className="pg-caption-row"><div className="pg-caption" aria-live="polite"><strong>{photo.label}</strong><span>{active + 1} / {photos.length}</span></div></div>
    <PhotoViewer photos={viewerPhotos} active={viewing ? active : null} onSelect={setActive} onClose={() => setViewing(false)} />
  </div>);
}
