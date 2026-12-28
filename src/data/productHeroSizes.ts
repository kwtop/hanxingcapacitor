/** Keep the preload and the gallery on the same candidate, including tablet widths. */
export function productHeroSizes(scale = 1) {
  const width = (value: number) => Math.round(value * scale);
  return `(max-width: 599px) calc(${width(100)}vw - ${width(48)}px), (max-width: 800px) ${width(550)}px, (max-width: 1199px) ${width(54)}vw, (max-width: 1420px) ${width(58)}vw, ${width(800)}px`;
}
