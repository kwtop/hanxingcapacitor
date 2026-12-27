/**
 * Translate both positioned thumbnails and numbered sample-library buttons.
 * @param {string} text
 * @param {(caption: string) => string | null | undefined} translateCaption
 */
export function translatePhotoSelection(text, translateCaption) {
  const reference = /^View photograph (P\d+): (.+)$/.exec(text);
  if (reference) {
    const caption = translateCaption(reference[2]);
    return caption ? `Ver fotografía ${reference[1]}: ${caption}` : undefined;
  }
  const match = /^Select photograph (\d+): (.+)$/.exec(text);
  if (!match) return undefined;
  const caption = translateCaption(match[2]);
  if (!caption) return undefined;
  return `Seleccionar fotografía ${match[1]}: ${caption}`;
}
