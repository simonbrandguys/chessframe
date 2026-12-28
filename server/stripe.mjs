// Stripe utan SDK: tre anrop och en signaturkontroll räcker.
const enc = new TextEncoder();

function form(obj, prefix, out = []) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}[${k}]` : k;
    if (v == null) continue;
    if (typeof v === 'object') form(v, key, out); else out.push(encodeURIComponent(key) + '=' + encodeURIComponent(v));
  }
  return out;
}
async function call(env, method, path, body) {
  // STRIPE_API_BASE finns bara för testerna, som kör mot en låtsasserver.
  const r = await fetch((env.STRIPE_API_BASE || 'https://api.stripe.com/v1') + path, {
    method, headers: { Authorization: 'Bearer ' + env.STRIPE_SECRET_KEY, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body ? form(body).join('&') : undefined,
  });
  const j = await r.json();
  if (!r.ok) throw new Error('Stripe ' + r.status + ': ' + ((j.error && j.error.message) || 'error'));
  return j;
}
export const createSession = (env, params) => call(env, 'POST', '/checkout/sessions', params);
export const getSession = (env, id) => call(env, 'GET', '/checkout/sessions/' + encodeURIComponent(id));
export const setSessionMeta = (env, id, metadata) => call(env, 'POST', '/checkout/sessions/' + encodeURIComponent(id), { metadata });

export async function hmacHex(secret, text) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(text)));
  return [...sig].map((b) => b.toString(16).padStart(2, '0')).join('');
}
export function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
// Kontrollerar rubriken Stripe-Signature (t=tid,v1=signatur) mot den råa texten. Ger händelsen, eller null.
export async function verifyEvent(raw, header, secret, now = Date.now() / 1000, tolerance = 300) {
  if (!header || !secret) return null;
  const parts = header.split(',').map((p) => p.trim().split('='));
  const t = (parts.find((p) => p[0] === 't') || [])[1], sigs = parts.filter((p) => p[0] === 'v1').map((p) => p[1]);
  if (!t || !sigs.length || Math.abs(now - +t) > tolerance) return null;
  const want = await hmacHex(secret, t + '.' + raw);
  if (!sigs.some((s) => safeEqual(s, want))) return null;
  try { return JSON.parse(raw); } catch (e) { return null; }
}
