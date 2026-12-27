import type { WorkshopPhoto } from './workshopPhotos';
import { interiorScenes as sourcePhotography } from './sourcePhotography';

const photo = (slug: keyof typeof sourcePhotography, caption: string, alt: string): WorkshopPhoto => {
  const source = sourcePhotography[slug];
  return {
    slug, caption, alt,
    src: source.src, srcset: source.srcset, width: source.width, height: source.height,
    originalSrc: source.original, illustrative: false,
    frame: source.frame === 'portrait' ? 'portrait' : 'landscape',
  };
};

export const processGallery = [
  {
    id: 'film-equipment',
    eyebrow: '01 / Equipment',
    title: 'Film and production equipment',
    intro: 'Film reels and rollers at the processing equipment, with closer views of tooling, controls and operator workstations.',
    photos: [
      photo('02-film-machine', 'Film-processing equipment', 'Enclosed film-processing equipment and rollers'),
      photo('07-reel-equipment', 'Reels on the line', 'Reels and automated equipment'),
      photo('01-film-control', 'Control panel', 'Control display beside workshop equipment'),
      photo('03-machine-output', 'Tooling and output path', 'Metal tooling and output path on a machine'),
      photo('04-workstation-operator', 'CBB65 assembly station', 'CBB65 capacitors on a rotary assembly table beside a tray of capacitors.'),
      photo('05-line-wide', 'Equipment line', 'Equipment line and operator in the workshop'),
      photo('06-press-worker', 'Press workstation', 'Operator working beside a press'),
    ],
  },
  {
    id: 'can-assembly',
    eyebrow: '02 / Assembly',
    title: 'Metal cases and capacitor assembly',
    intro: 'Metal can bodies at assembly benches. The close views show open ends, fixtures and terminal arrangements.',
    photos: [
      photo('09-assembly-machine', 'Assembly equipment', 'Metal-can capacitors held in fixtures on a rotary assembly machine.'),
      photo('08-can-sorting', 'Sorting can bodies', 'Worker sorting metal can bodies at a table'),
      photo('10-assembly-hand', 'Guiding a can', 'Gloved hand guiding a metal can at equipment'),
      photo('11-bench-detail', 'Bench work', 'Gloved hand at a component workbench'),
      photo('12-can-arrangement', 'Arranging can bodies', 'Worker arranging can bodies'),
      photo('13-terminal-array', 'Terminal ends', 'Metal can bodies with terminal ends in a tray'),
      photo('14-press-detail', 'Press tooling', 'Press tooling at a workshop station'),
      photo('15-cans-on-table', 'Metal cans on the table', 'Metal can assemblies on a worktable'),
      photo('16-gloved-can', 'Terminal cover and metal case', 'Close-up of a worker handling the lid of a metal capacitor can.'),
      photo('17-empty-cans', 'Open metal cases', 'Rows of open metal capacitor cans under a dispensing nozzle.'),
      photo('18-can-grid', 'Can bodies in rows', 'Rows of metal can bodies being handled'),
      photo('19-equipment-station', 'Workstation close-up', 'Gloved hands and a metal part at a workshop station'),
      photo('20-component-pile', 'Component bin', 'Small cylindrical parts in a work bin'),
      photo('21-can-machine', 'Screen printing on metal cases', 'A metal capacitor can beneath a screen-printing frame with blue ink.'),
    ],
  },
  {
    id: 'finish-pack',
    eyebrow: '03 / Finish',
    title: 'Electrical equipment and packing',
    intro: 'An electrical equipment display, can bodies separated in trays and individual product boxes at the packing workstations.',
    photos: [
      photo('23-tray-racks', 'Can bodies in trays', 'Rows of metal can bodies held in cardboard trays'),
      photo('25-packing-worker', 'Packing individual boxes', 'Worker handling blue individual boxes at a packing station'),
      photo('22-blue-cartons', 'CBB65 shipping cartons', 'Stacked blue HAN XING CBB65 shipping cartons secured with white straps.'),
      photo('24-test-display', 'Electrical equipment display', 'Electrical testing equipment display'),
      photo('26-boxing-table', 'Boxes at the table', 'Worker arranging individual boxes at a table'),
      photo('27-bench-rows', 'Rows beside the workstation', 'Worker beside rows of metal can bodies'),
    ],
  },
  {
    id: 'dispatch',
    eyebrow: '04 / Dispatch',
    title: 'Pallets and loading',
    intro: 'Wrapped cartons on pallets outside the warehouse, a forklift at the loading area and cartons being handled at the truck.',
    photos: [
      photo('28-outdoor-pallets', 'Pallets outside', 'Wrapped cartons on pallets outside a warehouse'),
      photo('29-lift-to-truck', 'Lift toward the truck', 'Forklift lifting wrapped cartons toward a truck'),
      photo('30-truck-handover', 'Cartons at the truck', 'People handling cartons at a red truck'),
    ],
  },
] as const;
