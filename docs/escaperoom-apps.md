# Escaperoom-apps

*Het Geheim van de Albertsmaheert* draait overal waar een browser is, en ook als app. In elke app zit het spel zelf
(`src/escaperoom`), dus spelen kan zonder internet. Alleen de links naar albertsmaheert.nl openen de browser.

| Waar | Hoe | Besturing | Handleiding |
|---|---|---|---|
| Computer (Windows, Mac) | browser, of de web-app; in Chrome ook de Chrome-extensie | muis, toetsenbord, controller | [Chrome Web Store](escaperoom-chrome-web-store.md) |
| Linux | de snap uit de Snap Store, of de web-app | muis, toetsenbord, controller | [Linux](escaperoom-linux.md) |
| Chromebook | web-app, Chrome-extensie, of de Android-app uit Google Play | muis, touchpad, aanraken, controller | [Chromebook](escaperoom-chromebook.md) |
| Android-telefoon en -tablet | Android-app uit Google Play, of de web-app | aanraken, controller | [Android](escaperoom-android.md) |
| Google TV / Android TV | Android-app (Google Play of Downloader) | afstandsbediening, controller | [Google TV](escaperoom-google-tv.md) |
| iPhone en iPad | web-app: Safari → Deel → *Zet op beginscherm* | aanraken, controller | [iPhone en iPad](escaperoom-iphone-ipad.md) |
| Andere smart-tv's | de browser van de tv | afstandsbediening (pijltjes + OK) | |

Secrets en sleutels voor de winkels: [escaperoom-sleutels.md](escaperoom-sleutels.md). Drukwerk met een QR-code voor
gasten in de B&B (poster en kaartjes): [escaperoom-print/](escaperoom-print/README.md).

> **Openbaar.** De escaperoom staat op de site (een blok op de homepage) en in de winkels. De workflows bouwen de apps bij
> elke wijziging (als artefact), en maken een release als de repository-variabele `ESCAPEROOM_RELEASE` op `true` staat
> (*Settings → Secrets and variables → Actions → Variables*).

## Installeren vanuit het spel

De knop **Installeren** bovenin (en de link **📲 Speel als app** op het titelscherm) opent *Speel als app*, met alleen
de keuzes die bij het apparaat passen (`openInstall()` in `js/app.js`, getest in `tests/escaperoom/installeren.spec.js`,
naar de installeerbalk van Ardennen en TripScouts):

| Apparaat | Keuzes |
|---|---|
| Chrome op Windows of Mac | Web-app, Chrome-extensie |
| Edge op Windows of Mac | Web-app |
| Chrome op Linux | Web-app, Chrome-extensie, Linux-app |
| Firefox op Linux | Linux-app (de web-apps van Firefox staan op Linux nog niet standaard aan) |
| Chromebook | Web-app, Chrome-extensie, Android-app |
| Android | Web-app, Android-app |
| iPhone en iPad | Web-app, met **Zo doe je het**: de stappen voor dat toestel (Deel onderin of rechtsboven) en die browser (Safari, Chrome, of eerst *Open in Safari* vanuit WhatsApp) |
| Safari op een Mac | Web-app (uitleg: Archief → Voeg toe aan Dock) |
| Firefox op Windows (143+) | Web-app (uitleg: pictogram in de adresbalk → taakbalk) |

De web-app heeft een knop **Installeren** als de browser installeren aanbiedt. Anders (bijvoorbeeld als hij er al op
staat) staat er uitleg via het menu van de browser. Met een controller of afstandsbediening weigert de browser zijn
installeervraag (de klik is nagebootst, `e.isTrusted` is `false`); dan legt het venster het menu uit.

In een app zelf (Android, Linux, de Chrome-extensie of de geïnstalleerde web-app) zijn de knop en de link er niet. De links naar de
winkels staan bovenaan in `APP_LINKS`: [Google Play](https://play.google.com/store/apps/details?id=nl.albertsmaheert.escaperoom),
[Chrome Web Store](https://chromewebstore.google.com/detail/het-geheim-van-de-alberts/menijigcnfkinaebpnbciflmhehijjnp)
en de [Snap Store](https://snapcraft.io/albertsmaheert).

## Besturing

| | Toetsenbord | Afstandsbediening | Controller |
|---|---|---|---|
| Naar een ander klikvlak of een andere knop | pijltjes | pijltjes | stick of d-pad |
| Klikken / gesprek verder | Enter | OK | A (✕) |
| Terug (close-up dicht, ding uit je hand, menu) | Backspace | Terug | B (○) |
| Hint | – | – | X (□) |
| Toon alle klikvlakken | – | – | Y (△) of Select |
| Ding uit de rugzak kiezen | (klik op de rugzak) | – | LB / RB |
| Menu | – | – | Start |

Het titelscherm laat zien welke controller verbonden is. Uitleg voor ontwikkelaars: [escaperoom.md](escaperoom.md#besturing).

## Hoe de apps gemaakt worden

Drie workflows, elk bij een wijziging aan het spel of aan die app, en ook met de hand te starten (*Actions* → de
workflow → **Run workflow**). Ze bewaren de app een maand als artefact (*een run → Artifacts*):

| Workflow | Bestand | Artefact |
|---|---|---|
| **Escaperoom: Android-app** | `.github/workflows/escaperoom-android.yml` | `escaperoom-android` (`albertsmaheert.apk`); met een vaste sleutel ook `escaperoom-google-play` (de `.aab`, versleuteld) |
| **Escaperoom: Linux-app** | `.github/workflows/escaperoom-linux.yml` | `escaperoom-linux` (`albertsmaheert.snap`); met een login ook naar de Snap Store |
| **Escaperoom: Chrome-extensie** | `.github/workflows/escaperoom-chrome.yml` | `escaperoom-chrome` (`albertsmaheert-chrome.zip`) |

Met `ESCAPEROOM_RELEASE=true` krijgt elke spelversie per app een release: `escaperoom-android-v1.63.0`,
`escaperoom-linux-v1.63.0` en `escaperoom-chrome-v1.63.0`.

| Map | Wat |
|---|---|
| `apps/escaperoom/android/` | Android-app: één WebView die het spel laat zien vanaf `https://appassets.androidplatform.net/assets/game/index.html` (zodat opslaan werkt). Geeft de controller door als `window.__nativePad` en de Terug-knop als `window.tvBack()`. |
| `apps/escaperoom/linux/` | Linux-app (Electron, als snap): één venster met het spel vanaf `app://albertsmaheert/`. |
| `apps/escaperoom/chrome/` | Chrome-extensie (Manifest V3): de knop in de werkbalk opent het spel in een tabblad. |
| `tools/escaperoom/build-apps.js` | Zet het spel in een app (`android`, `linux`) of maakt de extensie (`chrome`). Laat `sw.js` weg: in een app zit alles er al in. |
| `tools/escaperoom/gh-build.js` | Laat GitHub een app bouwen en haalt hem op (`build:escaperoom-apk`, `-aab`, `-snap`). |
| `tools/escaperoom/app-icons.js` | Maakt de pictogrammen en de Google TV-banner uit `src/escaperoom/icons/icon.svg`. |
| `tools/escaperoom/store.js` | Maakt de winkelplaatjes in `docs/escaperoom-store/` uit het spel zelf. |

Het versienummer volgt het spel: `GAME_VERSION` 63 wordt app-versie **1.63.0**. De pakketnaam van Android en de snap is
`nl.albertsmaheert.escaperoom` (de snap heet `albertsmaheert`); die is blijvend zodra de app in een winkel staat.

### Commando's

| Commando | Wat |
|---|---|
| `npm run build:escaperoom-chrome` | De Chrome-extensie, op je eigen computer: `dist/albertsmaheert-chrome.zip` (en uitgepakt in `dist/escaperoom-chrome/`, voor *Uitgepakte extensie laden*). |
| `npm run build:escaperoom-apk` | Laat GitHub de Android-app bouwen en haalt `albertsmaheert.apk` op naar `dist/escaperoom-apk-<run>/`. |
| `npm run build:escaperoom-aab` | Hetzelfde, maar de bundel voor Google Play: vraagt je sleutelwachtwoord en zet `albertsmaheert.aab` in `dist/escaperoom-aab-<run>/`. Nodig: 7-Zip (`7z`) en de sleutel-secrets. |
| `npm run build:escaperoom-snap` | Laat GitHub de snap bouwen en haalt `albertsmaheert.snap` op naar `dist/escaperoom-snap-<run>/`. |
| `npm run build:escaperoom-linux` | De snap op je eigen Linux-computer (`apps/escaperoom/linux/dist/`). |
| `npm run start:escaperoom-linux` | De Linux-app starten zonder te installeren (Linux, Mac of Windows). |
| `npm run build:escaperoom-android` | Het spel in de Android-app zetten; daarna `apps/escaperoom/android` openen in Android Studio. |
| `npm run icons:escaperoom` | De pictogrammen en de banner opnieuw maken (na een nieuw `icon.svg`). |
| `npm run store:escaperoom` | De winkelplaatjes opnieuw maken (na veranderingen aan de kamers). |
| `npm run video:escaperoom` | De promovideo opnieuw maken (na zichtbare veranderingen aan de kamers; nodig: ffmpeg). |

De `build:escaperoom-apk/-aab/-snap`-commando's gebruiken de GitHub CLI (`gh auth login`) en starten de workflow op
`main`; een andere tak: `npm run build:escaperoom-apk -- --ref <tak>`.

### Winkelplaatjes

`npm run store:escaperoom` maakt ze uit het spel zelf, in `docs/escaperoom-store/`. Elke schermafbeelding laat een
echt moment zien (een gesprek of een puzzel, `SHOTS` in `tools/escaperoom/store.js`), want in een winkel kijkt men vooral
naar de eerste paar. De teksten (naam, beschrijvingen, tags, YouTube) en welk plaatje waarheen gaat:
[escaperoom-winkels.md](escaperoom-winkels.md).

| Map | Voor | Wat |
|---|---|---|
| `play/` | Google Play (en de Snap Store) | `feature-graphic.png` (1024×500), `tv-banner.png` (1280×720), `screenshot-*.png` (1920×1080, voor telefoon, tablet en tv) |
| `chrome/` | Chrome Web Store | `store-icon.png` (128×128), `screenshot-*.jpg` (1280×800), `small-promo-tile.jpg` (440×280), `marquee-promo-tile.jpg` (1400×560) |
| `snap/` | Snap Store | `featured-banner.png` (720×240); als schermafbeeldingen die uit `play/` |
| `video/` | Google Play, Chrome Web Store, Snap Store (via YouTube) | `albertsmaheert-escaperoom.mp4`: de promovideo (zie hieronder) |

### Promovideo

`npm run video:escaperoom` maakt `docs/escaperoom-store/video/albertsmaheert-escaperoom.mp4`, net als de video van
[Timmy](https://github.com/w3nl/timmy): ongeveer een minuut, 2560×1440 (2K), 60 beeldjes per seconde, in het Nederlands, met
het eigen geluid van het spel (piepjes, akkoordjes en de achtergrondgeluiden per kamer; geen stemmen, want de spraak van
de browser kun je niet opnemen). Het spel speelt zichzelf in Playwright: een getekende muis gaat langs de kamers van alle
vier hoofdstukken, klikt op Roelof, lost de dakgoot op, vindt de brief van Harm, start de trekker en opent aan het eind de
folder van de B&B. Daarna een eindkaart met de link en een QR-code naar het spel (dezelfde als op de poster).

- De scènes, wat de muis doet en de ondertitels staan in `SCENES` in `tools/escaperoom/video.js`. Om er één bij te
  stellen: `SCENE=museum npm run video:escaperoom` maakt alleen een contactblad (`video/blad-museum.jpg`, niet committen).
- **Scherp:** de pagina wordt op drie keer de normale grootte gefilmd (het speelveld zo'n 2830×1590 beeldpunten) en dan verkleind naar 2560×1440, nooit vergroot. Elke scène wordt eerst verliesloos bewaard; alleen de laatste stap comprimeert (x264, `crf 16`, `tune animation`).
- Elk beeldje is precies 1/30 seconde verder, hoe snel de computer ook is: de tijd in de pagina is nep (`page.clock`)
  en alle CSS-animaties worden per beeldje op die tijd gezet. Het geluid speelt in een `OfflineAudioContext` met dezelfde klok.
- De muis klikt op klikvlakken (`data-hs`) en knoppen in close-ups: hernoem je die, pas dan de scène aan. Het script stopt
  met een melding als het iets niet vindt, of als de pagina een fout geeft.
- Nodig: ffmpeg, en Playwright met Chromium (`PW_CHROMIUM=/pad/naar/chrome` gebruikt een Chromium die er al is).
- **Op YouTube:** https://youtu.be/qKLTVBIQ2ek (lang: https://www.youtube.com/watch?v=qKLTVBIQ2ek). Google Play, de Chrome
  Web Store en de Snap Store willen een YouTube-link: vul die in bij de winkel. Een QR-code naar de video staat in
  [escaperoom-print/](escaperoom-print/) (`qr-youtube.svg` en `.png`). Na een nieuwe video: opnieuw uploaden, en een nieuw
  adres ook hier en in de QR-codes bijwerken.

## Installeren

### Android-telefoon of -tablet
Download `albertsmaheert.apk` (artefact of release) op het toestel, open hem en sta *installeren uit onbekende bronnen* toe.

### Google TV / Android TV
1. Installeer de app **Downloader** (van AFTVnews) uit Google Play op de tv.
2. Instellingen → Systeem → Over → klik 7× op *Build van Android TV-besturingssysteem* (ontwikkelaarsopties aan), en
   sta bij *Apps → Beveiliging → Onbekende bronnen* Downloader toe.
3. Open in Downloader de link naar `albertsmaheert.apk` van de release.
4. De app staat daarna bij *Apps* met de banner van de Albertsmaheert. Een Bluetooth-controller koppel je via
   Instellingen → Afstandsbediening en accessoires.

### Chromebook
- **Chrome-extensie:** pak `albertsmaheert-chrome.zip` uit, open `chrome://extensions`, zet *Ontwikkelaarsmodus* aan en
  kies *Uitgepakte extensie laden*. Na publicatie in de Chrome Web Store kan het met één klik.
- Of de **Android-app** (Chromebooks met Google Play), of de web-app via de installeerknop in de adresbalk.

### Linux
Uit de [Snap Store](https://snapcraft.io/albertsmaheert) (of het App Center van Ubuntu):
```bash
sudo snap install albertsmaheert
```
Alles over de Linux-app, zelf bouwen en publiceren in de Snap Store: [escaperoom-linux.md](escaperoom-linux.md).

### iPhone en iPad
Apple staat geen app buiten de App Store toe. Open de escaperoom in Safari en kies Deel → *Zet op beginscherm*: dan
start hij schermvullend als app, en werkt hij ook offline. Een PlayStation- of Xbox-controller werkt via Bluetooth.

## Naar de winkels (later)

Nodig zodra de escaperoom openbaar mag. Stap voor stap, met de commando's om de secrets te maken en in GitHub te zetten:
[escaperoom-sleutels.md](escaperoom-sleutels.md).

| Secret / variabele | Waarvoor |
|---|---|
| `ANDROID_KEYSTORE_BASE64` + `ANDROID_KEYSTORE_PASSWORD` | vaste Android-sleutel: updates installeren over de oude app heen, en de bundel (`.aab`) voor Google Play |
| `ANDROID_KEY_ALIAS` (variabele, optioneel) | alleen als je sleutel een andere alias heeft dan `albertsmaheert` |
| `SNAPCRAFT_STORE_CREDENTIALS` | de snap uploaden naar de Snap Store |
| `SNAP_CHANNEL` (variabele, optioneel) | `stable` in plaats van `edge` |
| `ESCAPEROOM_RELEASE` (variabele) | `true`: release met de apps, en uploaden naar de Snap Store |

De Chrome Web Store heeft geen secret nodig: daar upload je `albertsmaheert-chrome.zip` zelf.

## Valkuilen

- **Het spel mag niets van andere websites laden**, anders werkt het niet zonder internet (en de Chrome-extensie staat
  het niet eens toe). `tests/escaperoom/pwa.spec.js` controleert dat.
- **Geen scripts in de HTML zelf** (`<script>…</script>` of `onclick="…"` in `index.html`): de Chrome-extensie
  (Manifest V3) voert die niet uit. Scripts horen in `js/`.
- Een nieuwe toets of knop in het spel: test hem ook met de pijltjes en Enter (`tests/escaperoom/besturing.spec.js`).
