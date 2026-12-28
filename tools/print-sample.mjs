// Gör en tryckfil lokalt: node tools/print-sample.mjs [storlek] [pjäser] [bräde] [ut.pdf]
// Använd den för att skicka ett provtryck för hand, eller för att se exakt vad som går till tryckeriet.
import fs from 'node:fs';
import { buildPrintPieces } from './print-pieces.mjs';
import { printPdf, FONT_FILES } from '../server/print.mjs';
import { cleanSpec } from '../server/spec.mjs';

export function localAssets(pset) {
  buildPrintPieces('public/assets/pieces', 'dist/assets/print');
  const fonts = {};
  for (const [name, file] of Object.entries(FONT_FILES)) fonts[name] = new Uint8Array(fs.readFileSync('public/assets/print-fonts/' + file));
  return { pieces: JSON.parse(fs.readFileSync(`dist/assets/print/${pset}.json`, 'utf8')), fonts, warnings: [] };
}
export const SAMPLE = {
  size: 's', frame: 'svart', theme: 'filt', pset: 'cburnett', flip: false, coords: true, lang: 'sv',
  fen: '1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5', hl: [59, 3],
  title: 'Paul Morphy – Hertigen av Braunschweig', sub: 'Paris 1858 · Operapartiet', elo: '',
  moves: '1. e4 e5 2. Sf3 d6 3. d4 Lg4 4. dxe5 Lxf3 5. Dxf3 dxe5 6. Lc4 Sf6 7. Db3 De7 8. Sc3 c6 9. Lg5 b5 10. Sxb5 cxb5 11. Lxb5+ Sbd7 12. O-O-O Td8 13. Txd7 Txd7 14. Td1 De6 15. Lxd7+ Sxd7 16. Db8+ Sxb8 17. Td8# 1–0',
};
if ((process.argv[1] || '').endsWith('print-sample.mjs')) {
  const [size = 's', pset = 'cburnett', theme = 'filt', out = 'print-sample.pdf'] = process.argv.slice(2);
  const spec = cleanSpec({ ...SAMPLE, size, pset, theme }), a = localAssets(pset), t = process.cpuUsage();
  const pdf = await printPdf(spec, a);
  fs.writeFileSync(out, pdf);
  console.log(out, Math.round(pdf.length / 1024) + ' kB', Math.round(process.cpuUsage(t).user / 1000) + ' ms CPU', a.warnings.length ? 'varningar: ' + [...new Set(a.warnings)].join(' | ') : '');
}
