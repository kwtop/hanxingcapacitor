import {guideExamples,type PhotoExample} from './guideExamples';
import {washingMachineSamples} from './washingMachineCapacitors';
import {hanxingPackaging} from './hanxingPackaging';
import {interiorScenes as sourcePhotography} from './sourcePhotography';
import {getGuidePhotoRetouch} from './guidePhotoRetouch';
import {getFramedPhotography} from './framedPhotography';
import {displayImageUrl} from './imageDelivery';

type Placement={section:number;photo:PhotoExample};
const cbb60=guideExamples['dimensions-terminals-mounting'].photos[0];
const cbb61=guideExamples['read-motor-capacitor-label'].photos[1];
const leads=guideExamples['dimensions-terminals-mounting'].photos[1];
const single=guideExamples['single-vs-dual-run-capacitors'].photos[0];
const dual=guideExamples['single-vs-dual-run-capacitors'].photos[1];
const cd60=guideExamples['start-vs-run-capacitors'].photos[1];
const photo=(p:PhotoExample,section=2):Placement=>({section,photo:p});
const packing:PhotoExample={src:hanxingPackaging['26-boxing-table'].src,alt:hanxingPackaging['26-boxing-table'].alt,title:'Individual and outer packaging',text:'Match the approved box and carton configuration to the purchase order.'};
const film:PhotoExample={src:sourcePhotography['film-floor'].src,alt:sourcePhotography['film-floor'].alt,title:'Film-processing room',text:'Production equipment and the selected capacitor model have separate qualification records.'};
const testing:PhotoExample={src:sourcePhotography.testing.src,alt:sourcePhotography.testing.alt,title:'Equipment in the test area',text:'A photograph identifies the equipment setting; the model report supplies test conditions and results.'};
const washer=(n:number):PhotoExample=>({src:washingMachineSamples[n].image,alt:washingMachineSamples[n].alt,title:washingMachineSamples[n].label,text:n===0?'The sample label shows two capacitance sections. Follow its connection marking and the equipment diagram.':'The sample label and sleeved leads identify this photographed configuration.',original:true});
export const defaultMarkdownGuidePhotography:Record<string,Placement[]>={CBB60:[photo(cbb60,1),photo(testing,3)],CBB61:[photo(cbb61,1),photo(leads,3)],CBB65:[photo(single,1),photo(dual,3)],CD60:[photo(cd60,1),photo(testing,3)],unknown:[photo(cbb60,1),photo(single,3)]};
export const markdownGuidePhotography:Record<string,Placement[]>={
  'iec-60252-1-capacitor-safety-classes':[photo(single,2),photo(testing,5)],
  'motor-capacitor-tolerance-test-results':[photo({...sourcePhotography['24-test-display'],original:true,title:'Capacitance meter',text:'The inspection report ties each reading to a sample, a test method and an acceptance limit.'},2),photo(dual,6)],
  'capacitance-voltage-guide':[photo(cd60,2),photo(dual,6)],
  'wholesale-motor-capacitors-china':[photo(cbb61,2),photo(packing,5)],
  'cbb61-capacitor-ratings-replacement':[photo(cbb61,1),photo(leads,6)],
  'cbb60-capacitor-selection':[photo(cbb60,2),photo(testing,7)],
  'motor-capacitor-manufacturers-china':[photo(film,2),photo(cbb60,3)],
  'washing-machine-motor-capacitor-selection':[photo(washer(0),2),photo(washer(1),4)],
  'fan-blower-motor-capacitor-selection':[photo(cbb61,1),photo(leads,4)],
  'well-irrigation-pump-capacitor-control-box':[photo(cd60,2),photo(cbb60,3)],
  'cbb60-water-pump-capacitor-selection':[photo(cbb60,1),photo(cd60,3)],
  'cbb65-capacitor-specifications-bulk-order':[photo(single,1),photo(dual,2)],
  'motor-capacitor-engineering-change-approval':[photo(leads,2),photo(testing,3)],
  'single-vs-dual-run-capacitors':[photo(dual,2),photo(single,5)],
  'dimensions-terminals-mounting':[photo(cbb60,1),photo(leads,2)],
  'motor-capacitor-order-shipment-checklist':[photo(testing,2),photo(packing,4)],
  'oem-capacitor-sample-approval':[photo(dual,2),photo(packing,5)],
  'motor-run-capacitor-specifications-oem-approval':[photo(single,2),photo(cbb60,5)],
  'motor-start-capacitor-duty-switching-qualification':[photo(cd60,2),photo(testing,6)],
  'motor-capacitor-manufacturer-qualification':[photo(film,2),photo(testing,4)],
  'ceiling-fan-capacitor-harness-fit-and-bulk-orders':[photo(cbb61,1),photo(leads,3)],
  'air-conditioner-capacitor-bulk-stock-and-incoming-inspection':[photo(single,2),photo(dual,4)],
  'refrigeration-compressor-capacitor-selection':[photo(cd60,2),photo(single,3)],
  'cbb60-capacitor-dimensions-chart':[photo(cbb60,2),photo(testing,6)],
  'cbb61-wire-leads-blade-terminals':[photo(cbb61,1),photo(leads,2)],
  'cd60-capacitor-replacement-specifications':[photo(cd60,2),photo(testing,6)],
  'motor-run-capacitor-sample-approval-and-ordering':[photo(cbb60,2),photo(testing,4)],
  'air-conditioner-capacitor-replacement-by-model':[photo(single,2),photo(dual,4)],
  'refrigerated-air-dryer-capacitor-replacement':[photo(single,3),photo(cbb60,4)],
  'ceiling-fan-capacitor-sections-and-harnesses':[photo(cbb61,3),photo(leads,5)],
  'motor-capacitor-life-class-and-reliability-specification':[photo(single,2),photo(film,5)],
  'obsolete-motor-capacitor-cross-reference-and-approval':[photo(cbb60,1),photo(single,4)],
  'private-label-capacitor-packaging-repeat-orders':[photo(packing,1),photo({src:hanxingPackaging['22-blue-cartons'].src,alt:hanxingPackaging['22-blue-cartons'].alt,title:'Hanxing outer cartons',text:'Carton quantities, marks and packing revisions belong with the order records.'},5)],
  'industrial-motor-start-capacitor-bulk-approval-storage':[photo(cd60,1),photo(testing,3)],
  'washing-machine-capacitor-harness-fit-and-bulk-order':[photo(washer(0),2),photo(washer(1),3)],
  'motor-capacitor-terminals-wire-leads-and-connector-compatibility':[photo(dual,3),photo(leads,4)],
  'dual-run-capacitor-bulk-approval-testing':[photo(dual,1),photo(single,3)],
  'oem-motor-capacitor-specification':[photo(cbb60,3),photo(leads,4)],
  'water-pump-capacitor-fit-sample-and-wholesale-approval':[photo(cbb60,2),photo(testing,4)],
  'fan-blower-capacitor-harness-fit-and-bulk-approval':[photo(cbb61,1),photo(leads,3)],
  'cbb65-capacitor-temperature-ratings':[photo({...single,showLabelDetail:false},1),photo(dual,4)],
  'motor-capacitor-inspection-report-checklist':[
    photo({...single,original:true,retouch:false,title:'CBB65 sample marking',text:'20 µF ±5% · 450 VAC · 50/60 Hz'},1),
    photo({...sourcePhotography['24-test-display'],original:true,title:'Capacitance meter',text:'The inspection report ties each reading to a sample, a test method and an acceptance limit.'},3),
    photo({...sourcePhotography['26-boxing-table'],original:true,title:'Packing at Hanxing',text:'The packing list links each carton to its production lot.'},5),
  ],
  'well-pump-control-box-capacitor-fit-and-sample-approval':[photo(cbb60,1),photo(single,3)],
};

/** The same delivered photographs shown in the Markdown article, for image discovery. */
export function markdownGuideImageUrls(slug:string,series='unknown',sectionCount=Number.MAX_SAFE_INTEGER){
  const placements=markdownGuidePhotography[slug]??defaultMarkdownGuidePhotography[series]??defaultMarkdownGuidePhotography.unknown;
  return [...new Set(placements.filter(item=>item.section<sectionCount).map(({photo})=>{
    const retouch=photo.retouch===false?undefined:getGuidePhotoRetouch(photo.src);
    return retouch?.src??(!photo.original?getFramedPhotography(photo.src)?.src:undefined)??displayImageUrl(photo.src);
  }))];
}
