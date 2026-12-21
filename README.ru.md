# DRAKONSK — лендинг

**Язык:** [EN](README.md) · [RU](README.ru.md)

Лендинг и страница конфиденциальности DRAKONSK (HTML/CSS/JS): RU/EN, тема день/ночь; GitHub Pages.

**Live:** https://r-sarviro.github.io/drakonsk/

Хостинг на GitHub Pages через GitHub Actions при push в `main`. Без шага сборки.

## Возможности

- Пиксельный лендинг с hero, кнопками сторов и анимированным canvas
- Страница Privacy Policy для карточек iOS / Android
- RU / EN (`navigator.language`, затем `localStorage`; переключатель RU / EN)
- Тема день / ночь (сохраняется в `localStorage`)
- SEO: canonical, Open Graph, Twitter cards, JSON-LD, `robots.txt`, `sitemap.xml`

## Стек

- HTML / CSS / JS (статический сайт, без бандлера)

## Требования

- Любой статический файловый сервер (или Python 3)

## Быстрый старт

```bash
python3 -m http.server 8080
```

Откройте http://localhost:8080/ (ES-модули не открываются через `file://`).

- Лендинг: `/` или `index.html`
- Privacy: `/privacy/`

## GitHub Pages

Деплой при push в `main` или `workflow_dispatch` (`.github/workflows/deploy-pages.yml`).

Settings → Pages → Source: **GitHub Actions**.

| Страница | URL |
| --- | --- |
| Лендинг | `https://r-sarviro.github.io/drakonsk/` |
| Privacy | `https://r-sarviro.github.io/drakonsk/privacy/` |

Для сторов:

- **Privacy URL** → `…/privacy/`
- **Support URL** (Apple) → `…/` (email — на странице Privacy)
- **Terms / EULA** (Apple) → стандартный EULA Apple, отдельная страница не нужна

При смене домена обновите `baseUrl` в [`js/site-config.js`](js/site-config.js) и абсолютные URL в HTML, `robots.txt` и `sitemap.xml`.

## Конфиг сайта

Отредактируйте [`js/site-config.js`](js/site-config.js):

| Поле | Назначение |
| --- | --- |
| `baseUrl` | Публичный origin без `/` на конце (canonical / OG) |
| `contactEmail` | Email поддержки / privacy |
| `developerName` | Имя издателя |
| `effectiveDate` | Дата обновления Privacy |
| `appStoreUrl` | Ссылка App Store |
| `playStoreUrl` | Ссылка Google Play |

После смены политики обновите `effectiveDate`.

## Структура проекта

```text
index.html           # лендинг + SEO meta + JSON-LD
privacy/index.html
robots.txt
sitemap.xml
css/                 # токены, base, chrome, hero, landing, legal
js/                  # i18n, тема, chrome, hero canvas
assets/fonts/        # Handjet, Rubik (OFL)
assets/mascot/       # app-icon.svg
assets/og/           # og-cover.png
```

Шрифты: см. [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt).

## Лицензия

MIT
