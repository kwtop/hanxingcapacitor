import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalizeSearch,arabicCount} from '../src/i18n/arabicSearch.mjs';
import {arabicMessage} from '../src/i18n/arabicMessage.mjs';
import {readFileSync} from 'node:fs';

test('Arabic search matches diacritics, alef variants, regional part names and technical numbers',()=>{
  assert.equal(normalizeSearch('مُكَثِّف مروحة','ar'),normalizeSearch('مكثفات للمراوح','ar'));
  assert.equal(normalizeSearch('كابستور ٣٠ µF','ar'),normalizeSearch('مكثف 30 uF','ar'));
  assert.equal(normalizeSearch('مكثف غسالة','ar'),normalizeSearch('مكثفات الغسالات','ar'));
  assert.ok(!normalizeSearch('كوندنسر','ar').includes('مكثف'),'heat-exchanger ambiguity is not a capacitor alias');
  assert.equal(normalizeSearch('CBB61 2.5 µF','ar'),'cbb61 2.5 µf');
});
test('Arabic guide and FAQ searches match the revised titles',()=>{
  const title=normalizeSearch('كيفية فحص مكثف المحرك بجهاز القياس المتعدد','ar');
  for(const term of ['المتر المتعدد','جهاز متعدد','جهاز قياس متعدد','ملتيميتر','multimeter']){
    assert.ok(title.includes(normalizeSearch(term,'ar')),term);
  }
  assert.equal(normalizeSearch('MOQ','ar'),normalizeSearch('الحد الأدنى للطلب','ar'));
});
test('Arabic counters use zero, singular, dual, few and many forms',()=>{
  assert.equal(arabicCount(0),'لا توجد صور');assert.equal(arabicCount(1),'صورة');assert.equal(arabicCount(2),'صورتان');
  assert.equal(arabicCount(4,'series'),'4 سلاسل');assert.equal(arabicCount(12),'12 صورة');
  assert.equal(arabicCount(3,'guides'),'3 أدلة');
});

test('image viewer prompts translate the entire caption and handle CBB60A',()=>{
  const messages=JSON.parse(readFileSync(new URL('../src/i18n/ar-ui.json',import.meta.url),'utf8'));
  for(const caption of ['At the Hanxing exhibition booth','Meeting at the capacitor display','An exhibition meeting','Discussing product samples','A visit to the workshop']){
    const text=arabicMessage('Open full photograph: '+caption,messages);
    assert.match(text,/[\u0600-\u06ff]/);assert.doesNotMatch(text.replace(/Hanxing/g,''),/[A-Za-z]{2}/);
  }
  assert.equal(arabicMessage('CBB60A sample photographs',messages),'صور عينات CBB60A');
});
