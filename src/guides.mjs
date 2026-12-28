// Guider. Samma format som src/pages.mjs.
const P = (sv, en) => ({ sv, en });

export const GUIDES = [
  {
    id: 'guides', type: 'article', path: P('guider', 'guides'),
    nav: P('Guider', 'Guides'),
    card: P('Hitta din PGN, förstå FEN och häng tavlan rätt.', 'Find your PGN, understand FEN and hang the frame right.'),
    h1: P('Guider', 'Guides'),
    title: P('Guider: PGN, FEN och hur du hänger tavlan | Chessframe', 'Guides: PGN, FEN and hanging your frame | Chessframe'),
    desc: P('Korta guider: exportera ett parti från Chess.com och Lichess, förstå PGN och FEN, och välj rätt storlek på tavlan.',
      'Short guides: export a game from Chess.com and Lichess, understand PGN and FEN, and choose the right size of frame.'),
    lead: P('Korta svar på det man brukar undra över på vägen från ett spelat parti till en tavla på väggen.',
      'Short answers to what people usually wonder on the way from a played game to a frame on the wall.'),
    children: ['g-chesscom', 'g-lichess', 'g-pgn', 'g-fen', 'g-hang'],
    body: P('', ''),
  },
  {
    id: 'g-chesscom', type: 'article', parent: 'guides', path: P('guider/exportera-pgn-fran-chess-com', 'guides/export-pgn-from-chess-com'),
    nav: P('Exportera PGN från Chess.com', 'Export PGN from Chess.com'),
    card: P('Var Dela-knappen finns, på webben och i appen.', 'Where the Share button is, on the web and in the app.'),
    h1: P('Så exporterar du ett parti från Chess.com', 'How to export a game from Chess.com'),
    title: P('Exportera PGN från Chess.com: steg för steg | Chessframe', 'Export PGN from Chess.com: step by step | Chessframe'),
    desc: P('Så hittar och kopierar du PGN för ett parti på Chess.com, på webben och i mobilappen, och vad du gör om partiet är gammalt.',
      'How to find and copy the PGN for a game on Chess.com, on the web and in the mobile app, and what to do if the game is old.'),
    lead: P('Öppna partiet, välj Dela och kopiera texten under PGN. Det tar under en minut, och så här går det till i detalj.',
      'Open the game, choose Share and copy the text under PGN. It takes less than a minute, and here is how in detail.'),
    body: P(`
<h2>På webben</h2>
<ol>
  <li>Logga in och öppna partilistan. Dina avslutade partier ligger i arkivet under Spela, och på din profil.</li>
  <li>Klicka på partiet så att det öppnas med brädet och draglistan.</li>
  <li>Klicka på Dela. Knappen är en ikon vid draglistan.</li>
  <li>Välj fliken PGN i rutan som öppnas.</li>
  <li>Kopiera texten, eller ladda ner den som fil.</li>
</ol>
<h2>I mobilappen</h2>
<ol>
  <li>Öppna partiet från listan över tidigare partier.</li>
  <li>Tryck på Dela-ikonen.</li>
  <li>Välj PGN och kopiera.</li>
</ol>
<p class="note">Chess.com flyttar ibland på knappar och byter namn på menyer. Hittar du inte Dela, leta efter en ikon med en pil eller tre sammanbundna punkter i närheten av draglistan.</p>
<h2>Så ser en PGN från Chess.com ut</h2>
<pre>[Event "Live Chess"]
[Site "Chess.com"]
[Date "2026.12.01"]
[White "dittnamn"]
[Black "motstandaren"]
[Result "1-0"]
[WhiteElo "1432"]
[BlackElo "1610"]

1. e4 {[%clk 0:09:58]} 1... e5 {[%clk 0:09:57]} 2. Qh5 ...</pre>
<p>Klocktiderna inom klamrar gör inget. Byggaren hoppar över dem och läser bara dragen. Rating läses från raderna WhiteElo och BlackElo och kan visas på tavlan.</p>
{{cta|Har du kopierat texten?|Klistra in den i byggaren}}
<h2>Om det inte fungerar</h2>
<ul>
  <li><b>Byggaren säger att texten inte går att läsa.</b> Kontrollera att du fick med dragen och inte bara rubrikraderna inom hakparenteser.</li>
  <li><b>Du hittar inte partiet.</b> Arkivet går att filtrera på motståndare, datum och resultat.</li>
  <li><b>Du vill bara ha en ställning.</b> Öppna partiet i analysen, bläddra till draget och kopiera ställningens FEN. Se [[g-fen|Vad är FEN?]].</li>
</ul>
<p>Spelar du på Lichess i stället? Se [[g-lichess|guiden för Lichess]]. Undrar du vad allt i texten betyder? Se [[g-pgn|Vad är PGN?]].</p>`,
    `
<h2>On the web</h2>
<ol>
  <li>Log in and open your game list. Finished games are in the archive under Play, and on your profile.</li>
  <li>Click the game so it opens with the board and the move list.</li>
  <li>Click Share. The button is an icon next to the move list.</li>
  <li>Choose the PGN tab in the dialog that opens.</li>
  <li>Copy the text, or download it as a file.</li>
</ol>
<h2>In the mobile app</h2>
<ol>
  <li>Open the game from your list of past games.</li>
  <li>Tap the Share icon.</li>
  <li>Choose PGN and copy.</li>
</ol>
<p class="note">Chess.com sometimes moves buttons and renames menus. If you cannot find Share, look for an icon with an arrow or three connected dots near the move list.</p>
<h2>What a PGN from Chess.com looks like</h2>
<pre>[Event "Live Chess"]
[Site "Chess.com"]
[Date "2026.12.01"]
[White "yourname"]
[Black "opponent"]
[Result "1-0"]
[WhiteElo "1432"]
[BlackElo "1610"]

1. e4 {[%clk 0:09:58]} 1... e5 {[%clk 0:09:57]} 2. Qh5 ...</pre>
<p>The clock times in braces do no harm. The builder skips them and reads only the moves. Ratings are read from the WhiteElo and BlackElo lines and can be shown on the print.</p>
{{cta|Copied the text?|Paste it into the builder}}
<h2>If it does not work</h2>
<ul>
  <li><b>The builder says the text cannot be read.</b> Check that you got the moves and not only the header lines in square brackets.</li>
  <li><b>You cannot find the game.</b> The archive can be filtered by opponent, date and result.</li>
  <li><b>You only want one position.</b> Open the game in analysis, step to the move and copy the position's FEN. See [[g-fen|What is FEN?]].</li>
</ul>
<p>Playing on Lichess instead? See [[g-lichess|the Lichess guide]]. Wondering what everything in the text means? See [[g-pgn|What is PGN?]].</p>`),
  },
  {
    id: 'g-lichess', type: 'article', parent: 'guides', path: P('guider/exportera-pgn-fran-lichess', 'guides/export-pgn-from-lichess'),
    nav: P('Exportera PGN från Lichess', 'Export PGN from Lichess'),
    card: P('Dela och exportera, under brädet.', 'Share & export, below the board.'),
    h1: P('Så exporterar du ett parti från Lichess', 'How to export a game from Lichess'),
    title: P('Exportera PGN från Lichess: steg för steg | Chessframe', 'Export PGN from Lichess: step by step | Chessframe'),
    desc: P('Så hittar och kopierar du PGN för ett parti på Lichess, och hur du får ut en enskild ställning som FEN.',
      'How to find and copy the PGN for a game on Lichess, and how to get a single position as FEN.'),
    lead: P('Öppna partiet och välj Dela och exportera under brädet. Där finns både partiets PGN och ställningens FEN.',
      'Open the game and choose Share & export below the board. Both the game\'s PGN and the position\'s FEN are there.'),
    body: P(`
<h2>På webben</h2>
<ol>
  <li>Öppna din profil och klicka på partiet i listan.</li>
  <li>Under brädet finns en rad med flikar. Välj Dela och exportera.</li>
  <li>Kopiera texten i PGN-fältet, eller ladda ner partiet som fil.</li>
</ol>
<p>På samma flik står FEN för den ställning som just nu visas på brädet. Bläddra till draget du vill ha och kopiera den raden om du bara vill ha en ställning.</p>
<h2>I mobilappen</h2>
<ol>
  <li>Öppna partiet.</li>
  <li>Öppna menyn och välj att dela partiet som PGN.</li>
  <li>Kopiera texten.</li>
</ol>
<p class="note">Menyerna kan heta något annat i din version av appen. Leta efter Dela eller Exportera.</p>
<h2>Alla dina partier på en gång</h2>
<p>På din profil finns en exportfunktion som laddar ner alla dina partier som en enda PGN-fil. Byggaren läser bara det första partiet i en fil, så klipp ut det parti du vill ha och klistra in det.</p>
{{cta|Har du kopierat partiet?|Klistra in det i byggaren}}
<p>Spelar du på Chess.com i stället? Se [[g-chesscom|guiden för Chess.com]].</p>`,
    `
<h2>On the web</h2>
<ol>
  <li>Open your profile and click the game in the list.</li>
  <li>Below the board there is a row of tabs. Choose Share &amp; export.</li>
  <li>Copy the text in the PGN field, or download the game as a file.</li>
</ol>
<p>The same tab shows the FEN of the position currently on the board. Step to the move you want and copy that line if you only want one position.</p>
<h2>In the mobile app</h2>
<ol>
  <li>Open the game.</li>
  <li>Open the menu and choose to share the game as PGN.</li>
  <li>Copy the text.</li>
</ol>
<p class="note">The menus may be named differently in your version of the app. Look for Share or Export.</p>
<h2>All your games at once</h2>
<p>Your profile has an export function that downloads all your games as a single PGN file. The builder reads only the first game in a file, so cut out the game you want and paste that.</p>
{{cta|Copied the game?|Paste it into the builder}}
<p>Playing on Chess.com instead? See [[g-chesscom|the Chess.com guide]].</p>`),
  },
  {
    id: 'g-pgn', type: 'article', parent: 'guides', path: P('guider/vad-ar-pgn', 'guides/what-is-pgn'),
    nav: P('Vad är PGN?', 'What is PGN?'),
    card: P('Textformatet som nästan alla schackprogram förstår.', 'The text format nearly every chess program understands.'),
    h1: P('Vad är PGN?', 'What is PGN?'),
    title: P('Vad är PGN? Schackpartiets textformat förklarat | Chessframe', 'What is PGN? The chess game text format explained | Chessframe'),
    desc: P('PGN är ett textformat för schackpartier. Så är en PGN uppbyggd, vad rubrikraderna betyder och hur dragen skrivs.',
      'PGN is a text format for chess games. How a PGN is built, what the header lines mean and how the moves are written.'),
    lead: P('PGN står för Portable Game Notation och är ett textformat för schackpartier. Nästan alla schacksajter och schackprogram kan läsa och skriva det.',
      'PGN stands for Portable Game Notation and is a text format for chess games. Nearly every chess site and program can read and write it.'),
    body: P(`
<h2>Två delar: rubriker och drag</h2>
<p>En PGN börjar med rubrikrader inom hakparenteser och fortsätter med dragen.</p>
<pre>[Event "Operapartiet"]
[Site "Paris"]
[Date "1858.??.??"]
[White "Paul Morphy"]
[Black "Hertig Karl & greve Isouard"]
[Result "1-0"]

1. e4 e5 2. Nf3 d6 3. d4 Bg4 ... 17. Rd8# 1-0</pre>
<div class="tblwrap"><table>
<thead><tr><th>Rubrik</th><th>Betyder</th></tr></thead>
<tbody>
<tr><td>Event</td><td>Turneringen eller sammanhanget</td></tr>
<tr><td>Site</td><td>Platsen, eller sajten partiet spelades på</td></tr>
<tr><td>Date</td><td>Datum som år.månad.dag. Okända delar skrivs som frågetecken</td></tr>
<tr><td>Round</td><td>Rondnummer</td></tr>
<tr><td>White, Black</td><td>Spelarnas namn</td></tr>
<tr><td>Result</td><td>1-0 (vit vann), 0-1 (svart vann), 1/2-1/2 (remi) eller * (pågår)</td></tr>
<tr><td>WhiteElo, BlackElo</td><td>Spelarnas rating. Vanliga men inte obligatoriska</td></tr>
</tbody></table></div>
<h2>Så skrivs dragen</h2>
<p>Dragen skrivs med engelska pjäsbokstäver: K kung, Q dam, R torn, B löpare och N springare. Bönder har ingen bokstav. Ett x betyder slag, + schack och # matt. O-O är kort rockad och O-O-O lång.</p>
<p>I svensk schacklitteratur används K, D, T, L och S i stället. Därför kan Chessframe trycka dragen med svenska bokstäver på tavlan även om filen är på engelska.</p>
<h2>Det som står inom klamrar och parenteser</h2>
<p>Text inom klamrar är kommentarer, till exempel klocktider från nätpartier. Drag inom vanliga parenteser är varianter, alltså drag som inte spelades. Chessframes byggare hoppar över båda och läser bara huvuddragen.</p>
{{cta|Prova med en egen PGN|Bygg din tavla}}
<p>Vill du beskriva en enda ställning i stället för ett helt parti? Det gör man med [[g-fen|FEN]]. Behöver du få ut PGN från ett parti du spelat? Se guiderna för [[g-chesscom|Chess.com]] och [[g-lichess|Lichess]].</p>`,
    `
<h2>Two parts: headers and moves</h2>
<p>A PGN starts with header lines in square brackets and continues with the moves.</p>
<pre>[Event "The Opera Game"]
[Site "Paris"]
[Date "1858.??.??"]
[White "Paul Morphy"]
[Black "Duke Karl & Count Isouard"]
[Result "1-0"]

1. e4 e5 2. Nf3 d6 3. d4 Bg4 ... 17. Rd8# 1-0</pre>
<div class="tblwrap"><table>
<thead><tr><th>Header</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>Event</td><td>The tournament or occasion</td></tr>
<tr><td>Site</td><td>The place, or the site the game was played on</td></tr>
<tr><td>Date</td><td>Date as year.month.day. Unknown parts are written as question marks</td></tr>
<tr><td>Round</td><td>Round number</td></tr>
<tr><td>White, Black</td><td>The players' names</td></tr>
<tr><td>Result</td><td>1-0 (White won), 0-1 (Black won), 1/2-1/2 (draw) or * (ongoing)</td></tr>
<tr><td>WhiteElo, BlackElo</td><td>The players' ratings. Common but not required</td></tr>
</tbody></table></div>
<h2>How the moves are written</h2>
<p>Moves use English piece letters: K king, Q queen, R rook, B bishop and N knight. Pawns have no letter. An x means a capture, + check and # checkmate. O-O is kingside castling and O-O-O queenside.</p>
<p>Other languages use other letters in their chess books. Swedish uses K, D, T, L and S, which is why Chessframe can print the moves with Swedish letters even when the file is in English.</p>
<h2>What sits inside braces and parentheses</h2>
<p>Text in braces is commentary, such as clock times from online games. Moves in round parentheses are variations, meaning moves that were not played. The Chessframe builder skips both and reads only the main line.</p>
{{cta|Try it with a PGN of your own|Build your frame}}
<p>Want to describe a single position instead of a whole game? That is done with [[g-fen|FEN]]. Need to get the PGN out of a game you played? See the guides for [[g-chesscom|Chess.com]] and [[g-lichess|Lichess]].</p>`),
  },
  {
    id: 'g-fen', type: 'article', parent: 'guides', path: P('guider/vad-ar-fen', 'guides/what-is-fen'),
    nav: P('Vad är FEN?', 'What is FEN?'),
    card: P('En rad text som beskriver en hel ställning.', 'One line of text that describes a whole position.'),
    h1: P('Vad är FEN?', 'What is FEN?'),
    title: P('Vad är FEN? Schackställningens textformat förklarat | Chessframe', 'What is FEN? The chess position format explained | Chessframe'),
    desc: P('FEN beskriver en schackställning på en enda rad. Så läser du de sex fälten, med grundställningen som exempel.',
      'FEN describes a chess position in a single line. How to read the six fields, with the starting position as the example.'),
    lead: P('FEN står för Forsyth–Edwards Notation och beskriver en schackställning på en enda rad text. Där PGN är hela partiet är FEN ett fotografi av ett ögonblick.',
      'FEN stands for Forsyth–Edwards Notation and describes a chess position in a single line of text. Where PGN is the whole game, FEN is a photograph of one moment.'),
    body: P(`
<h2>Grundställningen som FEN</h2>
<pre>rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1</pre>
<p>Raden har sex fält åtskilda av mellanslag.</p>
<div class="tblwrap"><table>
<thead><tr><th>Fält</th><th>I exemplet</th><th>Betyder</th></tr></thead>
<tbody>
<tr><td>Pjäsernas placering</td><td><code>rnbqkbnr/…/RNBQKBNR</code></td><td>Åtta rader från svarts sida till vits, åtskilda av snedstreck. Små bokstäver är svarta pjäser, stora är vita. En siffra är så många tomma rutor i rad</td></tr>
<tr><td>Vid draget</td><td><code>w</code></td><td>w om vit ska dra, b om svart ska dra</td></tr>
<tr><td>Rockadrätt</td><td><code>KQkq</code></td><td>K och Q för vits korta och långa rockad, k och q för svarts. Ett streck om ingen får rockera</td></tr>
<tr><td>En passant</td><td><code>-</code></td><td>Rutan där en bonde kan slås en passant, annars ett streck</td></tr>
<tr><td>Halvdragsräknare</td><td><code>0</code></td><td>Halvdrag sedan senaste bondedrag eller slag. Används för femtiodragsregeln</td></tr>
<tr><td>Dragnummer</td><td><code>1</code></td><td>Vilket drag partiet är på</td></tr>
</tbody></table></div>
<h2>Vad Chessframe behöver</h2>
<p>För att rita en ställning räcker det första fältet. Klistrar du in en hel FEN används placeringen och resten ignoreras. Det betyder också att du kan skriva en ställning för hand: åtta rader, snedstreck emellan.</p>
<p>Ställningen kontrolleras inte mot reglerna. Det går bra att göra en tavla av ett schackproblem med ovanligt många damer.</p>
{{cta|Har du en FEN?|Klistra in den i byggaren|fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR}}
<h2>Var hittar jag FEN för en ställning?</h2>
<ul>
  <li><b>Lichess:</b> under Dela och exportera vid partiet, eller i analysbrädet.</li>
  <li><b>Chess.com:</b> i analysen, tillsammans med partiets PGN.</li>
  <li><b>Schackprogram:</b> ofta under Redigera och Kopiera ställning.</li>
</ul>
<p>Behöver du bara en bild av ställningen? [[tool-fen|FEN till bild]] är gratis. Mer om hela partier finns i [[g-pgn|Vad är PGN?]].</p>`,
    `
<h2>The starting position as FEN</h2>
<pre>rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1</pre>
<p>The line has six fields separated by spaces.</p>
<div class="tblwrap"><table>
<thead><tr><th>Field</th><th>In the example</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>Piece placement</td><td><code>rnbqkbnr/…/RNBQKBNR</code></td><td>Eight rows from Black's side to White's, separated by slashes. Lowercase letters are black pieces, uppercase white. A digit is that many empty squares in a row</td></tr>
<tr><td>Side to move</td><td><code>w</code></td><td>w if White is to move, b if Black is</td></tr>
<tr><td>Castling rights</td><td><code>KQkq</code></td><td>K and Q for White's kingside and queenside castling, k and q for Black's. A dash if nobody may castle</td></tr>
<tr><td>En passant</td><td><code>-</code></td><td>The square where a pawn can be captured en passant, otherwise a dash</td></tr>
<tr><td>Halfmove clock</td><td><code>0</code></td><td>Half-moves since the last pawn move or capture. Used for the fifty-move rule</td></tr>
<tr><td>Move number</td><td><code>1</code></td><td>Which move the game is on</td></tr>
</tbody></table></div>
<h2>What Chessframe needs</h2>
<p>To draw a position, the first field is enough. If you paste a full FEN, the placement is used and the rest is ignored. That also means you can write a position by hand: eight rows with slashes between them.</p>
<p>The position is not checked against the rules. Making a print of a chess problem with an unusual number of queens is fine.</p>
{{cta|Got a FEN?|Paste it into the builder|fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR}}
<h2>Where do I find the FEN of a position?</h2>
<ul>
  <li><b>Lichess:</b> under Share &amp; export next to the game, or on the analysis board.</li>
  <li><b>Chess.com:</b> in analysis, together with the game's PGN.</li>
  <li><b>Chess programs:</b> often under Edit and Copy position.</li>
</ul>
<p>Only need an image of the position? [[tool-fen|FEN to image]] is free. More about whole games is in [[g-pgn|What is PGN?]].</p>`),
  },
  {
    id: 'g-hang', type: 'article', parent: 'guides', path: P('guider/valja-storlek-och-hanga-tavlan', 'guides/choosing-size-and-hanging'),
    nav: P('Välja storlek och hänga tavlan', 'Choosing size and hanging'),
    card: P('30 × 40, 50 × 70 eller 70 × 100, och hur högt den ska sitta.', '30 × 40, 50 × 70 or 70 × 100, and how high to hang it.'),
    h1: P('Välja storlek och hänga tavlan', 'Choosing a size and hanging your frame'),
    title: P('Vilken storlek på schacktavlan, och hur hänger man den? | Chessframe', 'Which size of chess print, and how to hang it | Chessframe'),
    desc: P('Tre storlekar och var de passar, vilken ram som går med vilken inredning, och tumregeln för hur högt en tavla ska hänga.',
      'Three sizes and where they fit, which frame goes with which room, and the rule of thumb for how high a frame should hang.'),
    lead: P('Tavlan finns i tre storlekar. Välj efter väggen den ska sitta på och hur nära man står när man tittar på den.',
      'The print comes in three sizes. Choose by the wall it will hang on and how close people stand when they look at it.'),
    body: P(`
<h2>Tre storlekar</h2>
<div class="tblwrap"><table>
<thead><tr><th>Storlek</th><th>Passar</th><th>Läses på avstånd</th></tr></thead>
<tbody>
<tr><td>30 × 40 cm</td><td>Skrivbord, bokhylla, en tavelvägg med flera motiv</td><td>Upp till ungefär en meter</td></tr>
<tr><td>50 × 70 cm</td><td>Ovanför ett skrivbord eller en byrå, i en hall</td><td>Ett par meter</td></tr>
<tr><td>70 × 100 cm</td><td>Ovanför en soffa, i en klubblokal</td><td>Tvärs över ett rum</td></tr>
</tbody></table></div>
<p>Draglistan under brädet är liten text. På den minsta storleken läser man den på nära håll, som en bildtext. Vill du att dragen ska synas från soffan är 50 × 70 cm eller större rätt val.</p>
<h2>Ram efter rum</h2>
<ul>
  <li><b>Svart ek</b> ger störst kontrast mot brädet och passar nästan överallt.</li>
  <li><b>Natur ek</b> och <b>valnöt</b> går ihop med trämöbler och ett träbräde i samma rum.</li>
  <li><b>Vit</b> försvinner mot en ljus vägg och låter brädet stå för sig självt.</li>
  <li><b>Mässing</b> är till för partiet man är som stoltast över.</li>
</ul>
<h2>Så högt ska den hänga</h2>
<p>En vanlig tumregel från gallerier är att tavlans mitt ska sitta ungefär 145 cm över golvet, alltså i ögonhöjd för en stående person. Ovanför en soffa eller ett skrivbord brukar 15 till 25 cm mellan möbeln och ramens underkant se bra ut.</p>
<p>Hänger du flera tavlor i rad, till exempel en klubbmästarvägg, håll samma avstånd mellan ramarna och linjera överkanterna.</p>
{{cta|Prova storlekarna i förhandsvisningen|Bygg din tavla}}`,
    `
<h2>Three sizes</h2>
<div class="tblwrap"><table>
<thead><tr><th>Size</th><th>Suits</th><th>Readable from</th></tr></thead>
<tbody>
<tr><td>30 × 40 cm (about 12 × 16 in)</td><td>A desk, a bookshelf, a gallery wall with several pictures</td><td>Up to about a metre</td></tr>
<tr><td>50 × 70 cm (about 20 × 28 in)</td><td>Above a desk or a chest of drawers, in a hallway</td><td>A couple of metres</td></tr>
<tr><td>70 × 100 cm (about 28 × 39 in)</td><td>Above a sofa, in a club room</td><td>Across a room</td></tr>
</tbody></table></div>
<p>The move list below the board is small text. On the smallest size it is read up close, like a caption. If you want the moves to be visible from the sofa, 50 × 70 cm or larger is the right choice.</p>
<h2>Frame by room</h2>
<ul>
  <li><b>Black oak</b> gives the strongest contrast with the board and fits almost anywhere.</li>
  <li><b>Natural oak</b> and <b>walnut</b> go with wooden furniture and a wooden board in the same room.</li>
  <li><b>White</b> disappears against a pale wall and lets the board stand on its own.</li>
  <li><b>Brass</b> is for the game you are proudest of.</li>
</ul>
<h2>How high to hang it</h2>
<p>A common rule of thumb from galleries is that the centre of the picture should sit about 145 cm (57 in) above the floor, eye level for a standing person. Above a sofa or desk, 15 to 25 cm between the furniture and the bottom of the frame usually looks right.</p>
<p>If you hang several prints in a row, for example a club champions wall, keep the same gap between frames and line up the top edges.</p>
{{cta|Try the sizes in the preview|Build your frame}}`),
  },
];
