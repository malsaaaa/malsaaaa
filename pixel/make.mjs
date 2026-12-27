// Draws the README's pixel art as SVG. Run from the repo root: node pixel/make.mjs
import { readFileSync, writeFileSync } from 'node:fs'
const FONT = {
  A: '01110 10001 10001 11111 10001 10001 10001', B: '11110 10001 11110 10001 10001 10001 11110', C: '01111 10000 10000 10000 10000 10000 01111',
  D: '11110 10001 10001 10001 10001 10001 11110', E: '11111 10000 10000 11110 10000 10000 11111', F: '11111 10000 10000 11110 10000 10000 10000',
  G: '01111 10000 10000 10011 10001 10001 01111', H: '10001 10001 10001 11111 10001 10001 10001', I: '11111 00100 00100 00100 00100 00100 11111',
  J: '00111 00010 00010 00010 00010 10010 01100', K: '10001 10010 10100 11000 10100 10010 10001', L: '10000 10000 10000 10000 10000 10000 11111',
  M: '10001 11011 10101 10101 10001 10001 10001', N: '10001 11001 10101 10011 10001 10001 10001', O: '01110 10001 10001 10001 10001 10001 01110',
  P: '11110 10001 10001 11110 10000 10000 10000', Q: '01110 10001 10001 10001 10101 10010 01101', R: '11110 10001 10001 11110 10100 10010 10001',
  S: '01111 10000 10000 01110 00001 00001 11110', T: '11111 00100 00100 00100 00100 00100 00100', U: '10001 10001 10001 10001 10001 10001 01110',
  V: '10001 10001 10001 10001 10001 01010 00100', W: '10001 10001 10001 10101 10101 11011 10001', X: '10001 01010 00100 00100 00100 01010 10001',
  Y: '10001 01010 00100 00100 00100 00100 00100', Z: '11111 00001 00010 00100 01000 10000 11111',
  0: '01110 10011 10101 10101 10101 11001 01110', 8: '01110 10001 10001 01110 10001 10001 01110', 3: '11110 00001 00001 01110 00001 00001 11110',
  '-': '00000 00000 00000 11111 00000 00000 00000', '.': '00000 00000 00000 00000 00000 01100 01100', '&': '01100 10010 10100 01000 10101 10010 01101',
  '+': '00000 00100 00100 11111 00100 00100 00000', ' ': '00000 00000 00000 00000 00000 00000 00000',
}
const C = { bg: '#0d1b2a', panel: '#1b263b', line: '#415a77', text: '#f1faee', teal: '#5eead4', orange: '#ff7b39', yellow: '#ffd166', water: '#1d4e89', water2: '#2b6cb0' }
const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${extra}/>`
const width = (s, p) => (s.length * 6 - 1) * p
function text(s, x, y, p, fill) {
  let out = ''
  ;[...s.toUpperCase()].forEach((ch, i) => {
    const g = FONT[ch]
    if (!g) throw new Error('no glyph for ' + ch)
    g.split(' ').forEach((row, r) => [...row].forEach((bit, c) => { if (bit === '1') out += `M${x + (i * 6 + c) * p} ${y + r * p}h${p}v${p}h-${p}z` }))
  })
  return `<path fill="${fill}" d="${out}"/>`
}
const svg = (w, h, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" role="img" aria-label="${label.replace(/&/g, '&amp;')}">${body}</svg>\n`
// A panel with stepped (pixel) corners.
const panel = (x, y, w, h, fill, p = 4) => rect(x + p, y, w - 2 * p, h, fill) + rect(x, y + p, w, h - 2 * p, fill)
const save = (name, s) => writeFileSync(new URL(name, import.meta.url), s)

const water = (w, y, h) => {
  let s = rect(0, y, w, h, C.water)
  for (let x = 0; x < w; x += 48) s += rect(x + 8, y + 8, 16, 4, C.water2) + rect(x + 32, y + 20, 12, 4, C.water2)
  return s
}
// A small koi, one character per pixel: o orange, w white, k eye.
const KOI = ['......ooo.....', 'o...oowwooo...', 'oo.oowwwoooko.', 'ooooooooowwooo', 'oo.ooooowwooo.', 'o...oooooooo..', '......ooo.....']
const koi = (x, y, p) => KOI.map((row, r) => [...row].map((c, i) => (c === '.' ? '' : rect(x + i * p, y + r * p, p, p, { o: C.orange, w: C.text, k: C.bg }[c]))).join('')).join('')

// Header
{
  const W = 880, H = 260
  let s = panel(0, 0, W, H, C.bg, 8)
  for (let i = 0; i < 46; i++) { const x = (i * 197 + 31) % (W - 24) + 12, y = (i * 83 + 17) % 170 + 10; if (x > 140 && x < 740 && y > 30) continue; s += rect(x, y, 4, 4, i % 5 ? C.line : C.yellow, i % 3 ? '' : ' class="t"') }
  // moon
  s += panel(786, 24, 56, 56, C.yellow, 12) + panel(806, 20, 44, 44, C.bg, 12)
  const name = 'SYED DANISH'
  s += text(name, (W - width(name, 9)) / 2 + 5, 49, 9, C.water) + text(name, (W - width(name, 9)) / 2, 44, 9, C.text)
  const role = 'SOFTWARE DEVELOPER'
  s += text(role, (W - width(role, 4)) / 2, 128, 4, C.teal)
  const sub = 'FULL-STACK & AI-ASSISTED'
  const sx = (W - width(sub, 3)) / 2
  s += text(sub, sx, 172, 3, C.yellow) + rect(sx + width(sub, 3) + 9, 172, 12, 21, C.yellow, ' class="c"')
  s += water(W - 16, 212, 40).replace(/x="(\d+)"/g, (_, x) => `x="${+x + 8}"`) + `<g class="f">${koi(70, 218, 4)}</g>`
  const style = '<style>.c{animation:b 1s steps(1) infinite}.t{animation:b 2.4s steps(1) infinite}@keyframes b{50%{opacity:0}}.f{animation:s 14s steps(70) infinite}@keyframes s{to{transform:translateX(680px)}}</style>'
  save('header.svg', svg(W, H, 'Syed Danish, software developer: full-stack and AI-assisted', style + s))
}
// Section headings
for (const [file, label] of Object.entries({ stack: 'WHAT I WORK WITH', stats: 'GITHUB STATS', projects: 'FEATURED PROJECTS', more: 'MORE PROJECTS', now: 'CURRENTLY' })) {
  const W = width(label, 3) + 76
  save(`h-${file}.svg`, svg(W, 45, label, panel(0, 0, W, 45, C.bg) + rect(16, 14, 8, 8, C.orange) + rect(24, 22, 8, 8, C.teal) + rect(16, 22, 8, 8, C.yellow) + text(label, 48, 12, 3, C.text)))
}
// Tools, as an inventory
{
  const tools = ['FLUTTER', 'DART', 'KOTLIN', 'JAVA', 'REACT', 'NEXT.JS', 'TYPESCRIPT', 'TAILWIND', 'NODE.JS', 'EXPRESS', 'LARAVEL', 'PHP', 'PYTHON', 'FLASK', 'FIREBASE', 'POSTGRESQL', 'PRISMA', 'MONGODB', 'MYSQL', 'GIT', 'ACTIONS', 'DOCKER', 'VITE', 'ELECTRON']
  // Official logos (Devicon, MIT), embedded because GitHub does not let an SVG load other files.
  const file = { TAILWIND: 'tailwindcss', 'NODE.JS': 'nodejs', 'NEXT.JS': 'nextjs', ACTIONS: 'githubactions', VITE: 'vitejs' }
  const logo = (t, x, y) => `<image x="${x}" y="${y}" width="24" height="24" href="data:image/svg+xml;base64,${readFileSync(new URL(`logos/${file[t] ?? t.toLowerCase()}.svg`, import.meta.url)).toString('base64')}"/>`
  const cols = 4, cw = 212, ch = 48, W = cols * cw + 16, H = Math.ceil(tools.length / cols) * ch + 16
  let s = panel(0, 0, W, H, C.bg, 8)
  tools.forEach((t, i) => { const x = 8 + (i % cols) * cw, y = 8 + Math.floor(i / cols) * ch; s += panel(x + 4, y + 4, cw - 8, ch - 8, C.panel) + panel(x + 10, y + 8, 32, 32, C.text) + logo(t, x + 14, y + 12) + text(t, x + 52, y + 17, 2, C.text) })
  save('tools-logos.svg', svg(W, H, 'Tools: ' + tools.join(', ').toLowerCase(), s))
}
// Divider
save('water.svg', svg(880, 32, 'water', water(880, 0, 32) + koi(420, 2, 4)))
console.log('ok')
