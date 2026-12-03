import images from './interiorPhotography.generated.json';
import { hanxingPackaging } from './hanxingPackaging';

const aboutInquiryBase = '/images/about/hanxing-inquiry-20261129';

/** Inner-page editorial photography. Original labels and documentary media remain separate. */
export const interiorPhotography = {
  ...images,
  'packing-scene': hanxingPackaging.station,
  'about-inquiry': {
    src: `${aboutInquiryBase}-720.webp`,
    srcset: [480, 720, 944].map(width => `${aboutInquiryBase}-${width}.webp ${width}w`).join(', '),
    width: 720,
    height: 450,
    alt: 'CBB60, CBB61, CBB65 and CD60 motor capacitors on a steel workbench.',
  },
};
export const findInteriorPhotography = (src: string) => src === images['packing-scene'].src
  ? hanxingPackaging.station
  : Object.values(interiorPhotography).find(image => image.src === src);
