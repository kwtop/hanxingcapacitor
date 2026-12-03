import { workshopStorySets } from './workshopPhotos';

// Responsive WebP copies for the About gallery. Source records are kept separately.
export const aboutVisitPhotos = workshopStorySets.about.map((photo) => {
  const base = `/images/about-visits-20261030/${photo.slug}`;
  return {
    slug: photo.slug,
    caption: photo.caption,
    alt: photo.alt,
    src: `${base}-960.webp`,
    srcset: [480, 720, 960, 1086].map((width) => `${base}-${width}.webp ${width}w`).join(', '),
    fullSrc: `${base}-1086.webp`,
    width: 1086,
    height: 1448,
  };
});
