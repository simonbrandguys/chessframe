// De tre stegen i en beställning. Skrivna utan beroende till Cloudflare så att de går att testa i Node
// och flytta till en annan värd: functions/api/* är bara tunna omslag runt de här funktionerna.
import { SHOP } from '../src/shop.mjs';
import { cleanSpec, priceOf, specToMeta, metaToSpec, SpecError } from './spec.mjs';
import { createSession, getSession, setSessionMeta, verifyEvent, hmacHex, safeEqual } from './stripe.mjs';
import { orderBody, createOrder, skuFor } from './gelato.mjs';
import { printPdf, FONT_FILES } from './print.mjs';

const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const ready = (env) => !!(env.STRIPE_SECRET_KEY && env.STRIPE_WEBHOOK_SECRET && env.GELATO_API_KEY && env.PRINT_SECRET && env.SITE_URL);
const FRAME_NAME = { svart: ['svart ram', 'black frame'], ek: ['ram i ek', 'oak frame'], valnot: ['ram i valnöt', 'walnut frame'], vit: ['vit ram', 'white frame'], massing: ['ram i mässing', 'brass frame'] };
const STRIPE_LOCALE = { sv: 'sv', en: 'en', de: 'de', no: 'nb', da: 'da' };
// Tacksidan finns på svenska och engelska; övriga språk landar på den engelska.
const THANKS = { sv: 'sv/tack/', en: 'en/thank-you/' };

// 1. Webbläsaren skickar designen. Vi räknar priset själva och öppnar Stripes kassa.
export async function checkout(request, env) {
  if (!ready(env)) return json({ error: 'closed' }, 503);
  let spec;
  try { spec = cleanSpec((await request.json()).spec); } catch (e) { return json({ error: e instanceof SpecError ? 'spec:' + e.message : 'bad request' }, 400); }
  if (!skuFor(env, spec)) return json({ error: 'unavailable' }, 409);
  const sv = spec.lang === 'sv', z = SHOP.sizes[spec.size], site = env.SITE_URL.replace(/\/$/, '');
  const session = await createSession(env, {
    mode: 'payment', locale: STRIPE_LOCALE[spec.lang] || 'auto',
    line_items: [{ quantity: 1, price_data: { currency: SHOP.currency, unit_amount: priceOf(spec) * 100,
      product_data: { name: (sv ? 'Inramat tryck ' : 'Framed print ') + z.n + ', ' + FRAME_NAME[spec.frame][sv ? 0 : 1], description: spec.title || undefined } } }],
    shipping_address_collection: { allowed_countries: SHOP.countries },
    phone_number_collection: { enabled: 'true' },
    success_url: site + '/' + (THANKS[spec.lang] || THANKS.en), cancel_url: site + '/' + spec.lang + '/',
    metadata: specToMeta(spec),
  });
  return json({ url: session.url });
}

export const printKey = (env, id) => hmacHex(env.PRINT_SECRET, 'print:' + id);

// 2. Stripe meddelar att betalningen är klar. Vi lägger ordern hos Gelato, en gång per betalning.
export async function stripeWebhook(request, env) {
  if (!ready(env)) return json({ error: 'closed' }, 503);
  const event = await verifyEvent(await request.text(), request.headers.get('stripe-signature'), env.STRIPE_WEBHOOK_SECRET);
  if (!event) return json({ error: 'signature' }, 400);
  if (event.type !== 'checkout.session.completed' && event.type !== 'checkout.session.async_payment_succeeded') return json({ ok: true, ignored: event.type });
  const session = await getSession(env, event.data.object.id);           // hämtas på nytt: lita inte på en gammal kopia
  if (session.payment_status !== 'paid') return json({ ok: true, waiting: session.payment_status });
  if (!session.metadata || !session.metadata.cf_n) return json({ ok: true, ignored: 'not ours' });
  if (session.metadata.gelato_order) return json({ ok: true, already: session.metadata.gelato_order });
  const spec = metaToSpec(session.metadata), uid = skuFor(env, spec);
  if (!uid) throw new Error('No Gelato product for ' + spec.size + '/' + spec.frame);
  const url = env.SITE_URL.replace(/\/$/, '') + '/api/print/' + session.id + '.pdf?k=' + (await printKey(env, session.id));
  const order = await createOrder(env, orderBody(session, spec, uid, url, env));
  await setSessionMeta(env, session.id, { gelato_order: order.id });
  return json({ ok: true, order: order.id });
}

// 3. Gelato hämtar tryckfilen. Adressen är signerad och filen görs bara för betalda beställningar.
export async function printFile(request, env, id, loadAsset) {
  if (!ready(env)) return json({ error: 'closed' }, 503);
  const k = new URL(request.url).searchParams.get('k') || '';
  if (!/^cs_[A-Za-z0-9_]+$/.test(id) || !safeEqual(k, await printKey(env, id))) return json({ error: 'not found' }, 404);
  const session = await getSession(env, id);
  if (session.payment_status !== 'paid') return json({ error: 'not paid' }, 403);
  const spec = metaToSpec(session.metadata), fonts = {};
  const [pieces] = await Promise.all([
    loadAsset('assets/print/' + spec.pset + '.json').then((b) => JSON.parse(new TextDecoder().decode(b))),
    ...Object.entries(FONT_FILES).map(([name, file]) => loadAsset('assets/print-fonts/' + file).then((b) => { fonts[name] = new Uint8Array(b); })),
  ]);
  const pdf = await printPdf(spec, { pieces, fonts });
  return new Response(pdf, { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': 'inline; filename="chessframe-' + id.slice(-8) + '.pdf"', 'Cache-Control': 'private, max-age=3600' } });
}

export async function guard(fn) {
  try { return await fn(); } catch (e) { console.error(e && e.stack || e); return json({ error: 'server' }, 500); }
}
