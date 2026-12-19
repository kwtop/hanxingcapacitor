import { interiorScenes as oemWorkshopImages, sourcePhotography } from './sourcePhotography';
import { processGallery } from './processGallery';
import type { WorkshopPhoto } from './workshopPhotos';

export { oemWorkshopImages };
export type OemWorkshopName = keyof typeof oemWorkshopImages;
export type OemWorkshopPhoto = WorkshopPhoto & { fullSrc: string };

export function oemWorkshopPhoto(name: OemWorkshopName, caption: string): OemWorkshopPhoto {
  const source = oemWorkshopImages[name];
  return {
    slug: name, caption, ...source, fullSrc: sourcePhotography[name].src,
    frame: source.width > source.height ? 'landscape' : 'portrait',
    fit: 'contain'
  };
}

export const oemProcessGallery = processGallery.map(chapter => ({
  ...chapter,
  photos: chapter.photos.map(photo => oemWorkshopPhoto(photo.slug as OemWorkshopName, photo.caption)),
}));
