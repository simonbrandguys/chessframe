# Chessframe

Inramade tavlor av schackpartier. Det här repot innehåller hela sajten som
statisk HTML på svenska och engelska: startsidan med byggaren, sidor per
sökavsikt, kända partier, gratisverktyg och guider.

## Språk

Hela sajten finns på svenska och engelska. Startsidan med byggaren och kassan
finns dessutom på tyska, norska och danska (`/de/`, `/no/`, `/da/`); därifrån
leder sidfotens länkar till de engelska sidorna. Byggarens texter ligger i
`public/assets/i18n.js` (sv, en) och `public/assets/i18n-more.js` (de, no, da).
Översättningarna till tyska, norska och danska är inte granskade av någon med
språket som modersmål.

## Kom igång

Kräver Node 18 eller senare. Inga beroenden behöver installeras.

```
node build.mjs        # bygger sajten till dist/
npm run serve         # bygger och startar en lokal server
```

`dist/` är färdig att lägga upp på vilken statisk webbhost som helst.
Mappen checkas inte in.

## Förhandsversion

Varje ändring på `main` byggs och läggs upp på GitHub Pages av
`.github/workflows/preview.yml`:
https://simonbrandguys.github.io/chessframe/

Förhandsversionen är dold för sökmotorer. Pages måste vara påslaget en gång
under Settings → Pages → Source: GitHub Actions.

## Struktur

| Sökväg | Innehåll |
| --- | --- |
| `build.mjs` | Byggskriptet: mallar, länkar, hreflang, sitemap, strukturerad data, statiska diagram |
| `src/site.mjs` | Domän, kontaktadress, meny och korta gränssnittstexter |
| `src/pages.mjs` | Ögonblickssidor, presentsidor, klubbsida, verktygssidor, jämförelse, om |
| `src/guides.mjs` | Guiderna |
| `src/games.json` | Dragen i de kända partierna |
| `src/games-text.mjs` | Texterna till de kända partierna och vilket drag tavlan visar |
| `src/home.html` | Startsidans innehåll och byggarens HTML |
| `src/fonts.css`, `src/base.css`, `src/site.css` | Stilmallar, slås ihop till `assets/site.css` |
| `public/assets/fonts/` | Typsnitten Inter, Inter Tight och Newsreader (SIL Open Font License), så att inget laddas från Google |
| `public/assets/board.js` | Delad brädlogik: FEN, PGN, diagram och tryck som SVG |
| `public/assets/builder.js` | Byggaren på startsidan |
| `public/assets/tool.js` | Gratisverktyget PGN/FEN till bild |
| `public/assets/i18n.js` | Byggarens texter på båda språken |
| `public/assets/room.jpg` | Rummet i väggvyn: en 3D-rendering (Blender) rakt framifrån, där 200 cm vägg fyller bildens bredd |
| `public/assets/pieces.webp` | Springaren och löparen vid rubriken: en 3D-rendering. Springarens profil kommer från pjäsuppsättningen Chessnut (Apache 2.0) |
| `tools/render-pieces.py` | Skriptet som renderar pjäserna, med profilen i `tools/knight.json` |
| `tools/render-room.py` | Skriptet som renderar rummet: `pip install bpy` och `python3 tools/render-room.py -- room.png 1.0 64` |
| `public/assets/pieces/` | Pjäsdesigner, se `NOTICE.md` där |

Sidor skrivs på båda språken i samma fil. `[[id|text]]` blir en länk till
sidan med det id:t på rätt språk, och `{{cta|rubrik|knapp|parametrar}}` blir
en ruta som leder till byggaren. Byggaren tar emot `?game=<id>&ply=<n>` och
`?fen=<ställning>` i adressen.

### Lägga till ett känt parti

1. Lägg till partiet i `src/games.json` med ett eget `id`.
2. Lägg till text och `ply` under samma id i `src/games-text.mjs`.
3. Kör `node build.mjs`. Bygget avbryts om något drag är ogiltigt.

## Före lansering

Det här är platshållare eller antaganden och måste ses över innan sajten
läggs upp publikt:

- [ ] **Domän och kontaktadress** i `src/site.mjs` (`chessframe.example`).
- [ ] **Kassan samlar intresse, inte betalningar.** Den visar en
      sammanfattning, frågar efter namn och e-post och säger sedan att
      beställningar öppnar snart. Namn, e-post och design skickas som JSON
      till `leadEndpoint` i `src/site.mjs` (eller miljövariabeln
      `LEAD_ENDPOINT`). Så länge den är tom körs kassan i testläge och inget
      skickas någonstans.
- [ ] **Personuppgifter:** när `leadEndpoint` är satt samlar sajten in namn
      och e-post. Då behövs en integritetspolicy och en tydlig avsändare.
- [ ] **Priser, material, leveranstid och offertvillkor** är exempel. De står
      i `src/site.mjs` (`from`), `public/assets/builder.js` (`SIZES`,
      `FRAMES`), `public/assets/i18n.js` och i texterna i `src/`.
- [ ] **Det magnetiska träbrädet** är en produktidé utan tillverkare. Mått,
      träslag, pris och allt på sidan `magnetiskt-vaggschack` är antaganden.
- [ ] **Product- och Offer-data** saknas medvetet i den strukturerade datan
      tills priserna är riktiga.
- [ ] **Pjäslicenserna**, se `public/assets/pieces/NOTICE.md`.
- [ ] **Kända partier:** alla drag är kontrollerade som lagliga, men bara tre
      partier (Kasparov–Topalov, Fischer–Spasskij, Rotlewi–Rubinstein) är
      avstämda mot källor. Stäm av de övriga sex mot en partidatabas.
- [ ] **Jämförelsesidan** bygger på konkurrenternas sidor den 28 december
      2026. Kontrollera uppgifterna igen.
- [ ] **Guiderna för Chess.com och Lichess** beskriver menyerna i ord och
      saknar skärmbilder. Kontrollera stegen mot dagens gränssnitt.
- [ ] **Namnet Chessframe** är inte kontrollerat som varumärke eller domän.
- [ ] **Riktiga foton** av inramade tavlor saknas. Väggvyn är en 3D-rendering
      av ett rum med produkten pålagd i webbläsaren, inte ett foto.
- [ ] **Tillvalet schackpjäser i trä** (595 kr) är ett antagande, liksom att
      brädet levereras med bara magnetpjäserna i ställningen.
