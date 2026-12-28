// Gelato: lägger tryckordern. Dokumentation: https://dashboard.gelato.com/docs/orders/v4/create/
const cut = (s, n) => String(s || '').trim().slice(0, n);

// Delar en lång adressrad på två rader om högst 35 tecken, vid ett mellanslag.
export function addressLines(line1, line2) {
  let a = String(line1 || '').trim(), b = String(line2 || '').trim();
  if (a.length > 35) { const i = a.lastIndexOf(' ', 35); const k = i > 10 ? i : 35; b = (a.slice(k).trim() + ' ' + b).trim(); a = a.slice(0, k).trim(); }
  return [a, cut(b, 35)];
}
export function splitName(name) {
  const p = String(name || '').trim().split(/\s+/);
  if (p.length < 2) return [cut(p[0] || '-', 25), '-'];
  return [cut(p.slice(0, -1).join(' '), 25), cut(p[p.length - 1], 25)];
}
// session: en betald Stripe Checkout-session. Ger kroppen till POST /v4/orders.
export function orderBody(session, spec, productUid, fileUrl, env) {
  const ship = (session.collected_information && session.collected_information.shipping_details) || session.shipping_details || {};
  const cd = session.customer_details || {}, ad = ship.address || cd.address || {};
  const [firstName, lastName] = splitName(ship.name || cd.name);
  const [addressLine1, addressLine2] = addressLines(ad.line1, ad.line2);
  const body = {
    orderType: env.GELATO_ORDER_TYPE === 'order' ? 'order' : 'draft',
    orderReferenceId: session.id, customerReferenceId: cut(cd.email || session.id, 100), currency: 'SEK',
    items: [{ itemReferenceId: session.id + '-1', productUid, files: [{ type: 'default', url: fileUrl }], quantity: 1 }],
    shippingAddress: { firstName, lastName, addressLine1, addressLine2, city: cut(ad.city, 30), postCode: cut(ad.postal_code, 15), state: cut(ad.state, 35), country: ad.country, email: cd.email, phone: cut(cd.phone, 25) },
    metadata: [{ key: 'title', value: cut(spec.title, 100) || '-' }, { key: 'design', value: cut([spec.size, spec.frame, spec.theme, spec.pset].join(' '), 100) }],
  };
  if (env.GELATO_SHIPMENT_METHOD) body.shipmentMethodUid = env.GELATO_SHIPMENT_METHOD;
  for (const k of ['addressLine2', 'state', 'phone']) if (!body.shippingAddress[k]) delete body.shippingAddress[k];
  return body;
}
export async function createOrder(env, body) {
  const r = await fetch((env.GELATO_API_BASE || 'https://order.gelatoapis.com') + '/v4/orders', { // GELATO_API_BASE: bara för testerna
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-API-KEY': env.GELATO_API_KEY }, body: JSON.stringify(body),
  });
  const text = await r.text();
  if (!r.ok) throw new Error('Gelato ' + r.status + ': ' + text.slice(0, 300));
  return JSON.parse(text);
}
// GELATO_SKUS är JSON: {"s":{"svart":"<productUid>", ...}, "m":{...}, "l":{...}}. Hämta id:na med tools/gelato-catalog.mjs.
export function skuFor(env, spec) {
  try { const m = JSON.parse(env.GELATO_SKUS || '{}'); return (m[spec.size] && m[spec.size][spec.frame]) || null; } catch (e) { return null; }
}
