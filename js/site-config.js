/**
 * Публичные константы сайта.
 * Перед релизом в сторы заполни оставшиеся поля.
 */
export const SITE = {
  brand: 'DRAKONSK',

  /** Публичный origin без trailing slash (canonical, OG, sitemap) */
  baseUrl: 'https://r-sarviro.github.io/drakonsk',

  /** Email поддержки / privacy (mailto на сайте) */
  contactEmail: 'r.sarviro@gmail.com',

  /** Имя издателя в Privacy */
  developerName: 'Roman Sarviro',

  /** Дата обновления Privacy (YYYY-MM-DD) */
  effectiveDate: '2026-12-18',

  /** Ссылки на сторы — пока заглушки, заменить на реальные URL */
  appStoreUrl: 'https://apps.apple.com/',
  playStoreUrl: 'https://play.google.com/store/games',
}

/** Пути со страниц privacy/ */
export const PATHS = {
  home: '../',
  privacy: '../privacy/',
}

/** Пути с главной (index.html) */
export const ROOT_PATHS = {
  home: './',
  privacy: './privacy/',
}
