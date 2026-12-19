import {arabicSearchAliases} from './arabicGlossary.mjs';
export function normalizeSearch(value,locale='en'){
  let text=value.normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase(locale);
  if(locale!=='ar')return text;
  text=text.replace(/ـ/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/μ/g,'µ');
  const digits='٠١٢٣٤٥٦٧٨٩';text=text.replace(/[٠-٩]/g,char=>String(digits.indexOf(char)));
  text=text.replace(/(?:المتر المتعدد|جهاز القياس المتعدد|جهاز قياس متعدد|جهاز متعدد|ملتيميتر|ملتيمتر|multimeter)/g,'multimeter')
    .replace(/\bmoq\b/g,'الحد الادني للطلب');
  for(const[from,to]of Object.entries(arabicSearchAliases))text=text.split(from.normalize('NFD').replace(/\p{M}/gu,'')).join(to);
  for(const[pattern,word]of [[/(?:لل|ال)?(?:مكثفات|مكثف)/g,'مكثف'],[/(?:لل|ال)?(?:مراوح|مروحة)/g,'مراوح'],[/(?:لل|ال)?(?:مكيفات|مكيف)/g,'مكيف'],[/(?:لل|ال)?(?:غسالات|غسالة)/g,'غسالة'],[/(?:لل|ال)?(?:محركات|محرك)/g,'محرك']])text=text.replace(pattern,word);
  return text;
}
const nouns={
  photograph:{zero:'صور',one:'صورة',two:'صورتان',few:'صور',many:'صورة',other:'صورة'},
  photographs:{zero:'صور',one:'صورة',two:'صورتان',few:'صور',many:'صورة',other:'صورة'},
  guides:{zero:'أدلة',one:'دليل',two:'دليلان',few:'أدلة',many:'دليلًا',other:'دليل'},
  questions:{zero:'أسئلة',one:'سؤال',two:'سؤالان',few:'أسئلة',many:'سؤالًا',other:'سؤال'},
  series:{zero:'سلاسل',one:'سلسلة',two:'سلسلتان',few:'سلاسل',many:'سلسلة',other:'سلسلة'},
};
export function arabicCount(count,noun='photographs'){
  const form=new Intl.PluralRules('ar').select(count),word=(nouns[noun]||nouns.photographs)[form];
  if(count===0)return 'لا توجد '+word;if(count===1||count===2)return word;
  return new Intl.NumberFormat('ar-u-nu-latn').format(count)+' '+word;
}
