# DRAKONSK — лендинг и Privacy

Статический сайт для GitHub Pages: короткий лендинг игры **DRAKONSK** и Privacy Policy (RU / EN).

## Локальный просмотр

Нужен любой статический сервер (модули ES не открываются через `file://`):

```bash
python3 -m http.server 4173
```

Откройте http://localhost:4173/

## GitHub Pages

1. Создайте публичный репозиторий (например `drakonsk-site` или `drakonsk-legal`).
2. Залейте содержимое этой папки в ветку `main`.
3. Settings → Pages → Source: **Deploy from a branch** → `main` / root `/`.
4. Проверьте в инкогнито, что `…/privacy/` открывается без логина.

Боевой URL: [https://r-sarviro.github.io/drakonsk/](https://r-sarviro.github.io/drakonsk/)

| Страница | URL |
| -------- | --- |
| Лендинг | `https://r-sarviro.github.io/drakonsk/` |
| Privacy | `https://r-sarviro.github.io/drakonsk/privacy/` |

SEO: `robots.txt`, `sitemap.xml`, canonical / Open Graph / Twitter Card в HTML, превью [`assets/og/og-cover.png`](assets/og/og-cover.png). При смене домена обновите `baseUrl` в [`js/site-config.js`](js/site-config.js), а также абсолютные URL в HTML, `robots.txt` и `sitemap.xml`.

Для сторов:

- **Privacy URL** → `…/privacy/`
- **Support URL** (Apple) → главная `…/` (email — на странице Privacy)
- **Terms / EULA** (Apple) → стандартный EULA Apple, отдельная страница не нужна

## Плейсхолдеры перед продом

Отредактируйте [`js/site-config.js`](js/site-config.js):

| Поле | Назначение |
| ---- | ---------- |
| `baseUrl` | Публичный origin без `/` на конце (canonical / OG) |
| `contactEmail` | Email поддержки / privacy |
| `developerName` | Имя издателя |
| `effectiveDate` | Дата обновления Privacy |
| `appStoreUrl` | Ссылка App Store (сейчас заглушка) |
| `playStoreUrl` | Ссылка Google Play (сейчас заглушка) |

После смены политики обновите `effectiveDate`.

## Структура

```text
index.html           # hero + SEO meta + JSON-LD
privacy/index.html
robots.txt
sitemap.xml
css/
js/                  # i18n, тема, chrome, hero canvas
assets/fonts/
assets/mascot/       # app-icon.svg
assets/og/           # og-cover.png
```

## Язык и тема

- Язык: `navigator.language`, затем `localStorage` (`drakonsk-locale`), кнопка RU / EN.
- Тема: day / night (`drakonsk-theme`), кнопка с иконкой луны / солнца.

Шрифты: см. [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt).
