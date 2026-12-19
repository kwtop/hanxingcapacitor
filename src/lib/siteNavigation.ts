// Resolve nested public routes once for both the server and the hydrated menu.
export function navState(path: string, item: { href: string; children?: { href: string }[] }, parent?: string) {
  if (path === item.href) return 'page';
  if (item.href === parent || item.children?.some(child => path === child.href) ||
      (item.href !== '/' && item.children?.length && path.startsWith(item.href))) return 'true';
  return undefined;
}

// Small line drawings stay sharp at menu size without loading a second set of product photos.
const washer = 'M4 3h16v18H4zM4 8h16M7 5.5h2M8 14.5a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z';
const paths: Record<string, string> = {
  'cbb60-motor-run-capacitor': 'M6 8a6 2 0 1 0 12 0 6 2 0 1 0-12 0v11a6 2 0 0 0 12 0V8M10 7V4l-2-2m6 5V4l2-2',
  'cbb61-fan-capacitor': 'M3 8h18v12H3zM6 8V4h3v4m6 0V4h3v4m-9 6h6',
  'cbb65-air-conditioner-capacitor': 'M5 6a7 2 0 1 0 14 0 7 2 0 1 0-14 0v13a7 2 0 0 0 14 0V6M9 5V2m6 3V2M5 10c3 2 11 2 14 0',
  'cd60-start-capacitor': 'M6 6a6 2 0 1 0 12 0 6 2 0 1 0-12 0v13a6 2 0 0 0 12 0V6M10 5V2m4 3V2m-1 9-3 3h4l-3 3',
  'washing-machine-capacitors': washer,
  'appliances-and-small-motors': washer,
  'photographs': 'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M15 9a1 1 0 1 0 2 0 1 1 0 1 0-2 0Z',
  'pumps-and-water-systems': 'M3 13a6 6 0 1 0 12 0 6 6 0 1 0-12 0M7 13a2 2 0 1 0 4 0 2 2 0 1 0-4 0M9 7V4h6M15 3v3m0 4h6v7h-7M4 21h16',
  'fans-and-ventilation': 'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M11 10c-4-6 7-7 2 0m1 1c6-4 7 7 0 2m-1 1c4 6-7 7-2 0m-1-1c-6 4-7-7 0-2',
  'hvac-and-refrigeration': 'M2 4h20v9H2zM5 10h14M8 16q0 4-4 4m8-4v5m4-5q0 4 4 4',
  'oem': 'M3 3h9l10 10-9 9L3 12zM7 7a1 1 0 1 0 2 0 1 1 0 1 0-2 0Z',
  'factory': 'M3 21V4h4l1 8 6-4v4l7-4v13zM7 17h1m3 0h1m3 0h1',
  'process-gallery': 'M2 7h5l2-3h6l2 3h5v13H2zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z',
  'packing-and-dispatch': 'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10m-5-17 9 5',
  'articles': 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  'buying-guide': 'M2 5h13v12H8m-4 0H2V5m13 4h4l3 4v4h-2m-4 0h-1M4 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0m12 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  'faq': 'M3 17V4h18v14H9l-6 4zM10 9a2 2 0 1 1 3 1.7q-1 .4-1 1.3m0 2.5v.1',
};

export function navDrawing(href: string) {
  return paths[href.split('/').filter(Boolean).at(-1) ?? ''];
}
