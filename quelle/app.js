{
const QR = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 25" shape-rendering="crispEdges"><path fill="#ffffff" d="M0 0h25v25H0z"/><path stroke="#000000" d="M0 0.5h7m2 0h1m1 0h5m2 0h7M0 1.5h1m5 0h1m5 0h5m1 0h1m5 0h1M0 2.5h1m1 0h3m1 0h1m1 0h1m1 0h4m1 0h1m2 0h1m1 0h3m1 0h1M0 3.5h1m1 0h3m1 0h1m1 0h2m4 0h2m2 0h1m1 0h3m1 0h1M0 4.5h1m1 0h3m1 0h1m1 0h1m6 0h2m1 0h1m1 0h3m1 0h1M0 5.5h1m5 0h1m1 0h1m2 0h1m6 0h1m5 0h1M0 6.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M8 7.5h1m2 0h2m1 0h1m1 0h1M0 8.5h1m1 0h5m3 0h2m6 0h5M2 9.5h2m4 0h4m1 0h3m3 0h1m1 0h1M0 10.5h1m1 0h1m1 0h1m1 0h2m1 0h2m2 0h6m4 0h2M0 11.5h1m1 0h2m3 0h1m3 0h1m1 0h1m2 0h4m4 0h1M0 12.5h2m3 0h2m2 0h1m1 0h2m1 0h1m3 0h7M0 13.5h1m1 0h1m5 0h2m6 0h1m2 0h1m2 0h2M0 14.5h1m1 0h1m1 0h3m3 0h3m2 0h2m1 0h1m1 0h1m2 0h2M0 15.5h1m2 0h1m4 0h1m1 0h2m2 0h3m1 0h1m4 0h1M0 16.5h1m2 0h2m1 0h4m1 0h1m4 0h7m1 0h1M8 17.5h1m1 0h1m1 0h5m3 0h1m1 0h3M0 18.5h7m3 0h1m2 0h2m1 0h1m1 0h1m1 0h1m2 0h2M0 19.5h1m5 0h1m1 0h1m3 0h2m2 0h1m3 0h1m2 0h1M0 20.5h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h1m1 0h10M0 21.5h1m1 0h3m1 0h1m1 0h3m6 0h6m1 0h1M0 22.5h1m1 0h3m1 0h1m1 0h5m5 0h2m2 0h1m1 0h1M0 23.5h1m5 0h1m4 0h1m2 0h6m4 0h1M0 24.5h7m1 0h4m6 0h1m2 0h4"/></svg>`
const $ = s => document.querySelector(s)
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const DAY = 864e5, APP = document.body.hasAttribute('data-app'), KEY = APP ? 'stammkarte-app-1' : 'stammkarte-demo-1'
const paths = {
  heute: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2.5V6M16 2.5V6"/>',
  kunden: '<circle cx="9" cy="8" r="3.6"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.8a3.4 3.4 0 0 1 0 6.4M18.5 14.6c1.900.8 3 2.700 3 5.400"/>',
  scan: '<path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M7 12h10"/>',
  nachricht: '<path d="M20 4H4a1.500 1.500 0 0 0-1.500 1.500v10A1.500 1.500 0 0 0 4 17h3v4l5-4h8a1.500 1.500 0 0 0 1.500-1.500v-10A1.500 1.500 0 0 0 20 4z"/>',
  laden: '<path d="M4 10v10h16V10M3 10l1.500-6h15L21 10a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM10 20v-5h4v5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>', ok: '<path d="m5 12.500 4.500 4.500L19 7.500"/>'
}
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${paths[n]}</svg>`

const B = {
  barber: { label: 'Barbershop', name: 'Kante Barbershop', color: '#1246e6', symbol: 'schere', goal: 10, reward: '1 Haarschnitt gratis', cycle: 14, booking: true, useStaff: true,
    staff: ['Emre', 'Luca'], services: ['Haarschnitt', 'Fade + Bart', 'Bart'],
    tpl: ['Heute ist noch was frei. Komm vorbei!', 'Zeit für einen frischen Schnitt?', 'Am Samstag haben wir länger offen.'] },
  cafe: { label: 'Café', name: 'Café Morgenrot', color: '#8a3f1c', symbol: 'kaffee', goal: 8, reward: '1 Kaffee gratis', cycle: 5, booking: false, useStaff: false,
    staff: [], services: ['Tisch für 2', 'Tisch für 4'],
    tpl: ['Heute ab 15 Uhr: Kuchen frisch aus dem Ofen.', 'Lange nicht gesehen. Lust auf einen Kaffee?', 'Neue Bohne da. Komm probieren!'] },
  kosmetik: { label: 'Kosmetik', name: 'Studio Samt', color: '#a3265f', symbol: 'stern', goal: 6, reward: '1 Maniküre gratis', cycle: 28, booking: true, useStaff: true,
    staff: ['Mara', 'Selin'], services: ['Gesichtspflege', 'Maniküre', 'Wimpern'],
    tpl: ['Diese Woche ist noch ein Termin frei.', 'Zeit für deine nächste Behandlung?', 'Neu bei uns: Wimpernlifting.'] }
}
const COLORS = ['#1246e6', '#0b6e8f', '#111114', '#1c6b3c', '#8a3f1c', '#a3265f', '#6a35c9']
const NAMES = ['Jonas Keller', 'Aylin Demir', 'Ben Hoffmann', 'Can Yildiz', 'Clara Vogt', 'David Roth', 'Elif Kaya', 'Finn Schuster', 'Hanna Beck', 'Ilias Popov', 'Jana Wolf', 'Kerem Aksoy', 'Lea Brandt', 'Marco Russo', 'Mia Lorenz', 'Nico Albrecht', 'Noah Seidel', 'Paul Winter', 'Sara Haddad', 'Tim Krause', 'Tom Berger', 'Yusuf Aslan', 'Zoe Franke', 'Leon Maurer']

const dayKey = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18]
// Die nächsten offenen Tage (sonntags zu). Heute zählt nur, solange noch eine Stunde übrig ist.
const openDays = () => {
  const out = [], n = new Date()
  for (let i = 0; out.length < 6; i++) {
    const d = new Date(n.getFullYear(), n.getMonth(), n.getDate() + i, 12)
    if (d.getDay() === 0 || (i === 0 && n.getHours() >= 17)) continue
    out.push({ key: dayKey(d), i, name: i === 0 ? 'Heute' : i === 1 ? 'Morgen' : d.toLocaleDateString('de-DE', { weekday: 'long' }), short: i === 0 ? 'Heute' : i === 1 ? 'Morgen' : d.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric' }), long: d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }) })
  }
  return out
}

function seed(kind) {
  const p = B[kind], now = Date.now()
  const customers = NAMES.map((name, i) => {
    const late = [2, 7, 11, 16, 20].includes(i)
    const cycle = Math.max(3, p.cycle + [0, 3, -2, 1, -1][i % 5])
    const days = late ? Math.round(cycle * (1.6 + (i % 4) * .35)) : Math.round(cycle * ((i * 37 % 100) / 100))
    return { id: 'k' + i, name, stamps: i === 0 ? p.goal - 2 : i === 5 ? p.goal : (i * 7 + 3) % p.goal, rewards: i % 4 === 0 ? 1 : 0, last: now - days * DAY, cycle, consent: i % 8 !== 3, msg: '' }
  })
  const bookings = []
  openDays().forEach((d, di) => HOURS.forEach(h => (p.staff.length ? p.staff : ['']).forEach((staff, si) => {
    const n = (di * 31 + h * 17 + si * 53) % 10
    if (h >= 14 && h < 17 ? n > 8 : n > 2) bookings.push({ d: d.key, h, staff, name: NAMES[1 + (di * 5 + h * 3 + si * 11) % 23], service: p.services[(h + si + di) % p.services.length] })
  })))
  return {
    kind, seeded: dayKey(now), shop: { ...p, near: 'In der Nähe? Komm kurz rein.' }, customers, bookings, sent: [], me: 'k0',
    tab: 'heute', day: 0, q: '', only: false, to: 'all', draft: '', sheet: null,
    phone: 'lock', os: 'iphone', nts: [], bk: { service: 0, staff: 0, day: 0, h: null }, join: { name: '', ok: false }
  }
}

const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s?.seeded === dayKey(Date.now()) && s.shop) return s } catch {} }
let S, toastTimer, fresh = 0
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch {} }

const me = () => S.customers.find(c => c.id === S.me)
const cust = id => S.customers.find(c => c.id === id)
const daysOff = c => c.last ? Math.floor((Date.now() - c.last) / DAY) : null
const isLate = c => c.last !== null && daysOff(c) >= c.cycle * 1.5
const ago = c => { const d = daysOff(c); return d === null ? 'neu dabei' : d === 0 ? 'heute da' : d === 1 ? 'gestern da' : `vor ${d} Tagen da` }
const target = () => (S.to === 'all' ? S.customers : S.to === 'late' ? S.customers.filter(isLate) : S.customers.filter(c => c.id === S.to))
const reach = () => target().filter(c => c.consent)
const people = n => n === 1 ? '1 Kunde' : n + ' Kunden'
const initials = n => n.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase()
const stampSvg = c => Stamps.stampsSvg({ stamps: c.stamps, goal: S.shop.goal, symbol: S.shop.symbol, color: S.shop.color })
const symb = (color = '#fff') => `<svg viewBox="0 0 24 24" aria-hidden="true">${Stamps.icon(S.shop.symbol, color)}</svg>`

const crew = () => S.shop.useStaff && S.shop.staff.length ? S.shop.staff : ['']
const at = (day, h) => S.bookings.filter(b => b.d === day.key && b.h === h)
const freeStaff = (day, h) => {
  if (day.i === 0 && h <= new Date().getHours()) return []
  const b = at(day, h), c = crew()
  return c[0] === '' ? (b.length ? [] : ['']) : c.filter(s => !b.some(x => x.staff === s))
}
// Längste freie Strecke des Tages, z. B. [14, 17]
const gap = day => {
  let best = null, from = null
  for (const h of [...HOURS, 99]) {
    if (h !== 99 && freeStaff(day, h).length) from ??= h
    else if (from !== null) { const end = HOURS.includes(h) ? h : 19; if (!best || end - from > best[1] - best[0]) best = [from, end]; from = null }
  }
  return best
}

/* ---------- Laden-App ---------- */
const status = `<div class="bar"><span data-clock></span><svg viewBox="0 0 54 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/><rect x="26.500" y=".5" width="23" height="11" rx="3" fill="none" stroke="currentColor" opacity=".5"/><rect x="28" y="2" width="17" height="8" rx="1.800"/><path d="M51 4v4c1.300-.4 1.300-3.600 0-4z"/></svg></div>`

const vHeute = () => {
  const days = openDays(), late = S.customers.filter(isLate).length
  const week = S.customers.filter(c => c.last && daysOff(c) < 7).length
  let h = `<h2>${esc(S.shop.name)}</h2><p class="sub">${new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
  <div class="stats"><button data-a="tab" data-v="kunden" data-late="0"><b>${S.customers.length}</b><span>Karten</span></button><button data-a="tab" data-v="kunden" data-late="0"><b>${week}</b><span>in 7 Tagen da</span></button><button class="${late ? 'late' : ''}" data-a="tab" data-v="kunden" data-late="1"><b>${late}</b><span>lange nicht da</span></button></div>`
  if (S.shop.booking) {
    const day = days[S.day] ?? days[0], g = gap(day)
    h += `<h3>Termine</h3><div class="chips">${days.map((d, i) => `<button data-a="day" data-v="${i}" aria-pressed="${d === day}">${d.short}</button>`).join('')}</div>`
    if (g) h += `<button class="btn" data-a="fill">Freie Zeit anbieten: ${day.name} ${g[0]}–${g[1]} Uhr</button>`
    h += `<p class="note">Tippe auf eine freie Zeit, um selbst einen Termin einzutragen.</p><div class="list" style="margin-top:8px">${HOURS.map(hr => {
      const b = at(day, hr), f = freeStaff(day, hr)
      if (!b.length && !f.length) return ''
      return `<div class="slot"><time>${hr}:00</time><div>${b.map(x => `<button class="${x.pause ? 'pause' : ''}" data-a="bopen" data-v="${S.bookings.indexOf(x)}"><b>${esc(x.name)}</b>${[x.service, S.shop.useStaff ? x.staff : ''].filter(Boolean).map(esc).join(' · ')}</button>`).join('')}${f.map(s => `<button class="free" data-a="slot" data-d="${day.key}" data-h="${hr}" data-v="${esc(s)}"><b>+ Frei</b>${esc(s)}</button>`).join('')}</div></div>`
    }).join('')}</div>`
  } else {
    h += `<h3>Schnell verschicken</h3><div class="list">${S.shop.tpl.map((t, i) => `<button class="row" data-a="tpl" data-v="${i}"><span class="g">${esc(t)}</span></button>`).join('')}</div>`
  }
  const l = S.customers.filter(isLate).sort((a, b) => daysOff(b) / b.cycle - daysOff(a) / a.cycle).slice(0, 3)
  if (l.length) h += `<h3>Lange nicht da</h3><div class="list">${l.map(rowC).join('')}</div>`
  return h
}
const rowC = c => `<button class="row" data-a="open" data-v="${c.id}"><span class="av">${esc(initials(c.name))}</span><span class="g"><b>${esc(c.name)}</b><small class="${isLate(c) ? 'late' : ''}">${ago(c)}${isLate(c) ? `, sonst alle ${c.cycle}` : ''}</small></span><span class="num ${c.stamps >= S.shop.goal ? 'full' : ''}">${c.stamps >= S.shop.goal ? 'Voll' : `${c.stamps}/${S.shop.goal}`}</span></button>`
const listC = () => {
  const q = S.q.trim().toLowerCase()
  const l = S.customers.filter(c => (!S.only || isLate(c)) && c.name.toLowerCase().includes(q)).sort((a, b) => S.only ? daysOff(b) / b.cycle - daysOff(a) / a.cycle : a.name.localeCompare(b.name, 'de'))
  return l.length ? l.map(rowC).join('') : `<p class="row sub">${q ? 'Kein Kunde mit diesem Namen.' : 'Alle Stammkunden waren zuletzt da.'}</p>`
}
const vKunden = () => `<h2>Kunden</h2><div class="seg" style="margin:12px 0 10px"><button data-a="only" data-v="0" aria-pressed="${!S.only}">Alle ${S.customers.length}</button><button data-a="only" data-v="1" aria-pressed="${S.only}">Lange nicht da ${S.customers.filter(isLate).length}</button></div>
  <input class="in" id="q" type="search" placeholder="Name suchen" aria-label="Name suchen" value="${esc(S.q)}"><div class="list" id="lc" style="margin-top:12px">${listC()}</div>`
const vScan = () => { const c = me(), full = c.stamps >= S.shop.goal
  return `<h2>Scannen</h2><p class="sub">Code auf der Karte vom Kunden vor die Kamera halten.</p><div class="finder">${QR}</div>
  <button class="btn" data-a="scan">${full ? 'Volle Karte' : 'Karte'} von ${esc(c.name.split(' ')[0])} scannen</button><p class="note">In der Demo ist die Kamera nachgestellt.</p>` }
const vNachricht = () => {
  const n = reach().length, one = cust(S.to), off = target().length - n
  return `<h2>Nachricht</h2><div class="seg"><button data-a="to" data-v="all" aria-pressed="${S.to === 'all'}">Alle</button><button data-a="to" data-v="late" aria-pressed="${S.to === 'late'}">Lange nicht da</button>${one ? `<button data-a="to" data-v="${one.id}" aria-pressed="true">${esc(one.name.split(' ')[0])}</button>` : ''}</div>
  <textarea class="in" id="draft" maxlength="160" placeholder="Was sollen deine Kunden lesen?" aria-label="Nachricht">${esc(S.draft)}</textarea><p class="count" id="cnt">${S.draft.length}/160</p>
  <div class="chips">${S.shop.tpl.map((t, i) => `<button data-a="tpl" data-v="${i}">${esc(t)}</button>`).join('')}</div>
  <button class="btn" id="send" data-a="send" ${S.draft.trim() && n ? '' : 'disabled'}>An ${people(n)} senden</button>
  ${off ? `<p class="note">${off === 1 ? '1 Kunde hat' : off + ' Kunden haben'} Nachrichten nicht erlaubt und ${off === 1 ? 'bekommt' : 'bekommen'} nichts.</p>` : ''}
  ${S.sent.length ? `<h3>Verschickt</h3><div class="list">${S.sent.map(m => `<div class="row"><span class="g">${esc(m.text)}<small>${esc(m.to)}, ${people(m.n)}, ${new Date(m.at).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr</small></span></div>`).join('')}</div>` : ''}`
}
const txt = (k, label) => `<div class="f"><label for="s-${k}">${label}</label><input type="text" id="s-${k}" data-k="${k}" maxlength="40" value="${esc(S.shop[k])}"></div>`
const step = (k, label, unit) => `<div class="f"><span class="l">${label}</span><span class="r"><button class="step" data-a="step" data-k="${k}" data-v="-1" aria-label="${label} weniger">−</button><b class="num">${S.shop[k]}${unit}</b><button class="step" data-a="step" data-k="${k}" data-v="1" aria-label="${label} mehr">+</button></span></div>`
const sw = (k, label) => `<div class="f"><span class="l">${label}</span><button class="sw" role="switch" aria-checked="${S.shop[k]}" aria-label="${label}" data-a="sw" data-k="${k}"></button></div>`
const vLaden = () => `<h2>Laden</h2><h3>Karte</h3><div class="mini" id="mini">${stampSvg(me())}</div>
  <div class="list" style="margin-top:12px">${txt('name', 'Name')}${txt('reward', 'Prämie')}${step('goal', 'Stempel', '')}
  <div class="cols">${COLORS.map((c, i) => `<button data-a="color" data-v="${c}" aria-label="Farbe ${i + 1}" aria-pressed="${S.shop.color === c}" style="background:${c}"></button>`).join('')}</div>
  <div class="cols">${Stamps.names.map(n => `<button data-a="symbol" data-v="${n}" aria-label="Symbol ${n}" aria-pressed="${S.shop.symbol === n}"><svg viewBox="0 0 24 24">${Stamps.icon(n, '#111114')}</svg></button>`).join('')}</div></div>
  <h3>Hinweis in Ladennähe</h3><input class="in" id="s-near" data-k="near" maxlength="80" aria-label="Text in Ladennähe" value="${esc(S.shop.near)}">
  <h3>Stammkunden</h3><div class="list">${step('cycle', 'Kommen alle', ' Tage')}</div><p class="note">Gilt für neue Kunden. Danach lernt die App den Rhythmus jedes Kunden selbst.</p>
  <h3>Termine</h3><div class="list">${sw('booking', 'Kunden können buchen')}${S.shop.booking ? sw('useStaff', 'Mit Mitarbeitern') : ''}
  ${S.shop.booking && S.shop.useStaff ? S.shop.staff.map((s, i) => `<div class="f"><span>${esc(s)}</span><span class="r"><button class="link" data-a="delstaff" data-v="${i}" aria-label="${esc(s)} entfernen">Entfernen</button></span></div>`).join('') + `<div class="f"><input type="text" id="newstaff" maxlength="20" placeholder="Name" aria-label="Neuer Mitarbeiter" style="text-align:left"><button class="link" data-a="addstaff">Hinzufügen</button></div>` : ''}</div>
  <h3>Neue Kunden</h3><div class="list"><div class="row"><span style="width:84px;flex:none">${QR}</span><span class="g">Code an die Kasse stellen. Kunden scannen ihn und haben die Karte.</span></div></div>${APP ? `
  <h3>Vorführen</h3><div class="seg" role="group" aria-label="Branche">${kinds()}</div>
  <claude-share hidden><button class="btn soft">Link teilen</button></claude-share>
  <button class="btn plain" data-a="reset">Beispiel zurücksetzen</button><p class="note">Alle Kunden, Termine und Zahlen sind Beispiele.</p>` : ''}`

const dayName = key => { const d = openDays().find(x => x.key === key); return d ? (d.i < 2 ? d.name : d.long) : new Date(key + 'T12:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }) }
const hits = () => {
  const q = S.sheet.name.trim().toLowerCase()
  if (!q) return ''
  const l = S.customers.filter(c => c.name.toLowerCase().includes(q) && c.name !== S.sheet.name).slice(0, 3)
  return l.length ? `<div class="list" style="margin-top:8px">${l.map(c => `<button class="row" data-a="pick" data-v="${c.id}"><span class="av">${esc(initials(c.name))}</span><span class="g"><b>${esc(c.name)}</b><small>${ago(c)}</small></span></button>`).join('')}</div>` : ''
}
const slotSheet = s => {
  const b = s.type === 'booking' ? S.bookings[s.i] : s
  const h = `<div class="top"><div><h2>${dayName(b.d)}, ${b.h}:00 Uhr</h2>${b.staff && S.shop.useStaff ? `<p class="sub">bei ${esc(b.staff)}</p>` : ''}</div><button class="x" data-a="close" aria-label="Schließen">${ic('x')}</button></div>` + (s.type === 'booking'
    ? `<div class="list"><div class="f">${b.pause ? 'Blockiert' : 'Kunde'}<span class="r sub">${esc(b.name)}</span></div>${b.service ? `<div class="f">Leistung<span class="r sub">${esc(b.service)}</span></div>` : ''}</div><button class="btn del" data-a="bdel">${b.pause ? 'Zeit wieder freigeben' : 'Termin löschen'}</button>`
    : `<input class="in" id="bn" maxlength="40" placeholder="Name vom Kunden" aria-label="Name vom Kunden" autocomplete="off" value="${esc(s.name)}"><div id="hits">${hits()}</div>
      <h3>Leistung</h3><div class="chips">${S.shop.services.map((x, i) => `<button data-a="bserv" data-v="${i}" aria-pressed="${s.service === i}">${esc(x)}</button>`).join('')}</div>
      <button class="btn" id="bsave" data-a="bsave" ${s.name.trim() ? '' : 'disabled'}>Termin eintragen</button><button class="btn plain" data-a="bpause">Als Pause blockieren</button>`)
  return `<div class="shade" data-a="close" data-self><div class="sheet" role="dialog" aria-modal="true">${h}</div></div>`
}
const sheet = () => {
  const s = S.sheet; if (!s) return ''
  if (s.type === 'slot' || s.type === 'booking') return slotSheet(s)
  const c = cust(s.id), full = c.stamps >= S.shop.goal
  const head = t => `<div class="top"><h2>${t}</h2><button class="x" data-a="close" aria-label="Schließen">${ic('x')}</button></div>`
  let h
  if (s.type === 'done') h = `<div class="ok"><span class="c">${ic('ok')}</span><h2>${s.redeemed ? 'Prämie eingelöst' : 'Stempel für ' + esc(c.name.split(' ')[0])}</h2><p class="sub">${s.redeemed ? esc(S.shop.reward) : full ? 'Karte ist voll: ' + esc(S.shop.reward) : `Noch ${S.shop.goal - c.stamps} bis zur Prämie`}</p></div><div class="mini">${stampSvg(c)}</div>
    ${full ? '<button class="btn" data-a="redeem">Prämie jetzt einlösen</button>' : ''}<button class="btn ${full ? 'plain' : ''}" data-a="close">Fertig</button>${s.redeemed ? '' : '<button class="btn plain" data-a="undo">Stempel zurücknehmen</button>'}`
  else h = head(esc(c.name)) + `<div class="mini">${stampSvg(c)}</div><div class="list" style="margin-top:12px"><div class="f">Letzter Besuch<span class="r sub">${ago(c)}</span></div><div class="f">Kommt etwa alle<span class="r sub">${c.cycle} Tage</span></div><div class="f">Prämien bisher<span class="r sub">${c.rewards}</span></div><div class="f">Nachrichten<span class="r sub">${c.consent ? 'erlaubt' : 'nicht erlaubt'}</span></div></div>
    ${full ? '<button class="btn" data-a="redeem">Prämie einlösen</button>' : '<button class="btn" data-a="stamp">Stempel geben</button>'}<button class="btn soft" data-a="write" ${c.consent ? '' : 'disabled'}>Nachricht schreiben</button>`
  return `<div class="shade" data-a="close" data-self><div class="sheet" role="dialog" aria-modal="true">${h}</div></div>`
}
const TABS = [['heute', 'Heute'], ['kunden', 'Kunden'], ['scan', 'Scannen'], ['nachricht', 'Nachricht'], ['laden', 'Laden']]
const VIEWS = { heute: vHeute, kunden: vKunden, scan: vScan, nachricht: vNachricht, laden: vLaden }
let lastTab
function shop() {
  const v = $('#shop .view'), top = v && lastTab === S.tab ? v.scrollTop : 0, cs = $('#shop .chips')?.scrollLeft ?? 0
  $('#shop').innerHTML = (APP ? `<div class="abar"><button data-a="side" data-v="kunde">Kundenhandy${S.unseen ? '<i></i>' : ''}</button></div>` : status) + `<div class="view">${VIEWS[S.tab]()}</div><nav class="tabs">${TABS.map(([k, l]) => `<button class="${k === 'scan' ? 'scan' : ''}" data-a="tab" data-v="${k}" ${S.tab === k ? 'aria-current="page"' : ''}>${ic(k)}${l}</button>`).join('')}</nav>${sheet()}`
  $('#shop .view').scrollTop = top
  if (lastTab === S.tab && $('#shop .chips')) $('#shop .chips').scrollLeft = cs
  lastTab = S.tab; clock()
}

/* ---------- Kundenhandy ---------- */
const passV = c => { const full = c.stamps >= S.shop.goal
  return `<div class="pass"><div class="h">${symb()}<span class="g">${esc(S.shop.name)}</span><span style="text-align:right"><span class="lab">Stempel</span>${c.stamps}/${S.shop.goal}</span></div>
  ${stampSvg(c).replace('<svg ', '<svg class="strip" ')}<div class="two"><div><span class="lab">Karte von</span>${esc(c.name)}</div><div><span class="lab">${full ? 'Jetzt einlösen' : 'Deine Prämie'}</span>${esc(S.shop.reward)}</div></div><span class="qr">${QR}</span></div>` }
const bookV = () => {
  const days = openDays(), b = S.bk, day = days[b.day] ?? days[0], staffed = crew()[0] !== ''
  const opts = staffed ? ['Egal wer', ...crew()] : []
  const can = h => { const f = freeStaff(day, h); return staffed && b.staff > 0 ? f.includes(opts[b.staff]) : f.length > 0 }
  if (b.h !== null && !can(b.h)) b.h = null
  if (b.done) return `<div class="bk"><div class="ok" style="padding-top:90px"><span class="c">${ic('ok')}</span><h2>Termin steht</h2><p class="sub">${esc(b.done)}</p></div><button class="btn" data-a="phone" data-v="wallet">Zur Karte</button></div>`
  return `<div class="bk"><button class="back" data-a="phone" data-v="wallet">Zurück zur Karte</button><h2>Termin buchen</h2><p class="sub">${esc(S.shop.name)}</p>
  <h3>Was brauchst du?</h3><div class="chips">${S.shop.services.map((s, i) => `<button data-a="bk" data-k="service" data-v="${i}" aria-pressed="${b.service === i}">${esc(s)}</button>`).join('')}</div>
  ${staffed ? `<h3>Bei wem?</h3><div class="chips">${opts.map((s, i) => `<button data-a="bk" data-k="staff" data-v="${i}" aria-pressed="${b.staff === i}">${esc(s)}</button>`).join('')}</div>` : ''}
  <h3>Wann?</h3><div class="chips">${days.map((d, i) => `<button data-a="bk" data-k="day" data-v="${i}" aria-pressed="${d === day}">${d.short}</button>`).join('')}</div>
  <div class="times" style="margin-top:10px">${HOURS.map(h => `<button data-a="bk" data-k="h" data-v="${h}" aria-pressed="${b.h === h}" ${can(h) ? '' : 'disabled'}>${h}:00</button>`).join('')}</div>
  <button class="btn" data-a="book" ${b.h === null ? 'disabled' : ''}>${b.h === null ? 'Uhrzeit wählen' : `${day.name}, ${b.h}:00 Uhr buchen`}</button></div>`
}
const joinV = () => `<div class="bk"><button class="back" data-a="phone" data-v="lock">Abbrechen</button><h2>Hol dir deine Stempelkarte</h2><p class="sub">${esc(S.shop.name)}: ${S.shop.goal} Stempel, dann ${esc(S.shop.reward)}.</p>
  <div class="mini" style="margin:14px 0">${stampSvg({ stamps: 0 })}</div><input class="in" id="jn" maxlength="40" placeholder="Dein Name" aria-label="Dein Name" autocomplete="off" value="${esc(S.join.name)}">
  <label class="ck"><input type="checkbox" id="jc" ${S.join.ok ? 'checked' : ''}><span>${esc(S.shop.name)} darf mir Angebote und Erinnerungen über die Karte schicken. Das kann ich jederzeit abstellen.</span></label>
  <button class="btn" id="jb" data-a="join" ${S.join.name.trim() ? '' : 'disabled'} style="background:${S.join.name.trim() ? '#111114' : ''}">${S.os === 'iphone' ? 'Zu Apple Wallet hinzufügen' : 'Zu Google Wallet hinzufügen'}</button></div>`
function kunde() {
  const c = me(), el = $('#kunde'), sy = el.querySelector('.bk,.wal')?.scrollTop ?? 0, cl = [...el.querySelectorAll('.chips')].map(x => x.scrollLeft)
  el.className = 'phone ' + S.os
  el.style.setProperty('--card', S.shop.color); $('#shop').style.setProperty('--card', S.shop.color)
  if (S.phone === 'book' && !S.shop.booking) S.phone = 'wallet'
  if (S.phone === 'lock') el.innerHTML = `<div class="lock">${APP ? '' : status}<div class="clock"><p>${new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</p><b data-clock></b></div>
    <div class="stack" aria-live="polite">${S.nts.slice(-4).map((n, i, a) => `<button class="nt ${fresh && i === a.length - 1 ? 'new' : ''}" data-a="phone" data-v="wallet"><span class="ic">${symb()}</span><span><b>${esc(S.shop.name)}<i>${esc(n.when)}</i></b>${esc(n.text)}</span></button>`).join('')}</div><div class="home"></div></div>`
  else el.innerHTML = (APP ? '' : status) + (S.phone === 'wallet' ? `<div class="wal"><h2>Wallet</h2>${S.os === 'iphone' ? '<div class="other" style="background:#3a3a42">Girokarte</div><div class="other" style="background:#0f7f74">Fitnessstudio</div>' : ''}${passV(c)}</div>` : S.phone === 'book' ? bookV() : joinV()) + '<div class="home" style="margin-top:8px"></div>'
  const n = el.querySelector('.bk,.wal'); if (n) n.scrollTop = sy
  el.querySelectorAll('.chips').forEach((x, i) => { x.scrollLeft = cl[i] ?? 0 })
  $('#acts').innerHTML = `${APP ? '<button class="on" data-a="side" data-v="shop">Zurück zur App</button>' : ''}<button data-a="near">Am Laden vorbeigehen</button><button data-a="phone" data-v="${S.phone === 'lock' ? 'wallet' : 'lock'}">${S.phone === 'lock' ? 'Karte öffnen' : 'Sperrbildschirm'}</button>${S.shop.booking ? '<button data-a="phone" data-v="book">Termin buchen</button>' : ''}<button data-a="phone" data-v="join">Neuer Kunde</button><button data-a="os">${S.os === 'iphone' ? 'Android zeigen' : 'iPhone zeigen'}</button>`
  fresh = 0; clock()
}
const clock = () => document.querySelectorAll('[data-clock]').forEach(e => { e.textContent = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) })
const sideOnly = () => matchMedia(APP ? '(max-width:899px)' : '(max-width:699px)').matches
function notify(text, when = 'jetzt') {
  S.nts.forEach(n => { n.when = 'vorhin' }); S.nts.push({ text, when }); S.nts = S.nts.slice(-4); S.phone = 'lock'; fresh = 1
  if (sideOnly() && document.body.dataset.side === 'shop') { S.unseen = true; if (!APP) $('#dot').hidden = false }
}
function toast(t) {
  $('.toast')?.remove(); clearTimeout(toastTimer)
  const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t
  $(document.body.dataset.side === 'kunde' && sideOnly() ? '#kunde' : '#shop').append(d); toastTimer = setTimeout(() => d.remove(), 2800)
}
function all() {
  if (!APP) $('#branche').innerHTML = kinds()
  shop(); kunde(); save()
}
const kinds = () => Object.entries(B).map(([k, b]) => `<button data-a="kind" data-v="${k}" aria-pressed="${S.kind === k}">${b.label}</button>`).join('')

const stamp = c => {
  c.prev = c.last; c.last = Date.now(); c.stamps++
  if (c.id === S.me) notify(c.stamps >= S.shop.goal ? `Karte voll! Deine Prämie: ${S.shop.reward}` : `Dein Stempelstand: ${c.stamps}/${S.shop.goal}`)
  S.sheet = { type: 'done', id: c.id }
}
const write = (text, to) => { S.draft = text; if (to) S.to = to; S.tab = 'nachricht'; S.sheet = null }
const A = {
  kind: d => { S = seed(d.v); lastTab = null },
  reset: () => { S = seed(S.kind); lastTab = null },
  side: d => { document.body.dataset.side = d.v; if (d.v === 'kunde') { S.unseen = false; if (!APP) $('#dot').hidden = true } sideBtns() },
  tab: d => { S.tab = d.v; S.sheet = null; if (d.late) { S.only = d.late === '1'; S.q = '' } },
  day: d => { S.day = +d.v },
  only: d => { S.only = d.v === '1' },
  open: d => { S.sheet = { type: 'c', id: d.v } },
  close: () => { S.sheet = null },
  slot: d => { S.sheet = { type: 'slot', d: d.d, h: +d.h, staff: d.v, name: '', service: 0 } },
  bopen: d => { S.sheet = { type: 'booking', i: +d.v } },
  pick: d => { S.sheet.name = cust(d.v).name },
  bserv: d => { S.sheet.service = +d.v },
  bsave: () => {
    const s = S.sheet, name = s.name.trim(); if (!name) return
    const service = S.shop.services[s.service]
    S.bookings.push({ d: s.d, h: s.h, staff: s.staff, name, service })
    if (name === me().name) notify(`Dein Termin: ${service}, ${dayName(s.d)}, ${s.h}:00 Uhr`)
    S.sheet = null; return `Eingetragen: ${name}, ${s.h}:00 Uhr`
  },
  bpause: () => { const s = S.sheet; S.bookings.push({ d: s.d, h: s.h, staff: s.staff, name: 'Pause', service: '', pause: true }); S.sheet = null; return `${s.h}:00 Uhr ist blockiert` },
  bdel: () => {
    const [b] = S.bookings.splice(S.sheet.i, 1); S.sheet = null
    if (!b.pause && b.name === me().name) notify(`Dein Termin fällt aus: ${dayName(b.d)}, ${b.h}:00 Uhr`)
    return b.pause ? 'Zeit ist wieder frei' : 'Termin gelöscht'
  },
  scan: () => { const c = me(); c.stamps >= S.shop.goal ? S.sheet = { type: 'c', id: c.id } : stamp(c) },
  stamp: () => stamp(cust(S.sheet.id)),
  undo: () => { const c = cust(S.sheet.id); c.stamps--; c.last = c.prev ?? null; if (c.id === S.me) S.nts.pop(); S.sheet = null; return 'Stempel zurückgenommen' },
  redeem: () => { const c = cust(S.sheet.id); c.stamps = 0; c.rewards++; if (c.id === S.me) notify(`Prämie eingelöst: ${S.shop.reward}`); S.sheet = { type: 'done', id: c.id, redeemed: true } },
  write: () => write('', S.sheet.id),
  tpl: d => write(S.shop.tpl[d.v]),
  fill: () => { const day = openDays()[S.day] ?? openDays()[0], g = gap(day); write(`${day.i > 1 ? 'Am ' : ''}${day.name} ${g[0]} bis ${g[1]} Uhr noch frei. Kommst du vorbei?`, 'all') },
  to: d => { S.to = d.v },
  send: () => {
    const text = S.draft.trim(), l = reach(); if (!text || !l.length) return
    if (l.some(c => c.msg === text)) return 'Dieser Text kam zuletzt schon. Ändere ihn leicht, sonst zeigt das Handy nichts an.'
    l.forEach(c => { c.msg = text })
    S.sent.unshift({ text, to: S.to === 'all' ? 'Alle' : S.to === 'late' ? 'Lange nicht da' : l[0].name, n: l.length, at: Date.now() }); S.draft = ''
    if (l.some(c => c.id === S.me)) notify(text)
    return `Verschickt an ${people(l.length)}`
  },
  color: d => { S.shop.color = d.v }, symbol: d => { S.shop.symbol = d.v },
  step: d => { const [lo, hi] = d.k === 'goal' ? [3, 12] : [3, 90]; S.shop[d.k] = Math.min(hi, Math.max(lo, S.shop[d.k] + +d.v)); if (d.k === 'goal') S.customers.forEach(c => { c.stamps = Math.min(c.stamps, S.shop.goal) }) },
  sw: d => { S.shop[d.k] = !S.shop[d.k]; S.bk.staff = 0 },
  addstaff: () => { const n = $('#newstaff').value.trim(); if (!n) return 'Bitte einen Namen eintragen'; if (S.shop.staff.includes(n)) return 'Den Namen gibt es schon'; S.shop.staff.push(n) },
  delstaff: d => { S.shop.staff.splice(+d.v, 1); S.bk.staff = 0 },
  near: () => notify(S.shop.near, 'In der Nähe'),
  phone: d => { if (d.v === 'book') S.bk = { service: 0, staff: 0, day: 0, h: null }; S.phone = d.v },
  os: () => { S.os = S.os === 'iphone' ? 'android' : 'iphone' },
  bk: d => { S.bk[d.k] = +d.v },
  book: () => {
    const b = S.bk, day = openDays()[b.day], staff = b.staff > 0 ? crew()[b.staff - 1] : freeStaff(day, b.h)[0]
    if (staff === undefined) return
    S.bookings.push({ d: day.key, h: b.h, staff, name: me().name, service: S.shop.services[b.service] })
    b.done = `${S.shop.services[b.service]}${staff ? ' bei ' + staff : ''}, ${day.long}, ${b.h}:00 Uhr`
    S.tab = 'heute'; S.day = b.day; S.sheet = null
    return `Neuer Termin: ${me().name}`
  },
  join: () => {
    const name = S.join.name.trim(); if (!name) return
    const c = { id: 'n' + Date.now(), name, stamps: 0, rewards: 0, last: null, cycle: S.shop.cycle, consent: S.join.ok, msg: '' }
    S.customers.push(c); S.me = c.id; S.nts = []; S.join = { name: '', ok: false }; S.phone = 'wallet'; S.tab = 'kunden'; S.only = false; S.q = ''; S.sheet = null
    return `Neue Karte: ${name}`
  }
}
const sideBtns = () => document.querySelectorAll('.side button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === document.body.dataset.side))

function start(old) {
  S = old?.S?.seeded === dayKey(Date.now()) ? old.S : load() ?? seed('barber')
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-a]')
    if (!t || t.disabled || (t.hasAttribute('data-self') && e.target !== t)) return
    const inShade = t.hasAttribute('data-self'), msg = A[t.dataset.a](inShade ? {} : t.dataset)
    // Fokus nach dem Neuzeichnen auf dem gleichen Knopf lassen
    const sel = `[data-a="${t.dataset.a}"]` + ['k', 'v'].map(k => t.dataset[k] !== undefined ? `[data-${k}="${CSS.escape(t.dataset[k])}"]` : '').join('')
    const host = t.closest('.phone')?.id
    all()
    ;((S.sheet && host === 'shop' && ($('#shop .sheet ' + sel) || $('#shop .sheet button'))) || $((host ? '#' + host + ' ' : '') + sel))?.focus({ preventScroll: true })
    if (msg) toast(msg)
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.id === 'bn') $('#bsave').click()
    if (e.key === 'Escape' && S.sheet) { S.sheet = null; all() } })
  document.addEventListener('input', e => {
    const t = e.target
    if (t.id === 'q') { S.q = t.value; $('#lc').innerHTML = listC() }
    else if (t.id === 'bn') { S.sheet.name = t.value; $('#hits').innerHTML = hits(); $('#bsave').disabled = !t.value.trim() }
    else if (t.id === 'draft') { S.draft = t.value; $('#cnt').textContent = S.draft.length + '/160'; $('#send').disabled = !(S.draft.trim() && reach().length) }
    else if (t.id === 'jn') { S.join.name = t.value; const ok = !!t.value.trim(); $('#jb').disabled = !ok; $('#jb').style.background = ok ? '#111114' : '' }
    else if (t.id === 'jc') S.join.ok = t.checked
    else if (t.dataset.k) { S.shop[t.dataset.k] = t.value; if (S.phone !== 'join') kunde() }
    save()
  })
  window.claude?.hot?.snapshot?.(() => ({ S }))
  sideBtns(); all(); setInterval(clock, 15000)
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {})
}
