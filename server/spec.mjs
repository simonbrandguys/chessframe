// Beställningens innehåll ("spec"): allt som behövs för att trycka tavlan. Webbläsaren skickar den,
// servern kontrollerar den, och den följer med betalningen som metadata så att inget behöver lagras.
import CF from '../public/assets/board.js';
import { SHOP } from '../src/shop.mjs';

export const PSETS = CF.PSETS.map((p) => p[0]);
const LANGS = ['sv', 'en', 'de', 'no', 'da'];
const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

export class SpecError extends Error {}

export function cleanSpec(x) {
  if (!x || typeof x !== 'object') throw new SpecError('spec');
  const s = {
    size: String(x.size), frame: String(x.frame), theme: String(x.theme), pset: String(x.pset),
    fen: String(x.fen || ''), flip: !!x.flip, coords: !!x.coords, hl: null,
    title: clean(x.title, 60), sub: clean(x.sub, 90), elo: clean(x.elo, 30), moves: clean(x.moves, 6000),
    lang: LANGS.includes(x.lang) ? x.lang : 'en',
  };
  if (!SHOP.sizes[s.size]) throw new SpecError('size');
  if (!SHOP.frames[s.frame]) throw new SpecError('frame');
  if (!CF.THEMES[s.theme]) throw new SpecError('theme');
  if (!PSETS.includes(s.pset)) throw new SpecError('pset');
  if (s.fen.length > 80 || !CF.fenToArr(s.fen)) throw new SpecError('fen');
  if (Array.isArray(x.hl) && x.hl.length === 2 && x.hl.every((i) => Number.isInteger(i) && i >= 0 && i < 64)) s.hl = [x.hl[0], x.hl[1]];
  return s;
}

export const priceOf = (s) => SHOP.sizes[s.size].p + SHOP.frames[s.frame].p;

// Stripe tillåter 500 tecken per metadatavärde. Specen delas därför upp i bitar: cf0, cf1, ...
export function specToMeta(s) {
  const json = JSON.stringify(s), meta = { cf_n: '0' };
  let n = 0;
  for (let i = 0; i < json.length; i += 480) meta['cf' + n++] = json.slice(i, i + 480);
  meta.cf_n = String(n);
  if (n > 40) throw new SpecError('too long');
  return meta;
}
export function metaToSpec(meta) {
  const n = +(meta && meta.cf_n) || 0;
  let json = '';
  for (let i = 0; i < n; i++) json += meta['cf' + i] || '';
  return cleanSpec(JSON.parse(json));
}
