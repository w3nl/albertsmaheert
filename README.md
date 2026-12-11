# albertsmaheert

## Editing the homepage

Homepage text is stored in `src/_data/homepage.json` and can be edited in the Pages CMS web app:

1. Sign in at [app.pagescms.org](https://app.pagescms.org/) with GitHub.
2. Install the Pages CMS GitHub App for this repository.
3. Open the repository, select **Homepage**, edit the labeled fields, and save.

The museum page (`/museum/`) works the same way: select **Museum** in Pages CMS to edit `src/_data/museum.json` (intro, sections with a photo, photo gallery and visitor information). Leave a blank line between paragraphs. The page is not in the menu yet and has `noindex`, so search engines skip it; when it is ready, add it to the menus and remove the `noindex` line in `src/museum/index.html`.

Each save updates the JSON file in GitHub. A push to `main` builds the static site with Eleventy and deploys it to GitHub Pages. The CMS app and your mom's GitHub account both need permission to write to the repository.

Use the Node.js version in `.nvmrc`, then run `npm ci` and `npm run validate`. The generated site is in `_site/`; don't edit generated files.

## Room price

The price per night is set in `src/_data/price.js`, as a list of amounts with the date each one starts. The site shows the price that applies on the day it is built (Dutch time). The deploy workflow also runs just after midnight on 1 January, so a price that starts on 1 January appears on time. Preview a future price locally with `PRICE_DATE=2027-01-01 npx eleventy`.

## Cloudflare cache

After a successful GitHub Pages deployment, the workflow purges the Cloudflare zone's entire cache, including HTML and assets. Cloudflare fetches fresh content on subsequent requests; the purge does not prewarm the cache.

Add these repository Actions secrets in GitHub under **Settings > Secrets and variables > Actions**:

- `CLOUDFLARE_ZONE_ID`: the zone ID from the Cloudflare domain's Overview page.
- `CLOUDFLARE_API_TOKEN`: a Cloudflare API token with **Zone > Cache Purge > Purge** permission, restricted to this site's zone.

Missing credentials or a failed purge mark the workflow as failed, but do not roll back the completed Pages deployment.

## Pull-request previews

Every pull request can get a preview of the whole site, escape room included, on **Cloudflare Pages** (`https://<branch>.albertsmaheert.pages.dev`). It is set up once in Cloudflare's dashboard; nothing in the repository builds it. See [docs/cloudflare-pages.md](docs/cloudflare-pages.md).

## Copilot issues

For larger site changes, create an **Agent Task** issue with a clear goal and acceptance criteria. When GitHub Copilot coding agent is enabled for the repository, assign it to the issue and review its pull request before merging.

## Escaperoom

*Het Geheim van de Albertsmaheert* is een escaperoom in de browser over de boerderij: de Paardenstal, de hooizolder (Thedema, Alma en Folkerda), het museum van Roelof en een feest in de zaal. Het spel staat op `/escaperoom/` en in `src/escaperoom/`, en wordt ongewijzigd meegekopieerd bij het bouwen.

```bash
npm run start:escaperoom   # http://127.0.0.1:4174/escaperoom/
npm run test:escaperoom    # speelt alle hoofdstukken uit (eerst: npx playwright install chromium)
```

Hoe het in elkaar zit, en de oplossingen van alle puzzels: [docs/escaperoom.md](docs/escaperoom.md). Speelbaar met muis, aanraken, toetsenbord, afstandsbediening en controller; apps voor Android, Google TV, Chromebook, Linux en Chrome: [docs/escaperoom-apps.md](docs/escaperoom-apps.md).
