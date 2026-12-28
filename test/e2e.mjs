// Kör hela beställningskedjan i Cloudflares lokala miljö, med Stripe och Gelato ersatta av en låtsasserver.
// Kör: node build.mjs && node test/e2e.mjs
import http from 'node:http';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { createHmac } from 'node:crypto';
import assert from 'node:assert/strict';

const SITE = 'http://127.0.0.1:8788', MOCK = 'http://127.0.0.1:8799';
const VARS = { STRIPE_SECRET_KEY: 'sk_test_x', STRIPE_WEBHOOK_SECRET: 'whsec_test', GELATO_API_KEY: 'gel_test', PRINT_SECRET: 'print-secret', SITE_URL: SITE,
  STRIPE_API_BASE: MOCK + '/v1', GELATO_API_BASE: MOCK, GELATO_SKUS: JSON.stringify({ s: { svart: 'uid-s-svart', valnot: 'uid-s-valnot' }, l: { svart: 'uid-l-svart' } }) };
const sessions = {}, orders = [];
const unform = (body) => { const o = {}; for (const [k, v] of new URLSearchParams(body)) { const path = k.replace(/\]/g, '').split('['); let c = o; path.forEach((p, i) => { if (i === path.length - 1) c[p] = v; else c = c[p] = c[p] || {}; }); } return o; };
const mock = http.createServer((req, res) => {
  let body = ''; req.on('data', (d) => (body += d)); req.on('end', () => {
    const send = (code, j) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(j)); };
    const m = req.url.match(/^\/v1\/checkout\/sessions(?:\/(\w+))?$/);
    if (m && req.method === 'POST' && !m[1]) { const id = 'cs_test_' + (Object.keys(sessions).length + 1); const f = unform(body);
      sessions[id] = { id, url: 'https://checkout.example/' + id, payment_status: 'unpaid', metadata: f.metadata, _form: f,
        customer_details: { email: 'kund@example.com', name: 'Anna Maria Lindqvist', phone: '+46701234567' },
        collected_information: { shipping_details: { name: 'Anna Maria Lindqvist', address: { line1: 'Västra Storgatan 12 B lägenhet 1203 uppgång C', line2: null, city: 'Göteborg', postal_code: '411 05', state: null, country: 'SE' } } } };
      return send(200, sessions[id]); }
    if (m && m[1] && sessions[m[1]]) { if (req.method === 'POST') Object.assign(sessions[m[1]].metadata, unform(body).metadata); return send(200, sessions[m[1]]); }
    if (req.url === '/v4/orders' && req.method === 'POST') { assert.equal(req.headers['x-api-key'], 'gel_test'); orders.push(JSON.parse(body)); return send(200, { id: 'gelato-' + orders.length }); }
    send(404, { error: { message: 'no mock for ' + req.method + ' ' + req.url } });
  });
}).listen(8799, '127.0.0.1');

const dev = spawn('npx', ['wrangler', 'pages', 'dev', 'dist', '--port', '8788', '--ip', '127.0.0.1', ...Object.entries(VARS).flatMap(([k, v]) => ['--binding', k + '=' + v])], { stdio: ['ignore', 'pipe', 'pipe'], detached: true });
let log = ''; dev.stdout.on('data', (d) => (log += d)); dev.stderr.on('data', (d) => (log += d));
const stop = (code) => { try { process.kill(-dev.pid); } catch (e) {} mock.close(); process.exit(code); };
const post = (path, body, headers = {}) => fetch(SITE + path, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) });
const signed = (id, type = 'checkout.session.completed', secret = VARS.STRIPE_WEBHOOK_SECRET) => { const raw = JSON.stringify({ type, data: { object: { id } } }), t = Math.floor(Date.now() / 1000);
  return [raw, { 'stripe-signature': `t=${t},v1=${createHmac('sha256', secret).update(t + '.' + raw).digest('hex')}` }]; };

try {
  for (let i = 0; i < 90; i++) { try { if ((await fetch(SITE + '/en/')).ok) break; } catch (e) {} await new Promise((r) => setTimeout(r, 1000)); if (i === 89) throw new Error('dev server did not start\n' + log.slice(-2000)); }
  const spec = { size: 's', frame: 'valnot', theme: 'filt', pset: 'merida', flip: false, coords: true, lang: 'sv', fen: '1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5', hl: [59, 3],
    title: 'Paul Morphy – Hertigen av Braunschweig', sub: 'Paris 1858', elo: '2690 – 2100', moves: Array.from({ length: 60 }, (_, i) => `${i + 1}. Sf3 Sf6`).join(' ') };
  let r, j;
  r = await post('/api/checkout', { spec }); j = await r.json(); assert.equal(r.status, 200, JSON.stringify(j)); assert.match(j.url, /^https:\/\/checkout\.example\/cs_test_1$/);
  const f = sessions.cs_test_1._form;
  assert.equal(f.line_items[0].price_data.unit_amount, '84500', 'priset räknas på servern: 695 + 150 kr');
  assert.equal(f.line_items[0].price_data.currency, 'sek'); assert.equal(f.shipping_address_collection.allowed_countries[0], 'SE');
  assert.equal(f.success_url, SITE + '/sv/tack/'); assert.ok(+f.metadata.cf_n >= 2, 'lång draglista delas i flera metadatafält');
  console.log('1 kassa öppnas, pris', f.line_items[0].price_data.unit_amount, 'öre, metadatafält', f.metadata.cf_n);

  r = await post('/api/checkout', { spec: { ...spec, size: 'xl' } }); assert.equal(r.status, 400);
  r = await post('/api/checkout', { spec: { ...spec, fen: 'not a fen' } }); assert.equal(r.status, 400);
  r = await post('/api/checkout', { spec: { ...spec, frame: 'massing' } }); assert.equal(r.status, 409, 'ram utan Gelato-produkt går inte att beställa');
  console.log('2 felaktig design och ram utan produkt avvisas');

  r = await post('/api/stripe-webhook', ...signed('cs_test_1')); j = await r.json(); assert.deepEqual(j, { ok: true, waiting: 'unpaid' }); assert.equal(orders.length, 0);
  r = await post('/api/stripe-webhook', ...signed('cs_test_1', 'checkout.session.completed', 'wrong')); assert.equal(r.status, 400);
  console.log('3 obetald order och falsk signatur ger ingen tryckorder');

  sessions.cs_test_1.payment_status = 'paid';
  r = await post('/api/stripe-webhook', ...signed('cs_test_1')); j = await r.json(); assert.deepEqual(j, { ok: true, order: 'gelato-1' }, JSON.stringify(j) + log.slice(-1500));
  const o = orders[0];
  assert.equal(o.orderType, 'draft'); assert.equal(o.items[0].productUid, 'uid-s-valnot'); assert.equal(o.currency, 'SEK');
  assert.deepEqual([o.shippingAddress.firstName, o.shippingAddress.lastName], ['Anna Maria', 'Lindqvist']);
  assert.ok(o.shippingAddress.addressLine1.length <= 35 && o.shippingAddress.addressLine2.length <= 35 && (o.shippingAddress.addressLine1 + ' ' + o.shippingAddress.addressLine2) === 'Västra Storgatan 12 B lägenhet 1203 uppgång C');
  assert.equal(sessions.cs_test_1.metadata.gelato_order, 'gelato-1');
  console.log('4 betald order skickas till Gelato som utkast:', JSON.stringify(o.shippingAddress));

  r = await post('/api/stripe-webhook', ...signed('cs_test_1')); j = await r.json(); assert.deepEqual(j, { ok: true, already: 'gelato-1' }); assert.equal(orders.length, 1);
  console.log('5 samma betalning igen ger ingen ny order');

  const url = o.items[0].files[0].url; assert.ok(url.startsWith(SITE + '/api/print/cs_test_1.pdf?k='));
  const t0 = Date.now(); r = await fetch(url); assert.equal(r.status, 200, await r.clone().text()); assert.equal(r.headers.get('content-type'), 'application/pdf');
  const pdf = Buffer.from(await r.arrayBuffer()); assert.equal(pdf.subarray(0, 5).toString(), '%PDF-'); fs.writeFileSync('/tmp/e2e-print.pdf', pdf);
  console.log('6 tryckfilen hämtas:', Math.round(pdf.length / 1024), 'kB,', Date.now() - t0, 'ms');
  r = await fetch(url.replace(/k=.{4}/, 'k=0000')); assert.equal(r.status, 404);
  r = await fetch(SITE + '/api/print/cs_test_2.pdf?k=x'); assert.equal(r.status, 404);
  console.log('7 tryckfil utan giltig nyckel lämnas inte ut');
  console.log('ALLT OK'); stop(0);
} catch (e) { console.error('FEL:', e.message, '\n', log.slice(-1500)); stop(1); }
