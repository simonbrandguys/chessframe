import { checkout, guard } from '../../server/shop-api.mjs';
export const onRequestPost = ({ request, env }) => guard(() => checkout(request, env));
