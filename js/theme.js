const STORAGE_KEY = 'drakonsk-theme'

export function getTheme() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'day' || saved === 'night') return saved
  return 'day'
}

export function setTheme(theme) {
  const next = theme === 'night' ? 'night' : 'day'
  document.documentElement.setAttribute('data-theme', next)
  localStorage.setItem(STORAGE_KEY, next)
  return next
}

export function toggleTheme() {
  return setTheme(getTheme() === 'night' ? 'day' : 'night')
}

export function initTheme() {
  return setTheme(getTheme())
}
