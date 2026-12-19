import originals from './sourcePhotography.generated.json';
import interiorEdits from './interiorEdits.generated.json';
import banners from './sourceBanners.generated.json';

/** Original supplied photography / video stills, resized and encoded without new scene content. */
export const sourcePhotography = originals;
/** Product presentations edited with the four user-selected capacitor photographs as references. */
export const sourceBanners = banners;
// Keep the original set for the homepage and product pages. Interior renditions
// share the supplied image's alt and original path, with separate edit provenance.
export const interiorScenes = { ...originals };
for (const key of Object.keys(interiorEdits) as (keyof typeof interiorEdits)[]) {
  Object.assign(interiorScenes, { [key]: { ...originals[key], ...interiorEdits[key] } });
}
const photosBySrc = new Map([...Object.values(originals), ...Object.values(interiorScenes)].map(image => [image.src, image]));
export const findSourcePhotography = (src: string) => photosBySrc.get(src);
