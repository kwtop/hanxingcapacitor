import { sampleEvidence } from '../data/sampleEvidence';
import { washingMachineSampleRatings, washingMachineSamples } from '../data/washingMachineCapacitors';
import { normalizeSearch } from '../i18n/arabicSearch.mjs';

const records = [
  ...sampleEvidence,
  ...washingMachineSamples.map(sample => ({
    ...sample, series: washingMachineSampleRatings.model,
    voltage: washingMachineSampleRatings.voltage, reference: sample.id,
  })),
];

function terms(input: string, locale: string): string[] {
  return normalizeSearch(input, locale)
    .replace(/\b(single|dual)[- ]run\b/g, '$1')
    .replace(/\b(2|4)[- ](?:wire|lead)s?\b/g, '$1wire')
    .replace(/\b(2|4) (?:cables?|hilos?)\b/g, '$1wire')
    .replace(/(?:4|اربعة) اسلاك/g, '4wire')
    .replace(/terminal(?:es)? plan[oa]s?|(?:ال)?اطراف (?:ال)?مسطحة/g, 'blade')
    .replace(/(\d)[,٫](?=\d)/g, '$1.')
    .replace(/(\d)\s*(?:µf|μf|uf|mfd|ميكرو\s*فاراد)\s*(?=\+)/g, '$1')
    .replace(/(\d+)\s*\/\s*(\d+(?:\.\d+)?)\s*(?=µf|μf|uf|mfd|ميكرو)/g, '$1+$2')
    .replace(/\s*\+\s*/g, '+')
    .replace(/\b(cbb|cd)[\s-]+(?=\d)/g, '$1')
    .replace(/(?:µf|μf|uf\b|mfd\b|microfarad(?:s|ios)?|ميكرو\s*فاراد)/g, ' uf ')
    .replace(/(\d)\s*(?:v\s*ac\b|vca\b|v\b|فولت)/g, '$1 vac ')
    .trim().split(/\s+/).filter(Boolean);
}

const features: [RegExp, RegExp][] = [
  [/^(?:leads?|wired?|wires?|cables?|hilos?|(?:ب?ال|ب)?اسلاك|سلك)$/, /\b(?:wires?|leads?)\b/i],
  [/^(?:2wire|سلكين|سلكان)$/, /\btwo\b.*wire/i],
  [/^4wire$/, /\bfour\b.*wire/i],
  [/^(?:blades?|spades?|lenguetas?|شفرة)$/, /blade/i],
  [/^(?:stud|esparrago|perno|مسمار)$/, /stud/i],
  [/^(?:terminals?|terminales|اطراف)$/, /terminal/i],
  [/^(?:single|simple|individual|(?:ال)?احادي(?:ة)?)$/, /single/i],
  [/^(?:dual|doble|(?:ال)?مزدوج(?:ة)?)$/, /dual/i],
];

export function requestedModel(input: string, locale: string) {
  const models = terms(input,locale).filter(token => /^(?:cbb|cd)\d+[a-z]*$/.test(token));
  return models.length === 1 ? models[0].toUpperCase() : '';
}

// Match units and numbers within ONE photographed record, never voltage substrings
// or a combination assembled from two different sample labels.
export function sampleQuery(input: string, locale: string) {
  const tokens = terms(input, locale);
  const fields: string[] = [], words: string[] = [], models: string[] = [];
  const required: RegExp[] = [];
  let needsLabel = false;
  for (let i = 0; i < tokens.length; ++i) {
    const token = tokens[i];
    const feature = features.find(([pattern]) => pattern.test(token));
    if (feature) {
      required.push(feature[1]);
      if (/single|dual/.test(feature[1].source)) needsLabel = true;
    }
    else if (/^(cbb|cd)\d+[a-z]*$/.test(token)) models.push(token);
    else if (/^\d+(?:\.\d+)?(?:\+\d+(?:\.\d+)?)?$/.test(token)) {
      const unit = tokens[i+1];
      fields.push(token + (unit === 'uf' || unit === 'vac' ? tokens[++i] : ''));
    } else if (/^p\d{3}$/.test(token)) fields.push(token);
    else words.push(token);
  }
  return (code: string, text: string, photoId?: string) => {
    if (models.some(v => v !== code.toLowerCase())) return null;
    const haystack = terms(text, locale).join(' ');
    if (!words.every(word => haystack.includes(word))) return null;
    const ratings = photoId ? fields.filter(v => v !== photoId.toLowerCase()) : fields;
    if (!ratings.length && !required.length) return { anchor: '' };
    const matches = records.filter(s => {
      if (s.series !== code || (photoId && s.reference !== photoId)) return false;
      const c = s.capacitance.replace(/\s|µF/g, ''), v = s.voltage.split(' ')[0];
      const values = [c, c+'uf', v, v+'vac', s.reference.toLowerCase()];
      const attributes = s.connection + (c.includes('+') ? ' dual' : ' single');
      return required.every(test => test.test(attributes)) && ratings.every(field => values.includes(field));
    });
    // Unrated photographs can substantiate visible hardware only, never an electrical rating.
    if (!matches.length && !ratings.length && !needsLabel && required.every(t => t.test(haystack))) return { anchor: '' };
    return !matches.length ? null : { anchor: '#' + (matches.length === 1 ? matches[0].id :
      code === 'CBB60A' ? 'sample-ratings' : 'sample-configurations') };
  };
}
