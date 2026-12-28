// Texter till sidorna om kända partier. Dragen själva ligger i src/games.json.
// ply = vilket halvdrag tavlan på sidan visar (antal halvdrag = slutställningen).
const P = (sv, en) => ({ sv, en });

export const GAME_TEXT = {
  opera: {
    slug: P('operapartiet', 'opera-game'), ply: 33,
    lead: P('Sjutton drag, ett damoffer och en matt som schacktränare har visat för nybörjare i över 150 år.',
      'Seventeen moves, a queen sacrifice and a mate that chess teachers have shown beginners for over 150 years.'),
    story: P(`<p>Hösten 1858 var den 21-årige amerikanen Paul Morphy i Paris och ansågs redan vara världens starkaste spelare. Under en föreställning på operan blev han utmanad i en loge av två adelsmän som spelade tillsammans mot honom: hertig Karl av Braunschweig och greve Isouard.</p>
<p>Morphy utvecklar en pjäs i varje drag medan motståndarna flyttar samma pjäser flera gånger. Efter tolv drag står nästan alla hans pjäser i spel. Sedan offrar han en springare, ett torn och till sist damen.</p>`,
    `<p>In the autumn of 1858 the 21-year-old American Paul Morphy was in Paris and already considered the strongest player in the world. During a performance at the opera he was challenged in a box by two noblemen playing together against him: Duke Karl of Brunswick and Count Isouard.</p>
<p>Morphy develops a piece with every move while his opponents move the same pieces several times. After twelve moves nearly all his pieces are in play. Then he sacrifices a knight, a rook and finally the queen.</p>`),
    key: P('16. Db8+ tvingar svart att slå damen med springaren, och 17. Td8 är matt. Vit har bara ett torn och en löpare kvar, och det räcker.',
      '16. Qb8+ forces Black to take the queen with the knight, and 17. Rd8 is mate. White has only a rook and a bishop left, and that is enough.'),
  },
  immortal: {
    slug: P('ododliga-partiet', 'immortal-game'), ply: 45,
    lead: P('Anderssen offrar en löpare, båda tornen och damen, och sätter matt med de tre lätta pjäser han har kvar.',
      'Anderssen sacrifices a bishop, both rooks and the queen, and mates with the three minor pieces he has left.'),
    story: P(`<p>Partiet spelades i London den 21 juni 1851 som ett fritt parti vid sidan av den första internationella schackturneringen, som Adolf Anderssen vann. Motståndaren Lionel Kieseritzky var en av Paris starkaste spelare.</p>
<p>Öppningen är kungsgambit, tidens mest romantiska spelsätt. Anderssen låter svart slå båda hans torn för att vinna tid åt angreppet. Namnet Odödliga partiet kom några år senare från schackskribenten Ernst Falkbeer.</p>`,
    `<p>The game was played in London on 21 June 1851 as a casual game alongside the first international chess tournament, which Adolf Anderssen won. His opponent Lionel Kieseritzky was one of the strongest players in Paris.</p>
<p>The opening is the King's Gambit, the most romantic way to play at the time. Anderssen lets Black capture both his rooks to gain time for the attack. The name the Immortal Game came a few years later from the chess writer Ernst Falkbeer.</p>`),
    key: P('22. Df6+ ger bort damen, och efter 22… Sxf6 är 23. Le7 matt. Svart har nästan alla sina pjäser kvar. Vit sätter matt med två springare och en löpare.',
      '22. Qf6+ gives away the queen, and after 22… Nxf6, 23. Be7 is mate. Black still has nearly all his pieces. White mates with two knights and a bishop.'),
  },
  evergreen: {
    slug: P('evergreenpartiet', 'evergreen-game'), ply: 47,
    lead: P('Anderssens andra mästerverk: ett tyst tornförflyttning, ett damoffer och två löpare som sätter matt.',
      'Anderssen\'s second masterpiece: a quiet rook move, a queen sacrifice and two bishops delivering mate.'),
    story: P(`<p>Året efter Odödliga partiet spelade Adolf Anderssen ett fritt parti i Berlin mot Jean Dufresne. Öppningen är Evansgambit, där vit offrar en bonde för snabb utveckling.</p>
<p>Svart hotar själv matt i partiets slutskede, och Anderssen måste hitta en forcerad vinst. Den första världsmästaren Wilhelm Steinitz kallade senare partiet för det vintergröna i Anderssens lagerkrans, och det är därifrån namnet kommer.</p>`,
    `<p>The year after the Immortal Game, Adolf Anderssen played a casual game in Berlin against Jean Dufresne. The opening is the Evans Gambit, where White gives up a pawn for fast development.</p>
<p>Black is threatening mate himself late in the game, and Anderssen has to find a forced win. The first world champion Wilhelm Steinitz later called the game the evergreen in Anderssen's laurel wreath, which is where the name comes from.</p>`),
    key: P('Efter det lugna 19. Tad1 följer 20. Txe7+, damoffret 21. Dxd7+ och en dubbelschack. 24. Lxe7 är matt, med två löpare mot en kung som aldrig hann rockera.',
      'After the quiet 19. Rad1 come 20. Rxe7+, the queen sacrifice 21. Qxd7+ and a double check. 24. Bxe7 is mate, two bishops against a king that never got to castle.'),
  },
  century: {
    slug: P('arhundradets-parti', 'game-of-the-century'), ply: 34,
    lead: P('Bobby Fischer är tretton år och lämnar damen i slag mot en av USA:s bästa spelare.',
      'Bobby Fischer is thirteen years old and leaves his queen to be taken against one of the best players in the United States.'),
    story: P(`<p>Den 17 oktober 1956 möttes Donald Byrne och den trettonårige Bobby Fischer i Rosenwaldturneringen i New York. Byrne var en etablerad mästare. Fischer var ännu okänd utanför USA.</p>
<p>Redan i elfte draget ställer Fischer en springare i slag på a4, ett drag som bara fungerar tack vare en lång räcka taktiska poänger. Sex drag senare kommer draget som gav partiet dess namn, myntat av Hans Kmoch i tidskriften Chess Review.</p>`,
    `<p>On 17 October 1956 Donald Byrne and the thirteen-year-old Bobby Fischer met in the Rosenwald tournament in New York. Byrne was an established master. Fischer was still unknown outside the United States.</p>
<p>As early as move eleven Fischer puts a knight en prise on a4, a move that only works thanks to a long chain of tactical points. Six moves later comes the move that gave the game its name, coined by Hans Kmoch in the magazine Chess Review.</p>`),
    key: P('17… Le6 låter vit slå damen. I gengäld får svart en serie avdragsschackar som vinner ett torn, två löpare och en bonde, och partiet slutar med matt i drag 41.',
      '17… Be6 lets White take the queen. In return Black gets a series of discovered checks that win a rook, two bishops and a pawn, and the game ends in mate on move 41.'),
  },
  kasparov: {
    slug: P('kasparov-topalov-1999', 'kasparov-topalov-1999'), ply: 47,
    lead: P('Ett tornoffer driver den svarta kungen tvärs över hela brädet. Ofta kallat Kasparovs bästa parti.',
      'A rook sacrifice drives the black king all the way across the board. Often called Kasparov\'s best game.'),
    story: P(`<p>Partiet spelades i fjärde ronden av Hoogovensturneringen i Wijk aan Zee den 20 januari 1999. Garri Kasparov var världsetta, Veselin Topalov en av de unga utmanarna.</p>
<p>Efter tornoffret i drag 24 vandrar den svarta kungen från b8 via a4 och c3 ända ner till e1, jagad av vits dam, torn och löpare. Kasparov hade inte räknat ut allt till slutet när han offrade, men såg konturerna av ett angrepp.</p>`,
    `<p>The game was played in round four of the Hoogovens tournament in Wijk aan Zee on 20 January 1999. Garry Kasparov was world number one, Veselin Topalov one of the young challengers.</p>
<p>After the rook sacrifice on move 24, the black king walks from b8 via a4 and c3 all the way down to e1, hunted by White's queen, rook and bishop. Kasparov had not calculated everything to the end when he sacrificed, but saw the outline of an attack.</p>`),
    key: P('24. Txd4 offrar ett helt torn på en garderad ruta. Topalov slår, och kungsjakten börjar. Efter 44. Da7 ger svart upp.',
      '24. Rxd4 gives up a whole rook on a defended square. Topalov takes, and the king hunt begins. After 44. Qa7 Black resigns.'),
  },
  deepblue: {
    slug: P('deep-blue-kasparov-1997', 'deep-blue-kasparov-1997'), ply: 15,
    lead: P('Partiet där en regerande världsmästare för första gången förlorade en match mot en dator.',
      'The game in which a reigning world champion lost a match to a computer for the first time.'),
    story: P(`<p>Den 11 maj 1997 spelades det sjätte och sista partiet i returmatchen mellan Garri Kasparov och IBM:s schackdator Deep Blue i New York. Ställningen i matchen var 2½–2½.</p>
<p>Kasparov valde Caro-Kann och spelade ett drag som tillåter ett känt springaroffer på e6. Deep Blue offrade, och svarts kung blev fast i centrum. Efter bara nitton drag gav Kasparov upp. Deep Blue vann matchen med 3½–2½.</p>`,
    `<p>On 11 May 1997 the sixth and final game of the rematch between Garry Kasparov and IBM's chess computer Deep Blue was played in New York. The match score was 2½–2½.</p>
<p>Kasparov chose the Caro-Kann and played a move that allows a known knight sacrifice on e6. Deep Blue sacrificed, and Black's king was stuck in the centre. After only nineteen moves Kasparov resigned. Deep Blue won the match 3½–2½.</p>`),
    key: P('8. Sxe6 offrar springaren för en bonde. Svart kan inte rockera och kommer aldrig loss. Det är ställningen som brukar få stå för ögonblicket då maskinerna gick om.',
      '8. Nxe6 gives up the knight for a pawn. Black cannot castle and never gets free. This is the position usually taken to stand for the moment the machines overtook us.'),
  },
  fischer: {
    slug: P('fischer-spasskij-1972-parti-6', 'fischer-spassky-1972-game-6'), ply: 81,
    lead: P('Fischer byter öppning, spelar ett felfritt parti och får applåder av sin motståndare.',
      'Fischer changes his opening, plays a flawless game and is applauded by his opponent.'),
    story: P(`<p>Det sjätte partiet i VM-matchen i Reykjavik spelades den 23 juli 1972. Bobby Fischer, som nästan alltid öppnade med kungsbonden, spelade 1. c4 och gick över i avböjd damgambit, en öppning han i stort sett aldrig spelat som vit.</p>
<p>Boris Spasskij kom aldrig in i partiet. När han gav upp reste han sig och applåderade tillsammans med publiken. Med vinsten tog Fischer ledningen i matchen för första gången.</p>`,
    `<p>Game six of the World Championship match in Reykjavik was played on 23 July 1972. Bobby Fischer, who nearly always opened with the king's pawn, played 1. c4 and transposed into the Queen's Gambit Declined, an opening he had hardly ever played as White.</p>
<p>Boris Spassky never got into the game. When he resigned he stood up and applauded along with the audience. With the win Fischer took the lead in the match for the first time.</p>`),
    key: P('I slutställningen efter 41. Df4 står vits dam, torn och löpare riktade mot den svarta kungen, och bonden på e6 delar svarts ställning i två halvor.',
      'In the final position after 41. Qf4, White\'s queen, rook and bishop all point at the black king, and the pawn on e6 cuts Black\'s position in two.'),
  },
  marshall: {
    slug: P('guldmyntspartiet', 'gold-coins-game'), ply: 46,
    lead: P('Marshall ställer damen på en ruta där den kan slås på tre sätt. Inget av dem fungerar.',
      'Marshall puts his queen on a square where it can be captured three ways. None of them works.'),
    story: P(`<p>Frank Marshall, USA:s mästare, mötte ryssen Stepan Levitskij i Breslau 1912. Efter en lugn fransk öppning får svart ett angrepp på kungsflygeln.</p>
<p>Partiets sista drag hör till de mest överraskande som spelats. Enligt legenden blev åskådarna så förtjusta att de kastade guldmynt på brädet. Om det verkligen hände är omtvistat, men namnet har levt kvar.</p>`,
    `<p>Frank Marshall, the United States champion, met the Russian Stepan Levitsky in Breslau in 1912. After a quiet French Defence, Black gets an attack on the kingside.</p>
<p>The last move of the game is among the most surprising ever played. According to legend the spectators were so delighted that they showered the board with gold coins. Whether that really happened is disputed, but the name has stuck.</p>`),
    key: P('23… Dg3 ställer damen i slag för två bönder och vits egen dam. Slår vit med någon av bönderna blir det matt, och efter damslaget vinner svart en pjäs. Levitskij gav upp.',
      '23… Qg3 puts the queen en prise to two pawns and White\'s own queen. If White takes with either pawn it is mate, and after the queen capture Black wins a piece. Levitsky resigned.'),
  },
  rubinstein: {
    slug: P('rubinsteins-ododliga', 'rubinsteins-immortal'), ply: 50,
    lead: P('Rubinstein offrar damen och ett torn på två drag, och vit kan inte hindra matten.',
      'Rubinstein sacrifices his queen and a rook in two moves, and White cannot stop the mate.'),
    story: P(`<p>Partiet spelades i Łódź den 26 december 1907 mellan Gersz Rotlewi och Akiba Rubinstein, två av Polens starkaste spelare. Öppningen är symmetrisk och ser fredlig ut.</p>
<p>Vit förlorar några tempon i öppningen, och svarts pjäser hinner först till kungsflygeln. Det som följer är en kombination där nästan alla svarta pjäser står i slag samtidigt. Hans Kmoch gav partiet namnet Rubinsteins odödliga.</p>`,
    `<p>The game was played in Łódź on 26 December 1907 between Gersz Rotlewi and Akiba Rubinstein, two of Poland's strongest players. The opening is symmetrical and looks peaceful.</p>
<p>White loses a few tempi in the opening, and Black's pieces reach the kingside first. What follows is a combination in which nearly every black piece is en prise at once. Hans Kmoch named the game Rubinstein's Immortal.</p>`),
    key: P('22… Txc3 lämnar damen i slag, 23… Td2 offrar ett torn till, och efter 25… Th3 hotar matt på h2 som inte går att parera.',
      '22… Rxc3 leaves the queen en prise, 23… Rd2 offers another rook, and after 25… Rh3 the threat of mate on h2 cannot be met.'),
  },
};
