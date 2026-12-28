import { stripeWebhook, guard } from '../../server/shop-api.mjs';
export const onRequestPost = ({ request, env }) => guard(() => stripeWebhook(request, env));
