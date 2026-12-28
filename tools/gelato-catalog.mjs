// Listar Gelatos inramade posters i våra tre storlekar, så att du kan fylla i GELATO_SKUS.
// Kör: GELATO_API_KEY=... node tools/gelato-catalog.mjs [land, t.ex. SE]
// Skriptet bara läser i katalogen. Det lägger inga ordrar.
import { SHOP } from '../src/shop.mjs';
const KEY = process.env.GELATO_API_KEY, COUNTRY = process.argv[2] || 'SE', API = 'https://product.gelatoapis.com/v3';
if (!KEY) { console.error('Sätt GELATO_API_KEY först.'); process.exit(1); }
const call = async (path, body) => {
  const r = await fetch(API + path, { method: body ? 'POST' : 'GET', headers: { 'X-API-KEY': KEY, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  if (!r.ok) throw new Error(path + ' gav ' + r.status + ': ' + (await r.text()).slice(0, 300));
  return r.json();
};
const mm = (d) => (d ? Math.round(d.measureUnit === 'mm' ? d.value : d.measureUnit === 'cm' ? d.value * 10 : d.measureUnit === 'inch' ? d.value * 25.4 : d.value) : 0);
const list = await call('/catalogs'), catalogs = (Array.isArray(list) ? list : list.data || list.catalogs || []).filter((c) => /fram/i.test(c.catalogUid + ' ' + (c.title || '')));
if (!catalogs.length) { console.log('Hittade ingen katalog med "frame" i namnet. Svaret från Gelato:\n', JSON.stringify(list).slice(0, 1500)); process.exit(0); }
for (const c of catalogs) {
  console.log('\n== ' + c.catalogUid + (c.title ? ' (' + c.title + ')' : '') + ' ==');
  for (let offset = 0; ; offset += 100) {
    const res = await call('/catalogs/' + c.catalogUid + '/products:search', { limit: 100, offset }), products = res.products || [];
    for (const p of products) {
      const d = p.dimensions || {}, w = mm(d.Width), h = mm(d.Height);
      const size = Object.keys(SHOP.sizes).find((k) => { const z = SHOP.sizes[k]; return (Math.abs(w - z.w) < 3 && Math.abs(h - z.h) < 3) || (Math.abs(w - z.h) < 3 && Math.abs(h - z.w) < 3); });
      if (!size || (p.supportedCountries && !p.supportedCountries.includes(COUNTRY))) continue;
      console.log(size, w + '×' + h + ' mm', p.productUid, JSON.stringify(p.attributes));
    }
    if (products.length < 100) break;
  }
}
console.log('\nVälj stående format ("ver") och fyll i: GELATO_SKUS={"s":{"svart":"<productUid>",...},"m":{...},"l":{...}}');
