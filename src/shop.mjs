// Sortiment och priser. Enda källan: byggaren i webbläsaren och kassan på servern läser båda härifrån.
// Priser i hela kronor inklusive moms och frakt. w och h är tryckets mått i millimeter.
export const SHOP = {
  currency: 'sek',
  // Länder kassan tar emot leveransadresser i.
  countries: ['SE'],
  sizes: {
    s: { n: '30 × 40 cm', w: 300, h: 400, p: 695 },
    m: { n: '50 × 70 cm', w: 500, h: 700, p: 995 },
    l: { n: '70 × 100 cm', w: 700, h: 1000, p: 1495 },
  },
  frames: {
    svart: { c: '#1b1b1b', p: 0 },
    ek: { c: '#C6A476', p: 0 },
    valnot: { c: '#4E3221', p: 150 },
    vit: { c: '#F4F4F0', p: 0 },
    massing: { c: '#B8964E', p: 250 },
  },
};
