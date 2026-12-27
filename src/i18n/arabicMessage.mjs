const normalize=value=>value.replace(/\s+/g,' ').trim();
/** One translator for server HTML and hydrated controls, including dynamic labels. */
export function arabicMessage(value,messages){
  if(!value)return value;const text=normalize(value);let match;
  // A warehouse caption describes freight loading, not a player status.
  if(text==='Loading at the warehouse' && messages[text]) return value.replace(text,messages[text]);
  const patterns=[
    [/^Enlarge (.+)$/,'كبّر الصورة: '],[/^Open full image: (.+)$/,'اعرض الصورة بالحجم الكامل: '],
    [/^Open full photograph: (.+)$/,'اعرض الصورة بالحجم الكامل: '],[/^Further reading for (.+)$/,'للمزيد عن '],
    [/^Expand (.+)$/,'اعرض: '],[/^Collapse (.+)$/,'اطوِ: '],[/^Play (.+)$/,'شغّل: '],[/^Replay (.+)$/,'أعد تشغيل: '],
    [/^Loading (.+)$/,'جارٍ تحميل: '],[/^Retry (.+)$/,'أعد تحميل: '],
    [/^Sample reference: (.+)$/,'مرجع العينة: '],[/^Photograph: (.+)$/,'الصورة: '],[/^Application: (.+)$/,'الاستخدام: '],
    [/^Guide: (.+)$/,'الدليل: '],[/^Request: (.+)$/,'الطلب: '],[/^Series: (.+)$/,'السلسلة: '],[/^Product: (.+)$/,'المنتج: '],
    [/^Return to (CBB6[015]|CD60)$/,'عُد إلى '],
  ];
  for(const[pattern,prefix]of patterns)if((match=text.match(pattern)))return prefix+arabicMessage(match[1],messages);
  if((match=text.match(/^Select photograph (\d+): (.+)$/)))return `اختر الصورة ${match[1]}: ${arabicMessage(match[2],messages)}`;
  if((match=text.match(/^View photograph (P\d+): (.+)$/)))return `اعرض الصورة ${match[1]}: ${arabicMessage(match[2],messages)}`;
  if((match=text.match(/^(CBB6[015]|CD60) capacitor sample: (.+)$/)))return `عينة مكثف ${match[1]}: ${arabicMessage(match[2],messages)}`;
  if((match=text.match(/^(CBB6[015]A?|CD60) product view$/)))return `صورة المنتج ${match[1]}`;
  if((match=text.match(/^(CBB6[015]A?|CD60) sample photographs$/)))return `صور عينات ${match[1]}`;
  if((match=text.match(/^View (CBB6[015]|CD60) details$/)))return `تفاصيل ${match[1]}`;
  if((match=text.match(/^(CBB6[015]|CD60) published series ranges$/)))return `نطاق المواصفات المنشور لسلسلة ${match[1]}`;
  if((match=text.match(/^(P\d{3} · )(.+)$/)))return messages[text]||match[1]+arabicMessage(match[2],messages);
  if((match=text.match(/^(.+) Reference: (.+)$/)))return `${arabicMessage(match[1],messages)} المرجع: ${match[2]}`;
  if((match=text.match(/^Configuration ID: (.+)$/)))return `معرّف التكوين: ${match[1]}`;
  if((match=text.match(/^Photograph ID: (.+)$/)))return `معرّف الصورة: ${match[1]}`;
  if(text.startsWith('/ '))return '/ '+arabicMessage(text.slice(2),messages);
  const result=messages[text];return result?(value.match(/^\s*/)?.[0]||'')+result+(value.match(/\s*$/)?.[0]||''):value;
}
