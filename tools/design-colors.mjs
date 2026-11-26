/**
 * Design-time palette tool: derives the per-theme token map from the nine
 * required gradients and verifies WCAG contrast for every text token against
 * every surface it can sit on. The emitted TS snippet is what lives in
 * `src/client/themes.ts` (already pasted — this tool exists to re-derive and
 * re-audit after any palette change).
 *
 * Run: npm run check:contrast   (plain Node, no dependencies)
 * Exit code 0 = every pairing clears its target ratio.
 */

/** The nine required gradients: [id, top, bottom]. */
const GRADIENTS = [
  ['apricot', '#fffbf5', '#fff3e6'],
  ['mistblue', '#f5faff', '#e8f2ff'],
  ['mint', '#f5fff9', '#e6f7ee'],
  ['peach', '#fff5f7', '#ffe8ed'],
  ['taro', '#f9f5ff', '#f0e8ff'],
  ['seasalt', '#f7f9fb', '#edf1f5'],
  ['gooseyellow', '#fffdf2', '#fff6d9'],
  ['celadon', '#f4fafa', '#e4f2f2'],
  ['beanpaste', '#fbf5f5', '#f7e8e8'],
]

// ---------- color math ----------
const hex2rgb = (h) => {
  const n = parseInt(h.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const rgb2hex = ([r, g, b]) =>
  '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')
const mix = (a, b, t) => a.map((v, i) => v * (1 - t) + b[i] * t)
const BLACK = [0, 0, 0]
const WHITE = [255, 255, 255]

function rgb2hsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return [0, 0, l]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let h
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0))
  else if (max === g) h = (b - r) / d + 2
  else h = (r - g) / d + 4
  return [h * 60, s, l]
}
function hsl2rgb([h, s, l]) {
  if (s === 0) { const v = l * 255; return [v, v, v] }
  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1
    if (t > 1) t -= 1
    if (t < 1 / 6) return p + (q - p) * 6 * t
    if (t < 1 / 2) return q
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
    return p
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s
  const p = 2 * l - q
  return [hue2rgb(p, q, h / 360 + 1 / 3) * 255, hue2rgb(p, q, h / 360) * 255, hue2rgb(p, q, h / 360 - 1 / 3) * 255]
}

const lum = ([r, g, b]) => {
  const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4) }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
const contrast = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

// ---------- derivation ----------
/** Dark text color with hue pulled from `base`, lightness lowered until AA is met. */
function deriveText(base, targetRatio, satCap) {
  const [h, s] = rgb2hsl(base)
  const sat = Math.min(s, satCap)
  for (let l = 0.45; l >= 0.02; l -= 0.005) {
    const rgb = hsl2rgb([h, sat, l])
    if (contrast(rgb, base) >= targetRatio) return rgb
  }
  return [20, 20, 20]
}

const out = []
let failures = 0

for (const [id, topHex, bottomHex] of GRADIENTS) {
  const top = hex2rgb(topHex)
  const bottom = hex2rgb(bottomHex)

  // Surfaces first: text must clear the DARKEST surface it can sit on, so the
  // entity surfaces below are built BEFORE the text tokens and the text is
  // derived against the darkest of them all.
  const layer = mix(top, WHITE, 0.5)          // bg-layer-1/2/3 + card base
  const overlay = mix(bottom, BLACK, 0.05)    // bg-overlay: base darkest surface
  const card = mix(top, WHITE, 0.7)           // card-fill: near white
  const cardHover = mix(bottom, WHITE, 0.45)  // card-fill-hover: a touch deeper
  const sidebar = mix(bottom, BLACK, 0.04)    // sidebar fill: subtle depth

  // Entity surfaces the native design drives with `--dsw-specific-*` tokens
  // (composer/input card, menus & dialogs, selects, tips, message bubbles,
  // sidebar nav states). A shipped skin must colour these too or they stay
  // flat native white under a tinted page (the dsh-bloom-theme precedent).
  // `ink` is a fixed mid-dark anchor in the theme's own hue, so the surface
  // ratios never depend on the text colours they are audited against.
  const [bh, bs] = rgb2hsl(bottom)
  const ink = hsl2rgb([bh, Math.min(bs, 0.35), 0.35])
  const panel = mix(bottom, WHITE, 0.15)       // input-major / menu / login-input
  const well = overlay                         // selector / tip (pairs with sidebar-fill)
  const bubble = mix(bottom, ink, 0.05)        // message bubble seat
  const bubbleHi = mix(bottom, ink, 0.12)      // highlighted bubble: one step deeper
  const navHover = mix(sidebar, ink, 0.06)     // sidebar nav hover
  const navActive = mix(sidebar, ink, 0.13)    // sidebar nav active
  const navAccent = mix(sidebar, ink, 0.20)    // sidebar nav active accent

  const darkest = [overlay, panel, well, bubble, bubbleHi, navHover, navActive, navAccent]
    .reduce((a, b) => (lum(a) <= lum(b) ? a : b))

  // Text: primary 7:1, secondary 5.5:1, tertiary AA 4.5:1 — derived against
  // the darkest surface so every lighter pairing passes with margin.
  const primary = deriveText(darkest, 7, 0.35)
  const secondary = deriveText(darkest, 5.5, 0.3)
  const tertiary = deriveText(darkest, 4.5, 0.25)

  // Borders & hover: tinted alpha derived from primary (integer channels).
  const [pr, pg, pb] = primary.map(Math.round)
  const border = (a) => `rgba(${pr}, ${pg}, ${pb}, ${a})`

  const tokens = {
    '--dsw-alias-bg-base': `linear-gradient(180deg, ${topHex} 0%, ${bottomHex} 100%)`,
    '--sgl-solid': bottomHex,
    '--dsw-alias-bg-layer-1': rgb2hex(layer),
    '--dsw-alias-bg-layer-2': rgb2hex(layer),
    '--dsw-alias-bg-layer-3': rgb2hex(layer),
    '--dsw-alias-bg-overlay': rgb2hex(overlay),
    '--dsw-alias-card-fill': rgb2hex(card),
    '--dsw-alias-card-fill-hover': rgb2hex(cardHover),
    '--dsw-alias-label-primary': rgb2hex(primary),
    '--dsw-alias-label-secondary': rgb2hex(secondary),
    '--dsw-alias-label-tertiary': rgb2hex(tertiary),
    '--dsw-alias-border-l1': border(0.1),
    '--dsw-alias-border-l2': border(0.16),
    '--dsw-alias-border-l3': border(0.22),
    '--dsw-alias-interactive-bg-hover': `rgba(${pr}, ${pg}, ${pb}, 0.06)`,
    '--dsw-specific-sidebar-fill': rgb2hex(sidebar),
    '--dsw-specific-input-major': rgb2hex(panel),
    '--dsw-specific-login-input': rgb2hex(panel),
    '--dsw-specific-menu': rgb2hex(panel),
    '--dsw-specific-selector': rgb2hex(well),
    '--dsw-specific-tip': rgb2hex(well),
    '--dsw-specific-bubble': rgb2hex(bubble),
    '--dsw-specific-bubble-highlight': rgb2hex(bubbleHi),
    '--dsw-specific-sidebar-nav-item-hover': rgb2hex(navHover),
    '--dsw-specific-sidebar-nav-item-active': rgb2hex(navActive),
    '--dsw-specific-sidebar-nav-item-active-accent': rgb2hex(navAccent),
  }

  // Verify: every text token against every background it can sit on.
  const backgrounds = {
    top, bottom, layer, overlay, card, cardHover, sidebar,
    hoverOnCard: mix(card, primary, 0.06),
    hoverOnLayer: mix(layer, primary, 0.06),
    panel, well, bubble, bubbleHi, navHover, navActive, navAccent,
  }
  const textTokens = { primary, secondary, tertiary }
  const minimums = { primary: 7, secondary: 4.5, tertiary: 4.5 }
  for (const [tName, tRgb] of Object.entries(textTokens)) {
    for (const [bName, bRgb] of Object.entries(backgrounds)) {
      const ratio = contrast(tRgb, bRgb)
      const need = minimums[tName]
      if (ratio < need) {
        failures++
        console.error(`FAIL ${id} ${tName} on ${bName}: ${ratio.toFixed(2)} < ${need}`)
      }
    }
  }

  const worst = Math.min(
    ...Object.values(textTokens).flatMap((t) => Object.values(backgrounds).map((b) => contrast(t, b))),
  )
  out.push({ id, top: topHex, bottom: bottomHex, tokens, worst: Number(worst.toFixed(2)) })
}

// ---------- report ----------
console.log('\n// ---- derived palette (worst = lowest text contrast in the theme) ----')
for (const t of out) {
  console.log(`// ${t.id}  worst=${t.worst}:1  top=${t.top} bottom=${t.bottom}`)
}
console.log(failures === 0 ? '\nALL CONTRAST CHECKS PASSED' : `\n${failures} FAILURES`)

// Emit a TS snippet matching src/client/themes.ts for diffing after changes.
console.log('\n// ---- TS snippet ----')
for (const t of out) {
  console.log(`  { id: '${t.id}', top: '${t.top}', bottom: '${t.bottom}', tokens: {`)
  for (const [k, v] of Object.entries(t.tokens)) console.log(`    '${k}': '${v}',`)
  console.log('  }, },')
}

if (failures > 0) process.exitCode = 1
