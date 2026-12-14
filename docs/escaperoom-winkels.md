# Het Geheim van de Albertsmaheert in de winkels

De teksten en plaatjes om de escaperoom in **Google Play**, de **Chrome Web Store**, de **Snap Store** en op **YouTube**
te zetten, klaar om te kopiëren. Naar het voorbeeld van [Timmy](https://github.com/w3nl/timmy/blob/main/docs/store-listings.md).
Het spel is alleen in het Nederlands, dus de winkelteksten ook (standaardtaal **Nederlands – nl-NL**).

Hoe je een app in een winkel zet (sleutels, bouwen, uploaden) staat per winkel apart:
[Android en Google Play](escaperoom-android.md), [Chrome Web Store](escaperoom-chrome-web-store.md),
[Linux en de Snap Store](escaperoom-linux.md).

## De teksten

### Naam

Google Play staat **hoogstens 30 tekens** toe; *Het Geheim van de Albertsmaheert* heeft er 32. Daarom in Google Play:

```text
Albertsmaheert – Escaperoom
```

(27 tekens.) Het woord *Escaperoom* staat erin omdat mensen daarop zoeken; de naam van de B&B vooraan, zodat gasten hem
vinden. Geen woorden als *gratis*, *beste* of *nieuw* in de naam: dat staat Google niet toe. Onder het pictogram op de
telefoon heet de app gewoon *Albertsmaheert* (`app_name` in de Android-app). In de Chrome Web Store en de Snap Store
past de hele titel wel: `Het Geheim van de Albertsmaheert`.

### Korte beschrijving

Google Play: **hoogstens 80 tekens** (dit zijn er 80). Ook de samenvatting in de Snap Store en de Chrome Web Store.

```text
Escaperoom op een Groninger boerderij: los puzzels op en vind de schat van Harm.
```

### Volledige beschrijving

Google Play: hoogstens 4000 tekens. De eerste regels ziet iedereen; de rest pas na *Meer*.
Zet er dus vooraan in wat het is.

```text
In de oude paardenstal ligt een brief uit 1921. Knecht Harm heeft er een raadsel in achtergelaten. Vind jij zijn schat?

In deze Nederlandstalige escaperoom fiets je op vrijdagavond het erf van B&B Albertsmaheert op. Verken de Groninger boerderij, praat met Ditty en Roelof en zoek naar aanwijzingen. Zie je een kistje met een slot? Kies eerst de sleutel in je rugzak en tik dan op het kistje.

VIER HOOFDSTUKKEN, ÉÉN WEEKEND
• Vrijdagavond: het erf en de Paardenstal. Help Roelof met de dakgoot, kraak het sleutelkastje en hang het hoefijzer goed op.
• Zaterdagochtend: de hooizolder en de kamers. Hijs een kist met de katrol en zoek de tekens van drie oude borgen.
• Zaterdagmiddag: het boerenmuseum van Roelof, met International-trekkers, een bascule, een karnton en een bord vol Groninger spreuken.
• Zaterdagavond: feest in de zaal en de tuin bij maanlicht. Zoek het kapotte lampje, maak de tafelschikking, speel pool en volg het spoor van de ree.

PUZZELS OM VAN TE LEREN
Rekenen, logisch nadenken en ontdekken hoe het boerenleven vroeger ging: hoe je boter karnt, wat een losse katrol doet, waarom een boer zijn akkers wisselt en wat "Nait soez'n, moar doun" betekent. Geschikt om samen te spelen, met kinderen of met het hele gezin.

VAST? GEEN PROBLEEM
Vraag een hint, of laat het houten hobbelpaardje iets zien: het knikt je de goede kant op. Met "Toon" zie je alles waar je op kunt klikken. Je spel wordt vanzelf bewaard, en een hoofdstuk dat je gehaald hebt, kun je altijd opnieuw spelen.

ECHT BESTAAND
De Albertsmaheert bestaat echt: een bed and breakfast met zaal en boerenmuseum, vlak bij de stad Groningen. Ditty en Roelof zijn getekend naar de echte gastvrouw en gastheer, en de kamers, het museum en het erf naar de echte boerderij. In het spel kun je de echte B&B bekijken en, als je wilt, een verblijf boeken. Reserveren is niet nodig om het spel uit te spelen.

SPELEN ZOALS JIJ WILT
• Op telefoon, tablet, Chromebook en Google TV
• Met aanraken, muis, toetsenbord, afstandsbediening of controller
• Werkt zonder internet
• Met geluiden per kamer, en stemmen die het gesprek voorlezen (als je toestel dat kan)
• Scores, beste tijden en prestaties om te verzamelen

Het spel is gratis, zonder betaalde spelonderdelen. Je hebt geen account nodig. Het spel verzamelt geen gegevens en je voortgang blijft op je toestel.
```

### Wat is er nieuw (bij een nieuwe versie)

Hoogstens 500 tekens. Kort en concreet, bijvoorbeeld voor versie 75:

```text
• De Groninger spreuk is nu goed: "Nait soez'n, moar doun".
• Duidelijker hoe je iets uit je rugzak gebruikt: kies eerst het ding en klik dan waar je het wilt gebruiken.
```

## Google Play

Invullen in de Play Console (zie [escaperoom-android.md](escaperoom-android.md), deel B):

- **App-naam, korte en volledige beschrijving:** de teksten hierboven (**Groeien → Winkelvermelding → Standaard
  winkelvermelding**).
- **Categorie:** app-type **Game**, categorie **Puzzel** (*Puzzle*). **Tags** (**Winkelinstellingen → Tags beheren**,
  hoogstens 5, uit de lijst van Google): kies wat er het dichtst bij komt, bijvoorbeeld *Escape room*, *Puzzel*,
  *Avontuur*, *Point-and-click* en *Mysterie*.
- **Contactgegevens:** website `https://albertsmaheert.nl/escaperoom/`, en een e-mailadres (verplicht, wordt getoond).
- **Pictogram** (512×512): `src/escaperoom/icons/icon-512.png`
- **Feature graphic** (1024×500): [feature-graphic.png](escaperoom-store/play/feature-graphic.png). Die staat boven aan
  de pagina en achter de video.
- **Video:** gebruik na het uploaden de nieuwe YouTube-link (zie [YouTube](#youtube) hieronder).
- **Schermafbeeldingen** (1920×1080, zonder browserbalk; hoogstens 8 per soort toestel). Gebruik dezelfde voor
  **telefoon**, **tablet 7 inch**, **tablet 10 inch**, **Chromebook** en **Android TV**. De eerste drie ziet iedereen
  meteen, dus zet de spannendste vooraan, in deze volgorde:

  | # | Bestand | Wat je ziet |
  |---|---|---|
  | 1 | [screenshot-1-erf.png](escaperoom-store/play/screenshot-1-erf.png) | Het erf, Roelof op de ladder heet je welkom |
  | 2 | [screenshot-2-stal.png](escaperoom-store/play/screenshot-2-stal.png) | De brief van knecht Harm uit 1921 |
  | 3 | [screenshot-4-museum.png](escaperoom-store/play/screenshot-4-museum.png) | Het museum met de trekker, het kistje en het spreukenbord |
  | 4 | [screenshot-3-zolder.png](escaperoom-store/play/screenshot-3-zolder.png) | Een puzzel: de katrol op de hooizolder |
  | 5 | [screenshot-5-zaal.png](escaperoom-store/play/screenshot-5-zaal.png) | Het feest in de zaal |
  | 6 | [screenshot-6-tuin.png](escaperoom-store/play/screenshot-6-tuin.png) | Een puzzel: sporen in het gras bij maanlicht |
  | 7 | [screenshot-0-titel.png](escaperoom-store/play/screenshot-0-titel.png) | Het titelscherm |

- **Tv-banner** (1280×720): [tv-banner.png](escaperoom-store/play/tv-banner.png)
- **Privacybeleid:** `https://albertsmaheert.nl/escaperoom/privacy.html`

## Chrome Web Store

Zie [escaperoom-chrome-web-store.md](escaperoom-chrome-web-store.md). Naam `Het Geheim van de Albertsmaheert`,
samenvatting = de korte beschrijving, beschrijving = de volledige beschrijving (zonder *Google TV* in de laatste lijst),
categorie **Games**. Plaatjes in [escaperoom-store/chrome/](escaperoom-store/chrome/): de vijf `screenshot-*.jpg`
(1280×800), `small-promo-tile.jpg` (440×280), `marquee-promo-tile.jpg` (1400×560) en `store-icon.png` (128×128). Video:
de YouTube-link.

## Snap Store

Zie [escaperoom-linux.md](escaperoom-linux.md) (stap 5) voor het formulier. Titel `Het Geheim van de Albertsmaheert`, samenvatting = de
korte beschrijving, beschrijving = de volledige beschrijving (zonder *telefoon, tablet, Chromebook en Google TV*; schrijf
daar *Op je Linux-computer*), categorie **Games**. Banner [featured-banner.png](escaperoom-store/snap/featured-banner.png)
(720×240), de schermafbeeldingen uit [escaperoom-store/play/](escaperoom-store/play/), en de YouTube-link.

## YouTube

De promovideo [albertsmaheert-escaperoom.mp4](escaperoom-store/video/albertsmaheert-escaperoom.mp4) (2560×1440, 60 fps,
ongeveer 69 seconden) is opnieuw gemaakt. De eerdere versie staat op `https://youtu.be/qKLTVBIQ2ek`. Een video op YouTube kun je niet vervangen: na een nieuwe
video (`npm run video:escaperoom`) upload je hem opnieuw, en zet je het nieuwe adres in Google Play, de Chrome Web Store,
de Snap Store, [escaperoom-apps.md](escaperoom-apps.md#promovideo), deze pagina en de QR-code in
[escaperoom-print/](escaperoom-print/).

- **Upload** het 2K-bestand zoals het is: YouTube geeft een 1440p-video een scherpere versie, ook voor wie op 1080p kijkt.
- **Taal:** Nederlands. **Categorie:** Games. Beoordeel de doelgroep aan de hand van de YouTube-richtlijnen.
- **Miniatuur** (1280×720): begin bij [feature-graphic.png](escaperoom-store/play/feature-graphic.png) of
  [screenshot-1-erf.png](escaperoom-store/play/screenshot-1-erf.png).
- **Hoofdstukken:** YouTube wil er minstens drie, elk minstens 10 seconden, de eerste op 0:00. Ze volgen uit `SCENES` in
  `tools/escaperoom/video.js`; reken ze na als je een scène langer of korter maakt.

**Titel**

```text
Het Geheim van de Albertsmaheert – Escaperoom op een Groninger boerderij (trailer)
```

**Beschrijving**

```text
Een escaperoom op een echte Groninger boerderij. Help Ditty en Roelof van B&B Albertsmaheert in Noordwolde en vind de schat van knecht Harm: van de Paardenstal en de hooizolder tot het boerenmuseum en het feest in de zaal.

Speel gratis in je browser: https://albertsmaheert.nl/escaperoom/
Google Play: https://play.google.com/store/apps/details?id=nl.albertsmaheert.escaperoom
Linux (Snap Store): https://snapcraft.io/albertsmaheert
Kom echt logeren: https://albertsmaheert.nl/

Vier hoofdstukken vol puzzels over het boerenleven van vroeger, voor jong en oud. Werkt zonder internet, met aanraken, muis, toetsenbord of controller. Het spel is gratis. Een echt verblijf boeken is optioneel en staat los van het spel.

0:00 Welkom op de Wolddijk
0:14 De Paardenstal en de hooizolder
0:33 Het museum en het dak
0:45 Feest in de zaal en de tuin
0:56 Logeren bij de Albertsmaheert

#escaperoom #groningen #puzzelspel
```

**Tags:** `escaperoom`, `escape room`, `puzzelspel`, `Groningen`, `Noordwolde`, `Albertsmaheert`, `bed and breakfast`,
`boerderij`, `point and click`, `gezinsspel`. Tags tellen weinig mee; de titel, de eerste twee regels van de beschrijving
en de eerste drie hashtags (boven de titel) tellen het meest. Zet in een vastgezette reactie de links naar het spel.
