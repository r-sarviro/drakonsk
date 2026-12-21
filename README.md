# DRAKONSK — landing

**Language:** [EN](README.md) · [RU](README.ru.md)

DRAKONSK landing and privacy page (HTML/CSS/JS): RU/EN, day/night theme; GitHub Pages.

**Live:** https://r-sarviro.github.io/drakonsk/

Hosted on GitHub Pages via GitHub Actions on push to `main`. No build step.

## Features

- Pixel landing with hero, store buttons, and animated canvas
- Privacy Policy page for iOS / Android store listings
- RU / EN (`navigator.language`, then `localStorage`; RU / EN toggle)
- Day / night theme (persisted in `localStorage`)
- SEO: canonical, Open Graph, Twitter cards, JSON-LD, `robots.txt`, `sitemap.xml`

## Stack

- HTML / CSS / JS (static site, no bundler)

## Requirements

- Any static file server (or Python 3)

## Quick start

```bash
python3 -m http.server 8080
```

Open http://localhost:8080/ (ES modules do not load from `file://`).

- Landing: `/` or `index.html`
- Privacy: `/privacy/`

## GitHub Pages

Deploy runs on push to `main` or `workflow_dispatch` (`.github/workflows/deploy-pages.yml`).

Settings → Pages → Source: **GitHub Actions**.

| Page | URL |
| --- | --- |
| Landing | `https://r-sarviro.github.io/drakonsk/` |
| Privacy | `https://r-sarviro.github.io/drakonsk/privacy/` |

Store URLs:

- **Privacy URL** → `…/privacy/`
- **Support URL** (Apple) → `…/` (email is on the Privacy page)
- **Terms / EULA** (Apple) → Apple standard EULA; no extra page

If the domain changes, update `baseUrl` in [`js/site-config.js`](js/site-config.js) and the absolute URLs in HTML, `robots.txt`, and `sitemap.xml`.

## Site config

Edit [`js/site-config.js`](js/site-config.js):

| Field | Purpose |
| --- | --- |
| `baseUrl` | Public origin without a trailing `/` (canonical / OG) |
| `contactEmail` | Support / privacy email |
| `developerName` | Publisher name |
| `effectiveDate` | Privacy last-updated date |
| `appStoreUrl` | App Store link |
| `playStoreUrl` | Google Play link |

After a policy change, update `effectiveDate`.

## Project structure

```text
index.html           # landing + SEO meta + JSON-LD
privacy/index.html
robots.txt
sitemap.xml
css/                 # tokens, base, chrome, hero, landing, legal
js/                  # i18n, theme, chrome, hero canvas
assets/fonts/        # Handjet, Rubik (OFL)
assets/mascot/       # app-icon.svg
assets/og/           # og-cover.png
```

Fonts: see [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt).

## License

MIT
