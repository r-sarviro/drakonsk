import { ru } from './locales/ru.js'
import { en } from './locales/en.js'

const STORAGE_KEY = 'drakonsk-locale'
const DICTS = { ru, en }

export const locales = [
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
]

function detectLocale() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'ru' || saved === 'en') return saved
  const lang = (navigator.language || 'ru').toLowerCase()
  return lang.startsWith('en') ? 'en' : 'ru'
}

let current = detectLocale()

export function getLocale() {
  return current
}

export function t(key, vars = {}) {
  const parts = key.split('.')
  let node = DICTS[current]
  for (const part of parts) {
    if (node == null) break
    node = node[part]
  }
  if (node == null) {
    node = DICTS.ru
    for (const part of parts) {
      if (node == null) break
      node = node[part]
    }
  }
  if (typeof node !== 'string') return key
  return node.replace(/\{\{(\w+)\}\}/g, (_, name) =>
    vars[name] != null ? String(vars[name]) : '',
  )
}

export function getDict() {
  return DICTS[current] || DICTS.ru
}

export function setLocale(code) {
  current = code === 'en' ? 'en' : 'ru'
  localStorage.setItem(STORAGE_KEY, current)
  document.documentElement.lang = current
  applyI18n()
  window.dispatchEvent(new CustomEvent('drakonsk:locale', { detail: current }))
  return current
}

function fillNode(el, value) {
  if (el.hasAttribute('data-i18n-html')) {
    el.innerHTML = value
  } else {
    el.textContent = value
  }
}

function setMetaContent(selector, value) {
  const el = document.querySelector(selector)
  if (el) el.setAttribute('content', value)
}

export function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n')
    if (!key) return
    fillNode(el, t(key))
  })

  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const spec = el.getAttribute('data-i18n-attr')
    if (!spec) return
    spec.split(',').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim())
      if (attr && key) el.setAttribute(attr, t(key))
    })
  })

  const titleKey = document.body?.dataset?.titleKey
  const descKey = document.body?.dataset?.descKey
  const title = titleKey ? t(titleKey) : ''
  const description = descKey ? t(descKey) : ''

  if (title) {
    document.title = title
  }

  const desc = document.querySelector('meta[name="description"]')
  if (desc && description) {
    desc.setAttribute('content', description)
  }

  // Браузерный UX; краулеры и превью читают статику из HTML.
  if (title) {
    setMetaContent('meta[property="og:title"]', title)
    setMetaContent('meta[name="twitter:title"]', title)
  }
  if (description) {
    setMetaContent('meta[property="og:description"]', description)
    setMetaContent('meta[name="twitter:description"]', description)
  }

  setMetaContent(
    'meta[property="og:locale"]',
    current === 'en' ? 'en_US' : 'ru_RU',
  )
}

export function initI18n() {
  current = detectLocale()
  document.documentElement.lang = current
  applyI18n()
  return current
}
