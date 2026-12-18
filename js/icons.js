/** Pixel 16×16 glyphs from Cheshuevo design-system (sun / moon). */

const GLYPHS = {
  sun: [
    '.......##.......',
    '.......##.......',
    '..#....##....#..',
    '...#........#...',
    '.....######.....',
    '....########....',
    '....########....',
    '###.########.###',
    '###.########.###',
    '....########....',
    '....########....',
    '.....######.....',
    '...#........#...',
    '..#....##....#..',
    '.......##.......',
    '.......##.......',
  ],
  moon: [
    '................',
    '......####......',
    '....####........',
    '...####.........',
    '..####..........',
    '..###...........',
    '.####...........',
    '.####...........',
    '.####...........',
    '.#####..........',
    '..#####......#..',
    '..#######..###..',
    '...###########..',
    '....#########...',
    '......#####.....',
    '................',
  ],
}

function glyphRects(rows) {
  const rects = []
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      if (row[x] !== '#') {
        x += 1
        continue
      }
      let width = 1
      while (row[x + width] === '#') width += 1
      rects.push(`<rect x="${x}" y="${y}" width="${width}" height="1" />`)
      x += width
    }
  })
  return rects.join('')
}

export function iconSvg(name) {
  const rows = GLYPHS[name]
  if (!rows) return ''
  return `<svg class="px-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">${glyphRects(rows)}</svg>`
}
