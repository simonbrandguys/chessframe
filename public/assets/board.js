/* Chessframe: delad brädlogik. Används både i webbläsaren och av byggskriptet (Node). */
(function (root) {
  'use strict';
  var CF = {};
  CF.INK = '#17212B';
  CF.START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';
  CF.THEMES = {
    filt: { l: '#ECE7D8', d: '#6F8F7B' },
    grafit: { l: '#E9E9E6', d: '#8C9197' },
    valnot: { l: '#EBDCC2', d: '#A67C52' },
    bok: { l: '#FFFFFF', d: '#FFFFFF' }
  };
  CF.PSETS = [['cburnett', 'Classic'], ['merida', 'Merida'], ['chessnut', 'Chessnut'], ['pirouetti', 'Pirouetti'], ['celtic', 'Celtic'], ['fantasy', 'Fantasy'], ['spatial', 'Spatial'], ['firi', 'Firi'], ['mpchess', 'MPChess'], ['rhosgfx', 'Rhos'], ['kiwen-suwi', 'Kiwen'], ['shapes', 'Shapes'], ['letter', 'Letter'], ['pixel', 'Pixel']];
  var uid = 0;

  CF.esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  };

  /* FEN (bara ställningsfältet behövs) -> 64 rutor, a8 först. Tom ruta = ''. */
  CF.fenToArr = function (fen) {
    var rows = String(fen).trim().split(/\s+/)[0].split('/');
    if (rows.length !== 8) return null;
    var out = [];
    for (var r = 0; r < 8; r++) {
      var n = 0;
      for (var i = 0; i < rows[r].length; i++) {
        var ch = rows[r][i];
        if (/[1-8]/.test(ch)) { for (var k = 0; k < +ch; k++) out.push(''); n += +ch; }
        else if (/[pnbrqk]/i.test(ch)) { out.push((ch === ch.toUpperCase() ? 'w' : 'b') + ch.toUpperCase()); n++; }
        else return null;
      }
      if (n !== 8) return null;
    }
    return out;
  };
  CF.arrToFen = function (arr) {
    var rows = [];
    for (var r = 0; r < 8; r++) {
      var s = '', e = 0;
      for (var f = 0; f < 8; f++) {
        var c = arr[r * 8 + f];
        if (!c) { e++; continue; }
        if (e) { s += e; e = 0; }
        s += c[0] === 'w' ? c[1] : c[1].toLowerCase();
      }
      rows.push(s + (e || ''));
    }
    return rows.join('/');
  };
  CF.chessToArr = function (c) {
    var out = [];
    c.board().forEach(function (row) { row.forEach(function (p) { out.push(p ? p.color + p.type.toUpperCase() : ''); }); });
    return out;
  };
  CF.sqIdx = function (s) { return (8 - +s[1]) * 8 + (s.charCodeAt(0) - 97); };
  CF.looksLikeFen = function (text) { return !/\d+\s*\./.test(text) && !!CF.fenToArr(text); };

  /* PGN -> alla ställningar. Fel returneras som kod: 'engine' | 'pgn' | 'nomoves'. */
  CF.parseGame = function (text, Chess) {
    if (typeof Chess === 'undefined' || !Chess) return { err: 'engine' };
    var first = text.trim().split(/\n\s*\n(?=\s*\[Event\s)/)[0];
    var c = new Chess();
    if (!c.load_pgn(first, { sloppy: true })) return { err: 'pgn' };
    var mv = c.history({ verbose: true });
    if (!mv.length) return { err: 'nomoves' };
    var h = c.header(), r = h.FEN ? new Chess(h.FEN) : new Chess();
    var f = r.fen().split(' ');
    var g = { h: h, pos: [CF.chessToArr(r)], san: [], ft: [], black0: f[1] === 'b', no0: +f[5] || 1, mate: c.in_checkmate() };
    mv.forEach(function (m) {
      r.move({ from: m.from, to: m.to, promotion: m.promotion });
      g.pos.push(CF.chessToArr(r)); g.san.push(m.san); g.ft.push([CF.sqIdx(m.from), CF.sqIdx(m.to)]);
    });
    return { game: g };
  };
  var SV = { K: 'K', Q: 'D', R: 'T', B: 'L', N: 'S' };
  CF.san = function (g, i, swedish) { var s = g.san[i]; return swedish ? s.replace(/[KQRBN]/g, function (c) { return SV[c]; }) : s; };
  CF.moveNo = function (g, i) { var k = i + (g.black0 ? 1 : 0); return { n: g.no0 + Math.floor(k / 2), w: k % 2 === 0 }; };
  CF.moveLabel = function (g, i, swedish) { var m = CF.moveNo(g, i); return m.n + (m.w ? '. ' : '… ') + CF.san(g, i, swedish); };
  CF.movesText = function (g, upto, swedish) {
    var a = [];
    for (var i = 0; i < upto; i++) { var m = CF.moveNo(g, i); a.push((m.w ? m.n + '. ' : (i === 0 ? m.n + '… ' : '')) + CF.san(g, i, swedish)); }
    if (upto === g.san.length && g.h.Result && g.h.Result !== '*') a.push(g.h.Result.replace(/-/g, '–').replace(/1\/2/g, '½'));
    return a.join(' ');
  };
  CF.wrap = function (text, n) {
    var w = text.split(' '), lines = [], cur = '';
    w.forEach(function (x) { if ((cur + ' ' + x).trim().length > n) { lines.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); });
    if (cur) lines.push(cur);
    return lines;
  };

  /* Brädet som SVG-markup. o: {theme, flip, coords, hl:[i,i], sel:i, edit:bool, piece:fn(code,x,y,size,index)} */
  CF.boardSvg = function (arr, x0, y0, B, o) {
    var s = B / 8, th = o.colors || CF.THEMES[o.theme] || CF.THEMES.filt, id = 'h' + (++uid), out = '', i, r, f, vr, vf, x, y, INK = CF.INK;
    if (o.theme === 'bok') out += '<defs><pattern id="' + id + '" width="' + (s / 7) + '" height="' + (s / 7) + '" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="' + (s / 7) + '" height="' + (s / 7) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + (s / 7) + '" stroke="' + INK + '" stroke-width="' + (s / 26) + '"/></pattern></defs>';
    for (i = 0; i < 64 && !o.piecesOnly; i++) {
      r = Math.floor(i / 8); f = i % 8; vr = o.flip ? 7 - r : r; vf = o.flip ? 7 - f : f; x = x0 + vf * s; y = y0 + vr * s;
      out += '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="' + ((r + f) % 2 === 1 ? (o.theme === 'bok' ? 'url(#' + id + ')' : th.d) : th.l) + '"' + (o.edit ? ' data-i="' + i + '" tabindex="0" role="button" aria-label="' + 'abcdefgh'[f] + (8 - r) + '"' : '') + '/>';
      if (o.hl && o.hl.indexOf(i) > -1) out += '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="#C9A227" opacity=".42" pointer-events="none"/>';
      if (o.sel === i) out += '<rect x="' + (x + s * .04) + '" y="' + (y + s * .04) + '" width="' + (s * .92) + '" height="' + (s * .92) + '" fill="#CFE0D6" opacity=".75" stroke="#1F4A3D" stroke-width="' + (s * .08) + '" pointer-events="none"/>';
    }
    if (o.piece) for (i = 0; i < 64; i++) {
      r = Math.floor(i / 8); f = i % 8; vr = o.flip ? 7 - r : r; vf = o.flip ? 7 - f : f;
      if (arr[i]) out += o.piece(arr[i], x0 + vf * s, y0 + vr * s, s, o.edit ? i : -1);
    }
    if (o.piecesOnly) return out;
    out += '<rect x="' + x0 + '" y="' + y0 + '" width="' + B + '" height="' + B + '" fill="none" stroke="' + INK + '" stroke-width="' + (B / 260) + '" pointer-events="none"/>';
    if (o.coords) {
      if (o.coordColor) INK = o.coordColor;
      var fs = B / 40, ff = o.font || 'var(--body)';
      for (i = 0; i < 8; i++) {
        out += '<text x="' + (x0 + i * s + s / 2) + '" y="' + (y0 + B + fs * 1.9) + '" font-size="' + fs + '" text-anchor="middle" fill="' + INK + '" opacity=".7" style="font-family:' + ff + '">' + 'abcdefgh'[o.flip ? 7 - i : i] + '</text>';
        out += '<text x="' + (x0 - fs * 1.3) + '" y="' + (y0 + i * s + s / 2 + fs * .35) + '" font-size="' + fs + '" text-anchor="middle" fill="' + INK + '" opacity=".7" style="font-family:' + ff + '">' + (o.flip ? i + 1 : 8 - i) + '</text>';
      }
    }
    return out;
  };

  /* Hela trycket (papper, bräde, rubrik, Elo, underrad, drag) som en SVG.
     m: {H, arr, hl, theme, flip, coords, title, sub, elo, moves, piece, fonts:{display,body}} */
  CF.printSvg = function (m) {
    var W = 300, H = m.H || 420, B = 196, x0 = 52, y0 = H * .115, INK = CF.INK, esc = CF.esc;
    var fd = (m.fonts && m.fonts.display) || 'var(--display)', fb = (m.fonts && m.fonts.body) || 'var(--body)';
    var out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '"><rect width="' + W + '" height="' + H + '" fill="#FAFAF7"/>';
    out += CF.boardSvg(m.arr, x0, y0, B, { theme: m.theme, flip: m.flip, coords: m.coords, hl: m.hl, piece: m.piece, font: fb });
    var y = y0 + B + 36, ti = m.title || '', fs = Math.min(18, 500 / Math.max(ti.length, 1));
    out += '<text x="150" y="' + y + '" text-anchor="middle" font-size="' + fs + '" fill="' + INK + '" style="font-family:' + fd + ';font-weight:600">' + esc(ti) + '</text>';
    if (m.elo) { y += 10; out += '<text x="150" y="' + y + '" text-anchor="middle" font-size="6.4" fill="' + INK + '" style="font-family:' + fb + ';font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:.03em">Elo ' + esc(m.elo) + '</text>'; }
    if (m.sub) { y += m.elo ? 9.5 : 11; out += '<text x="150" y="' + y + '" text-anchor="middle" font-size="5.6" fill="' + INK + '" opacity=".75" style="font-family:' + fb + ';letter-spacing:.04em">' + esc(m.sub) + '</text>'; }
    if (m.moves) {
      y += 8; out += '<line x1="138" x2="162" y1="' + y + '" y2="' + y + '" stroke="' + INK + '" stroke-width=".5"/>'; y += 11;
      var lines = CF.wrap(m.moves, 86), max = Math.max(1, Math.floor((H - 14 - y) / 6.6) + 1);
      if (lines.length > max) { lines = lines.slice(lines.length - max); lines[0] = '… ' + lines[0]; }
      lines.forEach(function (l, i) { out += '<text x="150" y="' + (y + i * 6.6) + '" text-anchor="middle" font-size="4.5" fill="' + INK + '" style="font-family:' + fb + ';font-variant-numeric:tabular-nums">' + esc(l) + '</text>'; });
    }
    return out + '</svg>';
  };

  /* Det magnetiska väggbrädet: träram, rutor i två träslag, platta pjäser och en mässingsskylt.
     m: {arr, flip, coords, wood:{l,d,fr,ink}, title, sub, piece, fonts} */
  CF.WOODS = {
    lonn: { l: '#E8D2A6', d: '#7B4F2E', fr: '#5B3A25', ink: '#EAD9B6' },
    ek: { l: '#E4CA98', d: '#9A7443', fr: '#B58E57', ink: '#3A2A18' },
    svart: { l: '#E6D6B4', d: '#2E2925', fr: '#1E1B19', ink: '#D9C9A6' }
  };
  CF.wallBoardSvg = function (m) {
    var W = 300, H = 346, B = 252, x0 = 24, y0 = 24, w = m.wood || CF.WOODS.lonn, id = 'w' + (++uid), esc = CF.esc;
    var fd = (m.fonts && m.fonts.display) || 'var(--display)', fb = (m.fonts && m.fonts.body) || 'var(--body)';
    var o = { colors: w, flip: m.flip, coords: m.coords, coordColor: w.ink, font: fb };
    // Bara pjäserna, på genomskinlig botten: läggs i lager ovanpå brädet i 3D-vyerna.
    if (m.piecesLayer) return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '">' + CF.boardSvg(m.arr, x0, y0, B, { flip: m.flip, piecesOnly: true, piece: m.piece }) + '</svg>';
    var out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '"><defs>' +
      '<filter id="' + id + 'g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.32" numOctaves="3" seed="11"/><feColorMatrix values="0 0 0 0 .22  0 0 0 0 .13  0 0 0 0 .05  1.1 0 0 0 -.3"/></filter>' +
      '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E2C580"/><stop offset=".5" stop-color="#B8964E"/><stop offset="1" stop-color="#D8BA72"/></linearGradient></defs>';
    out += '<rect width="' + W + '" height="' + H + '" fill="' + w.fr + '"/>';
    out += CF.boardSvg(m.arr, x0, y0, B, o);
    out += '<rect width="' + W + '" height="' + H + '" filter="url(#' + id + 'g)" opacity=".6" pointer-events="none"/>';
    out += '<rect x=".75" y=".75" width="' + (W - 1.5) + '" height="' + (H - 1.5) + '" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1.5"/>';
    out += '<rect x="' + (x0 - 1.5) + '" y="' + (y0 - 1.5) + '" width="' + (B + 3) + '" height="' + (B + 3) + '" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1.5"/>';
    o.piecesOnly = true; o.piece = m.piece;
    out += '<g style="filter:drop-shadow(0 .9px .7px rgba(0,0,0,.5))">' + CF.boardSvg(m.arr, x0, y0, B, o) + '</g>';
    var ti = m.title || '', fs = Math.min(8.5, 150 / Math.max(ti.length, 1)), py = y0 + B + 17;
    out += '<rect x="88" y="' + py + '" width="124" height="' + (m.sub ? 31 : 22) + '" rx="1.2" fill="url(#' + id + 'b)" stroke="#000" stroke-opacity=".35" stroke-width=".5"/>';
    out += '<text x="150" y="' + (py + 13.5) + '" text-anchor="middle" font-size="' + fs + '" fill="#2A2010" style="font-family:' + fd + ';font-weight:600">' + esc(ti) + '</text>';
    if (m.sub) out += '<text x="150" y="' + (py + 23.5) + '" text-anchor="middle" font-size="' + Math.min(4.4, 190 / Math.max(m.sub.length, 1)) + '" fill="#2A2010" opacity=".85" style="font-family:' + fb + ';letter-spacing:.04em">' + esc(m.sub) + '</text>';
    return out + '</svg>';
  };

  /* Pjäsdesigner (bara i webbläsaren): hämtar en uppsättning och ger både blob-adresser och rå SVG. */
  CF.sets = {};
  CF.loadSet = function (id, base) {
    if (CF.sets[id]) return Promise.resolve(CF.sets[id]);
    return fetch((base || '') + 'assets/pieces/' + id + '.json').then(function (r) { if (!r.ok) throw new Error('pieces'); return r.json(); }).then(function (o) {
      var u = {};
      Object.keys(o).forEach(function (k) { u[k] = URL.createObjectURL(new Blob([o[k]], { type: 'image/svg+xml' })); });
      CF.sets[id] = { url: u, raw: o };
      return CF.sets[id];
    });
  };
  CF.dataUri = function (svg) { return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg))); };

  root.CF = CF;
  if (typeof module !== 'undefined' && module.exports) module.exports = CF;
})(typeof window !== 'undefined' ? window : globalThis);
