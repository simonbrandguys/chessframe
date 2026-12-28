/* Chessframe: gratisverktyget PGN/FEN till bild. Kräver chess.js och board.js. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var CF = window.CF, el = $('tool'), D = el.dataset;
  var LANG = document.documentElement.lang === 'en' ? 'en' : 'sv', BASE = document.documentElement.getAttribute('data-base') || '';
  var st = { arr: CF.fenToArr(CF.START), game: null, ply: 0, text: '', theme: 'filt', set: 'cburnett', coords: true, flip: false };

  function msg(s, err) { $('tmsg').textContent = s; $('tmsg').className = 'msg' + (err ? ' err' : ''); }
  function current() { return st.game ? { arr: st.game.pos[st.ply], hl: st.ply > 0 ? st.game.ft[st.ply - 1] : null } : { arr: st.arr, hl: null }; }

  /* live: pjäser som blob-adresser. export: pjäser inbäddade som data-URI så att bilden klarar sig själv. */
  function svg(forExport) {
    var set = CF.sets[st.set], c = current(), pad = st.coords ? 16 : 6, B = 200, W = B + pad + 6, H = B + (st.coords ? 22 : 12);
    var piece = function (code, x, y, s) {
      if (!set) return '';
      return '<image href="' + (forExport ? CF.dataUri(set.raw[code]) : set.url[code]) + '" x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '"/>';
    };
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W * 8 + '" height="' + H * 8 + '"><rect width="' + W + '" height="' + H + '" fill="#FAFAF7"/>' +
      CF.boardSvg(c.arr, pad, 6, B, { theme: st.theme, flip: st.flip, coords: st.coords, hl: c.hl, piece: piece, font: 'Helvetica,Arial,sans-serif' }) + '</svg>';
  }
  function render() {
    $('tboard').innerHTML = svg(false).replace(/ width="\d+" height="\d+">/, '>');
    var g = st.game;
    $('tmove').hidden = !g;
    if (g) {
      $('tply').max = g.san.length; $('tply').value = st.ply;
      $('tnow').innerHTML = st.ply === 0 ? D.start : CF.esc(CF.moveLabel(g, st.ply - 1, LANG === 'sv')) + '<small>' + D.moveof.replace('{a}', st.ply).replace('{b}', g.san.length) + '</small>';
    }
  }
  function load(text) {
    text = text.trim();
    if (!text) { msg(D.empty, true); return; }
    if (CF.looksLikeFen(text)) { st.game = null; st.arr = CF.fenToArr(text); st.text = text; msg(D.fen); render(); return; }
    var r = CF.parseGame(text, window.Chess);
    if (r.err) { msg(r.err === 'engine' ? D.engine : D.read, true); return; }
    st.game = r.game; st.ply = r.game.san.length; st.text = text; msg(''); render();
  }
  function setPieces(id) {
    st.set = id;
    CF.loadSet(id, BASE).then(function () { msg(''); render(); }, function () { msg(D.pieces, true); });
  }
  function save(blob, name) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  $('tset').innerHTML = CF.PSETS.map(function (p) { return '<option value="' + p[0] + '">' + p[1] + '</option>'; }).join('');
  $('tgo').onclick = function () { load($('tin').value); };
  $('tsample').onclick = function () { $('tin').value = D.sample; load(D.sample); };
  $('tply').oninput = function (e) { st.ply = +e.target.value; render(); };
  $('ttheme').onchange = function (e) { st.theme = e.target.value; render(); };
  $('tset').onchange = function (e) { setPieces(e.target.value); };
  $('tcoords').onchange = function (e) { st.coords = e.target.checked; render(); };
  $('tflip').onchange = function (e) { st.flip = e.target.checked; render(); };
  $('tsvg').onclick = function () { save(new Blob([svg(true)], { type: 'image/svg+xml' }), 'chessframe-diagram.svg'); };
  $('tpng').onclick = function () {
    var img = new Image(), src = svg(true);
    img.onload = function () {
      var c = document.createElement('canvas'); c.width = img.naturalWidth || 1776; c.height = img.naturalHeight || 1776;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(function (b) { if (b) save(b, 'chessframe-diagram.png'); else msg(D.export, true); }, 'image/png');
    };
    img.onerror = function () { msg(D.export, true); };
    img.src = CF.dataUri(src);
  };
  $('tframe').onclick = function () {
    // Skicka med ställningen till byggaren på startsidan. En PGN skickas hel, annars den visade ställningen som FEN.
    try { sessionStorage.setItem('cf-handoff', st.game ? st.text : CF.arrToFen(current().arr)); } catch (e) {}
    location.href = BASE + LANG + '/#bygg';
  };
  render();
  setPieces('cburnett');
})();
