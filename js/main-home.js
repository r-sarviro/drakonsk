import { bootChrome } from './chrome.js'
import { hero } from './pixel-sprites.js'

bootChrome({ isRoot: true, inHero: true })

const heroEl = document.querySelector('[data-hero]')
if (heroEl) {
  hero(heroEl)
}
