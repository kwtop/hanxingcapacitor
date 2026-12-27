import {marked} from 'marked';
import {load} from 'cheerio';

export function renderMarkdownArticle(raw,legacySections=[],linkTarget=(href,_label)=>href){
  const body=raw.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---\r?\n/,'');
  const $=load(marked.parse(body),null,false);
  // Authored local Markdown is the source. No raw executable HTML is needed.
  $('script,style,iframe,object,embed,form').remove();
  $('*').each((_,node)=>{for(const key of Object.keys(node.attribs||{}))if(/^on/i.test(key))$(node).removeAttr(key);});
  $('a[href]').each((_,node)=>{const a=$(node);const href=a.attr('href');if(/^javascript:/i.test(href))a.removeAttr('href');else a.attr('href',linkTarget(href,a.text()));});
  $('h1').first().remove();
  const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const used=new Set();
  $('h2,h3,h4').each((_,node)=>{const base=slug($(node).text());let id=base,n=2;while(used.has(id))id=base+'-'+n++;used.add(id);$(node).attr('id',id);});
  $('table').each((_,node)=>{const table=$(node);table.addClass('review-guide-table');table.find('thead th').attr('scope','col');const name=table.prevAll('h2').first().text()||'Technical comparison';table.wrap(`<div class="review-guide-table-wrap" tabindex="0" role="region" aria-label=""></div>`);table.parent().attr('aria-label',name);});
  const sections=[];
  for(const heading of $('h2').toArray()){
    const h=$(heading);const nodes=[heading];let next=h.next();while(next.length&&!next.is('h2')){nodes.push(next[0]);next=next.next();}
    const id=h.attr('id') || slug(h.text());
    const aliases=[];
    const [headingHtml,...content]=nodes.map(n=>$.html(n));
    sections.push({id,heading:h.text(),headingHtml,bodyHtml:content.join('\n'),html:[headingHtml,...content].join('\n'),aliases});
  }
  // Retain historical anchors next to the closest matching topic, never in FAQ.
  const candidates=sections.filter(s=>!['Quick Answer','Frequently Asked Questions','Sources'].includes(s.heading));
  const stop=new Set(['with','that','this','your','from','have','keep','read','what','which','capacitor','capacitors']);
  for(const legacy of legacySections){
    const words=[...new Set((legacy.heading+' '+legacy.id).toLowerCase().match(/[a-z]{4,}/g)||[])].filter(w=>!stop.has(w));
    const ranked=candidates.map(section=>({section,score:words.reduce((score,w)=>score+(section.heading.toLowerCase().includes(w)?4:0)+(load(section.html).text().toLowerCase().includes(w)?1:0),0)})).sort((a,b)=>b.score-a.score);
    const target=ranked[0]?.section;
    for(const alias of [legacy.id,...(legacy.aliases||[])])if(target&&alias&&!used.has(alias)){target.aliases.push(alias);used.add(alias);}
  }
  return sections;
}
