# Drukwerk: de escaperoom in de B&B

Om gasten de escaperoom te laten spelen: een QR-code naar **https://albertsmaheert.nl/escaperoom/**.

| Bestand | Wat | Printen |
|---|---|---|
| [poster-a4.pdf](poster-a4.pdf) | Poster met een plaatje van het erf, een korte uitleg en een grote QR-code | A4, *werkelijke grootte* (niet "passend maken") |
| [kaartjes-a4.pdf](kaartjes-a4.pdf) | Vier kaartjes (A6) voor op de kamers, de ontbijttafel of bij de sleutels | A4, en knippen langs de stippellijnen |
| [qr-escaperoom.svg](qr-escaperoom.svg) | Alleen de QR-code, voor eigen drukwerk (scherp op elke grootte) | |
| [qr-youtube.svg](qr-youtube.svg), [qr-youtube.png](qr-youtube.png) | QR-code naar de promovideo op YouTube (**https://youtu.be/qKLTVBIQ2ek**). De SVG is scherp op elke grootte en zonder rand, net als die van het spel; de PNG (1024×1024, met witte rand) kun je zo gebruiken | |

De `.png`-bestanden zijn voorbeelden om te bekijken. Print op stevig papier (200 g of meer) voor de kaartjes; een
lijstje of plexi standaard houdt de poster mooi.

**Werkt de code?** Scan hem eerst met je eigen telefoon. Hij gaat naar albertsmaheert.nl/escaperoom en werkt zolang het
spel daar staat; het adres verandert niet, dus het drukwerk blijft bruikbaar.

## Opnieuw maken

Na een nieuwe tekst of een nieuw plaatje (`docs/escaperoom-store/play/feature-graphic.png`):

```bash
npm run print:escaperoom
```

Het script staat in `tools/escaperoom/print.js`. De QR-code zelf is één keer gemaakt (alleen opnieuw nodig als het adres
verandert):

```bash
npx qrcode@1.5.4 -t svg -e Q -q 0 -d 24120a -l 0000 -o docs/escaperoom-print/qr-escaperoom.svg https://albertsmaheert.nl/escaperoom/
```

De QR-codes naar de promovideo (alleen opnieuw nodig als de video een ander YouTube-adres krijgt):

```bash
npx qrcode@1.5.4 -t svg -e Q -q 0 -d 24120a -l 0000 -o docs/escaperoom-print/qr-youtube.svg https://youtu.be/qKLTVBIQ2ek
npx qrcode@1.5.4 -t png -e Q -q 4 -w 1024 -d 24120a -l ffffff -o docs/escaperoom-print/qr-youtube.png https://youtu.be/qKLTVBIQ2ek
```
