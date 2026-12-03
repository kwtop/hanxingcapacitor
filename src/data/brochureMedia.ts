import media from './brochureMedia.generated.json';

const receptionPhotoBase = '/images/about/hanxing-visit-wide';

/** Presentation assets only. Model specifications and sample evidence stay in their original datasets. */
export const brochureMedia = {
  ...media,
  'reception-visit': {
    src: `${receptionPhotoBase}-800.webp`,
    srcset: [480, 800, 1280, 1672].map(width => `${receptionPhotoBase}-${width}.webp ${width}w`).join(', '),
    width: 800,
    height: 450,
    alt: 'Two people standing in the HAN XING reception area.',
    kind: 'retouched-photograph',
  },
};
export type BrochureMediaName = keyof typeof brochureMedia;
export const findBrochureMedia = (src: string) => Object.values(brochureMedia).find(image => image.src === src);
