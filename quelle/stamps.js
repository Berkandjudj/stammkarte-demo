// Zeichnet die Stempelreihe. Wird vom Server (Wallet-Bild) und von der App benutzt.
{
  const g = (inner, w = 2) => `<g fill="none" stroke="C" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`
  const icons = {
    schere: g('<circle cx="7" cy="18" r="3.4"/><circle cx="17" cy="18" r="3.4"/><path d="M8.8 15.1 16.5 3M15.2 15.1 7.5 3"/>', 2.4),
    rasierer: g('<path d="M8 9h8v9.500a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3zM7 9V5h10v4M7 5V2.800M10.300 5V2.800M13.700 5V2.800M17 5V2.800M12 12.500v3"/>'),
    bart: '<path fill="C" d="M12 9.200C10.700 7 7.400 6.700 6 9c-.9 1.500-2.300 2.200-4.200 1.700.5 4.400 7.400 6.600 10.200 2.600 2.800 4 9.700 1.800 10.200-2.600-1.900.5-3.300-.2-4.200-1.700-1.400-2.300-4.700-2-6 .2z"/>',
    kamm: g('<path d="M3 6.500h18v4H3zM4.500 10.500V18M7.500 10.500V18M10.500 10.500V18M13.500 10.500V18M16.500 10.500V18M19.500 10.500V18"/>'),
    foehn: g('<path d="M9 4h9l3-1v9l-3-1H9a3.500 3.500 0 0 1 0-7zM8 11l1.500 8.500h4L12.500 11"/><circle cx="9" cy="7.500" r=".6"/>'),
    stange: g('<path d="M8 6h8v12H8zM7 6V4.500A1.500 1.500 0 0 1 8.500 3h7A1.500 1.500 0 0 1 17 4.500V6M7 18v1.500A1.500 1.500 0 0 0 8.500 21h7a1.500 1.500 0 0 0 1.500-1.500V18M8 11.500 16 7M8 16.500 16 12"/>'),
    kaffee: g('<path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10.5h1.5a2.7 2.7 0 0 1 0 5.4H16M8 3v2.5M12 3v2.5"/>', 2.4),
    becher: g('<path d="M6.500 8.500h11L16 21.500H8zM5.500 8.500h13M7.500 8.500 8.500 4h7l1 4.500M7.300 13.500h9.400"/>'),
    bohne: g('<ellipse cx="12" cy="12" rx="6.500" ry="9" transform="rotate(35 12 12)"/><path d="M16.500 5.300c-1.500 3.500-7 4.200-8.200 7.200-.8 2-.6 4-1 6"/>'),
    croissant: g('<path d="M2.500 16.500C3 9.500 7 5.500 12 5.500s9 4 9.500 11c-2 1.300-4.300.6-5.200-1.500-.9-1.700-2.300-2.700-4.300-2.700S8.600 13.300 7.700 15c-.9 2.100-3.200 2.800-5.200 1.500zM9.700 5.900l.3 6.600M14.300 5.900l-.3 6.600M5 9.800l3.200 4.400M19 9.800l-3.200 4.400"/>'),
    kuchen: g('<path d="M3 12 19 5.500a2 2 0 0 1 2 2V12zM3 12v7h18v-7M3 15.500h18"/><circle cx="12.500" cy="4.500" r="1.600"/>'),
    stern: '<path fill="C" d="m12 2.6 2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/>',
    lack: g('<path d="M9.500 9.500 10 2.500h4l.5 7zM8.500 9.500h7l2 3v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-7zM6.500 15.500h11"/>'),
    lippen: g('<path d="M9 12V6.500l5-3.500q1 0 1 1v8M7.500 12h9v3.500h-9zM6.500 15.500h11V21.500h-11z"/>'),
    auge: g('<path d="M2.500 9c3 5 6 7 9.500 7s6.500-2 9.500-7M12 16v4M7.500 14.800 5.800 18.300M16.500 14.800l1.700 3.500M4.300 11.700 2 14M19.700 11.700 22 14"/>', 2.200),
    blume: g('<circle cx="12" cy="12" r="2.500"/><path d="M12 9.500c-3-2.500-2.500-7 0-7s3 4.500 0 7zM12 14.500c3 2.500 2.500 7 0 7s-3-4.500 0-7zM9.500 12c-2.500 3-7 2.500-7 0s4.500-3 7 0zM14.500 12c2.500-3 7-2.500 7 0s-4.500 3-7 0z"/>'),
    spiegel: g('<circle cx="12" cy="8.500" r="6.500"/><path d="M12 15v6.500M9 9.500 13 5.500"/>', 2.200),
    auto: '<path d="M3 16.5v-3.700l2.300-1 2-4.600A2 2 0 0 1 9.100 6h5.800a2 2 0 0 1 1.800 1.200l2 4.600 2.300 1v3.700z" fill="none" stroke="C" stroke-width="2.200" stroke-linejoin="round"/><path d="M6 11.500h12" stroke="C" stroke-width="2"/><circle cx="7.300" cy="17" r="2.300" fill="C"/><circle cx="16.700" cy="17" r="2.300" fill="C"/>',
    tropfen: '<path fill="C" d="M12 2c4 5 7 8.300 7 12.200A7 7 0 0 1 5 14.200C5 10.300 8 7 12 2z"/>',
    schaum: g('<circle cx="8.500" cy="14.500" r="5.500"/><circle cx="17.500" cy="8" r="3.500"/><circle cx="18" cy="18" r="2"/><path d="M5.800 13.500a3 3 0 0 1 2.200-2"/>'),
    felge: g('<circle cx="12" cy="12" r="9.300"/><circle cx="12" cy="12" r="2"/><path d="M12 10V5M13.900 11.400l4.700-1.600M13.200 13.600l2.900 4M10.800 13.600l-2.900 4M10.100 11.400 5.400 9.800"/>'),
    glanz: '<path fill="C" d="M10 4c.9 5 2.500 6.600 7.500 7.500-5 .9-6.600 2.500-7.500 7.500-.9-5-2.500-6.600-7.500-7.500 5-.9 6.600-2.500 7.500-7.500zM18.500 2c.4 2.300 1.200 3.100 3.500 3.500-2.300.4-3.100 1.200-3.500 3.500-.4-2.300-1.200-3.100-3.500-3.500 2.300-.4 3.100-1.200 3.500-3.500zM18.500 15c.4 2.300 1.200 3.100 3.500 3.500-2.300.4-3.100 1.200-3.500 3.500-.4-2.300-1.200-3.100-3.500-3.500 2.300-.4 3.100-1.200 3.500-3.500z"/>',
    essen: g('<path d="M5 3v5a3 3 0 0 0 6 0V3M8 3v18M17 21v-7h-3V8c0-3 1.500-5 3-5z"/>', 2.200),
    doener: g('<path d="M12 1.500v2M12 20.500v2M6 5.500a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2l-3 13a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM6.700 8.500c3 1.500 7.500 1.500 10.600 0M7.700 12.800c2.600 1.200 6 1.200 8.600 0"/>'),
    burger: g('<path d="M3.500 10C3.500 6 7 4 12 4s8.500 2 8.500 6zM3 13.500c1.500 1.300 3 1.300 4.500 0s3-1.300 4.500 0 3 1.300 4.500 0 3-1.300 4.500 0M4 17h16v.5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"/>'),
    pommes: g('<path d="M4.500 10.500h15L17.500 21.500h-11zM7 10.500V4.500h3v6M10 10.500v-8h3.500v8M13.500 10.500V4.500h3v6"/>'),
    pizza: g('<path d="M3 6.500C8.500 3 15.500 3 21 6.500L12 21.500zM4.800 9.500C9.300 7 14.700 7 19.200 9.500"/><circle cx="10" cy="12.300" r=".8"/><circle cx="13.800" cy="13.500" r=".8"/>'),
    trinken: g('<path d="M6 8h12l-1.500 13.500h-9zM12 8l1.500-6H17M6.500 12.500h11"/>'),
    haken: '<path fill="none" stroke="C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="m5 12.8 4.6 4.7L19 7"/>'
  }
  const icon = (name, color) => (icons[name] || icons.haken).replaceAll('C"', color + '"')

  // Liefert ein SVG im Format 375x144 (Maß des Wallet-Bildes). logo und banner sind Bilder als data:-Adresse.
  let nr = 0
  const stampsSvg = ({ stamps, goal, symbol, color, logo, banner }) => {
    const cols = goal <= 5 ? goal : Math.ceil(goal / 2), rows = goal <= 5 ? 1 : 2, id = 'sl' + nr++
    const r = Math.min(24, (335 / cols - 10) / 2, rows === 1 ? 32 : 24)
    const gap = Math.min(18, (335 - cols * 2 * r) / Math.max(1, cols - 1))
    let out = banner ? `<image href="${banner}" width="375" height="144" preserveAspectRatio="xMidYMid slice"/><path fill="#000" fill-opacity=".38" d="M0 0h375v144H0z"/>` : ''
    if (symbol === 'logo' && logo) out += `<clipPath id="${id}"><circle cx="12" cy="12" r="19"/></clipPath>`
    for (let i = 0; i < goal; i++) {
      const row = Math.floor(i / cols), inRow = row === rows - 1 ? goal - cols * row : cols
      const width = inRow * 2 * r + (inRow - 1) * gap
      const cx = 187.5 - width / 2 + r + (i % cols) * (2 * r + gap)
      const cy = rows === 1 ? 72 : 72 + (row ? 1 : -1) * (r + 6)
      const on = i < stamps, s = r * 1.15 / 24
      out += `<circle cx="${cx}" cy="${cy}" r="${r - 1}" fill="#fff" fill-opacity="${on ? 1 : .13}" stroke="#fff" stroke-opacity="${on ? 1 : .55}" stroke-width="1.5"/>`
      if (on) out += `<g transform="translate(${cx - 12 * s} ${cy - 12 * s}) scale(${s})">${symbol === 'logo' && logo ? `<image href="${logo}" x="-4" y="-4" width="32" height="32" clip-path="url(#${id})"/>` : icon(symbol, color)}</g>`
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 375 144" width="375" height="144">${out}</svg>`
  }
  globalThis.Stamps = { stampsSvg, icon, names: Object.keys(icons) }
}
