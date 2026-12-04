// 英文内容层：中文数据保持原样，这里按 id 提供英文摘要。
// 缺英译时自动回退到中文，保证页面永远不空。
import { EN_DYNASTIES } from './dynasties.js';
import { EN_WORLD } from './world.js';
import { EN_REALMS } from './realms.js';

// 中文年代串 → 英文：前 509 — 前 27 → 509 BC – 27 BC
const yearPart = (raw) => {
  const s = raw.trim();
  if (!s) return '';
  if (s === '今') return 'present';
  const bc = s.startsWith('前');
  const ad = s.startsWith('公元');
  const n = s.replace(/^前\s*/, '').replace(/^公元\s*/, '').trim();
  if (bc) return `${n} BC`;
  if (ad) return `AD ${n}`;
  return n;
};

export const enYears = (s) => {
  const parts = s.split(/—|-{1,2}/).map(yearPart).filter(Boolean);
  if (parts.length === 2 && /BC$/.test(parts[0]) && /^\d+$/.test(parts[1])) {
    parts[1] = `AD ${parts[1]}`;
  }
  return parts.join(' – ');
};

const fig = ([name, work, note]) => ({ name, work: work || '', note: note || '', quote: '' });
const biz = ([name, model, detail]) => ({ name, model: model || '', detail: detail || '' });
const war = ([year, name, result]) => ({ year, name, result: result || '' });

export function enDynasty(d, e) {
  if (!e) return d;
  return {
    ...d,
    name: e.name || d.name,
    full: e.full || d.full,
    pinyin: d.pinyin,
    years: enYears(d.years),
    tagline: e.tagline || d.tagline,
    quote: e.quote ? { text: e.quote[0], from: e.quote[1] } : null,
    capital: e.capital || d.capital,
    pop: e.pop || d.pop,
    highlights: e.highlights || d.highlights,
    politics: { lead: e.politics || '', long: e.long || [] },
    poets: (e.poets || []).map(fig),
    business: (e.business || []).map(biz),
    wars: (e.wars || []).map(war),
    deepDive: e.deep ? [e.deep, ...(e.deep2 || [])] : [],
  };
}

export function enPeriod(p, e) {
  if (!e) return p;
  return {
    ...p,
    name: e.name || p.name,
    full: e.full || p.full,
    years: enYears(p.years),
    tagline: e.tagline || p.tagline,
    quote: e.quote ? { text: e.quote[0], from: e.quote[1] } : null,
    capital: e.capital || p.capital,
    pop: e.pop || p.pop,
    lands: e.lands || p.lands,
    highlights: e.highlights || p.highlights,
    politics: { lead: e.politics || '', long: e.long || [] },
    figures: (e.figures || []).map(fig),
    business: (e.business || []).map(biz),
    wars: (e.wars || []).map(war),
    deepDive: e.deep ? [e.deep, ...(e.deep2 || [])] : [],
    china: { ...p.china, label: e.china || EN_DYNASTIES[p.china.id]?.name || p.china.label },
  };
}

export function enRealm(r) {
  const e = EN_REALMS[r.id];
  if (!e) return r;
  return { ...r, name: e.name || r.name, full: e.full || r.full, years: enYears(r.years), note: e.note || r.note };
}

export const realmEnPeriod = (realmId, periodId) =>
  EN_REALMS[realmId]?.periods?.[periodId];

export const dynastyEn = (id) => EN_DYNASTIES[id];

export function enWorld(p, id) {
  const e = EN_WORLD[id] || EN_WORLD[p.id];
  if (!e) return p;
  return {
    ...p,
    era: e.era || p.era,
    headline: e.headline || p.headline,
    summary: e.summary || p.summary,
    regions: p.regions.map((r, i) => {
      const x = e.regions?.[i];
      return x ? { ...r, name: x.name || r.name, entity: x.entity || r.entity, bullets: x.bullets || r.bullets } : r;
    }),
    compare: p.compare.map((c, i) => {
      const x = e.compare?.[i];
      if (!x) return c;
      // 英文条目要么 [cn, world]，要么 [year, cn, world]
      const cn = x.length >= 3 ? x[1] : x[0];
      const world = x.length >= 3 ? x[2] : x[1];
      return { year: c.year, cn: cn || c.cn, world: world || c.world };
    }),
  };
}
