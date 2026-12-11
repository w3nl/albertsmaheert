# Previews on Cloudflare Pages: the site and the escape room for every pull request

The live site stays on GitHub Pages (`.github/workflows/static.yml`, behind Cloudflare on the own domain). Cloudflare
Pages builds the **same site** from every pull request on a free URL of its own, so a change to the site or to the
escape room (`/escaperoom/`) can be seen on a phone or shared before it is merged. Nothing in the repository is needed
for it: the build is set up once in Cloudflare's dashboard. It works the same way as for Timmy
(`w3nl/timmy`, `docs/cloudflare-pages.md`).

- **Free:** unlimited sites, requests and bandwidth, 500 builds a month.
- **One origin per preview** (`https://<hash>.albertsmaheert.pages.dev`): the escape room's saves (`localStorage`) and
  service worker never mix with the live game or with another preview.
- **A link on the pull request:** Cloudflare's GitHub app posts a comment with the preview URL and updates it on every push.
- **Not in search engines:** Cloudflare sends `X-Robots-Tag: noindex` on every preview URL by itself.

## Setting it up (once)

This was done in December 2026; the steps are here to check the settings or to set it up again.

1. Log in at <https://dash.cloudflare.com> (the same account that holds the domain is fine).
2. *Workers & Pages* → *Create application* → *Pages* → *Import an existing Git repository* → *Connect GitHub*. Install
   the Cloudflare app on `w3nl/albertsmaheert` only (*Only select repositories*; if it is already installed for
   `w3nl/timmy`, add this repository to it), then pick the repository.
3. **Set up builds and deployments:**
   - Project name: `albertsmaheert`: the project lives at **`albertsmaheert.pages.dev`** (no suffix was needed,
     unlike Timmy's `timmy-7it.pages.dev`).
   - Production branch: `main`.
   - Framework preset: *None* (or *Eleventy*, which fills in the same).
   - Build command: `npm run build`
   - Build output directory: `_site`
   - Root directory: empty.
   - Environment variables (*Advanced*): `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD` = `1`. Unlike Timmy the site needs npm
     (Eleventy), so Cloudflare runs `npm ci` from `package-lock.json`; this makes sure the dev dependency
     `@playwright/test` never downloads browsers there. No `NODE_VERSION`: Cloudflare reads the Node version from
     `.nvmrc`, as the workflows do, so the two stay in step.
4. *Save and Deploy*. The first build deploys `main` to `https://albertsmaheert.pages.dev`.

## Only previews, only when the site changes

In the project: *Settings* → *Builds*.

- **Branch control:** keep *Enable automatic production branch deployments* off, so `albertsmaheert.pages.dev` does not
  become a second live site (GitHub Pages on the own domain stays the real one); set *Preview branch* to
  *All non-Production branches*. Do **not** add the own domain under *Custom domains*: it belongs to GitHub Pages.
- **Build watch paths:** *Include paths*:
  `src/*, eleventy.config.cjs, package.json, package-lock.json, .nvmrc`.
  That is everything the build reads: the site and the escape room both live in `src/`. A pull request that only touches
  `docs/`, `tests/`, `tools/`, `apps/` or the workflows then builds nothing and saves builds for the month. Add a new
  file or folder here when the build starts to read it.

## Using a preview

- Open a pull request (or push to a branch): after a minute the Cloudflare bot comments with the URL, and the check
  *Cloudflare Pages* links to it. A branch pushed before the project was connected gets no preview until its next push
  that touches the site.
- Every push gets its own URL (`https://<hash>.albertsmaheert.pages.dev`), and the branch a fixed one
  (`https://<branch>.albertsmaheert.pages.dev`, with `/` and other odd characters turned into `-`, so
  `claude/new-room` becomes `https://claude-new-room.albertsmaheert.pages.dev`): the branch URL always shows the latest push.
- **The escape room** is at `/escaperoom/` of the preview. A preview is a new origin, so the game starts with no
  progress; its service worker only covers that preview.
- **A future room price:** set the environment variable `PRICE_DATE` (for example `2027-01-01`) for *Preview* builds
  to see the price that will apply on that date (`src/_data/price.js`); remove it again afterwards.
- Links that are written out in full (to `albertsmaheert.nl`) go to the live site, and the old Cloudflare scripts under
  `/cdn-cgi/` (from the WordPress era) are not served on `pages.dev`. The rest of the site uses relative links and works
  as on the live site.
- Pull requests from **forks** are not built (Cloudflare does not build them); a maintainer can push the branch to this
  repository to get a preview. Renovate's branches are in this repository, so they get one when they touch the build.

## Keeping previews private (optional)

Previews are public by default, though their URLs are not listed anywhere. To lock them: *Settings* → *General* →
*Access policy* → *Enable* puts Cloudflare Access (free for up to 50 users) in front of every preview URL, so only
the e-mail addresses you allow can open them.

## Removing it

*Settings* → *General* → *Delete project*, and remove the repository from the Cloudflare app under GitHub →
*Settings* → *Applications*. The cache purge in `static.yml` (the `CLOUDFLARE_*` secrets) is separate and stays.
