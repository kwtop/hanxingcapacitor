export const washingMachineProduct = {
  slug: 'washing-machine-capacitors',
  path: '/products/washing-machine-capacitors/',
  title: 'Washing machine capacitors',
  image: '/images/real/washing-machine-capacitors/washer-capacitor-lineup.jpg',
  imageAlt: 'Five cylindrical washing machine capacitors with coloured wire leads.',
  hero: {
    src: '/images/generated/site/washing-machine-cbb60a-20261204.png',
    alt: 'Two CBB60A washing machine capacitors on a steel bench, marked 28 + 14 µF and 28 µF at 250 VAC.',
    label: 'CBB60A washing machine capacitors',
  },
  application: 'appliances-and-small-motors',
  guide: '/resources/washing-machine-motor-capacitor-selection/',
};

export const washingMachineSampleRatings = {
  model: 'CBB60A',
  voltage: '250 VAC',
  tolerance: '±5%',
  frequency: '50/60 Hz',
};

export const washingMachineSamples = [
  {
    id: 'washer-cbb60a-28-14',
    capacitance: '28 + 14 µF',
    climaticCategory: '25/85/21',
    connection: 'Four wire leads',
    leadMarkings: '28 µF red–yellow, 14 µF grey–white',
    image: '/images/real/washing-machine-capacitors/washer-cbb60a-28-14.jpg',
    alt: 'CBB60A capacitor marked 28 + 14 µF, with four wire leads.',
    label: 'CBB60A 28 + 14 µF label',
  },
  {
    id: 'washer-cbb60a-28',
    capacitance: '28 µF',
    climaticCategory: '40/85/21',
    connection: 'Two wire leads in a protective sleeve',
    image: '/images/real/washing-machine-capacitors/washer-cbb60a-28.jpg',
    alt: 'CBB60A capacitor marked 28 µF, with two sleeved leads.',
    label: 'CBB60A 28 µF label',
  },
];

export const washingMachineDetails = [
  {
    image: '/images/real/washing-machine-capacitors/washer-cylindrical-case.jpg',
    alt: 'White cylindrical washer capacitor with red, yellow, green and grey leads.',
    caption: 'Cylindrical case with wire leads',
  },
  {
    image: '/images/real/washing-machine-capacitors/washer-mounting-ears.jpg',
    alt: 'Grey washer capacitor with two slotted mounting ears and four wire leads.',
    caption: 'Case with two mounting ears',
  },
];

export function washingMachineInquiryHref({ configuration, request = 'quote' }: {
  configuration?: string;
  request?: 'quote' | 'documents';
} = {}) {
  const params = new URLSearchParams({
    product: washingMachineProduct.slug,
    application: washingMachineProduct.application,
    series: washingMachineSampleRatings.model,
    request,
  });
  if (configuration) params.set('configuration', configuration);
  return `/contact/?${params}#inquiry-form`;
}
