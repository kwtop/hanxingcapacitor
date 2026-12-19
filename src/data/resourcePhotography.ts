/** Guide covers drawn from editorial images and supplied photographs or footage. */
import { comparisonPhotography } from './comparisonPhotography';
import { hanxingPackaging } from './hanxingPackaging';
import { interiorScenes as sourcePhotography } from './sourcePhotography';
import { getImageDelivery } from './imageDelivery';
import { washingMachineProduct } from './washingMachineCapacitors';

type ResourceGuidePhoto = {
  src: string;
  srcset?: string;
  width: number;
  height: number;
  alt: string;
  sourceKind?: string;
};

const image = (name: string, alt: string, directory = 'resources-20261029') => ({
  src: `/images/${directory}/${name}-1280.webp`,
  srcset: [480, 800, 1280, 1536].map(w => `/images/${directory}/${name}-${w}.webp ${w}w`).join(', '),
  width: 1536, height: 1024, alt,
});
const pumpWorkbench = image('cbb60-pump-factory', 'CBB60 capacitor beside a pump motor at an industrial assembly workbench.', 'resource-guides-20261105');
export const resourcePhotography = {
  label: image('label', 'CBB65 metal-can capacitor with its label and terminal groups visible.'),
  series: image('series', 'Cylindrical CBB60, rectangular CBB61 and metal-can CBB65 capacitors.'),
  dimensions: image('dimensions', 'CBB60 capacitor with wire leads beside a caliper.'),
  dual: image('dual', 'CBB65 single-run and dual-run capacitors with two and three terminal groups.'),
};
export const resourceGuidePhotography: Record<string, ResourceGuidePhoto> = {
  'ceiling-fan-capacitor-harness-fit-and-bulk-orders': comparisonPhotography.CBB61,
  'air-conditioner-capacitor-bulk-stock-and-incoming-inspection': image('cbb65-hvac-specifications', 'Two cylindrical CBB65 capacitors with single-run and dual-run terminal groups.', 'buyer-guides-20261130'),
  'refrigeration-compressor-capacitor-selection': image('cd60-replacement', 'Gray and blue CD60 start-capacitor examples with quick-connect and screw terminals.', 'buyer-guides-20261130'),
  'motor-run-capacitor-sample-approval-and-ordering': image('motor-run-qualification', 'White cylindrical run capacitor with wire leads beside a small motor and mounting strap.', 'buyer-guides-20261130'),
  'well-pump-control-box-capacitor-fit-and-sample-approval': comparisonPhotography.CBB60,
  'fan-blower-capacitor-harness-fit-and-bulk-approval': image('cbb61-fan-factory', 'CBB61 capacitor and fan motor components on an industrial assembly bench.', 'resource-guides-20261105'),
  'oem-motor-capacitor-specification': image('supplier-qualification', 'White CBB60 and metal CBB65 capacitor samples beside a caliper on an inspection bench.', 'buyer-guides-20261130'),
  'dual-run-capacitor-bulk-approval-testing': image('cbb65-hvac-specifications', 'Two cylindrical CBB65 capacitors with single-run and dual-run terminal groups.', 'buyer-guides-20261130'),
  'water-pump-capacitor-fit-sample-and-wholesale-approval': pumpWorkbench,
  'motor-capacitor-terminals-wire-leads-and-connector-compatibility': image('cbb61-wire-and-spade', 'Red CBB61-style wire-lead case and black quick-connect capacitor on a workbench.', 'buyer-guides-20261130'),
  'private-label-capacitor-packaging-repeat-orders': hanxingPackaging.station,
  'industrial-motor-start-capacitor-bulk-approval-storage': image('cd60-replacement', 'Gray and blue CD60 start-capacitor examples with quick-connect and screw terminals.', 'buyer-guides-20261130'),
  'washing-machine-capacitor-harness-fit-and-bulk-order': {
    ...getImageDelivery(washingMachineProduct.hero.src)!,
    alt: washingMachineProduct.hero.alt,
  },
  'obsolete-motor-capacitor-cross-reference-and-approval': comparisonPhotography.CBB60,
  'ceiling-fan-capacitor-sections-and-harnesses': comparisonPhotography.CBB61,
  'air-conditioner-capacitor-replacement-by-model': image('cbb65-hvac-specifications', 'Two cylindrical CBB65 capacitors with single-run and dual-run terminal groups.', 'buyer-guides-20261130'),
  'refrigerated-air-dryer-capacitor-replacement': image('cbb65-hvac-factory', 'CBB65 single-run capacitor with protective packing and an HVAC subassembly in an industrial workshop.', 'resource-guides-20261105'),
  'motor-capacitor-life-class-and-reliability-specification': resourcePhotography.label,
  'cbb60-capacitor-dimensions-chart': image('cbb60-mounted-dimensions', 'Stud-mounted white cylindrical capacitor next to a bracket and caliper.', 'buyer-guides-20261130'),
  'iec-60252-1-capacitor-safety-classes': resourcePhotography.label,
  'cbb60-water-pump-capacitor-selection': pumpWorkbench,
  'cbb61-wire-leads-blade-terminals': image('cbb61-wire-and-spade', 'Red CBB61-style wire-lead case and black quick-connect capacitor on a workbench.', 'buyer-guides-20261130'),
  'cbb65-capacitor-temperature-ratings': comparisonPhotography.CBB65,
  'cd60-start-capacitor-duty-cycle': image('guide', 'CD60 start capacitor, contactor and relay at a factory component preparation station.', 'cd60-presentation-20261110'),
  'motor-capacitor-tolerance-test-results': resourcePhotography.label,
  'read-motor-capacitor-label': resourcePhotography.label,
  'cbb60-vs-cbb61-vs-cbb65': resourcePhotography.series,
  'motor-capacitor-order-shipment-checklist': image('cbb65-shipment-packing', 'Hanxing CBB65 capacitor with its blue product box and an open shipping carton holding boxed capacitors.', 'resource-guides-20261129'),
  'dimensions-terminals-mounting': resourcePhotography.dimensions,
  'single-vs-dual-run-capacitors': image('cbb65-hvac-factory', 'CBB65 single-run capacitor with protective packing and an HVAC subassembly in an industrial workshop.', 'resource-guides-20261105'),
  'cbb60-capacitor-selection': comparisonPhotography.CBB60,
  'cbb61-capacitor-ratings-replacement': comparisonPhotography.CBB61,
  'cd60-capacitor-replacement-specifications': image('cd60-replacement', 'Gray and blue CD60 start-capacitor examples with quick-connect and screw terminals.', 'buyer-guides-20261130'),
  'well-irrigation-pump-capacitor-control-box': comparisonPhotography.CBB60,
  'fan-blower-motor-capacitor-selection': image('cbb61-fan-factory', 'CBB61 capacitor and fan motor components on an industrial assembly bench.', 'resource-guides-20261105'),
  'washing-machine-motor-capacitor-selection': resourcePhotography.dimensions,
  'motor-capacitor-failure-diagnosis': resourcePhotography.label,
  'motor-capacitor-manufacturer-qualification': image('supplier-qualification', 'White CBB60 and metal CBB65 capacitor samples beside a caliper on an inspection bench.', 'buyer-guides-20261130'),
  'motor-capacitor-inspection-report-checklist': sourcePhotography.batch,
  'motor-capacitor-manufacturers-china': {
    src: '/images/about/hanxing-company-overview-20261110.webp',
    width: 960,
    height: 544,
    alt: 'Aerial view of the HAN XING facility.',
    sourceKind: 'original-video-frame',
  },
  'china-motor-capacitor-suppliers-pumps-fans-hvac': pumpWorkbench,
  'wholesale-motor-capacitors-china': {
    ...sourcePhotography.dispatch,
    sourceKind: sourcePhotography.dispatch.provenance,
  },
  'wholesale-motor-capacitors-resale-private-label': hanxingPackaging.station,
  'cbb65-capacitor-specifications-bulk-order': image('cbb65-hvac-specifications', 'Two cylindrical CBB65 capacitors with single-run and dual-run terminal groups.', 'buyer-guides-20261130'),
  'motor-capacitor-engineering-change-approval': image('engineering-change-approval', 'Capacitor connection samples and a loose receptacle on an engineering drawing.', 'buyer-guides-20261130'),
  'oem-capacitor-sample-approval': image('private-label-packaging', 'Hanxing CBB65 sample with an assembled blue carton and a flat box blank.', 'buyer-guides-20261130'),
  'motor-run-capacitor-specifications-oem-approval': image('motor-run-qualification', 'White cylindrical run capacitor with wire leads beside a small motor and mounting strap.', 'buyer-guides-20261130'),
  'motor-start-capacitor-duty-switching-qualification': image('motor-start-qualification', 'Gray cylindrical start capacitor and a separate contactor on a bench.', 'buyer-guides-20261130'),
};
