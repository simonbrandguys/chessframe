/* Chessframe: byggaren på startsidan. Kräver chess.js, board.js, i18n.js och games.js. */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var CF=window.CF,T=window.CF_T,GAMES=window.CF_GAMES;
var LANG=document.documentElement.getAttribute('data-lang')||(document.documentElement.lang==='en'?'en':'sv');if(!T[LANG])LANG='en';
var BASE=document.documentElement.getAttribute('data-base')||'';
var OPERA_END='1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5';
/* Storlekar, ramar och priser kommer från src/shop.mjs (via shop.js), samma lista som kassan på servern räknar med. */
var SIZES={},FRAMES=window.CF_SHOP.frames;Object.keys(window.CF_SHOP.sizes).forEach(function(k){var z=window.CF_SHOP.sizes[k];SIZES[k]={n:z.n,p:z.p,h:300*z.h/z.w}});
var FULLSET=595;
var BSIZES={b40:{n:'40 × 40 cm',p:2495},b55:{n:'55 × 55 cm',p:3495}},WOODS=CF.WOODS;
var START=CF.START,THEMES=CF.THEMES,PSETS=CF.PSETS,fenToArr=CF.fenToArr;
var state={lang:LANG,mode:'pgn',pgn:'',demo:'opera',ply:-1,board:null,title:'',sub:'',tEdited:false,size:'s',frame:'svart',theme:'filt',pset:'cburnett',moves:true,hl:true,coords:true,flip:false,sv:null,elo:false,eloW:'',eloB:'',product:'print',wood:'lonn',bsize:'b40',view:'front',fullSet:false};
var game=null,uid=0,urls={},sel=null,drag=null;

function t(k,v){var s=T[state.lang][k];if(v)Object.keys(v).forEach(function(x){s=s.replace('{'+x+'}',v[x])});return s}
function demoPgn(id){var g=GAMES.filter(function(x){return x.id===id})[0]||GAMES[0];
  return'[Event "'+(g[state.lang]||g.en)+'"]\n[Site "'+g.site+'"]\n[Date "'+g.date+'"]\n[White "'+g.w+'"]\n[Black "'+(g.id==='opera'?t('opBlack'):g.b)+'"]\n[Result "'+g.res+'"]\n\n'+g.mv+' '+g.res}
function useSv(){return state.sv===null?state.lang!=='en':state.sv}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function parsePgn(text){var r=CF.parseGame(text,window.Chess);return r.err?{err:t({engine:'eEngine',pgn:'ePgn',nomoves:'eNoMoves'}[r.err])}:r}
function label(i){return CF.moveLabel(game,i,useSv())}
function movesText(upto){return CF.movesText(game,upto,useSv())}
function autoTitles(){
  var h=game.h,w=h.White&&h.White!=='?'?h.White:t('white'),b=h.Black&&h.Black!=='?'?h.Black:t('black');
  state.title=w+' – '+b;
  var parts=[],site=h.Site||'',ev=h.Event||'';
  if(/lichess/i.test(site))site='Lichess';else if(/chess\.com/i.test(site))site='Chess.com';else if(/^https?:/i.test(site))site='';
  if(ev&&ev!=='?'&&!/^(live chess|rated|casual)/i.test(ev))parts.push(ev);
  if(site&&site!=='?'&&site!==ev)parts.push(site);
  var d=(h.Date||h.UTCDate||'').split('.');
  if(d[0]&&/^\d{4}$/.test(d[0])){var mon=t('months')[+d[1]-1];parts.push((+d[2]?+d[2]+' ':'')+(mon?mon+' ':'')+d[0])}
  state.sub=parts.join(', ');
}

function piece(code,x,y,s,i){
  var u=urls[state.pset];if(!code||!u)return'';
  return'<image href="'+u[code]+'" x="'+x+'" y="'+y+'" width="'+s+'" height="'+s+'"'+(i>=0?' data-p="'+i+'"':'')+' pointer-events="none"/>';
}
function boardSvg(arr,x0,y0,B,o){o.piece=piece;return CF.boardSvg(arr,x0,y0,B,o)}
function current(){
  if(state.mode==='pos')return{arr:state.board,hl:null};
  if(!game)return{arr:fenToArr(OPERA_END),hl:null};
  return{arr:game.pos[state.ply],hl:state.hl&&state.ply>0?game.ft[state.ply-1]:null};
}
function printSvg(){
  if(state.product==='board'){var cb=current();return CF.wallBoardSvg({arr:cb.arr,flip:state.flip,coords:state.coords,wood:WOODS[state.wood]||WOODS.lonn,title:state.title,sub:state.sub,piece:piece})}
  var c=current(),el=[state.eloW,state.eloB].map(function(v){return String(v||'').trim()}).filter(Boolean);
  return CF.printSvg({H:SIZES[state.size].h,arr:c.arr,hl:c.hl,theme:state.theme,flip:state.flip,coords:state.coords,title:state.title,sub:state.sub,
    elo:state.elo&&el.length?el.join(' – '):'',moves:(state.mode==='pgn'&&game&&state.moves&&state.ply>0)?movesText(state.ply):'',piece:piece});
}
/* Förhandsvisningens vyer: framifrån, från sidan och på en vägg i skala. Mått i cm: bredd, höjd, djup. */
var DIM={s:[30,40,2.2],m:[50,70,2.5],l:[70,100,3],b40:[40,40,3],b55:[55,55,3.4]};
function dim(){return DIM[state.product==='board'?state.bsize:state.size]}
function fit(){
  var sc=$('scene'),ob=$('obj'),d=dim();
  ob.style.setProperty('--d',(ob.offsetWidth*d[2]/d[0]).toFixed(1)+'px');
}
function scene(){
  var bd=state.product==='board',d=dim(),ob=$('obj'),v=state.view;
  if(['front','side','wall'].indexOf(v)<0)v=state.view='front';
  $('scene').dataset.view=v;ob.dataset.p=state.product;
  ob.style.setProperty('--w',d[0]);ob.style.setProperty('--h',d[1]);
  ob.style.setProperty('--edge',bd?WOODS[state.wood].fr:FRAMES[state.frame].c);
  var lift=(bd&&v==='side')?CF.wallBoardSvg({arr:current().arr,flip:state.flip,piece:piece,piecesLayer:true}):'';
  ['lift1','lift2','lift3'].forEach(function(i){$(i).innerHTML=lift});
  [['vFront','front'],['vSide','side'],['vWall','wall']].forEach(function(p){$(p[0]).setAttribute('aria-pressed',p[1]===v)});
  fit();
}
/* Byter bild i förhandsvisningen. När utformningen ändras tonas den gamla bilden ut över den nya;
   byter man produkt, storlek eller vy tonas hela scenen in. Att bläddra drag eller flytta pjäser går direkt. */
var lookKey='',shapeKey='';
function paint(svg){
  var g=$('print'),old=g.firstElementChild;
  var look=[state.theme,state.pset,state.wood,state.flip,state.coords,!!urls[state.pset]].join('|'),shape=[state.product,state.size,state.bsize,state.view].join('|');
  var calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!calm&&shapeKey&&shape!==shapeKey){var sc=$('scene');sc.classList.remove('fadein');void sc.offsetWidth;sc.classList.add('fadein')}
  if(!calm&&old&&lookKey&&look!==lookKey&&shape===shapeKey){
    var ghost=document.createElement('div');ghost.className='ghostfade';ghost.appendChild(old);
    g.innerHTML=svg;g.appendChild(ghost);
    requestAnimationFrame(function(){requestAnimationFrame(function(){ghost.style.opacity='0'})});
    setTimeout(function(){ghost.remove()},520);
  }else g.innerHTML=svg;
  lookKey=look;shapeKey=shape;
}
function price(){return state.product==='board'?BSIZES[state.bsize].p+(state.fullSet?FULLSET:0):SIZES[state.size].p+FRAMES[state.frame].p}
function kr(n){var loc={sv:'sv-SE',en:'en-GB',de:'de-DE',no:'nb-NO',da:'da-DK'}[state.lang]||'en-GB';return n.toLocaleString(loc)+(state.lang==='sv'?' kr':' SEK')}
function fname(){return t('frames')[state.frame].toLowerCase()}
function renderEditor(){
  $('editor').innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">'+boardSvg(state.board,0,0,200,{theme:state.theme,flip:state.flip,edit:true,sel:sel&&sel.from>=0?sel.from:-1})+'</svg>';
  var u=urls[state.pset]||{},pn=t('pieceNames');
  [['trayB','b'],['trayW','w']].forEach(function(p){$(p[0]).innerHTML='KQRBNP'.split('').map(function(k){var c=p[1]+k;
    return'<button type="button" data-c="'+c+'" aria-pressed="'+(!!sel&&sel.from<0&&sel.code===c)+'" aria-label="'+t(p[1]==='w'?'white':'black')+' '+pn[k]+'">'+(u[c]?'<img alt="" src="'+u[c]+'">':'')+'</button>'}).join('')});
}
function render(){
  paint(printSvg());
  $('frame').dataset.f=state.frame;$('eloRow').hidden=!state.elo;
  var bd=state.product==='board';
  $('cap').textContent=bd?t('capB',{s:BSIZES[state.bsize].n,w:t('woods')[state.wood].toLowerCase()}):t('cap',{s:SIZES[state.size].n,f:fname()});
  $('frame').dataset.p=state.product;scene();
  ['sizeOpts','frameOpts','themeOpts'].forEach(function(i){$(i).parentNode.hidden=bd});
  ['woodOpts','bsizeOpts'].forEach(function(i){$(i).parentNode.hidden=!bd});
  ['oMoves','oHl','oElo'].forEach(function(i){$(i).parentNode.hidden=bd});
  if(bd)$('eloRow').hidden=true;$('boardNote').hidden=!bd;$('soonNote').hidden=!bd;$('order').textContent=t(bd?'orderB':'order');
  ['title','sub'].forEach(function(i){$(i).parentNode.hidden=bd});
  $('oFull').parentNode.hidden=!bd;$('oFull').checked=state.fullSet;$('oFullP').textContent='+ '+kr(FULLSET);
  $('capPrice').textContent=kr(price());
  var pg=state.mode==='pgn';
  $('pgnPane').hidden=!pg;$('posPane').hidden=pg;$('momentCard').hidden=!pg||!game;
  $('tabPgn').setAttribute('aria-selected',pg);$('tabPos').setAttribute('aria-selected',!pg);
  if(pg&&game){var n=game.san.length;$('ply').max=n;$('ply').value=state.ply;
    $('now').innerHTML=state.ply===0?t('startPos'):esc(label(state.ply-1))+'<small>'+t('moveOf',{a:state.ply,b:n})+(state.ply===n&&game.mate?t('mate'):'')+'</small>';
    $('first').disabled=$('prev').disabled=state.ply===0;$('next').disabled=$('last').disabled=state.ply===n}
  if(!pg)renderEditor();
  $('posFromGame').disabled=!game;
  $('sum').innerHTML='<dt>'+t('sPrint',{s:SIZES[state.size].n})+'</dt><dd>'+kr(SIZES[state.size].p)+'</dd><dt>'+t('sFrame',{f:fname()})+'</dt><dd>'+(FRAMES[state.frame].p?'+ '+kr(FRAMES[state.frame].p):t('incl'))+'</dd><dt>'+t('ship')+'</dt><dd>'+t('incl')+'</dd><dt class="tot">'+t('total')+'</dt><dd class="tot">'+kr(price())+'</dd>';
  if(bd)$('sum').innerHTML='<dt>'+t('sBoard',{s:BSIZES[state.bsize].n})+'</dt><dd>'+kr(BSIZES[state.bsize].p)+'</dd><dt>'+t('sPieces')+'</dt><dd>'+t('incl')+'</dd>'+(state.fullSet?'<dt>'+t('sFull')+'</dt><dd>+ '+kr(FULLSET)+'</dd>':'')+'<dt>'+t('ship')+'</dt><dd>'+t('incl')+'</dd><dt class="tot">'+t('total')+'</dt><dd class="tot">'+kr(price())+'</dd>';
  try{localStorage.setItem('cf-state-v2',JSON.stringify(state))}catch(e){}
}
function buildOpts(){
  function mk(id,name,keys,html){$(id).innerHTML=keys.map(function(k){return'<label class="opt"><input type="radio" name="'+name+'" id="'+name+'-'+k+'" value="'+k+'"'+(state[name]===k?' checked':'')+'><span>'+html(k)+'</span></label>'}).join('')}
  mk('sizeOpts','size',Object.keys(SIZES),function(k){return SIZES[k].n+', '+kr(SIZES[k].p)});
  mk('frameOpts','frame',Object.keys(FRAMES),function(k){return'<i class="sw" style="--c:'+FRAMES[k].c+'"></i>'+t('frames')[k]+(FRAMES[k].p?' + '+kr(FRAMES[k].p):'')});
  mk('themeOpts','theme',Object.keys(THEMES),function(k){return'<i class="sw two" style="--a:'+THEMES[k].l+';--b:'+(k==='bok'?'#9aa0a6':THEMES[k].d)+'"></i>'+t('themes')[k]});
  mk('productOpts','product',['print','board'],function(k){return k==='print'?t('prodPrint'):t('prodBoard')+'<em class="soon">'+t('soon')+'</em>'});
  mk('woodOpts','wood',Object.keys(WOODS),function(k){return'<i class="sw two" style="--a:'+WOODS[k].l+';--b:'+WOODS[k].d+'"></i>'+t('woods')[k]});
  mk('bsizeOpts','bsize',Object.keys(BSIZES),function(k){return BSIZES[k].n+', '+kr(BSIZES[k].p)});
  mk('psetOpts','pset',PSETS.map(function(p){return p[0]}),function(k){var n=PSETS.filter(function(p){return p[0]===k})[0][1];return'<img alt="" data-set="'+k+'"'+(urls[k]?' src="'+urls[k].wN+'"':'')+'>'+n});
}
function applyLang(){
  document.documentElement.lang=state.lang;
  Array.prototype.forEach.call(document.querySelectorAll('[data-t]'),function(el){el.textContent=t(el.getAttribute('data-t'))});
  
  $('pgn').placeholder='[White "'+(state.lang==='sv'?'Du':'You')+'"]\n[Black "..."]\n\n1. e4 e5 2. Nf3 ...';
  $('eloW').placeholder=$('eloB').placeholder=t('eloPh');$('frame').setAttribute('aria-label',t('zoomHint'));
  $('famous').setAttribute('aria-label',t('famous'));
  $('famous').innerHTML='<option value="">'+t('famous')+'</option>'+GAMES.map(function(g){return'<option value="'+g.id+'">'+esc(g.id==='deepblue'?(g[state.lang]||g.en)+', 1997':g.id==='fischer'?(g[state.lang]||g.en)+', Fischer – Spassky':(g[state.lang]||g.en)+', '+g.w.split(' ').pop()+' – '+(g.id==='opera'?t('opShort'):g.b.split(' ').pop())+' '+g.date.slice(0,4))+'</option>'}).join('');$('famous').value=state.demo||'';
  buildOpts();
}
function syncFields(){
  $('pgn').value=state.pgn;$('title').value=state.title;$('sub').value=state.sub;
  $('oMoves').checked=state.moves;$('oHl').checked=state.hl;$('oCoords').checked=state.coords;$('oFlip').checked=state.flip;$('oSv').checked=useSv();$('oElo').checked=state.elo;$('eloW').value=state.eloW;$('eloB').value=state.eloB;
}
function msg(id,s,err){$(id).textContent=s;$(id).className='msg'+(err?' err':'')}
function loadPgn(text,keep,ply,quiet){
  text=text.trim();
  if(!text){msg('pgnMsg',t('eEmpty'),true);return false}
  if(!/\d+\s*\./.test(text)&&fenToArr(text)){state.mode='pos';state.board=fenToArr(text);sel=null;if(!state.tEdited){state.title=t('myPos');state.sub='';$('title').value=state.title;$('sub').value=''}msg('pgnMsg','');msg('fenMsg',t('wasFen'));render();return true}
  var r=parsePgn(text);
  if(r.err){msg('pgnMsg',r.err,true);return false}
  game=r.game;state.pgn=text;state.mode='pgn';
  state.ply=(ply>=0&&ply<=game.san.length)?ply:game.san.length;
  if(!keep){state.tEdited=false;autoTitles();if(!quiet){var cl=function(v){return v&&/\d/.test(v)?String(v):''};state.eloW=cl(game.h.WhiteElo);state.eloB=cl(game.h.BlackElo)}}
  msg('pgnMsg',quiet?'':t('okPgn',{n:game.san.length}));
  syncFields();render();return true;
}
function loadSet(id){
  if(urls[id])return Promise.resolve();
  return CF.loadSet(id,BASE).then(function(s){urls[id]=s.url;var im=document.querySelector('img[data-set="'+id+'"]');if(im)im.src=s.url.wN});
}
/* Brädet i "Ställ upp själv": dra för att flytta, släpp utanför för att ta bort, tryck-tryck som alternativ. */
function sqAt(e){var b=$('editor').getBoundingClientRect(),f=Math.floor((e.clientX-b.left)/b.width*8),r=Math.floor((e.clientY-b.top)/b.height*8);
  if(f<0||f>7||r<0||r>7)return-1;return(state.flip?7-r:r)*8+(state.flip?7-f:f)}
function tap(from,code){
  if(from<0)sel=(sel&&sel.from<0&&sel.code===code)?null:{from:-1,code:code};
  else if(sel){if(sel.from===from)sel=null;else{state.board[from]=sel.code;if(sel.from>=0){state.board[sel.from]='';sel=null}}}
  else if(state.board[from])sel={from:from,code:state.board[from]};
  render();
}
function onMove(e){
  if(!drag)return;
  if(!drag.moved){if(!drag.code||Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)<6)return;
    drag.moved=true;sel=null;var g=document.createElement('img');g.className='dragimg';g.alt='';g.src=(urls[state.pset]||{})[drag.code]||'';
    var w=$('editor').getBoundingClientRect().width/8*1.15;g.style.width=g.style.height=w+'px';document.body.appendChild(g);drag.g=g;document.body.classList.add('dragging');
    if(drag.from>=0){var im=$('editor').querySelector('[data-p="'+drag.from+'"]');if(im)im.setAttribute('opacity','.2')}}
  drag.g.style.left=e.clientX+'px';drag.g.style.top=e.clientY+'px';e.preventDefault();
}
function onUp(e){
  window.removeEventListener('pointermove',onMove);window.removeEventListener('pointerup',onUp);window.removeEventListener('pointercancel',onUp);
  var d=drag;drag=null;if(!d)return;document.body.classList.remove('dragging');
  if(d.moved){if(d.g)d.g.remove();
    if(e.type!=='pointercancel'){var to=sqAt(e);
      if(to>=0){if(d.from>=0&&d.from!==to)state.board[d.from]='';state.board[to]=d.code}
      else if(d.from>=0)state.board[d.from]=''}
    render()}
  else if(e.type!=='pointercancel')tap(d.from,d.code);
}
function onDown(from,code,e){
  if(e.button>0)return;e.preventDefault();
  drag={from:from,code:code,x:e.clientX,y:e.clientY,moved:false};
  window.addEventListener('pointermove',onMove,{passive:false});window.addEventListener('pointerup',onUp);window.addEventListener('pointercancel',onUp);
}

function start(saved){
  if(saved)Object.keys(state).forEach(function(k){if(k in saved)state[k]=saved[k]});
  state.lang=LANG;
  var q=new URLSearchParams(location.search),qg=q.get('game');
  if(qg&&GAMES.some(function(g){return g.id===qg})){state.demo=qg;state.mode='pgn';state.tEdited=false;state.ply=q.has('ply')?+q.get('ply'):-1}
  if(q.get('product')==='board')state.product='board';if(!WOODS[state.wood])state.wood='lonn';if(!BSIZES[state.bsize])state.bsize='b40';
  if(!state.board||state.board.length!==64)state.board=fenToArr(START);
  if(!PSETS.some(function(p){return p[0]===state.pset}))state.pset='cburnett';
  if(state.demo===true||(!state.demo&&!state.pgn))state.demo='opera';if(state.demo)state.pgn=demoPgn(state.demo);
  applyLang();
  var mode=state.mode,ok=loadPgn(state.pgn,!!saved&&state.tEdited,state.ply,true);
  if(!ok){game=null;if(!state.tEdited){state.title='Paul Morphy – '+t('opBlack');state.sub=t('opEvent')+', Paris, 1858'}}
  state.mode=mode;syncFields();render();
  loadSet(state.pset).then(render,function(){msg('psetMsg',t('ePieces'),true)}).then(function(){PSETS.forEach(function(p){loadSet(p[0]).catch(function(){})})});

  
  $('tabPgn').onclick=function(){state.mode='pgn';sel=null;msg('fenMsg','');if(game&&!state.tEdited){autoTitles();syncFields()}render()};
  $('tabPos').onclick=function(){state.mode='pos';if(!state.tEdited&&state.demo){state.title=t('myPos');state.sub='';syncFields()}render()};
  $('loadPgn').onclick=function(){var d=state.demo;state.demo='';if(!loadPgn($('pgn').value))state.demo=d;$('famous').value=state.demo||''};
  $('famous').onchange=function(e){if(!e.target.value){e.target.value=state.demo||'';return}state.demo=e.target.value;loadPgn(demoPgn(state.demo))};
  $('file').onchange=function(e){var f=e.target.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){$('pgn').value=rd.result;var d=state.demo;state.demo='';if(!loadPgn(String(rd.result)))state.demo=d;$('famous').value=state.demo||''};rd.onerror=function(){msg('pgnMsg',t('eFile'),true)};rd.readAsText(f);e.target.value=''};
  $('ply').oninput=function(e){state.ply=+e.target.value;render()};
  $('first').onclick=function(){state.ply=0;render()};$('last').onclick=function(){state.ply=game.san.length;render()};
  $('prev').onclick=function(){if(state.ply>0)state.ply--;render()};$('next').onclick=function(){if(state.ply<game.san.length)state.ply++;render()};
  $('title').oninput=function(e){state.title=e.target.value;state.tEdited=true;render()};$('sub').oninput=function(e){state.sub=e.target.value;state.tEdited=true;render()};
  [['oFull','fullSet'],['oMoves','moves'],['oHl','hl'],['oCoords','coords'],['oFlip','flip'],['oSv','sv']].forEach(function(p){$(p[0]).onchange=function(e){state[p[1]]=e.target.checked;render()}});
  ['size','frame','theme','pset','product','wood','bsize'].forEach(function(n){$(n+'Opts').addEventListener('change',function(e){state[n]=e.target.value;
    if(n==='pset')loadSet(state.pset).then(function(){msg('psetMsg','');render()},function(){msg('psetMsg',t('ePieces'),true)});else render()})});
  $('editor').addEventListener('pointerdown',function(e){var i=sqAt(e);if(i>=0)onDown(i,state.board[i],e)});
  $('editor').addEventListener('keydown',function(e){var a=e.target.getAttribute&&e.target.getAttribute('data-i');if(a===null||a===undefined)return;var i=+a;
    if(e.key==='Enter'||e.key===' '){e.preventDefault();tap(i)}else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();state.board[i]='';sel=null;render()}else return;
    var el=$('editor').querySelector('[data-i="'+i+'"]');if(el)el.focus()});
  ['trayB','trayW'].forEach(function(id){
    $(id).addEventListener('pointerdown',function(e){var b=e.target.closest('button');if(b)onDown(-1,b.dataset.c,e)});
    $(id).addEventListener('click',function(e){var b=e.target.closest('button');if(b&&e.detail===0){var c=b.dataset.c;tap(-1,c);var n=$(id).querySelector('[data-c="'+c+'"]');if(n)n.focus()}})});
  $('posStart').onclick=function(){state.board=fenToArr(START);sel=null;render()};
  $('posClear').onclick=function(){state.board=fenToArr('8/8/8/8/8/8/8/8');sel=null;render()};
  $('posFromGame').onclick=function(){if(game){state.board=game.pos[state.ply].slice();sel=null;render()}};
  $('oElo').onchange=function(e){state.elo=e.target.checked;render()};
  $('eloW').oninput=function(e){state.eloW=e.target.value;render()};$('eloB').oninput=function(e){state.eloB=e.target.value;render()};
  // Förstoring: förhandsvisningen fyller skärmen. En tom platshållare håller kvar sidans layout under tiden.
  var spacer=null;
  function zoom(on){
    var st=$('stage');
    if(on&&!spacer){spacer=document.createElement('div');spacer.style.height=st.offsetHeight+'px';st.after(spacer);st.classList.add('zoomed')}
    if(!on&&spacer){st.classList.remove('zoomed');spacer.remove();spacer=null}
    $('zoomHint').textContent=t(on?'zoomClose':'zoomHint');fit();
  }
  $('frame').onclick=function(){zoom(!spacer)};
  $('frame').onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();zoom(!spacer)}};
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&spacer)zoom(false)});
  [['vFront','front'],['vSide','side'],['vWall','wall']].forEach(function(p){$(p[0]).onclick=function(){state.view=p[1];render()}});
  window.addEventListener('resize',fit);
  /* Kassan, steg ett: sammanfattning, namn och e-post. Uppgifterna och designen skickas till adressen i
     data-lead på <html> (sätts i src/site.mjs). Saknas den körs flödet i testläge utan att något skickas. */
  var LEAD=document.documentElement.getAttribute('data-lead')||'';
  function coMsg(s){$('coMsg').textContent=s;$('coMsg').className='msg'+(s?' err':'')}
  /* Riktig kassa (data-checkout på <html>): designen skickas till servern, som räknar priset och öppnar Stripes kassa.
     Går det inte att nå kassan faller vi tillbaka på intresseanmälan nedan. Brädet säljs inte än och går alltid dit. */
  var CHECKOUT=document.documentElement.getAttribute('data-checkout')==='1';
  function printSpec(){
    var c=current(),el=[state.eloW,state.eloB].map(function(v){return String(v||'').trim()}).filter(Boolean);
    return{size:state.size,frame:state.frame,theme:state.theme,pset:state.pset,flip:state.flip,coords:state.coords,lang:LANG,fen:CF.arrToFen(c.arr),hl:c.hl||null,
      title:state.title,sub:state.sub,elo:state.elo&&el.length?el.join(' – '):'',moves:(state.mode==='pgn'&&game&&state.moves&&state.ply>0)?movesText(state.ply):''};
  }
  function leadDialog(){
    $('coThumb').innerHTML='<div class="frame" data-f="'+state.frame+'" data-p="'+state.product+'"><div class="glass">'+printSvg()+'</div></div>';
    $('coSum').innerHTML=$('sum').innerHTML;var bd=state.product==='board';$('coT').textContent=t(bd?'coTB':'coT');$('coGo').textContent=t(bd?'coGoB':'coGo');$('coStep1').hidden=false;$('coStep2').hidden=true;coMsg('');
    var d=$('dlg');if(d.showModal)d.showModal();else d.setAttribute('open','');
  }
  $('order').onclick=function(){
    if(!CHECKOUT||state.product==='board'){leadDialog();return}
    var b=$('order');b.disabled=true;b.textContent=t('coOpening');
    fetch(BASE+'api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({spec:printSpec()})})
      .then(function(r){return r.json().then(function(j){if(!r.ok||!j.url)throw new Error(j.error||'checkout');location.href=j.url})})
      .catch(function(){b.disabled=false;b.textContent=t('order');leadDialog()});
  };
  function coDone(name){
    var bd=state.product==='board';$('coDoneT').textContent=t(bd?'coDoneTB':'coDoneT',{n:name.split(' ')[0]});$('coDone1').textContent=t(bd?'coDoneB1':'coDone1');$('coDone2').textContent=t(bd?'coDoneB2':'coDone2');$('coTest').hidden=!!LEAD;
    $('coStep1').hidden=true;$('coStep2').hidden=false;$('coDoneT').focus();
  }
  $('coForm').onsubmit=function(e){
    e.preventDefault();
    var name=$('coName').value.trim(),email=$('coEmail').value.trim(),bd=state.product==='board';
    if(!name){coMsg(t('coErrName'));$('coName').focus();return}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){coMsg(t('coErrEmail'));$('coEmail').focus();return}
    coMsg('');
    if(!LEAD){coDone(name);return}
    var lead={name:name,email:email,lang:LANG,product:state.product,size:bd?BSIZES[state.bsize].n:SIZES[state.size].n,frame:bd?'':state.frame,wood:bd?state.wood:'',
      board:bd?'':state.theme,pieces:state.pset,fullSet:bd&&state.fullSet,notify:bd,price:price(),title:state.title,subtitle:state.sub,
      position:CF.arrToFen(current().arr),move:(state.mode==='pgn'&&game&&state.ply>0)?label(state.ply-1):'',pgn:state.mode==='pgn'?state.pgn:''};
    $('coGo').disabled=true;$('coGo').textContent=t('coSending');
    fetch(LEAD,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(lead)})
      .then(function(r){if(!r.ok)throw new Error('lead');coDone(name)})
      .catch(function(){coMsg(t('coErrSend'))})
      .then(function(){$('coGo').disabled=false;$('coGo').textContent=t(bd?'coGoB':'coGo')});
  };
  $('dlgClose').onclick=$('coClose').onclick=function(){$('dlg').close()};
}
/* Start: återställ senaste utkastet, och ta emot en ställning från en länk (?fen=) eller från gratisverktyget. */
var saved=null,handoff=null;
try{saved=JSON.parse(localStorage.getItem('cf-state-v2'))}catch(e){}
try{handoff=sessionStorage.getItem('cf-handoff');sessionStorage.removeItem('cf-handoff')}catch(e){}
start(saved&&saved.mode?saved:null);
var qf=new URLSearchParams(location.search).get('fen');
if(handoff){state.demo='';$('pgn').value=handoff;loadPgn(handoff);$('famous').value=''}
else if(qf&&fenToArr(qf)){state.mode='pos';state.board=fenToArr(qf);if(!state.tEdited){state.title=t('myPos');state.sub=''}syncFields();render()}
})();
