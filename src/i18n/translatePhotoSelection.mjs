/**
 * Translate a thumbnail label with its current position in the gallery.
 * @param {string} text
 * @param {(caption: string) => string | null | undefined} translateCaption
 */
export function translatePhotoSelection(text, translateCaption) {
  const match = /^Select photograph (\d+): (.+)$/.exec(text);
  if (!match) return undefined;
  const caption = translateCaption(match[2]);
  if (!caption) return undefined;
  return `Seleccionar fotografía ${match[1]}: ${caption}`;
}
