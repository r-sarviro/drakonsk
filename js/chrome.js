import { SITE, ROOT_PATHS, PATHS } from './site-config.js'
import {
  applyI18n,
  getDict,
  getLocale,
  initI18n,
  locales,
  setLocale,
  t,
} from './i18n.js'
import { getTheme, initTheme, toggleTheme } from './theme.js'
import { iconSvg } from './icons.js'
import { refresh as refreshSprites } from './pixel-sprites.js'

function pathsFor(isRoot) {
  return isRoot ? ROOT_PATHS : PATHS
}

function interpolate(text) {
  return text
    .replaceAll('{{developer}}', SITE.developerName)
    .replaceAll('{{date}}', SITE.effectiveDate)
}

function fillConfigPlaceholders(root = document) {
  root.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.getAttribute('data-config')
    if (!key || !(key in SITE)) return
    const value = SITE[key]
    if (el.tagName === 'A' && key === 'contactEmail') {
      el.href = `mailto:${value}`
      el.textContent = value
      return
    }
    el.textContent = String(value)
  })
}

function syncLocaleControls(root = document) {
  const locale = getLocale()
  root.querySelectorAll('[data-locale-toggle]').forEach((btn) => {
    const idx = locales.findIndex((l) => l.code === locale)
    const next = locales[(idx + 1) % locales.length]
    btn.textContent = next.label
    btn.dataset.nextLocale = next.code
  })
}

function syncThemeControls(root = document) {
  const night = getTheme() === 'night'
  root.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', night ? 'true' : 'false')
    const icon = btn.querySelector('[data-theme-icon]')
    if (icon) icon.innerHTML = iconSvg(night ? 'sun' : 'moon')
  })
}

function afterThemeChange() {
  syncThemeControls()
  applyI18n()
  refreshSprites()
}

function wireControls(root = document) {
  root.querySelectorAll('[data-locale-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLocale(btn.dataset.nextLocale || 'en')
      afterLocaleChange()
    })
  })

  root.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleTheme()
      afterThemeChange()
    })
  })
}

function wireStoreButtons(root = document) {
  ;['app', 'play'].forEach((store) => {
    const url = store === 'app' ? SITE.appStoreUrl : SITE.playStoreUrl
    root.querySelectorAll(`[data-store="${store}"]`).forEach((el) => {
      if (url) {
        el.href = url
        el.removeAttribute('aria-disabled')
      } else {
        el.setAttribute('aria-disabled', 'true')
        el.removeAttribute('href')
      }
    })
  })
}

function markCurrentNav(root = document) {
  const page = document.body.dataset.page
  root.querySelectorAll('[data-nav]').forEach((a) => {
    const nav = a.getAttribute('data-nav')
    if (nav === page) a.setAttribute('aria-current', 'page')
    else a.removeAttribute('aria-current')
  })
}

function localeControlsHtml() {
  return `
    <button type="button" class="px-btn px-btn--ghost px-btn--sm px-locale-btn" data-locale-toggle data-i18n-attr="aria-label:chrome.locale" aria-label=""></button>
  `
}

function themeControlHtml() {
  return `
    <button type="button" class="px-btn px-btn--ghost px-btn--sm px-theme-btn px-btn--icon" data-theme-toggle data-i18n-attr="aria-label:chrome.theme" aria-label="" aria-pressed="false">
      <span data-theme-icon></span>
    </button>
  `
}

export function renderHeader(target, { isRoot = false, inHero = false } = {}) {
  const p = pathsFor(isRoot)
  const cls = inHero ? 'px-hero__header' : 'px-top'
  const navCls = inHero ? 'px-hero__nav' : 'px-top__nav'
  target.innerHTML = `
    <header class="${cls}">
      <a class="px-brand" href="${p.home}" data-i18n="brand">DRAKONSK</a>
      <nav class="${navCls}" data-i18n-attr="aria-label:chrome.navLabel" aria-label="">
        <a href="${p.home}" data-nav="home" data-i18n="chrome.navHome"></a>
        <a href="${p.privacy}" data-nav="privacy" data-i18n="chrome.navPrivacy"></a>
      </nav>
      ${localeControlsHtml()}
      ${themeControlHtml()}
    </header>
  `
}

export function fillDocSections(container, docKey) {
  const doc = getDict()[docKey]
  if (!doc?.sections || !container) return

  const metaUpdated = document.querySelector('[data-doc-updated]')
  if (metaUpdated) {
    metaUpdated.textContent = t(`${docKey}.updated`, {
      date: SITE.effectiveDate,
    })
  }
  const identity = document.querySelector('[data-doc-identity]')
  if (identity) {
    identity.textContent = interpolate(getDict()[docKey].identity || '')
  }

  container.innerHTML = doc.sections
    .map((section) => {
      const paragraphs = (section.paragraphs || [])
        .map((p) => `<p class="px-doc__text">${interpolate(p)}</p>`)
        .join('')
      return `
        <section class="px-doc__block">
          <h2 class="px-h3 px-doc__block-title">${section.title}</h2>
          ${paragraphs}
        </section>
      `
    })
    .join('')
}

function afterLocaleChange() {
  syncLocaleControls()
  syncThemeControls()
  fillConfigPlaceholders()
  applyI18n()
  refreshSprites()
  const page = document.body.dataset.page
  if (page === 'privacy') {
    const box = document.querySelector('[data-mount="sections"]')
    if (box) fillDocSections(box, page)
  }
}

export function bootChrome({ isRoot = false, inHero = false } = {}) {
  initTheme()
  initI18n()

  const existingHeader = document.querySelector('.px-hero__header, .px-top')
  if (!existingHeader) {
    const headerMount = document.querySelector('[data-mount="header"]')
    if (headerMount) renderHeader(headerMount, { isRoot, inHero })
  }

  wireControls(document)
  markCurrentNav(document)
  syncLocaleControls(document)
  syncThemeControls(document)
  fillConfigPlaceholders(document)
  wireStoreButtons(document)
  applyI18n(document)

  const page = document.body.dataset.page
  if (page === 'privacy') {
    const box = document.querySelector('[data-mount="sections"]')
    if (box) fillDocSections(box, page)
  }
}

export { SITE, t, getLocale, getTheme }
