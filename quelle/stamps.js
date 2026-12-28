// Zeichnet die Stempelreihe. Wird vom Server (Wallet-Bild) und von der App benutzt.
{
  const icons = {
    schere: '<g fill="none" stroke="C" stroke-width="2.4" stroke-linecap="round"><circle cx="7" cy="18" r="3.4"/><circle cx="17" cy="18" r="3.4"/><path d="M8.8 15.1 16.5 3M15.2 15.1 7.5 3"/></g>',
    kaffee: '<g fill="none" stroke="C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10.5h1.5a2.7 2.7 0 0 1 0 5.4H16M8 3v2.5M12 3v2.5"/></g>',
    stern: '<path fill="C" d="m12 2.6 2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/>',
    auto: '<path d="M3 16.5v-3.700l2.300-1 2-4.600A2 2 0 0 1 9.100 6h5.800a2 2 0 0 1 1.800 1.200l2 4.600 2.300 1v3.700z" fill="none" stroke="C" stroke-width="2.200" stroke-linejoin="round"/><path d="M6 11.500h12" stroke="C" stroke-width="2"/><circle cx="7.300" cy="17" r="2.300" fill="C"/><circle cx="16.700" cy="17" r="2.300" fill="C"/>',
    essen: '<g fill="none" stroke="C" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3v5a3 3 0 0 0 6 0V3M8 3v18M17 21v-7h-3V8c0-3 1.500-5 3-5z"/></g>',
    haken: '<path fill="none" stroke="C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="m5 12.8 4.6 4.7L19 7"/>'
  }
  const icon = (name, color) => (icons[name] || icons.haken).replaceAll('C"', color + '"')

  // Liefert ein SVG im Format 375x144 (Maß des Wallet-Bildes).
  const stampsSvg = ({ stamps, goal, symbol, color }) => {
    const cols = goal <= 5 ? goal : Math.ceil(goal / 2), rows = goal <= 5 ? 1 : 2
    const r = Math.min(24, (335 / cols - 10) / 2, rows === 1 ? 32 : 24)
    const gap = Math.min(18, (335 - cols * 2 * r) / Math.max(1, cols - 1))
    let out = ''
    for (let i = 0; i < goal; i++) {
      const row = Math.floor(i / cols), inRow = row === rows - 1 ? goal - cols * row : cols
      const width = inRow * 2 * r + (inRow - 1) * gap
      const cx = 187.5 - width / 2 + r + (i % cols) * (2 * r + gap)
      const cy = rows === 1 ? 72 : 72 + (row ? 1 : -1) * (r + 6)
      const on = i < stamps, s = r * 1.15 / 24
      out += `<circle cx="${cx}" cy="${cy}" r="${r - 1}" fill="#fff" fill-opacity="${on ? 1 : .13}" stroke="#fff" stroke-opacity="${on ? 1 : .55}" stroke-width="1.5"/>`
      if (on) out += `<g transform="translate(${cx - 12 * s} ${cy - 12 * s}) scale(${s})">${icon(symbol, color)}</g>`
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 375 144" width="375" height="144">${out}</svg>`
  }
  globalThis.Stamps = { stampsSvg, icon, names: Object.keys(icons) }
}
