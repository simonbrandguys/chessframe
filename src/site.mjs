// Inställningar och korta gränssnittstexter som delas av alla sidor.
// BYT FÖRE LANSERING: url och email är platshållare.
export const SITE = {
  name: 'Chessframe',
  // SITE_URL kan sättas i miljön, till exempel av förhandsversionen på GitHub Pages.
  url: (process.env.SITE_URL || 'https://chessframe.example').replace(/\/$/, ''),
  email: 'hello@chessframe.example',
  // Hit skickas namn, e-post och design från kassan som JSON (t.ex. en formulärtjänst eller egen server).
  // Tom sträng = testläge: kassan går att klicka igenom men inget skickas.
  leadEndpoint: process.env.LEAD_ENDPOINT || '',
};

// Sidor i huvudmenyn (id från src/pages.mjs och src/guides.mjs). Tom: alla länkar ligger i sidfoten.
export const NAV = [];

export const UI = {
  sv: {
    menu: 'Meny', language: 'Språk', build: 'Bygg din tavla', from: 'från 695 kr',
    oneLiner: 'Chessframe gör inramade tavlor av schackpartier: klistra in PGN eller FEN, välj ögonblick och få tavlan hemskickad.',
    fMake: 'Gör en tavla', fGift: 'Presenter', fLearn: 'Partier och verktyg', fAbout: 'Om Chessframe',
    credits: 'Pjäsdesigner ur Lichess öppna samling:', creditsSum: 'Pjäsdesigner och licenser',
    wallFig: 'Framifrån: Operapartiets slutställning i lönn och valnöt.', wallFigSide: 'Från sidan: pjäserna ligger utanpå brädet.', wallFigWall: 'På väggen: 55 × 55 cm ovanför en 140 cm bred skänk.',
    roomFig: 'Kasparov mot Topalov 1999 i 50 × 70 cm och svart ekram.',
    faq: 'Vanliga frågor', explore: 'Mer på Chessframe',
    finalPos: 'slutställningen', shown: 'Tavlan visar', keyMoment: 'Ögonblicket på tavlan', frameThis: 'Gör den här tavlan till din', allMoves: 'Alla drag',
    movesNote: 'Dragen står med svenska pjäsbokstäver: K kung, D dam, T torn, L löpare, S springare.', moreGames: 'Fler kända partier',
    toolLabel: 'Klistra in PGN eller FEN', toolGo: 'Visa diagram', toolSample: 'Visa ett exempel', toolMove: 'Drag i partiet',
    toolBoard: 'Bräde', toolPieces: 'Pjäser', toolCoords: 'Visa koordinater', toolFlip: 'Svart längst ner',
    toolPng: 'Ladda ner PNG', toolSvg: 'Ladda ner SVG', toolFrame: 'Gör en inramad tavla av den',
    thFilt: 'Filt', thGrafit: 'Grafit', thValnot: 'Valnöt', thBok: 'Bokdiagram',
    tEmpty: 'Klistra in en PGN eller FEN först.', tRead: 'Texten gick varken att läsa som PGN eller FEN. Kontrollera att du kopierat hela texten.',
    tEngine: 'Schackmotorn kunde inte laddas. Ladda om sidan och försök igen.', tPieces: 'Pjäserna kunde inte laddas. Ladda om sidan och försök igen.',
    tStart: 'Utgångsställningen', tMoveOf: 'drag {a} av {b}', tFen: 'Ställning från FEN', tExport: 'Bilden kunde inte skapas i den här webbläsaren. Prova SVG i stället.',
  },
  en: {
    menu: 'Menu', language: 'Language', build: 'Build your frame', from: 'from 695 SEK',
    oneLiner: 'Chessframe makes framed prints of chess games: paste a PGN or FEN, pick the moment and get the frame delivered.',
    fMake: 'Make a frame', fGift: 'Gifts', fLearn: 'Games and tools', fAbout: 'About Chessframe',
    credits: 'Piece designs from the open Lichess collection:', creditsSum: 'Piece designs and licences',
    wallFig: 'Front: the final position of the Opera Game in maple and walnut.', wallFigSide: 'From the side: the pieces sit on top of the board.', wallFigWall: 'On the wall: 55 × 55 cm above a 140 cm wide sideboard.',
    roomFig: 'Kasparov against Topalov 1999 at 50 × 70 cm in a black oak frame.',
    faq: 'Common questions', explore: 'More on Chessframe',
    finalPos: 'the final position', shown: 'The frame shows', keyMoment: 'The moment on the frame', frameThis: 'Make this frame yours', allMoves: 'All the moves',
    movesNote: 'Moves are in standard algebraic notation.', moreGames: 'More famous games',
    toolLabel: 'Paste a PGN or FEN', toolGo: 'Show diagram', toolSample: 'Show an example', toolMove: 'Move in the game',
    toolBoard: 'Board', toolPieces: 'Pieces', toolCoords: 'Show coordinates', toolFlip: 'Black at the bottom',
    toolPng: 'Download PNG', toolSvg: 'Download SVG', toolFrame: 'Make a framed print of it',
    thFilt: 'Felt', thGrafit: 'Graphite', thValnot: 'Walnut', thBok: 'Book diagram',
    tEmpty: 'Paste a PGN or FEN first.', tRead: 'The text could not be read as PGN or FEN. Check that you copied all of it.',
    tEngine: 'The chess engine could not load. Reload the page and try again.', tPieces: 'The pieces could not load. Reload the page and try again.',
    tStart: 'Starting position', tMoveOf: 'move {a} of {b}', tFen: 'Position from FEN', tExport: 'The image could not be created in this browser. Try SVG instead.',
  },
};

// Startsidan finns även på tyska, norska och danska. Texter som saknas här faller tillbaka på engelska.
Object.assign(UI, {
  de: { ...UI.en, menu: 'Menü', language: 'Sprache', build: 'Bild gestalten', from: 'ab 695 SEK',
    fMake: 'Gestalten', fGift: 'Geschenke', fLearn: 'Partien und Werkzeuge', fAbout: 'Über Chessframe',
    credits: 'Figurendesigns aus der offenen Lichess-Sammlung:', creditsSum: 'Figurendesigns und Lizenzen',
    roomFig: 'Kasparow gegen Topalow 1999 in 50 × 70 cm im schwarzen Eichenrahmen.', enNote: 'Die folgenden Seiten gibt es bisher auf Englisch.' },
  no: { ...UI.en, menu: 'Meny', language: 'Språk', build: 'Bygg bildet ditt', from: 'fra 695 SEK',
    fMake: 'Lag et bilde', fGift: 'Gaver', fLearn: 'Partier og verktøy', fAbout: 'Om Chessframe',
    credits: 'Brikkedesign fra Lichess sin åpne samling:', creditsSum: 'Brikkedesign og lisenser',
    roomFig: 'Kasparov mot Topalov 1999 i 50 × 70 cm og svart eikeramme.', enNote: 'Sidene nedenfor finnes foreløpig på engelsk.' },
  da: { ...UI.en, menu: 'Menu', language: 'Sprog', build: 'Byg dit billede', from: 'fra 695 SEK',
    fMake: 'Lav et billede', fGift: 'Gaver', fLearn: 'Partier og værktøjer', fAbout: 'Om Chessframe',
    credits: 'Brikdesign fra Lichess\' åbne samling:', creditsSum: 'Brikdesign og licenser',
    roomFig: 'Kasparov mod Topalov 1999 i 50 × 70 cm og sort egeramme.', enNote: 'Siderne nedenfor findes indtil videre på engelsk.' },
});
