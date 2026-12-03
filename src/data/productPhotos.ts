export type ProductGalleryPhoto = { src: string; thumb?: string; label: string; alt: string; srcset?: string; width?: number; height?: number; thumbSrcset?: string; thumbWidth?: number; thumbHeight?: number; zoomSrc?: string };

export const productPhotos: Record<string, ProductGalleryPhoto[]> = {
  CBB60: [
    { src: '/images/real/cbb60-hanxing-wired.jpg', label: '35 µF · 450 VAC wired sample', alt: 'A Hanxing-marked CBB60 sample labelled 35 µF and 450 VAC, with two insulated leads.' },
    { src: '/images/real/cbb60-five-wire-lead-studs-20261129.jpg', label: 'Five wire-lead samples with threaded studs', alt: 'Five white cylindrical CBB60 samples with insulated wire leads and threaded base studs.' },
    { src: '/images/real/cbb60-three-wire-lead-samples-20261129.jpg', label: 'Three cylindrical wire-lead samples', alt: 'Three upright white CBB60 capacitor samples with black wire leads and printed markings.' },
    { src: '/images/real/cbb60-five-wire-lead-samples-20261129.jpg', label: 'Five cylindrical wire-lead samples', alt: 'Five upright white CBB60 capacitor samples of different sizes with black wire leads.' },
    { src: '/images/real/cbb60-17.jpg', label: 'Wired sample', alt: 'A CBB60 sample with several coloured leads.' },
    { src: '/images/real/cbb60-16.jpg', label: 'Cylindrical body and lead exit', alt: 'A cylindrical CBB60 capacitor sample with an insulated lead.' },
    { src: '/images/real/cbb60-18.jpg', label: 'Base stud and lead clearance', alt: 'Two CBB60 samples showing leads and a threaded base stud.' },
  ],
  CBB61: [
    { src: '/images/real/cbb61-13.jpg', label: '4.5 / 5 / 6 µF · 450 VAC samples', alt: 'Three rectangular CBB61 samples labelled 4.5, 5 and 6 µF at 450 VAC, with blade terminals.' },
    { src: '/images/real/cbb61-two-lead-black-green-20261129.jpg', label: 'Black and green two-wire samples', alt: 'Four black and green rectangular CBB61 samples with two black wire leads each.' },
    { src: '/images/real/cbb61-multi-lead-molded-foot-20261129.jpg', label: 'Multi-lead samples with molded mounting foot', alt: 'Two black CBB61 samples with multiple insulated leads and a molded mounting foot.' },
    { src: '/images/real/cbb61-multi-lead-metal-tabs-20261129.jpg', label: 'Multi-lead samples with metal mounting tabs', alt: 'Two black CBB61 samples with multiple insulated leads and metal mounting tabs.' },
    { src: '/images/real/cbb61-14.jpg', label: 'Different case and rating examples', alt: 'Several CBB61 rectangular capacitor samples.' },
    { src: '/images/real/cbb61-leads-10.jpg', label: 'Wire-lead housings', alt: 'Two CBB61 capacitor samples with red wire leads.' },
  ],
  CBB65: [
    { src: '/images/real/cbb65-2.jpg', label: '20 µF · 450 VAC sample', alt: 'A CBB65 metal-can capacitor sample marked 20 µF and 450 VAC, with its terminal end visible.' },
    { src: '/images/real/cbb65-4.jpg', label: 'Sample and carton', alt: 'A CBB65 capacitor sample beside a printed carton.' },
    { src: '/images/real/cbb65-dual-run-7.jpg', label: 'Dual-run 50+5 µF sample', alt: 'A CBB65 dual-run capacitor sample marked 50+5 µF and 450 VAC.' },
  ],
  CD60: [
    { src: '/images/real/cd60-25.jpg', label: '500 µF · 300 VAC sample', alt: 'A cylindrical CD60 motor-start capacitor sample marked 500 µF and 300 VAC.' },
    { src: '/images/real/cd60-detail-69.jpg', label: 'Rating and terminal view', alt: 'A CD60 sample showing its printed rating and blade terminals.' },
  ],
};
