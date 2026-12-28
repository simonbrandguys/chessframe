// Chessframe: bygger hela sajten till dist/ som statisk HTML. Kör: node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { SITE, NAV, UI } from './src/site.mjs';
import { PAGES } from './src/pages.mjs';
import { GUIDES } from './src/guides.mjs';
import { GAME_TEXT } from './src/games-text.mjs';

const require = createRequire(import.meta.url);
const CF = require('./public/assets/board.js');
const T = require('./public/assets/i18n.js');
const { Chess } = require('./public/assets/chess.js');
const GAMES = JSON.parse(fs.readFileSync('src/games.json', 'utf8'));
const LANGS = ['sv', 'en'];
const OUT = 'dist';
const esc = CF.esc;
// NOINDEX=1 döljer hela sajten för sökmotorer. Används av förhandsversionen.
const NOINDEX = process.env.NOINDEX === '1';

/* ---------- sidregister ---------- */
const gamePages = GAMES.map((g) => ({
  id: 'game-' + g.id, type: 'game', game: g,
  path: { sv: 'kanda-partier/' + GAME_TEXT[g.id].slug.sv, en: 'famous-games/' + GAME_TEXT[g.id].slug.en },
  parent: 'games',
}));
const ALL = [...PAGES, ...GUIDES, ...gamePages];
const byId = Object.fromEntries(ALL.map((p) => [p.id, p]));
const urlPath = (p, lang) => lang + '/' + (p.path[lang] ? p.path[lang] + '/' : '');
const depth = (p, lang) => urlPath(p, lang).split('/').length - 1;
const base = (p, lang) => '../'.repeat(depth(p, lang));
const abs = (p, lang) => SITE.url + '/' + urlPath(p, lang);

/* ---------- statiska diagram ---------- */
const pieceRaw = JSON.parse(fs.readFileSync('public/assets/pieces/cburnett.json', 'utf8'));
const PIECE_DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
  Object.keys(pieceRaw).map((c) => `<symbol id="cf-${c}" viewBox="0 0 1 1"><image width="1" height="1" href="data:image/svg+xml;base64,${Buffer.from(pieceRaw[c]).toString('base64')}"/></symbol>`).join('') +
  '</defs></svg>';
const usePiece = (c, x, y, s) => `<use href="#cf-${c}" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const parsed = {};
function gameData(g, lang) {
  const key = g.id + lang;
  if (parsed[key]) return parsed[key];
  const pgn = `[Event "${g[lang]}"]\n[Site "${g.site}"]\n[Date "${g.date}"]\n[White "${g.w}"]\n[Black "${(lang === 'en' && g.ben) || g.b}"]\n[Result "${g.res}"]\n\n${g.mv} ${g.res}`;
  const r = CF.parseGame(pgn, Chess);
  if (r.err) throw new Error('Ogiltigt parti: ' + g.id);
  return (parsed[key] = r.game);
}
function framedPrint(g, lang, ply) {
  const d = gameData(g, lang), sv = lang === 'sv';
  const year = g.date.slice(0, 4);
  const svg = CF.printSvg({
    H: 420, arr: d.pos[ply], hl: ply > 0 ? d.ft[ply - 1] : null, theme: 'filt', coords: true,
    title: `${g.w} – ${(lang === 'en' && g.ben) || g.b}`, sub: `${g[lang]}, ${g.site}, ${year}`,
    moves: CF.movesText(d, ply, sv), piece: usePiece,
  });
  return `<div class="frame"><div class="glass">${svg}</div></div>`;
}
// En tryckt tavla i rummet: samma uppställning som byggarens väggvy, ritad vid bygget.
function roomPrint(g, lang, ply, w, h) {
  return `<div class="scene" data-view="wall"><div class="room"><div class="obj" data-p="print" style="--w:${w};--h:${h}">${framedPrint(g, lang, ply)}</div></div></div>`;
}
function smallBoard(arr, hl) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${CF.boardSvg(arr, 0, 0, 200, { theme: 'filt', hl, piece: usePiece })}</svg>`;
}

/* ---------- mallar ---------- */
function expand(html, p, lang) {
  const b = base(p, lang);
  return html
    .replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g, (_, id, text) => {
      if (!byId[id]) throw new Error(`Okänd länk [[${id}]] på ${p.id}`);
      return `<a href="${b}${urlPath(byId[id], lang)}">${text}</a>`;
    })
    .replace(/\{\{cta\|([^|}]*)\|([^|}]*)(?:\|([^}]*))?\}\}/g, (_, head, btn, q) =>
      `<div class="cta"><b>${head}</b><a class="btn" href="${b}${lang}/${q ? '?' + q : ''}#bygg">${btn}</a></div>`)
    .replace(/\{\{from\}\}/g, UI[lang].from)
    .replace(/\{\{email\}\}/g, SITE.email);
}
function crumbs(p, lang) {
  const chain = [];
  let cur = p;
  while (cur) { chain.unshift(cur); cur = cur.parent ? byId[cur.parent] : null; }
  if (chain[0].id !== 'home') chain.unshift(byId.home);
  return chain;
}
function head(p, lang, title, desc, jsonld) {
  const alts = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(p, l)}">`).join('\n') +
    `\n<link rel="alternate" hreflang="x-default" href="${abs(p, 'en')}">`;
  const ld = jsonld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="${lang}" data-base="${base(p, lang)}"${SITE.leadEndpoint ? ` data-lead="${esc(SITE.leadEndpoint)}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">${NOINDEX ? '\n<meta name="robots" content="noindex, nofollow">' : ''}
<link rel="canonical" href="${abs(p, lang)}">
${alts}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(p, lang)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Hanken+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="icon" href="${base(p, lang)}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${base(p, lang)}assets/site.css">
${ld}
</head>`;
}
function header(p, lang) {
  const b = base(p, lang), other = lang === 'sv' ? 'en' : 'sv';
  const links = NAV.map((id) => `<a href="${b}${urlPath(byId[id], lang)}"${p.id === id || p.parent === id ? ' aria-current="page"' : ''}>${byId[id].nav[lang]}</a>`).join('\n    ');
  return `<header class="wrap top">
  <a class="logo" href="${b}${lang}/"><i></i>Chessframe</a>
  <nav aria-label="${UI[lang].menu}">
    ${links}
    <details class="langsel">
      <summary><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 3.9 5.8 3.9 9s-1.3 6.2-3.9 9c-2.6-2.8-3.9-5.8-3.9-9S9.400 5.800 12 3z"/></svg>${UI[lang].language}: ${lang === 'sv' ? 'Svenska' : 'English'}</summary>
      <div>
        <a href="${b}${urlPath(p, 'sv')}" hreflang="sv" lang="sv"${lang === 'sv' ? ' aria-current="true"' : ''}>Svenska</a>
        <a href="${b}${urlPath(p, 'en')}" hreflang="en" lang="en"${lang === 'en' ? ' aria-current="true"' : ''}>English</a>
      </div>
    </details>
    <a class="btn" href="${b}${lang}/#bygg">${UI[lang].build}</a>
  </nav>
</header>`;
}
function footer(p, lang) {
  const b = base(p, lang), u = UI[lang];
  const col = (title, ids) => `<div><b>${title}</b>${ids.map((id) => `<a href="${b}${urlPath(byId[id], lang)}">${byId[id].nav?.[lang] || byId[id].h1[lang]}</a>`).join('')}</div>`;
  return `<footer><div class="wrap">
  <div class="fcols">
    ${col(u.fMake, ['home', 'wall-board', 'moment-mate', 'moment-move', 'moment-position'])}
    ${col(u.fGift, ['gifts', 'gifts-xmas', 'gifts-coach', 'club'])}
    ${col(u.fLearn, ['games', 'guides', 'tool-pgn', 'tool-fen'])}
    ${col(u.fAbout, ['about', 'compare'])}
  </div>
  <details class="credits"><summary>${u.creditsSum}</summary><p>${u.credits} Colin M.L. Burnett (Classic, GPLv2+), Armando Hernandez Marroquin (Merida, GPLv2+), Alexis Luengas (Chessnut, Apache 2.0), pirouetti (Pirouetti, AGPLv3+), Maurizio Monge (Celtic, Fantasy, Spatial, MIT), James Faure (Firi, CC BY 4.0), Maxime Chupin (MPChess, GPLv3+), RhosGFX (Rhos, CC0), neverRare (Kiwen, CC BY 4.0), flugsio (Shapes, CC BY-SA 4.0), usolando (Letter, AGPLv3+), therealqtpi (Pixel, AGPLv3+).</p></details>
</div></footer>`;
}
function breadcrumbLd(p, lang) {
  const c = crumbs(p, lang);
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: c.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.id === 'home' ? SITE.name : (x.nav?.[lang] || x.h1?.[lang] || titleOf(x, lang)), item: abs(x, lang) })) };
}
const tok = (s, lang) => s.replace(/\{\{from\}\}/g, UI[lang].from).replace(/\{\{email\}\}/g, SITE.email);
const faqLd = (faq, lang) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: tok(a, lang).replace(/<[^>]+>/g, '') } })) });
const orgLd = () => ({ '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, url: SITE.url + '/', description: UI.en.oneLiner });
function faqHtml(faq, lang) {
  return `<h2>${UI[lang].faq}</h2><div class="faqlist">` + faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('') + '</div>';
}
function crumbHtml(p, lang) {
  const c = crumbs(p, lang), b = base(p, lang);
  return '<nav class="wrap crumbs" aria-label="Breadcrumb">' + c.map((x, i) => i === c.length - 1 ? `<span>${x.nav?.[lang] || x.h1?.[lang] || titleOf(x, lang)}</span>` : `<a href="${b}${urlPath(x, lang)}">${x.id === 'home' ? SITE.name : (x.nav?.[lang] || x.h1[lang])}</a>`).join(' / ') + '</nav>';
}
function titleOf(p, lang) {
  if (p.type === 'game') return `${p.game[lang]}: ${p.game.w} – ${(lang === 'en' && p.game.ben) || p.game.b}`;
  return p.h1[lang];
}
function cardsHtml(ids, p, lang) {
  const b = base(p, lang);
  return '<div class="cards">' + ids.map((id) => { const x = byId[id]; return `<a class="cardlink" href="${b}${urlPath(x, lang)}"><b>${x.nav?.[lang] || titleOf(x, lang)}</b><span>${x.card?.[lang] || x.desc?.[lang] || ''}</span></a>`; }).join('') + '</div>';
}

// Väggbrädet i tre vyer (framifrån, från sidan, på en vägg), ritat vid bygget med samma CSS som byggarens förhandsvisning.
function wallFigures(lang) {
  const g = GAMES[0], d = gameData(g, lang), arr = d.pos[d.pos.length - 1], u = UI[lang], wood = CF.WOODS.lonn;
  const base = CF.wallBoardSvg({ arr, coords: true, wood, title: `${g.w} – ${(lang === 'en' && g.ben) || g.b}`, sub: `${g[lang]}, ${g.site}, ${g.date.slice(0, 4)}`, piece: usePiece });
  const lift = CF.wallBoardSvg({ arr, piece: usePiece, piecesLayer: true });
  const obj = (style) => `<div class="obj" data-p="board" style="--edge:${wood.fr};${style}"><div class="frame" data-p="board"><div class="glass">${base}</div></div><div class="lift a">${lift}</div><div class="lift b">${lift}</div><div class="lift c">${lift}</div><i class="edge r"></i><i class="edge l"></i><i class="edge t"></i><i class="edge b"></i></div>`;
  const fig = (view, style, inner, cap) => `<figure><div class="scene" data-view="${view}"${style}><div class="room">${inner}</div></div><figcaption>${cap}</figcaption></figure>`;
  return '<div class="figrow">' +
    fig('front', '', obj('width:100%;--d:0px'), u.wallFig) +
    fig('side', '', obj('--d:20px'), u.wallFigSide) +
    fig('wall', '', obj('--w:55;--h:55'), u.wallFigWall) +
    '</div>';
}

/* ---------- sidtyper ---------- */
function renderArticle(p, lang) {
  const ld = [breadcrumbLd(p, lang)];
  if (p.faq) ld.push(faqLd(p.faq[lang], lang));
  if (p.id === 'about') ld.push(orgLd());
  const fig = p.figure === 'wallboard' ? wallFigures(lang) : '';
  let body = `<h1>${p.h1[lang]}</h1><p class="lead">${p.lead[lang]}</p>` + fig + p.body[lang];
  if (p.children) body += cardsHtml(p.children, p, lang);
  if (p.faq) body += faqHtml(p.faq[lang], lang);
  return head(p, lang, p.title[lang], p.desc[lang], ld) + `<body>\n${fig ? PIECE_DEFS + '\n' : ''}${header(p, lang)}\n${crumbHtml(p, lang)}\n<main class="wrap art${p.wide ? ' wide' : ''}">${expand(body, p, lang)}</main>\n${footer(p, lang)}\n</body></html>`;
}
function renderGame(p, lang) {
  const g = p.game, tx = GAME_TEXT[g.id], d = gameData(g, lang), sv = lang === 'sv', u = UI[lang];
  const black = (lang === 'en' && g.ben) || g.b, year = g.date.slice(0, 4);
  const title = `${g[lang]}: ${g.w} – ${black}, ${year} | Chessframe`;
  const moveName = tx.ply === d.san.length ? u.finalPos : CF.moveLabel(d, tx.ply - 1, sv);
  const body = `<h1>${g[lang]}</h1>
<p class="lead">${g.w} – ${black}, ${g.site} ${year}. ${tx.lead[lang]}</p>
<div class="gamegrid">
  <figure class="dia">${framedPrint(g, lang, tx.ply)}<figcaption>${u.shown}: ${esc(moveName)}.</figcaption></figure>
  <div>${tx.story[lang]}
  <h2>${u.keyMoment}</h2><p>${tx.key[lang]}</p>
  {{cta|${u.frameThis}|${u.build}|game=${g.id}&amp;ply=${tx.ply}}}
  </div>
</div>
<h2>${u.allMoves}</h2>
<p class="moves">${esc(CF.movesText(d, d.san.length, sv))}</p>
<p>${u.movesNote}</p>
<h2>${u.moreGames}</h2>` + cardsHtml(gamePages.filter((x) => x.id !== p.id).slice(0, 4).map((x) => x.id), p, lang);
  return head(p, lang, title, `${g.w} – ${black}, ${g.site} ${year}. ${tx.lead[lang]}`, [breadcrumbLd(p, lang)]) +
    `<body>\n${PIECE_DEFS}\n${header(p, lang)}\n${crumbHtml(p, lang)}\n<main class="wrap art wide">${expand(body, p, lang)}</main>\n${footer(p, lang)}\n</body></html>`;
}
function renderGamesIndex(p, lang) {
  const b = base(p, lang);
  const cards = gamePages.map((x) => { const g = x.game, d = gameData(g, lang), ply = GAME_TEXT[g.id].ply; return `<a class="cardlink gamecard" href="${b}${urlPath(x, lang)}">${smallBoard(d.pos[ply], d.ft[ply - 1])}<b>${g[lang]}</b><span>${g.w} – ${(lang === 'en' && g.ben) || g.b}, ${g.date.slice(0, 4)}</span></a>`; }).join('');
  const body = `<h1>${p.h1[lang]}</h1><p class="lead">${p.lead[lang]}</p>${p.body[lang]}<div class="cards">${cards}</div>`;
  return head(p, lang, p.title[lang], p.desc[lang], [breadcrumbLd(p, lang)]) +
    `<body>\n${PIECE_DEFS}\n${header(p, lang)}\n${crumbHtml(p, lang)}\n<main class="wrap art wide">${expand(body, p, lang)}</main>\n${footer(p, lang)}\n</body></html>`;
}
function renderTool(p, lang) {
  const b = base(p, lang), u = UI[lang];
  const tool = fs.readFileSync('src/tool.html', 'utf8').replace(/\{\{u\.(\w+)\}\}/g, (_, k) => { if (!(k in u)) throw new Error('Saknar UI-text ' + k); return u[k]; }).replace('{{placeholder}}', p.placeholder[lang]).replace('{{sample}}', esc(p.sample));
  const body = `<h1>${p.h1[lang]}</h1><p class="lead">${p.lead[lang]}</p>${tool}${p.body[lang]}` + faqHtml(p.faq[lang], lang);
  const scripts = ['chess.js', 'board.js', 'tool.js'].map((s) => `<script src="${b}assets/${s}"></script>`).join('\n');
  return head(p, lang, p.title[lang], p.desc[lang], [breadcrumbLd(p, lang), faqLd(p.faq[lang], lang)]) +
    `<body>\n${header(p, lang)}\n${crumbHtml(p, lang)}\n<main class="wrap art wide">${expand(body, p, lang)}</main>\n${footer(p, lang)}\n${scripts}\n</body></html>`;
}
function renderHome(p, lang) {
  const b = base(p, lang), t = T[lang];
  let home = fs.readFileSync('src/home.html', 'utf8');
  // Texterna i byggaren ligger i assets/i18n.js. Här skrivs de in i HTML:en så att sidan är läsbar utan skript.
  home = home.replace(/(<[^>]*\sdata-t="(\w+)"[^>]*>)([^<]*)/g, (m, open, key) => { if (!(key in t)) throw new Error('Saknar text ' + key); return open + esc(t[key]); });
  const explore = `<section class="wrap explore"><h2>${UI[lang].explore}</h2>${cardsHtml(['wall-board', 'moment-mate', 'games', 'gifts', 'tool-pgn', 'guides'], p, lang)}</section>\n`;
  const kas = GAMES.find((g) => g.id === 'kasparov');
  home = home.replace('<!--ROOMFIG-->', `<figure class="roomfig">${roomPrint(kas, lang, GAME_TEXT.kasparov.ply, 50, 70)}<figcaption>${UI[lang].roomFig}</figcaption></figure>`);
  home += explore; // allt som inte är byggaren ligger efter den
  const faq = [1, 2, 3, 4].map((i) => [t['q' + i], t['a' + i]]);
  const scripts = ['chess.js', 'board.js', 'i18n.js', 'games.js', 'builder.js'].map((s) => `<script src="${b}assets/${s}"></script>`).join('\n');
  return head(p, lang, p.title[lang], p.desc[lang], [orgLd(), faqLd(faq, lang)]) + `<body>\n${PIECE_DEFS}\n${header(p, lang)}\n<main>${home}</main>\n${footer(p, lang)}\n${scripts}\n</body></html>`;
}

/* ---------- bygg ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync('public', OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'assets/games.js'), '/* Genereras från src/games.json av build.mjs. */\nvar CF_GAMES=' + JSON.stringify(GAMES) + ';\n');
fs.writeFileSync('public/assets/games.js', '/* Genereras från src/games.json av build.mjs. */\nvar CF_GAMES=' + JSON.stringify(GAMES) + ';\n');
fs.writeFileSync(path.join(OUT, 'assets/site.css'), fs.readFileSync('src/base.css', 'utf8') + fs.readFileSync('src/site.css', 'utf8'));
const render = { home: renderHome, article: renderArticle, game: renderGame, games: renderGamesIndex, tool: renderTool };
let n = 0;
for (const p of ALL) for (const lang of LANGS) {
  const html = render[p.type](p, lang);
  const dir = path.join(OUT, urlPath(p, lang));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  n++;
}
// Rot: skicka vidare till rätt språk, med länkar för den som har skript avstängt.
fs.writeFileSync(path.join(OUT, 'index.html'), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Chessframe</title><meta name="robots" content="noindex"><link rel="alternate" hreflang="sv" href="${SITE.url}/sv/"><link rel="alternate" hreflang="en" href="${SITE.url}/en/"><script>location.replace(/^sv/i.test(navigator.language||'')?'sv/':'en/')</script></head><body><p><a href="sv/">Chessframe på svenska</a> · <a href="en/">Chessframe in English</a></p></body></html>`);
fs.writeFileSync(path.join(OUT, '404.html'), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found | Chessframe</title><meta name="robots" content="noindex"></head><body style="font-family:sans-serif;padding:40px"><h1>Sidan finns inte / Page not found</h1><p><a href="${SITE.url}/sv/">Chessframe på svenska</a> · <a href="${SITE.url}/en/">Chessframe in English</a></p></body></html>`);
const sm = ALL.flatMap((p) => LANGS.map((l) => `<url><loc>${abs(p, l)}</loc>${LANGS.map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${abs(p, a)}"/>`).join('')}</url>`)).join('\n');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sm}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), NOINDEX ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log(`Byggde ${n} sidor till ${OUT}/`);
