/** Choose the destination from the authored English label before localization. */
export function productSection(href, label) {
  if (!/^(?:https:\/\/www\.hanxingcapacitor\.com)?\/products\/(?:cbb6[015]|cd60)-[\w-]+\/$/.test(href)) return href;
  const target =
    /datasheet|document|drawing/i.test(label) ? 'model-documents' :
    /quote|quotation/i.test(label) ? 'prepare-rfq' :
    /ordering/i.test(label) ? 'pdr-purchasing' :
    /P034|50\s*\+\s*5/i.test(label) && href.includes('/cbb65-') ? 'label-p034-50plus5' :
    /P038/i.test(label) && href.includes('/cd60-') ? 'label-p038-500' :
    /35 µF CBB60/i.test(label) && href.includes('/cbb60-') ? 'label-cbb60-35' :
    /photograph/i.test(label) ? 'sample-photographs' :
    /sample|sizes and leads/i.test(label) ? 'sample-configurations' :
    /specification|rating|range|catalog/i.test(label) ? 'specifications' : '';
  return target ? href + '#' + target : href;
}
