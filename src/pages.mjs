// Sidornas innehåll på svenska och engelska.
// [[id|text]] blir en länk till sidan med det id:t. {{cta|rubrik|knapp|parametrar}} blir en ruta som leder till byggaren.
// {{from}} är lägsta pris och {{email}} kontaktadressen, båda från src/site.mjs.
const P = (sv, en) => ({ sv, en });

export const PAGES = [
  {
    id: 'home', type: 'home', path: { sv: '', en: '', de: '', no: '', da: '' }, nav: P('Bygg din tavla', 'Build your frame'),
    h1: P('Chessframe', 'Chessframe'),
    title: { ...P('Chessframe: inramad tavla av ditt schackparti', 'Chessframe: a framed print of your chess game'), de: 'Chessframe: deine Schachpartie als gerahmter Druck', no: 'Chessframe: sjakkpartiet ditt som innrammet trykk', da: 'Chessframe: dit skakparti som indrammet tryk' },
    desc: { ...P('Klistra in ett parti från Chess.com eller Lichess, välj draget du vill minnas och få det tryckt, inramat och hemskickat.',
      'Paste a game from Chess.com or Lichess, pick the move you want to remember, and get it printed, framed and delivered.'),
      de: 'Füge eine Partie von Chess.com oder Lichess ein, wähle den Zug, an den du dich erinnern möchtest, und erhalte ihn gedruckt, gerahmt und geliefert.',
      no: 'Lim inn et parti fra Chess.com eller Lichess, velg trekket du vil huske, og få det trykt, innrammet og sendt hjem.',
      da: 'Indsæt et parti fra Chess.com eller Lichess, vælg det træk, du vil huske, og få det trykt, indrammet og sendt hjem.' },
  },

  /* ---------- Ögonblick ---------- */
  {
    id: 'moment-mate', type: 'article', path: P('tavla-av-schackmatt', 'checkmate-print'),
    nav: P('Tavla av din schackmatt', 'Checkmate print'),
    card: P('Mattdraget du aldrig glömmer, inramat.', 'The mate you never forget, framed.'),
    h1: P('Tavla av din schackmatt', 'A print of your checkmate'),
    title: P('Tavla av din schackmatt | Chessframe', 'Checkmate print from your own game | Chessframe'),
    desc: P('Gör en inramad tavla av slutställningen i ditt bästa parti. Klistra in PGN, bläddra till mattdraget och beställ.',
      'Turn the final position of your best game into a framed print. Paste the PGN, step to the mating move and order.'),
    lead: P('Klistra in partiet, bläddra till mattdraget och få ställningen som inramad tavla. Det tar ett par minuter att bygga.',
      'Paste the game, step to the mating move and get the position as a framed print. Building it takes a couple of minutes.'),
    body: P(`
<h2>Så gör du</h2>
<ol>
  <li>Kopiera partiets PGN från Chess.com, Lichess eller appen du spelar i. Guiderna för [[g-chesscom|Chess.com]] och [[g-lichess|Lichess]] visar var den finns.</li>
  <li>Klistra in den i byggaren. Tavlan visar slutställningen direkt.</li>
  <li>Välj ram, storlek, bräde och pjäser. Förhandsvisningen ändras medan du väljer.</li>
  <li>Beställ. Tavlan kommer inramad och klar att hänga.</li>
</ol>
{{cta|Har du partiet framför dig?|Bygg din tavla}}
<h2>Det här står på tavlan</h2>
<ul>
  <li>Brädet med slutställningen, med mattdraget markerat om du vill.</li>
  <li>Spelarnas namn som rubrik, och plats och datum som underrad. Båda går att skriva om.</li>
  <li>Dragen fram till matten under brädet, med svenska eller engelska pjäsbokstäver.</li>
  <li>Spelarnas rating som tillval. Värdena hämtas från partiet eller skrivs in för hand.</li>
</ul>
<h2>Matter som gör sig bra på vägg</h2>
<p>De flesta väljer en matt för vem den sattes mot. Några mönster är dessutom vackra i sig:</p>
<ul>
  <li><b>Kvävmatt.</b> En ensam springare sätter matt på en kung som är instängd av sina egna pjäser.</li>
  <li><b>Matt på sista raden.</b> Ett torn eller en dam på åttonde raden, och tre bönder som står i vägen för sin egen kung.</li>
  <li><b>Matt efter damoffer.</b> Damen ges bort i draget innan. [[game-opera|Operapartiet]] och [[game-immortal|Odödliga partiet]] slutar båda så.</li>
</ul>
<p>Slutar partiet med att motståndaren ger upp i stället? Välj draget som avgjorde. Läs mer under [[moment-move|tavla av ditt bästa drag]].</p>`,
    `
<h2>How it works</h2>
<ol>
  <li>Copy the game's PGN from Chess.com, Lichess or the app you play in. The guides for [[g-chesscom|Chess.com]] and [[g-lichess|Lichess]] show where to find it.</li>
  <li>Paste it into the builder. The frame shows the final position straight away.</li>
  <li>Choose frame, size, board and pieces. The preview changes as you pick.</li>
  <li>Order. The print arrives framed and ready to hang.</li>
</ol>
{{cta|Got the game in front of you?|Build your frame}}
<h2>What goes on the print</h2>
<ul>
  <li>The board with the final position, with the mating move highlighted if you like.</li>
  <li>The players' names as the title, and place and date as the subtitle. Both can be rewritten.</li>
  <li>The moves up to the mate below the board.</li>
  <li>The players' ratings as an option. The values come from the game or you type them in.</li>
</ul>
<h2>Mates that look good on a wall</h2>
<p>Most people pick a mate for who it was against. Some patterns are also beautiful in themselves:</p>
<ul>
  <li><b>Smothered mate.</b> A lone knight mates a king boxed in by its own pieces.</li>
  <li><b>Back-rank mate.</b> A rook or queen on the eighth rank, and three pawns standing in their own king's way.</li>
  <li><b>Mate after a queen sacrifice.</b> The queen is given away the move before. The [[game-opera|Opera Game]] and the [[game-immortal|Immortal Game]] both end this way.</li>
</ul>
<p>Did the game end with a resignation instead? Pick the move that decided it. See [[moment-move|a print of your best move]].</p>`),
    faq: P([
      ['Måste partiet sluta med matt?', 'Nej. Du kan välja vilket drag som helst i partiet, och tavlan visar ställningen efter det draget.'],
      ['Kan jag göra en tavla av ett snabbschack- eller blixtparti?', 'Ja. Tidskontrollen spelar ingen roll, det enda som behövs är partiets PGN.'],
      ['Vad kostar en tavla?', 'En inramad tavla kostar {{from}}. Priset beror på storlek och ram och visas i byggaren innan du beställer.'],
    ], [
      ['Does the game have to end in checkmate?', 'No. You can pick any move in the game, and the print shows the position after that move.'],
      ['Can I make a print of a rapid or blitz game?', 'Yes. The time control does not matter. All that is needed is the PGN of the game.'],
      ['What does a print cost?', 'A framed print costs {{from}}. The price depends on size and frame and is shown in the builder before you order.'],
    ]),
  },
  {
    id: 'moment-move', type: 'article', path: P('tavla-av-basta-draget', 'brilliant-move-print'),
    nav: P('Tavla av ditt bästa drag', 'Brilliant move print'),
    card: P('Offret eller kombinationen som avgjorde.', 'The sacrifice or combination that decided it.'),
    h1: P('Tavla av ditt bästa drag', 'A print of your best move'),
    title: P('Tavla av ditt bästa drag | Chessframe', 'Brilliant move print from your own game | Chessframe'),
    desc: P('Hittade du ett offer du är stolt över? Gör en inramad tavla av ställningen efter draget, med draget markerat på brädet.',
      'Found a sacrifice you are proud of? Make a framed print of the position after the move, with the move highlighted on the board.'),
    lead: P('Alla partier slutar inte med matt. Ibland är det ett offer mitt i partiet man minns, och då är det den ställningen som ska upp på väggen.',
      'Not every game ends in mate. Sometimes it is a sacrifice in the middle of the game you remember, and that is the position that belongs on the wall.'),
    body: P(`
<h2>Välj draget i byggaren</h2>
<p>När partiet är inläst visar byggaren slutställningen. Dra i reglaget under Välj ögonblicket, eller stega ett drag i taget, tills brädet visar ställningen efter ditt drag. Rutorna pjäsen gick från och till markeras på tavlan.</p>
<p>Draglistan under brädet slutar vid det valda draget. Tavlan berättar alltså vägen fram till ögonblicket, inte vad som hände sedan.</p>
{{cta|Läs in partiet och bläddra fram till draget|Bygg din tavla}}
<h2>Tre sätt att hitta rätt drag</h2>
<ul>
  <li><b>Analysen har redan pekat ut det.</b> Om partianalysen på din schacksajt markerade ett drag som det bästa i partiet är det ofta det du vill ha.</li>
  <li><b>Draget före draget.</b> Ett tyst drag som förbereder kombinationen kan vara det verkliga konststycket.</li>
  <li><b>Ställningen där motståndaren gav upp.</b> Slutställningen säger mer än man tror när allt hänger.</li>
</ul>
<h2>Så gjorde mästarna</h2>
<p>Flera av historiens mest kända partier minns man för ett enda drag. I [[game-century|Århundradets parti]] är det 17… Le6, där en trettonårig Bobby Fischer lämnar damen i slag. I [[game-kasparov|Kasparov mot Topalov]] är det tornoffret 24. Txd4. Båda finns som färdiga tavlor att utgå från.</p>`,
    `
<h2>Pick the move in the builder</h2>
<p>Once the game is loaded, the builder shows the final position. Drag the slider under Pick the moment, or step one move at a time, until the board shows the position after your move. The squares the piece moved from and to are highlighted on the print.</p>
<p>The move list below the board stops at the chosen move. The print tells the road to the moment, not what happened next.</p>
{{cta|Load the game and step to the move|Build your frame}}
<h2>Three ways to find the right move</h2>
<ul>
  <li><b>The analysis already pointed it out.</b> If the game review on your chess site marked a move as the best of the game, that is often the one you want.</li>
  <li><b>The move before the move.</b> A quiet move that prepares the combination can be the real work of art.</li>
  <li><b>The position where your opponent resigned.</b> The final position says more than you would think when everything is hanging.</li>
</ul>
<h2>How the masters did it</h2>
<p>Several of the most famous games in history are remembered for a single move. In the [[game-century|Game of the Century]] it is 17… Be6, where a thirteen-year-old Bobby Fischer leaves his queen to be taken. In [[game-kasparov|Kasparov against Topalov]] it is the rook sacrifice 24. Rxd4. Both are available as ready-made prints to start from.</p>`),
  },
  {
    id: 'moment-position', type: 'article', path: P('tavla-av-schackstallning', 'chess-position-print'),
    nav: P('Tavla av en egen ställning', 'Chess position print'),
    card: P('Ställ upp pjäserna själv eller klistra in en FEN.', 'Set up the pieces yourself or paste a FEN.'),
    h1: P('Tavla av en egen schackställning', 'A print of any chess position'),
    title: P('Tavla av en egen schackställning | Chessframe', 'Custom chess position print | Chessframe'),
    desc: P('Bygg vilken ställning som helst genom att dra pjäserna på plats, eller klistra in en FEN. Passar problem, studier och favoritöppningar.',
      'Build any position by dragging the pieces into place, or paste a FEN. Suits problems, studies and favourite openings.'),
    lead: P('Du behöver inget färdigt parti. Ställ upp pjäserna som på ett vanligt bräde, eller klistra in en FEN, och gör en tavla av precis den ställningen.',
      'You do not need a finished game. Set up the pieces like on a real board, or paste a FEN, and make a print of exactly that position.'),
    body: P(`
<h2>Två sätt att få in ställningen</h2>
<h3>Dra pjäserna på plats</h3>
<p>Välj Ställ upp själv i byggaren. Brädet fungerar som ett vanligt bräde: du flyttar en pjäs genom att dra den, en pjäs som släpps på en annan slår den, och en pjäs som dras utanför brädet försvinner. Nya pjäser drar du in från raderna ovanför och under.</p>
<h3>Klistra in en FEN</h3>
<p>En FEN är en rad text som beskriver en hel ställning. Analysbrädet på de flesta schacksajter kan visa den. Klistra in den i samma fält som en PGN, så känner byggaren av vilket det är. [[g-fen|Vad är FEN?]] förklarar formatet.</p>
{{cta|Börja från grundställningen|Bygg din tavla}}
<h2>Vad folk gör tavlor av</h2>
<ul>
  <li><b>Ett schackproblem eller en studie</b> med lösningen som underrad, eller utan för den som vill låta gästerna fundera.</li>
  <li><b>Favoritöppningen.</b> Ställningen efter de första dragen i sicilianskt, Londonsystemet eller kungsindiskt.</li>
  <li><b>Ett parti som aldrig sparades.</b> Matten från skolgården eller sommarstugan, uppställd ur minnet.</li>
  <li><b>En ställning ur en bok eller film</b> som du ställer upp själv och ger en egen rubrik.</li>
</ul>
<p>Behöver du bara en bild av ställningen till en blogg eller ett klubbblad? [[tool-fen|FEN till bild]] är gratis.</p>`,
    `
<h2>Two ways to enter the position</h2>
<h3>Drag the pieces into place</h3>
<p>Choose Set up the board in the builder. The board works like a real one: you move a piece by dragging it, a piece dropped on another captures it, and a piece dragged off the board is removed. New pieces are dragged in from the rows above and below.</p>
<h3>Paste a FEN</h3>
<p>A FEN is one line of text that describes a whole position. The analysis board on most chess sites can show it. Paste it into the same field as a PGN and the builder works out which it is. [[g-fen|What is FEN?]] explains the format.</p>
{{cta|Start from the opening position|Build your frame}}
<h2>What people make prints of</h2>
<ul>
  <li><b>A chess problem or study</b> with the solution as the subtitle, or without it for those who want guests to think.</li>
  <li><b>A favourite opening.</b> The position after the first moves of the Sicilian, the London System or the King's Indian.</li>
  <li><b>A game that was never recorded.</b> The mate from the schoolyard or the summer house, set up from memory.</li>
  <li><b>A position from a book or film</b> that you set up yourself and give your own title.</li>
</ul>
<p>Only need an image of the position for a blog or a club newsletter? [[tool-fen|FEN to image]] is free.</p>`),
  },

  /* ---------- Magnetiskt väggbräde ---------- */
  {
    id: 'wall-board', type: 'article', figure: 'wallboard', path: P('magnetiskt-vaggschack', 'magnetic-wall-chess-board'),
    nav: P('Magnetiskt väggbräde', 'Magnetic wall board'),
    card: P('Ett riktigt träbräde för väggen, uppställt i din ställning.', 'A real wooden board for the wall, set up in your position.'),
    h1: P('Magnetiskt schackbräde för väggen', 'A magnetic chess board for the wall'),
    title: P('Magnetiskt schackbräde för väggen, uppställt i ditt parti | Chessframe', 'Magnetic wall chess board, set up in your game | Chessframe'),
    desc: P('Ett klassiskt schackbräde i trä att hänga på väggen, med platta magnetpjäser uppställda i ställningen du vill minnas. Ta ner det och spela på det med vanliga pjäser.',
      'A classic wooden chess board to hang on the wall, with flat magnetic pieces set up in the position you want to remember. Take it down and play on it with ordinary pieces.'),
    lead: P('Ett klassiskt schackbräde i trä som hänger på väggen. Pjäserna är platta och magnetiska, och brädet kommer uppställt i ställningen från ditt parti.',
      'A classic wooden chess board that hangs on the wall. The pieces are flat and magnetic, and the board arrives set up in the position from your game.'),
    body: P(`
<h2>Så fungerar det</h2>
<ul>
  <li><b>Ett vanligt schackbräde, fast på väggen.</b> Kvadratiskt, med rutor i två träslag och en lika bred träram runt om.</li>
  <li><b>Platta magnetpjäser.</b> Varje pjäs är en tunn träbricka med klassisk pjäsbild och magnet på baksidan. Den sitter kvar där du sätter den.</li>
  <li><b>Uppställt i din ställning.</b> Du väljer parti och drag i byggaren, precis som för en tryckt tavla. Vi packar brädet med en bild av ställningen så att du sätter upp pjäserna rätt på ett par minuter.</li>
  <li><b>Ett vanligt bräde när du tar ner det.</b> Lyft ner brädet från väggen och lägg det på bordet, så spelar du på det med vanliga stående pjäser. En uppsättning schackpjäser i trä finns som tillval för 595 kr.</li>
</ul>
<p><b>Snart i lager.</b> Brädet går inte att beställa än. Bygg ditt bräde och lämna din e-post, så hör vi av oss när det finns.</p>
{{cta|Se ditt parti som träbräde|Bygg ditt bräde|product=board}}
<h2>Storlekar och träslag</h2>
<div class="tblwrap"><table>
<thead><tr><th>Storlek</th><th>Rutor</th><th>Passar</th><th>Pris</th></tr></thead>
<tbody>
<tr><td>40 × 40 cm</td><td>cirka 4 cm</td><td>Arbetsrum, hall, ovanför ett skrivbord</td><td>2 495 kr</td></tr>
<tr><td>55 × 55 cm</td><td>cirka 6 cm</td><td>Vardagsrum, klubblokal</td><td>3 495 kr</td></tr>
</tbody></table></div>
<p>Brädet finns i lönn och valnöt, ljus och mörk ek, eller lönn och svartbetsat trä. Pjäsdesignen väljer du bland samma uppsättningar som för trycken.</p>
<h2>Tavla eller bräde?</h2>
<p>Den [[moment-mate|tryckta tavlan]] är ett fruset ögonblick: brädet, draglistan och spelarnas rating på ett ark, i ram. Träbrädet är en möbel. Det har inga drag tryckta, men det går att ta på och flytta pjäserna. Och när du vill spela lyfter du ner det och använder det som ett vanligt schackbräde.</p>
<h2>Bra att veta</h2>
<ul>
  <li>Pjäserna innehåller små magneter. Brädet ska hänga utom räckhåll för små barn.</li>
  <li>Brädet hängs på två skruvar. Upphängning sitter monterad på baksidan.</li>
  <li>Trä är ett levande material, så ådring och färgton skiljer sig något från förhandsvisningen.</li>
</ul>`,
    `
<h2>How it works</h2>
<ul>
  <li><b>An ordinary chess board, only on the wall.</b> Square, with squares in two kinds of wood and a wooden border of the same width all round.</li>
  <li><b>Flat magnetic pieces.</b> Each piece is a thin wooden disc with a classic piece figure and a magnet on the back. It stays where you put it.</li>
  <li><b>Set up in your position.</b> You pick the game and the move in the builder, just as for a print. We pack the board with a picture of the position so you can place the pieces correctly in a couple of minutes.</li>
  <li><b>An ordinary board when you take it down.</b> Lift the board off the wall and lay it on the table, and you play on it with ordinary standing pieces. A set of wooden chess pieces is available as an option for 595 SEK.</li>
</ul>
<p><b>In stock soon.</b> The board cannot be ordered yet. Build your board and leave your email, and we will tell you when it is available.</p>
{{cta|See your game as a wooden board|Build your board|product=board}}
<h2>Sizes and woods</h2>
<div class="tblwrap"><table>
<thead><tr><th>Size</th><th>Squares</th><th>Suits</th><th>Price</th></tr></thead>
<tbody>
<tr><td>40 × 40 cm (about 16 × 16 in)</td><td>about 4 cm</td><td>A study, a hallway, above a desk</td><td>2,495 SEK</td></tr>
<tr><td>55 × 55 cm (about 22 × 22 in)</td><td>about 6 cm</td><td>A living room, a club room</td><td>3,495 SEK</td></tr>
</tbody></table></div>
<p>The board comes in maple and walnut, light and dark oak, or maple and ebonised wood. You choose the piece design from the same sets as for the prints.</p>
<h2>Print or board?</h2>
<p>The [[moment-mate|framed print]] is a frozen moment: the board, the move list and the players' ratings on one sheet, in a frame. The wooden board is a piece of furniture. It has no moves printed on it, but you can touch it and move the pieces. And when you want to play, you lift it down and use it as an ordinary chess board.</p>
<h2>Good to know</h2>
<ul>
  <li>The pieces contain small magnets. Hang the board out of reach of small children.</li>
  <li>The board hangs on two screws. The hanger is fitted on the back.</li>
  <li>Wood is a natural material, so grain and tone differ slightly from the preview.</li>
</ul>`),
    faq: P([
      ['Sitter pjäserna kvar om någon stöter till brädet?', 'Ja. Magneterna håller pjäserna på plats på en hängande yta, och de flyttas bara när du lyfter dem.'],
      ['Kan jag spela på brädet?', 'Ja. Ta ner brädet från väggen och spela på det med vanliga stående pjäser. Har du inga finns schackpjäser i trä som tillval.'],
      ['Kan jag byta ställning senare?', 'Ja. Magnetpjäserna går att flytta fritt, så du kan sätta upp en annan ställning med de pjäser som följde med.'],
    ], [
      ['Do the pieces stay put if someone bumps the board?', 'Yes. The magnets hold the pieces in place on a hanging surface, and they only move when you lift them.'],
      ['Can I play on the board?', 'Yes. Take the board off the wall and play on it with ordinary standing pieces. If you have none, wooden chess pieces are available as an option.'],
      ['Can I change the position later?', 'Yes. The magnetic pieces can be moved freely, so you can set up another position with the pieces that came with it.'],
    ]),
  },

  /* ---------- Presenter ---------- */
  {
    id: 'gifts', type: 'article', path: P('present-till-schackspelare', 'gifts-for-chess-players'),
    nav: P('Presenter', 'Gifts'),
    card: P('Åtta presenter, från protokollblock till inramat parti.', 'Eight gifts, from scorebooks to a framed game.'),
    h1: P('Present till schackspelare', 'Gifts for chess players'),
    title: P('Present till schackspelare: 8 idéer som faktiskt används | Chessframe', 'Gifts for chess players: 8 ideas that get used | Chessframe'),
    desc: P('Åtta presenter till den som spelar schack, även den som redan har bräde och pjäser. Från protokollblock till en inramad tavla av deras bästa parti.',
      'Eight gifts for someone who plays chess, including those who already own a board. From a scorebook to a framed print of their best game.'),
    lead: P('Den som spelar schack har redan ett bräde. De bästa presenterna är därför antingen personliga eller sådant som förbrukas och används. Här är åtta som fungerar, sorterade från minst till störst.',
      'Someone who plays chess already owns a board. The best gifts are therefore either personal or things that get used up. Here are eight that work, from smallest to largest.'),
    children: ['gifts-xmas', 'gifts-coach', 'club'],
    body: P(`
<h2>Åtta presenter</h2>
<div class="tblwrap"><table>
<thead><tr><th>Present</th><th>Passar</th><th>Tänk på</th></tr></thead>
<tbody>
<tr><td>Protokollblock</td><td>Klubb- och turneringsspelare</td><td>Liten present som alltid går åt.</td></tr>
<tr><td>Resebräde eller magnetschack</td><td>Den som pendlar eller reser</td><td>Välj ett med pjäser som sitter kvar när brädet fälls ihop.</td></tr>
<tr><td>En partisamling eller slutspelsbok</td><td>Den som vill bli bättre</td><td>Fråga vilken öppning eller spelare de gillar. En bok på fel nivå blir stående.</td></tr>
<tr><td>Premiumkonto på deras schacksajt</td><td>Den som mest spelar på nätet</td><td>Ta reda på vilken sajt de använder först.</td></tr>
<tr><td>Schackklocka</td><td>Den som spelar vid bräde med vänner</td><td>Digital klocka med tilläggstid är det som används på klubbar i dag.</td></tr>
<tr><td>En lektion med tränare</td><td>Den som har kört fast på samma rating</td><td>En enstaka lektion med genomgång av egna partier ger mer än man tror.</td></tr>
<tr><td>Inramad tavla av deras eget parti</td><td>Den som har allt, eller som just vunnit något</td><td>{{from}}. Du behöver bara partiets PGN eller deras användarnamn.</td></tr>
<tr><td>Träbräde med viktade pjäser</td><td>Den som spelar på ett plastset</td><td>Den största presenten på listan. Kungshöjd runt 95 mm är turneringsstandard.</td></tr>
</tbody></table></div>
<h2>Så gör du en tavla utan att avslöja presenten</h2>
<ol>
  <li>Ta reda på deras användarnamn på Chess.com eller Lichess. Det står ofta i deras profil på sociala medier, eller så vet en schackkompis.</li>
  <li>Öppna deras profil och titta bland partierna. Många schacksajter visar spelarens bästa vinst på statistiksidan. Leta annars efter en vinst mot en högt rankad motståndare eller ett parti som slutar med matt.</li>
  <li>Kopiera partiets PGN och klistra in den i byggaren. [[g-chesscom|Guiden för Chess.com]] och [[g-lichess|guiden för Lichess]] visar hur.</li>
  <li>Skriv en egen underrad, till exempel datumet eller en hälsning.</li>
</ol>
{{cta|Gör en tavla av deras bästa parti|Bygg din tavla}}
<p>Vet du inte vilket parti du ska välja? Ett [[games|känt parti]] av deras favoritspelare fungerar också, och [[moment-mate|en schackmatt]] är nästan alltid rätt.</p>
<h2>Fler presentguider</h2>`,
    `
<h2>Eight gifts</h2>
<div class="tblwrap"><table>
<thead><tr><th>Gift</th><th>Suits</th><th>Keep in mind</th></tr></thead>
<tbody>
<tr><td>Scorebook</td><td>Club and tournament players</td><td>A small gift that always gets used up.</td></tr>
<tr><td>Travel or magnetic set</td><td>Commuters and travellers</td><td>Choose one where the pieces stay put when the board folds.</td></tr>
<tr><td>A game collection or endgame book</td><td>Someone who wants to improve</td><td>Ask which opening or player they like. A book at the wrong level stays on the shelf.</td></tr>
<tr><td>Premium account on their chess site</td><td>Someone who mostly plays online</td><td>Find out which site they use first.</td></tr>
<tr><td>Chess clock</td><td>Someone who plays over the board with friends</td><td>A digital clock with increment is what clubs use today.</td></tr>
<tr><td>A lesson with a coach</td><td>Someone stuck at the same rating</td><td>A single lesson going through their own games gives more than you would think.</td></tr>
<tr><td>Framed print of their own game</td><td>Someone who has everything, or who just won something</td><td>{{from}}. All you need is the game's PGN or their username.</td></tr>
<tr><td>Wooden board with weighted pieces</td><td>Someone playing on a plastic set</td><td>The largest gift on the list. A king height of about 95 mm (3.75 in) is tournament standard.</td></tr>
</tbody></table></div>
<h2>How to make a print without spoiling the surprise</h2>
<ol>
  <li>Find out their username on Chess.com or Lichess. It is often in their social media profile, or a chess friend knows it.</li>
  <li>Open their profile and look through the games. Many chess sites show the player's best win on the stats page. Otherwise look for a win against a highly rated opponent or a game that ends in mate.</li>
  <li>Copy the game's PGN and paste it into the builder. [[g-chesscom|The Chess.com guide]] and [[g-lichess|the Lichess guide]] show how.</li>
  <li>Write your own subtitle, for example the date or a greeting.</li>
</ol>
{{cta|Make a print of their best game|Build your frame}}
<p>Not sure which game to choose? A [[games|famous game]] by their favourite player works too, and [[moment-mate|a checkmate]] is almost always right.</p>
<h2>More gift guides</h2>`),
    faq: P([
      ['Vad ger man en schackspelare som har allt?', 'Något som bara kan vara deras: en inramad tavla av ett parti de själva har spelat. Det går inte att ha en redan.'],
      ['Hur vet jag vilket parti jag ska välja?', 'Välj en vinst mot en starkare motståndare, ett parti som slutar med matt eller ett parti från en turnering de pratar om. Är du osäker fungerar ett känt parti av deras favoritspelare.'],
      ['Hur lång tid tar leveransen?', 'Räkna med 4 till 7 arbetsdagar inom Sverige. Beställ i god tid inför högtider.'],
    ], [
      ['What do you give a chess player who has everything?', 'Something that can only be theirs: a framed print of a game they played themselves. Nobody can already own one.'],
      ['How do I know which game to choose?', 'Pick a win against a stronger opponent, a game that ends in mate, or a game from a tournament they talk about. If unsure, a famous game by their favourite player works.'],
      ['How long does delivery take?', 'Allow 4 to 7 working days within Sweden. Order in good time before holidays.'],
    ]),
  },
  {
    id: 'gifts-xmas', type: 'article', parent: 'gifts', path: P('julklapp-till-schackspelare', 'chess-christmas-gifts'),
    nav: P('Julklapp till schackspelare', 'Chess Christmas gifts'),
    card: P('Vad som hinner fram, och vad som passar vem.', 'What arrives in time, and what suits whom.'),
    h1: P('Julklapp till schackspelare', 'Christmas gifts for chess players'),
    title: P('Julklapp till schackspelare | Chessframe', 'Christmas gifts for chess players | Chessframe'),
    desc: P('Julklappar till den som spelar schack, sorterade efter mottagare: barnet som just börjat, tonåringen på nätet, klubbspelaren och den som har allt.',
      'Christmas gifts for chess players, sorted by who they are for: the child who just started, the teenager online, the club player and the one who has everything.'),
    lead: P('En julklapp till en schackspelare behöver inte vara ännu ett bräde. Här är förslag efter mottagare, och vad du behöver tänka på för att hinna före julafton.',
      'A Christmas gift for a chess player does not have to be another board. Here are suggestions by recipient, and what to keep in mind to make it before Christmas Eve.'),
    body: P(`
<h2>Efter mottagare</h2>
<h3>Barnet som just börjat</h3>
<p>Ett eget bräde i rätt storlek och en bok med schackproblem för nybörjare. Har barnet vunnit sitt första turneringsparti eller satt sin första matt är en liten tavla av den ställningen något som blir kvar på väggen i många år.</p>
<h3>Tonåringen som spelar på nätet</h3>
<p>Ett premiumkonto på sajten de redan använder, eller en tavla av partiet där de slog sin högst rankade motståndare. Lägg till spelarnas rating på tavlan, det är halva poängen.</p>
<h3>Klubbspelaren</h3>
<p>Protokollblock, en digital klocka eller en partisamling av en spelare de beundrar. Vann de klubbmästerskapet i år är det partiet givet.</p>
<h3>Den som har allt</h3>
<p>En inramad tavla av ett eget parti, eller ett [[games|känt parti]] som betyder något för dem. [[game-fischer|Fischer mot Spasskij 1972]] för den som minns matchen, [[game-deepblue|Deep Blue mot Kasparov]] för den som jobbar med teknik.</p>
{{cta|Gör årets julklapp av deras bästa parti|Bygg din tavla}}
<h2>Hinner den fram?</h2>
<p>En tavla trycks och ramas in efter beställning. Räkna med 4 till 7 arbetsdagar inom Sverige, och längre i veckorna före jul när frakten är hårt belastad. Beställ senast i början av december för att vara säker.</p>
<p>Fler idéer i alla prisklasser finns i [[gifts|den stora presentguiden]].</p>`,
    `
<h2>By recipient</h2>
<h3>The child who just started</h3>
<p>A board of their own in the right size and a book of beginner puzzles. If the child has won a first tournament game or delivered a first checkmate, a small print of that position is something that stays on the wall for years.</p>
<h3>The teenager who plays online</h3>
<p>A premium account on the site they already use, or a print of the game where they beat their highest-rated opponent. Add the players' ratings to the print. That is half the point.</p>
<h3>The club player</h3>
<p>A scorebook, a digital clock or a game collection by a player they admire. If they won the club championship this year, that game is the obvious choice.</p>
<h3>The one who has everything</h3>
<p>A framed print of a game of their own, or a [[games|famous game]] that means something to them. [[game-fischer|Fischer against Spassky 1972]] for someone who remembers the match, [[game-deepblue|Deep Blue against Kasparov]] for someone who works in tech.</p>
{{cta|Make this year's gift from their best game|Build your frame}}
<h2>Will it arrive in time?</h2>
<p>A print is made and framed to order. Allow 4 to 7 working days within Sweden, and longer in the weeks before Christmas when carriers are stretched. Order by early December to be safe.</p>
<p>More ideas at every price are in [[gifts|the main gift guide]].</p>`),
  },
  {
    id: 'gifts-coach', type: 'article', parent: 'gifts', path: P('present-till-schacktranare', 'gift-for-chess-coach'),
    nav: P('Present till schacktränare', 'Gift for a chess coach'),
    card: P('Ett tack från eleverna eller laget.', 'A thank-you from the students or the team.'),
    h1: P('Present till schacktränaren', 'A gift for your chess coach'),
    title: P('Present till schacktränare och klubbledare | Chessframe', 'Gift for a chess coach or club organiser | Chessframe'),
    desc: P('Tacka tränaren eller klubbledaren med en tavla av lagets bästa parti, tränarens eget mästerverk eller elevens första turneringsvinst.',
      'Thank a coach or club organiser with a print of the team\'s best game, the coach\'s own masterpiece or a student\'s first tournament win.'),
    lead: P('En tränare har redan böckerna och brädena. Det som saknas är ofta ett minne av själva arbetet: partiet där eleven äntligen gjorde som de övat på.',
      'A coach already has the books and the boards. What is often missing is a memory of the work itself: the game where the student finally did what they practised.'),
    body: P(`
<h2>Tre partier att välja mellan</h2>
<ul>
  <li><b>Elevens genombrott.</b> Den första turneringsvinsten eller partiet där öppningen ni tränat på äntligen fungerade. Skriv tränarens namn i underraden.</li>
  <li><b>Lagets avgörande parti.</b> Partiet som säkrade seriesegern eller uppflyttningen, med hela lagets namn i underraden.</li>
  <li><b>Tränarens eget bästa parti.</b> Många tränare har ett parti de gärna berättar om. Finns det i en databas eller i en gammal klubbtidning går det att skriva in dragen för hand.</li>
</ul>
{{cta|Gör en tavla till tränaren|Bygg din tavla}}
<h2>Om ni är flera som ger</h2>
<p>En tavla i största storleken med ram i ek eller valnöt blir en gemensam present som syns i klubblokalen. Samla in partiet från den som spelade det, bygg tavlan tillsammans och låt alla godkänna rubriken innan ni beställer.</p>
<p>Ska flera tavlor delas ut på en avslutning eller som priser? Se [[club|klubb och turnering]].</p>`,
    `
<h2>Three games to choose from</h2>
<ul>
  <li><b>The student's breakthrough.</b> The first tournament win, or the game where the opening you practised finally worked. Put the coach's name in the subtitle.</li>
  <li><b>The team's deciding game.</b> The game that secured the league title or promotion, with the whole team's names in the subtitle.</li>
  <li><b>The coach's own best game.</b> Many coaches have a game they love to talk about. If it is in a database or an old club magazine, the moves can be typed in by hand.</li>
</ul>
{{cta|Make a print for your coach|Build your frame}}
<h2>If several of you are giving</h2>
<p>A print in the largest size with an oak or walnut frame makes a shared gift that shows in the club room. Get the game from whoever played it, build the print together and let everyone approve the title before ordering.</p>
<p>Handing out several prints at an end-of-season event or as prizes? See [[club|clubs and tournaments]].</p>`),
  },
  {
    id: 'club', type: 'article', path: P('klubb-och-turnering', 'clubs-and-tournaments'),
    nav: P('Klubb och turnering', 'Clubs and tournaments'),
    card: P('Vinnarens parti som pris, eller en vägg med klubbens historia.', 'The winner\'s game as a prize, or a wall of club history.'),
    h1: P('Tavlor för klubbar och turneringar', 'Prints for clubs and tournaments'),
    title: P('Schacktavlor som priser för klubbar och turneringar | Chessframe', 'Chess prints as prizes for clubs and tournaments | Chessframe'),
    desc: P('Ge turneringsvinnaren sitt bästa parti som inramad tavla, eller bygg en vägg med klubbens historia. Offert vid flera tavlor.',
      'Give the tournament winner their best game as a framed print, or build a wall of club history. Quotes for several prints.'),
    lead: P('En pokal säger att någon vann. En tavla visar hur. Ge vinnaren partiet som avgjorde turneringen, eller samla klubbens historia på väggen.',
      'A trophy says somebody won. A print shows how. Give the winner the game that decided the tournament, or gather the club\'s history on the wall.'),
    body: P(`
<h2>Tre sätt klubbar använder tavlorna</h2>
<h3>Vinnarens parti som pris</h3>
<p>Efter sista ronden väljer vinnaren, eller turneringsledaren, det parti som ska ramas in. Turneringens namn och år står i underraden. Tavlan skickas till klubben eller direkt hem till vinnaren.</p>
<h3>Klubbmästarväggen</h3>
<p>En tavla per år med klubbmästarens bästa parti. Samma ram och samma storlek varje år gör att väggen växer till en sammanhängande samling.</p>
<h3>Jubileum och avtackning</h3>
<p>Klubbens mest omtalade parti genom tiderna, eller ett parti av medlemmen som slutar efter trettio år i styrelsen.</p>
<h2>Så går det till</h2>
<ol>
  <li>Skicka partierna som PGN. De flesta turneringsprogram exporterar hela turneringen som en fil.</li>
  <li>Välj ram, storlek och bräde en gång, så får alla tavlor samma utseende.</li>
  <li>Ni får en förhandsvisning av varje tavla att godkänna innan något trycks.</li>
</ol>
<p>En enstaka tavla beställer ni enklast direkt i byggaren. Gäller det fler än fem, skriv till <b>{{email}}</b> med antal och önskat leveransdatum så får ni en offert.</p>
{{cta|Prova med ett parti från senaste turneringen|Bygg din tavla}}`,
    `
<h2>Three ways clubs use the prints</h2>
<h3>The winner's game as a prize</h3>
<p>After the last round the winner, or the tournament director, picks the game to frame. The tournament's name and year go in the subtitle. The print ships to the club or straight to the winner's home.</p>
<h3>The club champions wall</h3>
<p>One print per year with the club champion's best game. The same frame and size every year turns the wall into one growing collection.</p>
<h3>Anniversaries and farewells</h3>
<p>The most talked-about game in the club's history, or a game by the member stepping down after thirty years on the committee.</p>
<h2>How it works</h2>
<ol>
  <li>Send the games as PGN. Most tournament software exports the whole event as one file.</li>
  <li>Choose frame, size and board once, so every print looks the same.</li>
  <li>You get a preview of each print to approve before anything is printed.</li>
</ol>
<p>A single print is easiest to order straight from the builder. For more than five, write to <b>{{email}}</b> with the number and the delivery date you need, and you will get a quote.</p>
{{cta|Try it with a game from your last tournament|Build your frame}}`),
  },

  /* ---------- Kända partier (översikt) ---------- */
  {
    id: 'games', type: 'games', path: P('kanda-partier', 'famous-games'),
    nav: P('Kända partier', 'Famous games'),
    card: P('Nio klassiker, från Morphy 1858 till Kasparov 1999.', 'Nine classics, from Morphy 1858 to Kasparov 1999.'),
    h1: P('Kända schackpartier', 'Famous chess games'),
    title: P('Kända schackpartier som tavla | Chessframe', 'Famous chess games as framed prints | Chessframe'),
    desc: P('Nio av historiens mest kända schackpartier, med berättelsen bakom, alla drag och ställningen som gjorde dem odödliga. Alla går att beställa som tavla.',
      'Nine of the most famous chess games in history, with the story behind them, every move and the position that made them immortal. All can be ordered as prints.'),
    lead: P('Nio partier som schackspelare har spelat igenom i generationer. Varje sida berättar vad som hände, visar ögonblicket partiet är känt för och låter dig göra en tavla av det.',
      'Nine games that chess players have replayed for generations. Each page tells what happened, shows the moment the game is known for and lets you make a print of it.'),
    body: P('', ''),
  },

  /* ---------- Gratisverktyg ---------- */
  {
    id: 'tool-pgn', type: 'tool', path: P('verktyg/pgn-till-bild', 'tools/pgn-to-image'),
    nav: P('PGN till bild', 'PGN to image'),
    card: P('Gratis diagram av vilket drag som helst i ett parti.', 'A free diagram of any move in a game.'),
    h1: P('PGN till bild', 'PGN to image'),
    title: P('PGN till bild: gratis schackdiagram som PNG eller SVG | Chessframe', 'PGN to image: free chess diagram as PNG or SVG | Chessframe'),
    desc: P('Klistra in ett parti, välj drag och ladda ner ställningen som PNG eller SVG. Gratis, utan konto, och partiet lämnar aldrig din webbläsare.',
      'Paste a game, pick a move and download the position as PNG or SVG. Free, no account, and the game never leaves your browser.'),
    lead: P('Klistra in ett parti, välj drag och ladda ner diagrammet som PNG eller SVG. Gratis och utan konto.',
      'Paste a game, pick a move and download the diagram as PNG or SVG. Free, with no account.'),
    placeholder: P('1. e4 e5 2. Sf3 ... eller en FEN', '1. e4 e5 2. Nf3 ... or a FEN'),
    sample: '1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0',
    body: P(`
<h2>Så använder du verktyget</h2>
<ol>
  <li>Kopiera partiets PGN. [[g-chesscom|Chess.com]] och [[g-lichess|Lichess]] har den under Dela.</li>
  <li>Klistra in och välj Visa diagram. Diagrammet visar slutställningen.</li>
  <li>Dra i reglaget för att välja ett annat drag. Senaste draget markeras på brädet.</li>
  <li>Välj bräde och pjäser och ladda ner bilden.</li>
</ol>
<h2>PNG eller SVG?</h2>
<p>PNG fungerar överallt: i sociala medier, dokument och chattar. Bilden är cirka 1 700 pixlar bred. SVG är vektorgrafik som går att förstora hur mycket som helst utan att bli suddig, och passar tryck och webbsidor.</p>
<p>Vill du ha ställningen på väggen i stället för på skärmen? Knappen Gör en inramad tavla av den tar med partiet till byggaren.</p>`,
    `
<h2>How to use the tool</h2>
<ol>
  <li>Copy the game's PGN. [[g-chesscom|Chess.com]] and [[g-lichess|Lichess]] have it under Share.</li>
  <li>Paste it and choose Show diagram. The diagram shows the final position.</li>
  <li>Drag the slider to pick another move. The last move is highlighted on the board.</li>
  <li>Choose board and pieces and download the image.</li>
</ol>
<h2>PNG or SVG?</h2>
<p>PNG works everywhere: social media, documents and chats. The image is about 1,700 pixels wide. SVG is vector graphics that can be enlarged without ever going blurry, and suits print and web pages.</p>
<p>Want the position on the wall instead of on the screen? The button Make a framed print of it takes the game to the builder.</p>`),
    faq: P([
      ['Sparas mitt parti någonstans?', 'Nej. Diagrammet ritas i din webbläsare och partiet skickas inte till någon server.'],
      ['Får jag använda bilden på min blogg eller i klubbtidningen?', 'Ja. Tänk på att pjäsdesignerna har egna licenser, och att några av dem kräver att upphovspersonen anges. De står i sidfoten.'],
      ['Fungerar PGN med kommentarer och klocktider?', 'Ja. Kommentarer, varianter och klocktider ignoreras och bara huvuddragen används. Innehåller filen flera partier används det första.'],
    ], [
      ['Is my game stored anywhere?', 'No. The diagram is drawn in your browser and the game is not sent to any server.'],
      ['Can I use the image on my blog or in a club newsletter?', 'Yes. Note that the piece designs have their own licences, and some require credit to the author. They are listed in the footer.'],
      ['Does PGN with comments and clock times work?', 'Yes. Comments, variations and clock times are ignored and only the main moves are used. If the file holds several games, the first one is used.'],
    ]),
  },
  {
    id: 'tool-fen', type: 'tool', path: P('verktyg/fen-till-bild', 'tools/fen-to-image'),
    nav: P('FEN till bild', 'FEN to image'),
    card: P('En FEN-sträng in, ett diagram ut.', 'A FEN string in, a diagram out.'),
    h1: P('FEN till bild', 'FEN to image'),
    title: P('FEN till bild: gratis schackdiagram av en ställning | Chessframe', 'FEN to image: free chess diagram from a position | Chessframe'),
    desc: P('Klistra in en FEN-sträng och ladda ner ställningen som PNG eller SVG. Gratis, utan konto, med valbara bräden och pjäser.',
      'Paste a FEN string and download the position as PNG or SVG. Free, no account, with a choice of boards and pieces.'),
    lead: P('Klistra in en FEN-sträng och få ställningen som diagram att ladda ner. Gratis och utan konto.',
      'Paste a FEN string and get the position as a diagram to download. Free, with no account.'),
    placeholder: P('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3'),
    sample: '1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17',
    body: P(`
<h2>Så använder du verktyget</h2>
<ol>
  <li>Kopiera ställningens FEN. Analysbrädet på de flesta schacksajter visar den, och schackprogram har den under Kopiera ställning.</li>
  <li>Klistra in och välj Visa diagram.</li>
  <li>Välj bräde, pjäser och om svart ska stå längst ner.</li>
  <li>Ladda ner som PNG eller SVG.</li>
</ol>
<p>Det räcker med den första delen av FEN-strängen, den som beskriver var pjäserna står. Fälten för vems drag det är, rockadrätt och dragnummer behövs inte för att rita diagrammet. [[g-fen|Vad är FEN?]] går igenom formatet fält för fält.</p>
<p>Har du ett helt parti i stället för en ställning? Använd [[tool-pgn|PGN till bild]], eller klistra in partiet här. Verktyget känner av vilket det är.</p>`,
    `
<h2>How to use the tool</h2>
<ol>
  <li>Copy the position's FEN. The analysis board on most chess sites shows it, and chess programs have it under Copy position.</li>
  <li>Paste it and choose Show diagram.</li>
  <li>Choose board, pieces and whether Black should be at the bottom.</li>
  <li>Download as PNG or SVG.</li>
</ol>
<p>The first part of the FEN string, the one describing where the pieces stand, is enough. The fields for side to move, castling rights and move numbers are not needed to draw the diagram. [[g-fen|What is FEN?]] goes through the format field by field.</p>
<p>Got a whole game instead of a position? Use [[tool-pgn|PGN to image]], or paste the game here. The tool works out which it is.</p>`),
    faq: P([
      ['Måste FEN-strängen vara komplett?', 'Nej. Ställningsfältet med de åtta raderna räcker. Resten av strängen ignoreras.'],
      ['Kontrolleras att ställningen är laglig?', 'Nej. Verktyget ritar det som står i strängen, även ställningar som inte kan uppstå i ett parti. Det är användbart för problem och övningar.'],
      ['Sparas ställningen någonstans?', 'Nej. Allt sker i din webbläsare.'],
    ], [
      ['Does the FEN have to be complete?', 'No. The placement field with the eight rows is enough. The rest of the string is ignored.'],
      ['Is the position checked for legality?', 'No. The tool draws what the string says, including positions that cannot arise in a game. That is useful for problems and exercises.'],
      ['Is the position stored anywhere?', 'No. Everything happens in your browser.'],
    ]),
  },

  /* ---------- Jämförelse och om ---------- */
  {
    id: 'compare', type: 'article', path: P('jamfor', 'compare'), wide: true,
    nav: P('Jämför tjänster', 'Compare services'),
    h1: P('Tavla av ett schackparti: tjänsterna jämförda', 'Chess game prints: the services compared'),
    title: P('Tavla av schackparti: Chessframe och alternativen jämförda | Chessframe', 'Custom chess game prints compared: Chessframe and the alternatives | Chessframe'),
    desc: P('Fem tjänster som gör affisch eller tavla av ett eget schackparti, jämförda på motiv, inmatning, ram och pris. Uppgifterna är hämtade 28 december 2026.',
      'Five services that turn your own chess game into a poster or print, compared on artwork, input, framing and price. Details collected 28 December 2026.'),
    lead: P('Det finns flera tjänster som gör väggkonst av schackpartier, och de gör olika saker. Den viktigaste skillnaden är motivet: ett diagram av en ställning, eller abstrakt konst av hela partiet.',
      'Several services make wall art from chess games, and they do different things. The main difference is the artwork: a diagram of one position, or abstract art made from the whole game.'),
    body: P(`
<div class="tblwrap"><table>
<thead><tr><th>Tjänst</th><th>Motiv</th><th>Inmatning</th><th>Ram</th><th>Pris</th></tr></thead>
<tbody>
<tr><td><b>Chessframe</b></td><td>Klassiskt diagram av ett valt drag eller en egen ställning, med draglista</td><td>PGN, FEN eller dra pjäserna på plats</td><td>Ingår alltid</td><td>{{from}}</td></tr>
<tr><td><a href="https://www.foreverchessgames.com/" rel="noopener">Forever Chess Games</a></td><td>Abstrakta linjer, en per drag</td><td>Chess.com- eller Lichess-konto, PGN</td><td>Finns som val, liksom canvas och metall</td><td>Digital fil 9,99 USD. Tryckpriser visas vid beställning</td></tr>
<tr><td><a href="https://chessflow.art/custom-art" rel="noopener">ChessFlow</a></td><td>Algoritmiska målningar i fem stilar</td><td>Länk från Chess.com eller Lichess, PGN, FEN eller användarnamn</td><td>Finns som val, liksom canvas</td><td>Poster från 25 EUR, canvas från 45 EUR, frakt ingår</td></tr>
<tr><td><a href="https://posterpolytechnic.com/en/products/chess-poster-your-game" rel="noopener">Poster Polytechnic</a></td><td>Partiets förlopp i minimalistisk form</td><td>PGN som text eller fil</td><td>Säljs separat</td><td>79–349 PLN beroende på storlek och papper</td></tr>
<tr><td><a href="https://plottedart.com/" rel="noopener">Plotted</a></td><td>Abstrakt poster i valbar stil</td><td>PGN</td><td>Ingen, bilden laddas ner</td><td>Gratis</td></tr>
</tbody></table></div>
<p class="note">Uppgifterna om andra tjänster är hämtade från deras egna sidor den 28 december 2026 och kan ha ändrats. Kontrollera alltid pris och villkor hos respektive tjänst.</p>
<h2>Vilken ska du välja?</h2>
<ul>
  <li><b>Du vill att en schackspelare ska kunna läsa ställningen.</b> Välj ett diagram. Det är vad Chessframe gör: brädet, pjäserna och dragen, så som de står i en schackbok.</li>
  <li><b>Du vill ha konst där partiet anas men inte syns.</b> Forever Chess Games och ChessFlow gör abstrakta motiv av dragen. ChessFlow har flest stilar, Forever Chess Games har störst bibliotek av kända partier.</li>
  <li><b>Du vill bara ha en bild att skriva ut själv.</b> Plotted är gratis. Chessframes egna verktyg [[tool-pgn|PGN till bild]] och [[tool-fen|FEN till bild]] ger ett klassiskt diagram utan kostnad.</li>
  <li><b>Du har ingen PGN, bara ett minne av ställningen.</b> Chessframe låter dig [[moment-position|ställa upp pjäserna själv]].</li>
</ul>
{{cta|Se hur ditt parti blir som diagram|Bygg din tavla}}`,
    `
<div class="tblwrap"><table>
<thead><tr><th>Service</th><th>Artwork</th><th>Input</th><th>Frame</th><th>Price</th></tr></thead>
<tbody>
<tr><td><b>Chessframe</b></td><td>Classic diagram of a chosen move or your own position, with the move list</td><td>PGN, FEN or drag the pieces into place</td><td>Always included</td><td>{{from}}</td></tr>
<tr><td><a href="https://www.foreverchessgames.com/" rel="noopener">Forever Chess Games</a></td><td>Abstract lines, one per move</td><td>Chess.com or Lichess account, PGN</td><td>Optional, as are canvas and metal</td><td>Digital file 9.99 USD. Print prices shown when ordering</td></tr>
<tr><td><a href="https://chessflow.art/custom-art" rel="noopener">ChessFlow</a></td><td>Algorithmic paintings in five styles</td><td>Chess.com or Lichess link, PGN, FEN or username</td><td>Optional, as is canvas</td><td>Posters from 25 EUR, canvases from 45 EUR, delivery included</td></tr>
<tr><td><a href="https://posterpolytechnic.com/en/products/chess-poster-your-game" rel="noopener">Poster Polytechnic</a></td><td>The course of the game in minimalist form</td><td>PGN as text or file</td><td>Sold separately</td><td>79–349 PLN depending on size and paper</td></tr>
<tr><td><a href="https://plottedart.com/" rel="noopener">Plotted</a></td><td>Abstract poster in a choice of styles</td><td>PGN</td><td>None, the image is downloaded</td><td>Free</td></tr>
</tbody></table></div>
<p class="note">Details about other services were taken from their own pages on 28 December 2026 and may have changed. Always check price and terms with each service.</p>
<h2>Which one should you choose?</h2>
<ul>
  <li><b>You want a chess player to be able to read the position.</b> Choose a diagram. That is what Chessframe does: the board, the pieces and the moves, as they appear in a chess book.</li>
  <li><b>You want art where the game is hinted at but not shown.</b> Forever Chess Games and ChessFlow make abstract artwork from the moves. ChessFlow has the most styles, Forever Chess Games the largest library of famous games.</li>
  <li><b>You only want an image to print yourself.</b> Plotted is free. Chessframe's own tools [[tool-pgn|PGN to image]] and [[tool-fen|FEN to image]] give a classic diagram at no cost.</li>
  <li><b>You have no PGN, only a memory of the position.</b> Chessframe lets you [[moment-position|set up the pieces yourself]].</li>
</ul>
{{cta|See your game as a diagram|Build your frame}}`),
  },
  {
    id: 'thanks', type: 'article', hidden: true, path: P('tack', 'thank-you'),
    nav: P('Tack', 'Thank you'), h1: P('Tack för din beställning', 'Thank you for your order'),
    title: P('Tack för din beställning', 'Thank you for your order'),
    desc: P('Din beställning är betald och på väg till tryck.', 'Your order is paid and on its way to print.'),
    lead: P('Betalningen är klar och din tavla går nu till tryck.', 'Your payment went through and your frame is now going to print.'),
    body: P(`
<h2>Vad som händer nu</h2>
<ul>
  <li><b>Kvitto.</b> Du får ett kvitto till e-postadressen du angav i kassan.</li>
  <li><b>Tryck och inramning.</b> Tavlan trycks efter beställning och ramas in innan den skickas.</li>
  <li><b>Leverans.</b> Paketet skickas till adressen du angav. Hör av dig om något i adressen blev fel.</li>
</ul>
<p>Frågor om beställningen: skriv till <b>{{email}}</b> och ange e-postadressen du betalade med.</p>`,
    `
<h2>What happens now</h2>
<ul>
  <li><b>Receipt.</b> You will get a receipt at the email address you gave at checkout.</li>
  <li><b>Printing and framing.</b> Your frame is printed to order and framed before it ships.</li>
  <li><b>Delivery.</b> The parcel goes to the address you gave. Contact us if anything in the address is wrong.</li>
</ul>
<p>Questions about your order: write to <b>{{email}}</b> and include the email address you paid with.</p>`),
  },
  {
    id: 'about', type: 'article', path: P('om', 'about'),
    nav: P('Om Chessframe', 'About Chessframe'),
    h1: P('Om Chessframe', 'About Chessframe'),
    title: P('Om Chessframe', 'About Chessframe'),
    desc: P('Chessframe gör inramade tavlor av schackpartier. Klistra in PGN eller FEN, välj ögonblick och få tavlan hemskickad.',
      'Chessframe makes framed prints of chess games. Paste a PGN or FEN, pick the moment and get the frame delivered.'),
    lead: P('Chessframe gör inramade tavlor av schackpartier: klistra in PGN eller FEN, välj ögonblick och få tavlan hemskickad.',
      'Chessframe makes framed prints of chess games: paste a PGN or FEN, pick the moment and get the frame delivered.'),
    body: P(`
<h2>Varför</h2>
<p>De flesta schackpartier spelas i dag på nätet och försvinner ner i en partilista. Men alla som spelar har ett parti de minns: en snygg matt, en vinst mot en mycket starkare spelare, det första turneringspartiet. Chessframe finns för att det partiet ska kunna hänga på en vägg i stället för att ligga i ett arkiv.</p>
<h2>Vad som gör Chessframe annorlunda</h2>
<ul>
  <li><b>Ett diagram, inte abstrakt konst.</b> Tavlan visar brädet, pjäserna och dragen så som de står i en schackbok. En schackspelare kan läsa den.</li>
  <li><b>Du väljer ögonblicket.</b> Vilket drag som helst i partiet, eller en ställning du ställer upp själv.</li>
  <li><b>Ramen ingår.</b> Tavlan kommer monterad och klar att hänga.</li>
</ul>
<h2>Så görs tavlorna</h2>
<p>Varje tavla trycks efter beställning i den storlek, med den ram, det bräde och de pjäser du valt. Förhandsvisningen i byggaren är samma bild som går till tryck.</p>
<h2>Öppen källkod vi bygger på</h2>
<p>Partierna läses med biblioteket chess.js av Jeff Hlywa. Pjäsdesignerna kommer ur Lichess öppna samling, och upphovspersonerna står i sidfoten på varje sida.</p>
<h2>Kontakt</h2>
<p>Frågor om en beställning, en offert till en klubb eller ett parti som inte går att läsa in: skriv till <b>{{email}}</b>.</p>
<p>Se även [[compare|hur Chessframe skiljer sig från andra tjänster]].</p>`,
    `
<h2>Why</h2>
<p>Most chess games today are played online and vanish into a game list. But everyone who plays has one game they remember: a neat mate, a win against a much stronger player, the first tournament game. Chessframe exists so that game can hang on a wall instead of sitting in an archive.</p>
<h2>What makes Chessframe different</h2>
<ul>
  <li><b>A diagram, not abstract art.</b> The print shows the board, the pieces and the moves as they appear in a chess book. A chess player can read it.</li>
  <li><b>You choose the moment.</b> Any move in the game, or a position you set up yourself.</li>
  <li><b>The frame is included.</b> The print arrives mounted and ready to hang.</li>
</ul>
<h2>How the prints are made</h2>
<p>Each print is made to order in the size, frame, board and pieces you chose. The preview in the builder is the same image that goes to print.</p>
<h2>Open source we build on</h2>
<p>Games are read with the chess.js library by Jeff Hlywa. The piece designs come from the open Lichess collection, and their authors are credited in the footer of every page.</p>
<h2>Contact</h2>
<p>Questions about an order, a quote for a club, or a game that will not load: write to <b>{{email}}</b>.</p>
<p>See also [[compare|how Chessframe differs from other services]].</p>`),
  },
];
