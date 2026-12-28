import { printFile, guard } from '../../../server/shop-api.mjs';
// Typsnitt och pjäser ligger bland sajtens vanliga filer och hämtas därifrån.
export const onRequestGet = ({ request, env, params }) => guard(() => printFile(request, env, String(params.file).replace(/\.pdf$/, ''), async (p) => {
  const r = await env.ASSETS.fetch(new URL('/' + p, request.url));
  if (!r.ok) throw new Error('Missing asset ' + p);
  return r.arrayBuffer();
}));
