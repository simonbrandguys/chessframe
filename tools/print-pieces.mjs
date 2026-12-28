// Gör om pjäsuppsättningarna till en form som går att rita in direkt i tryckfilen:
// stilmallar (<style> med klasser) skrivs in på elementen och id:n får ett prefix så att pjäserna inte krockar.
import fs from 'node:fs';
import path from 'node:path';

function inlineCss(svg) {
  const rules = [];
  svg = svg.replace(/<style[^>]*>([\s\S]*?)<\/style>/g, (m, css) => {
    css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/([^{}]+)\{([^}]*)\}/g, (r, sel, body) => {
      sel.split(',').forEach((s) => { s = s.trim(); if (/^\.[\w-]+$/.test(s)) rules.push([s.slice(1), body.trim().replace(/;$/, '')]); });
      return '';
    });
    return '';
  });
  if (!rules.length) return svg;
  return svg.replace(/<([a-zA-Z]+)\b([^>]*?)\sclass="([^"]*)"([^>]*)>/g, (m, tag, a, cls, b) => {
    const add = cls.split(/\s+/).map((c) => rules.filter((r) => r[0] === c).map((r) => r[1]).join(';')).filter(Boolean).join(';');
    if (!add) return m;
    let rest = a + b, own = '';
    rest = rest.replace(/\sstyle="([^"]*)"/, (x, s) => { own = s; return ''; });
    return `<${tag}${rest.replace(/\/$/, '')} style="${add}${own ? ';' + own : ''}"${/\/$/.test(rest) ? '/' : ''}>`;
  });
}

export function printPiece(svg, prefix) {
  svg = inlineCss(svg);
  const open = svg.match(/<svg\b([^>]*)>/);
  const attr = (n) => { const m = open[1].match(new RegExp('\\s' + n + '="([^"]*)"')); return m ? m[1] : ''; };
  let vb = attr('viewBox');
  if (!vb) vb = `0 0 ${parseFloat(attr('width')) || 45} ${parseFloat(attr('height')) || 45}`;
  let body = svg.slice(open.index + open[0].length, svg.lastIndexOf('</svg>'));
  body = body.replace(/\sid="([^"]+)"/g, ` id="${prefix}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${prefix}$1)`).replace(/href="#([^"]+)"/g, `href="#${prefix}$1"`);
  // Egenskaper som ärvs från rot-elementet behålls i en grupp runt innehållet.
  const keep = ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'fill-rule', 'clip-rule', 'style', 'transform'].map((n) => (attr(n) ? ` ${n}="${attr(n)}"` : '')).join('');
  return { vb, body: keep ? `<g${keep}>${body}</g>` : body };
}

export function buildPrintPieces(srcDir, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(srcDir).filter((x) => x.endsWith('.json'))) {
    const set = JSON.parse(fs.readFileSync(path.join(srcDir, f), 'utf8')), out = {};
    for (const k of Object.keys(set)) out[k] = printPiece(set[k], k + '-');
    fs.writeFileSync(path.join(outDir, f), JSON.stringify(out));
  }
}
