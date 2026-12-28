// Tryckfilen: samma bild som förhandsvisningen, som vektor-PDF i tryckets verkliga mått plus utfall.
// Körs både i Cloudflare-funktionen och i Node (tools/print-sample.mjs).
import PDFDocument from 'pdfkit/js/pdfkit.standalone.js';
import SVGtoPDF from 'svg-to-pdfkit';
import CF from '../public/assets/board.js';
import { SHOP } from '../src/shop.mjs';

export const BLEED_MM = 4;            // Gelato kräver 4 mm utfall på alla sidor i PDF-filer.
const PT = 72 / 25.4;                 // punkter per millimeter
export const FONT_FILES = { 'CF Body': 'Inter_400Regular.ttf', 'CF Body Bold': 'Inter_600SemiBold.ttf', 'CF Print Bold': 'Newsreader_600SemiBold.ttf' };

// Pjäserna ritas in som vektorgrafik direkt i bilden. pieces: {wK:{vb:'0 0 45 45', body:'<g>..</g>'}, ...}
export function printSvg(spec, pieces) {
  const z = SHOP.sizes[spec.size];
  const piece = (code, x, y, s) => {
    const p = pieces[code];
    return p ? `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="${p.vb}">${p.body}</svg>` : '';
  };
  return CF.printSvg({
    H: 300 * z.h / z.w, arr: CF.fenToArr(spec.fen), hl: spec.hl, theme: spec.theme, flip: spec.flip, coords: spec.coords,
    title: spec.title, sub: spec.sub, elo: spec.elo, moves: spec.moves, piece, fonts: { display: 'CF Print', body: 'CF Body' },
  });
}

// assets: {pieces, fonts:{'CF Body':Uint8Array, ...}}. Ger PDF:en som Uint8Array.
export function printPdf(spec, assets) {
  const z = SHOP.sizes[spec.size], b = BLEED_MM * PT, w = z.w * PT, h = z.h * PT;
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: [w + 2 * b, h + 2 * b], margin: 0, compress: true, info: { Title: spec.title || 'Chessframe', Creator: 'Chessframe' } });
    const chunks = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => { let n = 0; chunks.forEach((c) => (n += c.length)); const out = new Uint8Array(n); let o = 0; chunks.forEach((c) => { out.set(c, o); o += c.length; }); resolve(out); });
    doc.on('error', reject);
    try {
      Object.keys(assets.fonts).forEach((name) => doc.registerFont(name, assets.fonts[name]));
      doc.rect(0, 0, w + 2 * b, h + 2 * b).fill('#FAFAF7');          // papperstonen går ut i utfallet
      SVGtoPDF(doc, printSvg(spec, assets.pieces), b, b, {
        width: w, height: h, preserveAspectRatio: 'none', assumePt: true,
        fontCallback: (family, bold) => (/Print/.test(family) ? 'CF Print Bold' : bold ? 'CF Body Bold' : 'CF Body'),
        warningCallback: (m) => { (assets.warnings || []).push(m); },
      });
      doc.end();
    } catch (e) { reject(e); }
  });
}
