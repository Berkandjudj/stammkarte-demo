{
const QR = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 25" shape-rendering="crispEdges"><path fill="#ffffff" d="M0 0h25v25H0z"/><path stroke="#000000" d="M0 0.5h7m2 0h1m1 0h5m2 0h7M0 1.5h1m5 0h1m5 0h5m1 0h1m5 0h1M0 2.5h1m1 0h3m1 0h1m1 0h1m1 0h4m1 0h1m2 0h1m1 0h3m1 0h1M0 3.5h1m1 0h3m1 0h1m1 0h2m4 0h2m2 0h1m1 0h3m1 0h1M0 4.5h1m1 0h3m1 0h1m1 0h1m6 0h2m1 0h1m1 0h3m1 0h1M0 5.5h1m5 0h1m1 0h1m2 0h1m6 0h1m5 0h1M0 6.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M8 7.5h1m2 0h2m1 0h1m1 0h1M0 8.5h1m1 0h5m3 0h2m6 0h5M2 9.5h2m4 0h4m1 0h3m3 0h1m1 0h1M0 10.5h1m1 0h1m1 0h1m1 0h2m1 0h2m2 0h6m4 0h2M0 11.5h1m1 0h2m3 0h1m3 0h1m1 0h1m2 0h4m4 0h1M0 12.5h2m3 0h2m2 0h1m1 0h2m1 0h1m3 0h7M0 13.5h1m1 0h1m5 0h2m6 0h1m2 0h1m2 0h2M0 14.5h1m1 0h1m1 0h3m3 0h3m2 0h2m1 0h1m1 0h1m2 0h2M0 15.5h1m2 0h1m4 0h1m1 0h2m2 0h3m1 0h1m4 0h1M0 16.5h1m2 0h2m1 0h4m1 0h1m4 0h7m1 0h1M8 17.5h1m1 0h1m1 0h5m3 0h1m1 0h3M0 18.5h7m3 0h1m2 0h2m1 0h1m1 0h1m1 0h1m2 0h2M0 19.5h1m5 0h1m1 0h1m3 0h2m2 0h1m3 0h1m2 0h1M0 20.5h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h1m1 0h10M0 21.5h1m1 0h3m1 0h1m1 0h3m6 0h6m1 0h1M0 22.5h1m1 0h3m1 0h1m1 0h5m5 0h2m2 0h1m1 0h1M0 23.5h1m5 0h1m4 0h1m2 0h6m4 0h1M0 24.5h7m1 0h4m6 0h1m2 0h4"/></svg>`
const $ = s => document.querySelector(s)
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const DAY = 864e5, APP = document.body.hasAttribute('data-app'), CHEF = APP && location.hash === '#chef'
// Der Laden wählt einmal seine Branche und behält sie. #chef zeigt alle Branchen zum Vorführen und hat einen eigenen Speicher, #neu startet die Auswahl noch einmal.
const KEY = CHEF ? 'stammkarte-chef-1' : APP ? 'stammkarte-laden-1' : 'stammkarte-demo-2'
const paths = {
  heute: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2.5V6M16 2.5V6"/>',
  kunden: '<circle cx="9" cy="8" r="3.6"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.8a3.4 3.4 0 0 1 0 6.4M18.5 14.6c1.900.8 3 2.700 3 5.400"/>',
  scan: '<path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M7 12h10"/>',
  nachricht: '<path d="M20 4H4a1.500 1.500 0 0 0-1.500 1.500v10A1.500 1.500 0 0 0 4 17h3v4l5-4h8a1.500 1.500 0 0 0 1.500-1.500v-10A1.500 1.500 0 0 0 20 4z"/>',
  laden: '<path d="M4 10v10h16V10M3 10l1.500-6h15L21 10a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM10 20v-5h4v5"/>',
  vor: '<path d="m9 5 7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', ok: '<path d="m5 12.500 4.500 4.500L19 7.500"/>'
}
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${paths[n]}</svg>`

const B = {
  barber: { label: 'Barbershop', name: 'Kante Barbershop', color: '#1246e6', symbol: 'schere', goal: 10, reward: '1 Haarschnitt gratis', cycle: 14, booking: true, useStaff: true,
    staff: ['Emre', 'Luca'], services: [['Haarschnitt', 28, 30], ['Fade + Bart', 42, 60], ['Bart', 18, 30]], hours: [null, [540, 1140], [540, 1140], [540, 1140], [540, 1140], [540, 1140], [540, 960]],
    late: 'Dein Schnitt ist fällig. Wann kommst du vorbei?',
    tpl: ['Heute ist noch was frei. Komm vorbei!', 'Zeit für einen frischen Schnitt?', 'Neu bei uns: Fade und Bart im Paket.'] },
  cafe: { label: 'Café', name: 'Café Morgenrot', color: '#8a3f1c', symbol: 'kaffee', goal: 8, reward: '1 Kaffee gratis', cycle: 5, booking: false, useStaff: false,
    staff: [], services: [['Tisch für 2', 0, 90], ['Tisch für 4', 0, 90]], hours: [[540, 1020], ...Array(6).fill([480, 1080])],
    late: 'Wir vermissen dich! Wann gibt es wieder Kaffee?',
    tpl: ['Heute ab 15 Uhr: Kuchen frisch aus dem Ofen.', 'Lange nicht gesehen. Lust auf einen Kaffee?', 'Neue Bohne da. Komm probieren!'] },
  kosmetik: { label: 'Kosmetik', name: 'Studio Samt', color: '#a3265f', symbol: 'stern', goal: 6, reward: '1 Maniküre gratis', cycle: 28, booking: true, useStaff: true,
    staff: ['Mara', 'Selin'], services: [['Gesichtspflege', 65, 60], ['Maniküre', 35, 45], ['Wimpern', 85, 90]], hours: [null, null, ...Array(5).fill([600, 1080])],
    late: 'Zeit für ein bisschen Pflege? Wir haben Termine frei.',
    tpl: ['Diese Woche ist noch ein Termin frei.', 'Zeit für deine nächste Behandlung?', 'Neu bei uns: Wimpernlifting.'] },
  wasch: { label: 'Waschanlage', name: 'Blinkwerk Autowäsche', color: '#0b6e8f', symbol: 'auto', goal: 10, reward: '1 Wäsche gratis', cycle: 21, booking: false, useStaff: false,
    staff: [], services: [['Basiswäsche', 9, 15], ['Glanzwäsche', 14, 15], ['Innenreinigung', 39, 60]], hours: [null, ...Array(6).fill([480, 1200])],
    late: 'Dein Auto könnte mal wieder eine Wäsche vertragen.', near: 'Gerade ist wenig los. Kurz durchfahren?', abo: { on: true, name: 'Wasch-Flat', price: 29, text: 'Waschen, so oft du willst' }, unit: 'Wäsche', units: 'Wäschen',
    auto: { sun: { on: true, text: 'Die nächsten Tage bleibt es trocken. Perfekt für eine Wäsche!' } },
    tpl: ['Heute keine Wartezeit. Komm vorbei!', 'Salz und Dreck runter: heute Unterbodenwäsche dabei.', 'Neu: Innenreinigung ohne Termin.'] },
  imbiss: { label: 'Imbiss', name: 'Grillecke Süd', color: '#b8440c', symbol: 'essen', goal: 10, reward: '1 Essen gratis', cycle: 7, booking: false, useStaff: false,
    staff: [], services: [['Tisch für 2', 0, 60]], hours: [[720, 1260], ...Array(6).fill([660, 1320])],
    late: 'Lange nicht gesehen! Hast du Hunger?', near: 'Hunger? Du bist gleich bei uns.',
    auto: { lunch: { on: true, text: 'Heute Mittag: Dönerteller mit Getränk für 8,50 €. Bis 14 Uhr.', days: [2, 4] } },
    tpl: ['Heute gibt es Ayran gratis zum Döner.', 'Keine Lust zu kochen? Wir machen das.', 'Neu auf der Karte: Falafelteller.'] }
}
const COLORS = ['#1246e6', '#0b6e8f', '#111114', '#1c6b3c', '#8a3f1c', '#a3265f', '#6a35c9']
const NAMES = ['Jonas Keller', 'Aylin Demir', 'Ben Hoffmann', 'Can Yildiz', 'Clara Vogt', 'David Roth', 'Elif Kaya', 'Finn Schuster', 'Hanna Beck', 'Ilias Popov', 'Jana Wolf', 'Kerem Aksoy', 'Lea Brandt', 'Marco Russo', 'Mia Lorenz', 'Nico Albrecht', 'Noah Seidel', 'Paul Winter', 'Sara Haddad', 'Tim Krause', 'Tom Berger', 'Yusuf Aslan', 'Zoe Franke', 'Leon Maurer']

const dayKey = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
const now = () => Date.now() + (S?.skip ?? 0) * DAY
const today = () => new Date(now())
const noon = key => new Date(key + 'T12:00')
const addDays = (key, n) => { const d = noon(key); d.setDate(d.getDate() + n); return dayKey(d) }
const hm = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
const hShort = t => t % 60 ? hm(t) : String(t / 60)
const euro = n => n.toLocaleString('de-DE', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €'
const minNow = () => today().getHours() * 60 + today().getMinutes()
const mkDay = (key, hours) => {
  const d = noon(key), i = Math.round((d - noon(dayKey(now()))) / DAY), h = hours[d.getDay()], short = d.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric' })
  return { key, i, open: h?.[0], close: h?.[1], name: i === 0 ? 'Heute' : i === 1 ? 'Morgen' : d.toLocaleDateString('de-DE', { weekday: 'long' }), short: i === 0 ? 'Heute' : i === 1 ? 'Morgen' : short, long: d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }) }
}
// Die nächsten offenen Tage. Heute zählt nur, solange noch eine halbe Stunde übrig ist.
const openDays = (n = 6, hours = S.shop.hours) => {
  const out = [], t0 = dayKey(now())
  for (let i = 0; i < 28 && out.length < n; i++) {
    const d = mkDay(addDays(t0, i), hours)
    if (d.open === undefined || (i === 0 && minNow() > d.close - 30)) continue
    out.push(d)
  }
  return out
}
const dayName = key => { const d = mkDay(key, S.shop.hours); return d.i === 0 || d.i === 1 ? d.name : d.long }

// Üblicher Umsatz pro Besuch, der Laden kann ihn unter „Erfolg“ ändern
const AVG = { barber: 30, cafe: 7, kosmetik: 55, wasch: 14, imbiss: 11 }
const REVIEW = 'Wie war es bei uns? Über eine ehrliche Bewertung bei Google freuen wir uns.'
// Ältere gespeicherte Stände um neue Felder ergänzen
const upgrade = s => {
  s.shop.avg ??= AVG[s.kind]; s.shop.invite ??= true; s.shop.reviewUrl ??= ''; s.shop.auto.review ??= { on: true, text: REVIEW }; s.rev ??= { asked: 0, taps: 0 }
  return s
}
function seed(kind) {
  S = null
  const p = B[kind], t = Date.now()
  const customers = NAMES.map((name, i) => {
    const late = [2, 7, 11, 16, 20].includes(i)
    const cycle = Math.max(3, p.cycle + [0, 3, -2, 1, -1][i % 5])
    const days = late ? Math.round(cycle * (1.6 + (i % 4) * .35)) : Math.round(cycle * ((i * 37 % 100) / 100))
    const bday = addDays(dayKey(t), i === 0 ? 2 : i === 9 ? 1 : 9 + i * 13).slice(5)
    return { id: 'k' + i, name, bday, stamps: i === 0 ? p.goal - 2 : i === 5 ? p.goal : (i * 7 + 3) % p.goal, rewards: i % 4 === 0 ? 1 : 0, last: t - days * DAY, cycle, consent: i % 8 !== 3, msg: '',
      abo: p.abo && i % 3 === 1 ? { until: addDays(dayKey(t), 3 + i), used: 1 + i % 5, day: '', price: p.abo.price, stop: false } : null }
  })
  ;[[4, 13], [9, 17], [14, 22]].forEach(([a, b]) => { customers[b].ref = 'k' + a; customers[b].refDone = true })
  customers.forEach((c, i) => { c.asked = i % 3 !== 0 })
  // Frühere Nachrichten: wer danach kam, hat innerhalb von 7 Tagen einen Stempel bekommen
  const ok = customers.filter(c => c.consent), old = (id, text, to, days, ids, came) => ({ id, text, to, at: t - days * DAY, n: ids.length, ids: ids.map(c => c.id), came: came.map(c => c.id), free: came.filter(c => c.abo).map(c => c.id) })
  const some = ok.filter((c, i) => i % 4 === 1)
  const sent = [old('s1', p.tpl[0], 'Alle', 3, ok, ok.filter(c => c.id !== 'k0' && t - c.last < 3.5 * DAY).slice(0, 7)), old('s2', p.late, 'Automatisch: Lange nicht da', 10, some, some.slice(0, 2)), old('s3', p.tpl[1], 'Alle', 18, ok, ok.filter((c, i) => i % 2).slice(0, 9))]
  const services = p.services.map(([name, price, min]) => ({ name, price, min }))
  const bookings = []
  let x = 7, who = 0
  const rnd = () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648
  openDays(12, p.hours).forEach(d => (p.staff.length ? p.staff : ['']).forEach(staff => {
    for (let at = d.open; at < d.close - 30;) {
      const sv = services[Math.floor(rnd() * services.length)], quiet = at >= 780 && at < 1020
      if (rnd() < (quiet ? .82 : .28) || at + sv.min > d.close) { at += 60; continue }
      const c = customers[1 + who++ * 5 % 23]
      bookings.push({ id: 'b' + bookings.length, d: d.key, t: at, len: sv.min, price: sv.price, staff, cid: c.id, name: c.name, service: sv.name }); at += sv.min
    }
  }))
  return upgrade({
    kind, seeded: dayKey(t), skip: 0, customers, bookings, sent, rev: { asked: 38, taps: 11 }, me: 'k0',
    shop: { ...p, services, hours: p.hours.map(h => h && [...h]), staff: [...p.staff], near: p.near ?? 'In der Nähe? Komm kurz rein.', abo: { on: false, name: 'Monats-Flat', price: 29, text: 'So oft kommen, wie du willst', ...p.abo }, unit: p.unit ?? 'Besuch', units: p.units ?? 'Besuche',
      auto: { ...JSON.parse(JSON.stringify(p.auto ?? {})), remind: { on: true }, late: { on: true, text: p.late }, bday: { on: true, text: 'Alles Gute zum Geburtstag! Komm vorbei, wir haben etwas für dich.' } } },
    tab: 'heute', sub: '', msgTab: 'self', day: 0, q: '', only: false, to: 'all', draft: '', sheet: null,
    phone: 'lock', os: 'iphone', nts: [], bk: { service: 0, staff: 0, day: 0, t: null }, join: { name: '', ok: false, d: '', m: '' }
  })
}

const load = () => { try {
  const s = JSON.parse(localStorage.getItem(KEY)), t = dayKey(Date.now())
  if (!s?.shop || !B[s.kind]) return
  if (s.seeded === t) return upgrade(s)
  // Vorführen beginnt jeden Tag frisch. Im Laden bleibt alles, was eingetragen wurde.
  if (APP && !CHEF) return upgrade({ ...s, seeded: t, day: 0, sheet: null, tab: 'heute', sub: '', bk: { service: 0, staff: 0, day: 0, t: null } })
} catch {} }
let S, toastTimer, fresh = 0
const save = () => { if (S) try { localStorage.setItem(KEY, JSON.stringify(S)) } catch {} }

const me = () => S.customers.find(c => c.id === S.me)
const cust = id => S.customers.find(c => c.id === id)
const daysOff = c => c.last ? Math.floor((now() - c.last) / DAY) : null
const isLate = c => c.last !== null && daysOff(c) >= c.cycle * 1.5
const ago = c => { const d = daysOff(c); return d === null ? 'neu dabei' : d === 0 ? 'heute da' : d === 1 ? 'gestern da' : `vor ${d} Tagen da` }
const target = () => (S.to === 'all' ? S.customers : S.to === 'late' ? S.customers.filter(isLate) : S.customers.filter(c => c.id === S.to))
const reach = () => target().filter(c => c.consent)
const people = n => n === 1 ? '1 Kunde' : n + ' Kunden'
const initials = n => n.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase()
const stampSvg = c => Stamps.stampsSvg({ stamps: c.stamps, goal: S.shop.goal, symbol: S.shop.symbol, color: S.shop.color })
const symb = (color = '#fff') => `<svg viewBox="0 0 24 24" aria-hidden="true">${Stamps.icon(S.shop.symbol, color)}</svg>`

const aboOk = c => !!c.abo && c.abo.until >= dayKey(now())
const aboToday = c => aboOk(c) && c.abo.day === dayKey(now())
const nextMonth = key => { const d = noon(key), day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + 1); d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return dayKey(d) }
const dateS = key => noon(key).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' })
const units = n => `${n} ${n === 1 ? S.shop.unit : S.shop.units}`
const cardV = c => aboOk(c) ? `<div class="abo">${symb()}<div><b>${esc(S.shop.abo.name)}</b>${units(c.abo.used)} in diesem Monat<br>${c.abo.stop ? 'Endet am' : 'Läuft bis'} ${dateS(c.abo.until)}</div></div>` : stampSvg(c)
const crew = () => S.shop.useStaff && S.shop.staff.length ? S.shop.staff : ['']
const dayBookings = day => S.bookings.filter(b => b.d === day.key).sort((a, b) => a.t - b.t)
// Freie Strecken [von, bis] eines Mitarbeiters an einem Tag. except: Termin, der gerade verschoben wird.
const freeOf = (day, staff, except) => {
  if (day.open === undefined) return []
  let from = day.i === 0 ? Math.max(day.open, Math.ceil(minNow() / 30) * 30) : day.open
  const out = []
  for (const b of dayBookings(day)) {
    if (b.id === except || (staff && b.staff && b.staff !== staff)) continue
    if (b.t > from) out.push([from, Math.min(b.t, day.close)])
    from = Math.max(from, b.t + b.len)
  }
  if (from < day.close) out.push([from, day.close])
  return out.filter(([a, z]) => z - a >= 15)
}
const fits = (day, staff, t, len, except) => freeOf(day, staff, except).some(([a, z]) => t >= a && t + len <= z)
// Mögliche Startzeiten: alle halben Stunden und direkt nach einem Termin
const starts = (day, staffs, len, except) => {
  const out = new Set()
  for (const st of staffs) for (const [a, z] of freeOf(day, st, except)) {
    if (a + len <= z) out.add(a)
    for (let t = Math.ceil(a / 30) * 30; t + len <= z; t += 30) out.add(t)
  }
  return [...out].sort((a, b) => a - b)
}
// Längste Strecke des Tages, in der mindestens einer frei ist, z. B. [840, 1020]
const gap = day => {
  let best = null, cur = null
  for (const [a, z] of crew().flatMap(st => freeOf(day, st)).sort((a, b) => a[0] - b[0])) {
    if (cur && a <= cur[1]) cur[1] = Math.max(cur[1], z); else cur = [a, z]
    if (!best || cur[1] - cur[0] > best[1] - best[0]) best = [...cur]
  }
  return best && best[1] - best[0] >= 60 ? best : null
}
const mine = () => S.bookings.filter(b => b.cid === S.me && (b.d > dayKey(now()) || (b.d === dayKey(now()) && b.t > minNow()))).sort((a, b) => a.d.localeCompare(b.d) || a.t - b.t)

/* ---------- Laden-App ---------- */
const status = `<div class="bar"><span data-clock></span><svg viewBox="0 0 54 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/><rect x="26.500" y=".5" width="23" height="11" rx="3" fill="none" stroke="currentColor" opacity=".5"/><rect x="28" y="2" width="17" height="8" rx="1.800"/><path d="M51 4v4c1.300-.4 1.300-3.600 0-4z"/></svg></div>`

/* ---------- Erfolg und Freunde */
const logSent = (text, to, l, track = true) => { S.sent.unshift({ id: 's' + Date.now() + S.sent.length, text, to, n: l.length, at: now(), ...(track ? { ids: l.map(c => c.id), came: [], free: [] } : {}) }); S.sent = S.sent.slice(0, 60) }
// Ein Besuch zählt nur für die letzte Nachricht, höchstens 7 Tage danach
const credit = c => {
  const m = S.sent.find(m => m.ids?.includes(c.id) && now() - m.at <= 7 * DAY)
  if (!m || m.came.includes(c.id)) return ''
  m.came.push(c.id); if (aboOk(c)) m.free.push(c.id); return m.id
}
const uncredit = (id, c) => { const m = S.sent.find(m => m.id === id); if (m) for (const k of ['came', 'free']) m[k] = m[k].filter(x => x !== c.id) }
const extra = c => { if (c.stamps < S.shop.goal) c.stamps++; else c.extra = (c.extra ?? 0) + 1 }
const unextra = c => { if (c.extra) c.extra--; else c.stamps = Math.max(0, c.stamps - 1) }
// Erster Besuch eines geworbenen Kunden: beide bekommen einen Stempel extra
const friendCame = c => {
  const by = c.ref && !c.refDone && S.shop.invite && cust(c.ref); if (!by) return ''
  c.refDone = true; extra(c); extra(by)
  if (by.id === S.me) notify(`${c.name.split(' ')[0]} war da! Du bekommst 1 Stempel extra: ${by.stamps}/${S.shop.goal}`)
  return by.id
}
const money = m => (m.came.length - m.free.length) * S.shop.avg
const recent = () => S.sent.filter(m => m.ids && now() - m.at < 30 * DAY)
const total = () => { const l = recent(); return { n: l.reduce((a, m) => a + m.came.length, 0), eur: l.reduce((a, m) => a + money(m), 0) } }
const agoD = at => { const d = Math.round((noon(dayKey(now())) - noon(dayKey(at))) / DAY); return d <= 0 ? 'heute' : d === 1 ? 'gestern' : `vor ${d} Tagen` }
const erfH = () => { const t = total(), l = recent(), fr = S.customers.filter(c => c.ref && c.refDone).length
  return `<div class="big"><b>${euro(t.eur)}</b><span>etwa, von ${people(t.n)} nach einer Nachricht</span></div>
  <h3>Nachrichten</h3>${l.length ? `<div class="list">${l.map(m => `<div class="row"><span class="g">${esc(m.text)}<small>${esc(m.to)}, ${people(m.n)}, ${agoD(m.at)}</small></span><span class="res"><b>${m.came.length === 1 ? '1 kam' : m.came.length + ' kamen'}</b>${euro(money(m))}</span></div>`).join('')}</div>` : '<p class="note">In den letzten 30 Tagen hast du nichts verschickt.</p>'}
  <h3>Neue Kunden und Bewertungen</h3><div class="list"><div class="f">Durch Freunde gekommen<span class="r"><b class="num">${fr}</b></span></div><div class="f">Um Google-Bewertung gebeten<span class="r"><b class="num">${S.rev.asked}</b></span></div><div class="f">Davon Google geöffnet<span class="r"><b class="num">${S.rev.taps}</b></span></div></div>` }
const vErfolg = () => `<button class="back" data-a="tab" data-v="heute">Zurück</button><h2>Erfolg</h2><p class="sub">Letzte 30 Tage</p><div id="erf">${erfH()}</div>
  <h3>So wird gerechnet</h3><div class="list"><div class="f"><label for="avg">Umsatz pro Besuch in €</label><input type="text" inputmode="decimal" id="avg" maxlength="7" value="${String(S.shop.avg).replace('.', ',')}"></div></div>
  <p class="note">Gezählt wird, wer bis zu 7 Tage nach einer Nachricht einen Stempel bekommt. Ob er nur deswegen kam, weiß die App nicht. Besuche mit Abo zählen mit 0 €.</p>`
const vHeute = () => {
  const days = openDays(), late = S.customers.filter(isLate).length
  const week = S.customers.filter(c => c.last && daysOff(c) < 7).length
  let h = `<h2>${esc(S.shop.name)}</h2><p class="sub">${today().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
  <div class="stats"><button data-a="tab" data-v="kunden" data-late="0"><b>${S.customers.length}</b><span>Karten</span></button><button data-a="tab" data-v="kunden" data-late="0"><b>${week}</b><span>in 7 Tagen da</span></button><button class="${late ? 'late' : ''}" data-a="tab" data-v="kunden" data-late="1"><b>${late}</b><span>lange nicht da</span></button></div>`
  const er = total()
  h += `<div class="list" style="margin-top:12px"><button class="row" data-a="tab" data-v="erfolg"><span class="g"><b>Erfolg</b><small>${er.n === 1 ? '1 Kunde kam' : er.n + ' Kunden kamen'} nach Nachrichten</small></span><span class="res"><b>${euro(er.eur)}</b></span><span class="sub">${ic('vor')}</span></button></div>`
  const abos = S.customers.filter(aboOk)
  if (S.shop.abo.on || abos.length) h += `<div class="list" style="margin-top:12px"><button class="row" data-a="tab" data-v="kunden" data-late="abo"><span class="g"><b>${abos.length === 1 ? '1 Abo' : abos.length + ' Abos'}</b><small>${esc(S.shop.abo.name)}</small></span><span class="num">${euro(abos.reduce((a, c) => a + c.abo.price, 0))} im Monat</span></button></div>`
  if (S.shop.booking) {
    const day = days[S.day] ?? days[0]
    if (!day) h += `<h3>Termine</h3><p class="note">Kein Tag ist geöffnet. Trage deine Öffnungszeiten unter „Laden“ ein.</p>`
    else {
      const g = gap(day), list = dayBookings(day), real = list.filter(b => !b.pause), sum = real.reduce((a, b) => a + b.price, 0)
      // Freie Strecken an vollen Stunden teilen, damit jede Zeile antippbar bleibt
      const free = crew().flatMap(st => freeOf(day, st).flatMap(([a, z]) => { const o = []; while (a < z) { const e = Math.min(z, (Math.floor(a / 60) + 1) * 60); if (e - a >= 15) o.push({ t: a, end: e, staff: st }); a = e } return o }))
      const rows = [...new Set([...list, ...free].map(x => x.t))].sort((a, b) => a - b)
      h += `<h3>Termine</h3><div class="chips">${days.map((d, i) => `<button data-a="day" data-v="${i}" aria-pressed="${d === day}">${d.short}</button>`).join('')}</div>`
      if (g) h += `<button class="btn" data-a="fill">Freie Zeit anbieten: ${hShort(g[0])}–${hShort(g[1])} Uhr</button>`
      h += `<p class="note">${real.length === 1 ? '1 Termin' : real.length + ' Termine'}${sum ? ', ' + euro(sum) : ''}. Tippe auf eine freie Zeit, um selbst einzutragen.</p><div class="list" style="margin-top:8px">${rows.map(t =>
        `<div class="slot"><time>${hm(t)}</time><div>${list.filter(b => b.t === t).map(b => `<button class="${b.pause ? 'pause' : ''}" data-a="bopen" data-v="${b.id}"><b>${esc(b.name)}</b>${[b.service, S.shop.useStaff ? b.staff : ''].filter(Boolean).map(esc).join(' · ')}<br>bis ${hm(b.t + b.len)}</button>`).join('')}${free.filter(f => f.t === t).map(f => `<button class="free" data-a="slot" data-t="${t}" data-end="${f.end}" data-v="${esc(f.staff)}"><b>+ Frei</b>${esc(f.staff)}</button>`).join('')}</div></div>`).join('')}</div>`
    }
  } else {
    h += `<h3>Schnell verschicken</h3><div class="list">${S.shop.tpl.map((t, i) => `<button class="row" data-a="tpl" data-v="${i}"><span class="g">${esc(t)}</span></button>`).join('')}</div>`
  }
  const l = S.customers.filter(isLate).sort((a, b) => daysOff(b) / b.cycle - daysOff(a) / a.cycle).slice(0, 3)
  if (l.length) h += `<h3>Lange nicht da</h3><div class="list">${l.map(rowC).join('')}</div>`
  return h
}
const rowC = c => `<button class="row" data-a="open" data-v="${c.id}"><span class="av">${esc(initials(c.name))}</span><span class="g"><b>${esc(c.name)}</b><small class="${isLate(c) ? 'late' : ''}">${ago(c)}${isLate(c) ? `, sonst alle ${c.cycle}` : ''}</small></span><span class="num ${aboOk(c) ? 'isabo' : c.stamps >= S.shop.goal ? 'full' : ''}">${aboOk(c) ? 'Abo' : c.stamps >= S.shop.goal ? 'Voll' : `${c.stamps}/${S.shop.goal}`}</span></button>`
const listC = () => {
  const q = S.q.trim().toLowerCase()
  const l = S.customers.filter(c => (S.only === 'abo' ? aboOk(c) : !S.only || isLate(c)) && c.name.toLowerCase().includes(q)).sort((a, b) => S.only === true ? daysOff(b) / b.cycle - daysOff(a) / a.cycle : a.name.localeCompare(b.name, 'de'))
  return l.length ? l.map(rowC).join('') : `<p class="row sub">${q ? 'Kein Kunde mit diesem Namen.' : S.only === 'abo' ? 'Noch hat niemand ein Abo.' : 'Alle Stammkunden waren zuletzt da.'}</p>`
}
const vKunden = () => `<h2>Kunden</h2><div class="seg" style="margin:12px 0 10px"><button data-a="only" data-v="0" aria-pressed="${!S.only}">Alle ${S.customers.length}</button><button data-a="only" data-v="1" aria-pressed="${S.only === true}">Lange nicht da ${S.customers.filter(isLate).length}</button>${S.shop.abo.on || S.customers.some(aboOk) ? `<button data-a="only" data-v="abo" aria-pressed="${S.only === 'abo'}">Abo ${S.customers.filter(aboOk).length}</button>` : ''}</div>
  <input class="in" id="q" type="search" placeholder="Name suchen" aria-label="Name suchen" value="${esc(S.q)}"><div class="list" id="lc" style="margin-top:12px">${listC()}</div>`
const vScan = () => { const c = me(), full = !aboOk(c) && c.stamps >= S.shop.goal
  return `<h2>Scannen</h2><p class="sub">Code auf der Karte vom Kunden vor die Kamera halten.</p><div class="finder">${QR}</div>
  <button class="btn" data-a="scan">${full ? 'Volle Karte' : 'Karte'} von ${esc(c.name.split(' ')[0])} scannen</button><p class="note">In der Demo ist die Kamera nachgestellt.</p>` }
const autoCard = (k, title, sub, field) => { const a = S.shop.auto; return `<div class="list" style="margin-top:12px"><div class="f"><span><b>${title}</b><small class="sub" style="display:block">${sub}</small></span><button class="sw" role="switch" aria-checked="${a[k].on}" aria-label="${title}" data-a="auto" data-v="${k}"></button></div>${field && a[k].on && a[k].days ? `<div class="wd">${WD.map(([d, n]) => `<button data-a="lday" data-v="${d}" aria-label="${n}" aria-pressed="${a[k].days.includes(d)}">${n.slice(0, 2)}</button>`).join('')}</div>` : ''}${field && a[k].on ? `<textarea class="in" id="auto-${k}" data-auto="${k}" maxlength="160" aria-label="Text: ${title}" style="min-height:76px;border-radius:0">${esc(a[k].text)}</textarea>` : ''}</div>` }
const reviewCard = () => autoCard('review', 'Google-Bewertung', 'Am Tag nach dem Besuch, einmal pro Kunde', true)
const vAuto = () => { const a = S.shop.auto, card = autoCard
  return `${S.shop.booking ? card('remind', 'Termin-Erinnerung', 'Einen Tag vor dem Termin') : ''}${card('late', 'Lange nicht da', 'Einmal, wenn ein Stammkunde ausbleibt', true)}${card('bday', 'Geburtstag', 'Am Tag selbst', true)}${reviewCard()}${a.lunch ? card('lunch', 'Mittagsangebot', 'Um 11 Uhr an diesen Tagen', true) : ''}${a.sun ? card('sun', 'Gutes Wetter', 'Wenn es trocken bleibt, höchstens einmal pro Woche', true) : ''}
  <button class="btn soft" data-a="next">Nächsten Tag abspielen</button><p class="note">Nur in der Demo: So siehst du, was die App von allein verschickt.</p>`
}
const sentList = () => S.sent.length ? `<h3>Verschickt</h3><div class="list">${S.sent.map(m => { const d = new Date(m.at), old = dayKey(d) !== dayKey(now())
  return `<div class="row"><span class="g">${esc(m.text)}<small>${esc(m.to)}, ${people(m.n)}${m.ids ? `, ${m.came.length} ${m.came.length === 1 ? 'kam' : 'kamen'}` : ''}, ${old ? d.toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' }) + ' ' : ''}${d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr</small></span></div>` }).join('')}</div>` : ''
const vNachricht = () => `<h2>Nachricht</h2><div class="seg"><button data-a="msgtab" data-v="self" aria-pressed="${S.msgTab === 'self'}">Schreiben</button><button data-a="msgtab" data-v="auto" aria-pressed="${S.msgTab === 'auto'}">Automatisch</button></div>${S.msgTab === 'auto' ? vAuto() : vSelf()}${sentList()}`
const vSelf = () => {
  const n = reach().length, one = cust(S.to), off = target().length - n
  return `<div class="chips" style="margin-bottom:12px"><button data-a="to" data-v="all" aria-pressed="${S.to === 'all'}">Alle</button><button data-a="to" data-v="late" aria-pressed="${S.to === 'late'}">Lange nicht da</button>${one ? `<button data-a="to" data-v="${one.id}" aria-pressed="true">${esc(one.name.split(' ')[0])}</button>` : ''}</div>
  <textarea class="in" id="draft" maxlength="160" placeholder="Was sollen deine Kunden lesen?" aria-label="Nachricht">${esc(S.draft)}</textarea><p class="count" id="cnt">${S.draft.length}/160</p>
  <div class="chips">${S.shop.tpl.map((t, i) => `<button data-a="tpl" data-v="${i}">${esc(t)}</button>`).join('')}</div>
  <button class="btn" id="send" data-a="send" ${S.draft.trim() && n ? '' : 'disabled'}>An ${people(n)} senden</button>
  ${off ? `<p class="note">${off === 1 ? '1 Kunde hat' : off + ' Kunden haben'} Nachrichten nicht erlaubt und ${off === 1 ? 'bekommt' : 'bekommen'} nichts.</p>` : ''}`
}
const txt = (k, label) => `<div class="f"><label for="s-${k}">${label}</label><input type="text" id="s-${k}" data-k="${k}" maxlength="40" value="${esc(S.shop[k])}"></div>`
const step = (k, label, unit) => `<div class="f"><span class="l">${label}</span><span class="r"><button class="step" data-a="step" data-k="${k}" data-v="-1" aria-label="${label} weniger">−</button><b class="num">${S.shop[k]}${unit}</b><button class="step" data-a="step" data-k="${k}" data-v="1" aria-label="${label} mehr">+</button></span></div>`
const sw = (k, label) => `<div class="f"><span class="l">${label}</span><button class="sw" role="switch" aria-checked="${S.shop[k]}" aria-label="${label}" data-a="sw" data-k="${k}"></button></div>`
const TIMES = Array.from({ length: 37 }, (_, i) => 300 + i * 30)
const opt = (list, v, f) => list.map(x => `<option value="${x}" ${x === v ? 'selected' : ''}>${f(x)}</option>`).join('')
const WD = [[1, 'Montag'], [2, 'Dienstag'], [3, 'Mittwoch'], [4, 'Donnerstag'], [5, 'Freitag'], [6, 'Samstag'], [0, 'Sonntag']]
const SUBS = {
  karte: ['Karte gestalten', () => S.shop.reward, () => `<div class="mini" id="mini">${stampSvg(me())}</div>
    <div class="list" style="margin-top:12px">${txt('name', 'Name')}${txt('reward', 'Prämie')}${step('goal', 'Stempel', '')}
    <div class="cols">${COLORS.map((c, i) => `<button data-a="color" data-v="${c}" aria-label="Farbe ${i + 1}" aria-pressed="${S.shop.color === c}" style="background:${c}"></button>`).join('')}</div>
    <div class="cols">${[...new Set([B[S.kind].symbol, 'stern', 'haken'])].map(n => `<button data-a="symbol" data-v="${n}" aria-label="Symbol ${n}" aria-pressed="${S.shop.symbol === n}"><svg viewBox="0 0 24 24">${Stamps.icon(n, '#111114')}</svg></button>`).join('')}</div></div>`],
  zeiten: ['Öffnungszeiten', () => { const n = S.shop.hours.filter(Boolean).length; return n === 1 ? '1 Tag offen' : n + ' Tage offen' }, () => `<div class="list">${WD.map(([d, n]) => { const h = S.shop.hours[d]
    return `<div class="f hrs"><span class="l">${n}</span>${h ? `<span class="r"><select id="h${d}a" data-hr="${d}" data-e="0" aria-label="${n} von">${opt(TIMES, h[0], hm)}</select>–<select id="h${d}z" data-hr="${d}" data-e="1" aria-label="${n} bis">${opt(TIMES, h[1], hm)}</select></span>` : '<span class="r sub">geschlossen</span>'}<button class="sw" role="switch" aria-checked="${!!h}" aria-label="${n} geöffnet" data-a="open1" data-v="${d}"></button></div>` }).join('')}</div><p class="note">Kunden können nur in dieser Zeit buchen. Schon eingetragene Termine bleiben stehen.</p>`],
  leistungen: ['Leistungen und Preise', () => S.shop.services.length === 1 ? '1 Leistung' : S.shop.services.length + ' Leistungen', () => S.shop.services.map((x, i) => `<div class="list" style="margin-bottom:12px"><div class="f"><input type="text" id="sv${i}n" data-sv="${i}" data-e="name" maxlength="30" aria-label="Leistung" value="${esc(x.name)}" style="text-align:left;color:inherit;font-weight:600">${S.shop.services.length > 1 ? `<button class="link" data-a="svdel" data-v="${i}" aria-label="${esc(x.name)} entfernen">Entfernen</button>` : ''}</div>
    <div class="f"><label for="sv${i}p">Preis in €</label><input type="text" inputmode="decimal" id="sv${i}p" data-sv="${i}" data-e="price" maxlength="7" value="${String(x.price).replace('.', ',')}"></div>
    <div class="f"><label for="sv${i}m">Dauer</label><span class="r"><select id="sv${i}m" data-sv="${i}" data-e="min">${opt(Array.from({ length: 16 }, (_, k) => 15 + k * 15), x.min, m => m + ' Min')}</select></span></div></div>`).join('') + `<button class="btn soft" data-a="svadd">Leistung hinzufügen</button><p class="note">Bei 0 € sieht der Kunde keinen Preis.</p>`],
  termine: ['Termine und Mitarbeiter', () => S.shop.booking ? 'an' : 'aus', () => `<div class="list">${sw('booking', 'Kunden können buchen')}${S.shop.booking ? sw('useStaff', 'Mit Mitarbeitern') : ''}
    ${S.shop.booking && S.shop.useStaff ? S.shop.staff.map((x, i) => `<div class="f"><span>${esc(x)}</span><span class="r"><button class="link" data-a="delstaff" data-v="${i}" aria-label="${esc(x)} entfernen">Entfernen</button></span></div>`).join('') + `<div class="f"><input type="text" id="newstaff" maxlength="20" placeholder="Name" aria-label="Neuer Mitarbeiter" style="text-align:left"><button class="link" data-a="addstaff">Hinzufügen</button></div>` : ''}</div>`],
  abo: ['Monats-Abo', () => S.shop.abo.on ? euro(S.shop.abo.price) + ' im Monat' : 'aus', () => `<div class="list"><div class="f"><span class="l">Abo anbieten</span><button class="sw" role="switch" aria-checked="${S.shop.abo.on}" aria-label="Abo anbieten" data-a="abosw"></button></div>${S.shop.abo.on ? `
    <div class="f"><label for="abo-name">Name</label><input type="text" id="abo-name" data-abo="name" maxlength="24" value="${esc(S.shop.abo.name)}"></div>
    <div class="f"><label for="abo-price">Preis im Monat in €</label><input type="text" inputmode="decimal" id="abo-price" data-abo="price" maxlength="7" value="${String(S.shop.abo.price).replace('.', ',')}"></div>
    <div class="f"><label for="abo-text">Vorteil</label><input type="text" id="abo-text" data-abo="text" maxlength="40" value="${esc(S.shop.abo.text)}"></div>` : ''}</div><p class="note">Ein Abo gilt einmal am Tag. Beim Scannen siehst du sofort, ob es gültig ist. Ein neuer Preis gilt nur für neue Abos.</p>`],
  kunden: ['Stammkunden und Ladennähe', () => `alle ${S.shop.cycle} Tage`, () => `<div class="list">${step('cycle', 'Kommen alle', ' Tage')}</div><p class="note">Gilt für neue Kunden. Danach lernt die App den Rhythmus jedes Kunden selbst.</p><h3>Hinweis in Ladennähe</h3><input class="in" id="s-near" data-k="near" maxlength="80" aria-label="Text in Ladennähe" value="${esc(S.shop.near)}">`],
  freunde: ['Freunde werben', () => S.shop.invite ? 'an' : 'aus', () => `<div class="list">${sw('invite', 'Kunden können Freunde einladen')}</div><p class="note">Kommt der Freund das erste Mal, bekommen beide 1 Stempel extra. Nur anmelden reicht nicht.</p>`],
  google: ['Google-Bewertung', () => S.shop.auto.review.on ? 'an' : 'aus', () => `${reviewCard()}<h3>Link zu deiner Google-Seite</h3><input class="in" type="url" id="s-reviewUrl" data-k="reviewUrl" maxlength="200" placeholder="https://" aria-label="Link zu deiner Google-Seite" value="${esc(S.shop.reviewUrl)}"><p class="note">Alle Kunden bekommen dieselbe Bitte. Eine Belohnung für Bewertungen verbietet Google.</p>`],
  neu: ['Neue Kunden', () => 'Code', () => `<div class="finder" style="background:#fff">${QR}</div><p class="note">Diesen Code an die Kasse stellen. Kunden scannen ihn und haben die Karte.</p>`]
}
const vLaden = () => S.sub ? `<button class="back" data-a="sub" data-v="">Zurück</button><h2 style="margin-bottom:14px">${SUBS[S.sub][0]}</h2>${SUBS[S.sub][2]()}`
  : `<h2 style="margin-bottom:14px">Laden</h2><div class="list">${Object.entries(SUBS).filter(([k]) => k !== 'leistungen' || S.shop.booking).map(([k, [t, v]]) => `<button class="row" data-a="sub" data-v="${k}"><span class="g"><b>${t}</b><small>${esc(v())}</small></span><span class="sub">${ic('vor')}</span></button>`).join('')}</div>${APP ? `
  ${CHEF ? `<h3>Nur für dich</h3><div class="chips wrap" role="group" aria-label="Branche">${kinds()}</div><button class="btn soft" data-a="share">Zugang für einen Laden kopieren</button><p class="note">Der Laden wählt beim ersten Öffnen seine Branche und sieht danach nur noch diese.</p>` : ''}
  <button class="btn plain" data-a="reset">Beispiel zurücksetzen</button><p class="note">Alle Kunden, Termine und Zahlen sind Beispiele.<br>Stand: __STAND__ Uhr</p>` : ''}`

const hits = () => {
  const q = S.sheet.name.trim().toLowerCase()
  if (!q) return ''
  const l = S.customers.filter(c => c.name.toLowerCase().includes(q) && c.name !== S.sheet.name).slice(0, 3)
  return l.length ? `<div class="list" style="margin-top:8px">${l.map(c => `<button class="row" data-a="pick" data-v="${c.id}"><span class="av">${esc(initials(c.name))}</span><span class="g"><b>${esc(c.name)}</b><small>${ago(c)}</small></span></button>`).join('')}</div>` : ''
}
const slotRoom = s => { const f = freeOf(mkDay(s.d, S.shop.hours), s.staff).find(([a, z]) => s.t >= a && s.t < z); return f ? f[1] - s.t : 0 }
const slotOk = s => !!s.name.trim() && S.shop.services[s.service].min <= slotRoom(s)
const dl = x => `<div class="f">${x[0]}<span class="r sub">${esc(x[1])}</span></div>`
const slotSheet = s => {
  const b = s.type === 'booking' ? S.bookings.find(x => x.id === s.id) : s
  const top = `<div class="top"><div><h2>${dayName(b.d)}, ${hm(b.t)} Uhr</h2>${b.staff && S.shop.useStaff ? `<p class="sub">bei ${esc(b.staff)}</p>` : ''}</div><button class="x" data-a="close" aria-label="Schließen">${ic('x')}</button></div>`
  let h
  if (s.type === 'booking') h = `<div class="list">${[[b.pause ? 'Blockiert' : 'Kunde', b.name], b.service && ['Leistung', b.service], ['Dauer', b.len + ' Min'], b.price && ['Preis', euro(b.price)]].filter(Boolean).map(dl).join('')}</div><button class="btn del" data-a="bdel">${b.pause ? 'Zeit wieder freigeben' : 'Termin löschen'}</button>`
  else {
    const room = slotRoom(s), sv = S.shop.services[s.service], t2 = []
    for (let t = s.from; t < s.end; t += 15) t2.push(t)
    h = `<input class="in" id="bn" maxlength="40" placeholder="Name vom Kunden" aria-label="Name vom Kunden" autocomplete="off" value="${esc(s.name)}"><div id="hits">${hits()}</div>
      ${t2.length > 1 ? `<h3>Beginn</h3><div class="chips">${t2.map(t => `<button data-a="bstart" data-v="${t}" aria-pressed="${t === s.t}">${hm(t)}</button>`).join('')}</div>` : ''}
      <h3>Leistung</h3><div class="chips">${S.shop.services.map((x, i) => `<button data-a="bserv" data-v="${i}" aria-pressed="${s.service === i}">${esc(x.name)}, ${x.min} Min</button>`).join('')}</div>
      ${sv.min > room ? `<p class="note" style="color:var(--red)">Passt nicht: Hier sind nur ${room} Minuten frei.</p>` : ''}
      <button class="btn" id="bsave" data-a="bsave" ${slotOk(s) ? '' : 'disabled'}>Termin eintragen</button><button class="btn plain" data-a="bpause">Als Pause blockieren</button>`
  }
  return `<div class="shade" data-a="close" data-self><div class="sheet" role="dialog" aria-modal="true">${top}${h}</div></div>`
}
const bdayText = b => new Date(`2024-${b}T12:00`).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' })
const sheet = () => {
  const s = S.sheet; if (!s) return ''
  if (s.type === 'slot' || s.type === 'booking') return slotSheet(s)
  const c = cust(s.id), full = c.stamps >= S.shop.goal
  const head = t => `<div class="top"><h2>${t}</h2><button class="x" data-a="close" aria-label="Schließen">${ic('x')}</button></div>`
  let h
  if (s.type === 'abo') h = `<div class="ok"><span class="c ${s.no ? 'no' : ''}">${ic(s.no ? 'x' : 'ok')}</span><h2>${s.no ? 'Heute schon benutzt' : 'Abo ist gültig'}</h2><p class="sub">${esc(c.name)}, ${s.no ? 'das Abo gilt einmal am Tag' : `${units(c.abo.used)} in diesem Monat`}</p></div><div class="mini">${cardV(c)}</div><button class="btn" data-a="close">Fertig</button>${s.no ? '' : '<button class="btn plain" data-a="undo">Zurücknehmen</button>'}`
  else if (s.type === 'done') h = `<div class="ok"><span class="c">${ic('ok')}</span><h2>${s.redeemed ? 'Prämie eingelöst' : 'Stempel für ' + esc(c.name.split(' ')[0])}</h2><p class="sub">${s.redeemed ? esc(S.shop.reward) : full ? 'Karte ist voll: ' + esc(S.shop.reward) : `Noch ${S.shop.goal - c.stamps} bis zur Prämie`}${s.by ? `<br>Geworben von ${esc(cust(s.by).name)}: beide haben 1 Stempel extra` : ''}</p></div><div class="mini">${stampSvg(c)}</div>
    ${full ? '<button class="btn" data-a="redeem">Prämie jetzt einlösen</button>' : ''}<button class="btn ${full ? 'plain' : ''}" data-a="close">Fertig</button>${s.redeemed ? '' : '<button class="btn plain" data-a="undo">Stempel zurücknehmen</button>'}`
  else h = head(esc(c.name)) + `<div class="mini">${cardV(c)}</div><div class="list" style="margin-top:12px"><div class="f">Letzter Besuch<span class="r sub">${ago(c)}</span></div><div class="f">Kommt etwa alle<span class="r sub">${c.cycle} Tage</span></div><div class="f">Prämien bisher<span class="r sub">${c.rewards}</span></div>${c.bday ? `<div class="f">Geburtstag<span class="r sub">${bdayText(c.bday)}</span></div>` : ''}${c.ref && cust(c.ref) ? `<div class="f">Geworben von<span class="r sub">${esc(cust(c.ref).name)}</span></div>` : ''}<div class="f">Nachrichten<span class="r sub">${c.consent ? 'erlaubt' : 'nicht erlaubt'}</span></div></div>
    ${aboOk(c) ? `<button class="btn" data-a="stamp">${esc(S.shop.unit)} eintragen</button>` : full ? '<button class="btn" data-a="redeem">Prämie einlösen</button>' : '<button class="btn" data-a="stamp">Stempel geben</button>'}<button class="btn soft" data-a="write" ${c.consent ? '' : 'disabled'}>Nachricht schreiben</button>`
  return `<div class="shade" data-a="close" data-self><div class="sheet" role="dialog" aria-modal="true">${h}</div></div>`
}
const TABS = [['heute', 'Heute'], ['kunden', 'Kunden'], ['scan', 'Scannen'], ['nachricht', 'Nachricht'], ['laden', 'Laden']]
const VIEWS = { erfolg: vErfolg, heute: vHeute, kunden: vKunden, scan: vScan, nachricht: vNachricht, laden: vLaden }
let lastTab
function shop() {
  const v = $('#shop .view'), top = v && lastTab === S.tab ? v.scrollTop : 0, cs = $('#shop .chips')?.scrollLeft ?? 0
  $('#shop').innerHTML = (APP ? `<div class="abar">${CHEF ? '<button class="zl" data-a="mhome">Meine Läden</button>' : ''}<button data-a="side" data-v="kunde">Kundenhandy${S.unseen ? '<i></i>' : ''}</button></div>` : status) + `<div class="view">${VIEWS[S.tab]()}</div><nav class="tabs">${TABS.map(([k, l]) => `<button class="${k === 'scan' ? 'scan' : ''}" data-a="tab" data-v="${k}" ${S.tab === k ? 'aria-current="page"' : ''}>${ic(k)}${l}</button>`).join('')}</nav>${sheet()}`
  $('#shop .view').scrollTop = top
  if (lastTab === S.tab && $('#shop .chips')) $('#shop .chips').scrollLeft = cs
  lastTab = S.tab; clock()
}

/* ---------- Kundenhandy ---------- */
const passV = c => { const full = c.stamps >= S.shop.goal, a = aboOk(c), two = (l, v) => `<div><span class="lab">${l}</span>${esc(v)}</div>`
  return `<div class="pass"><div class="h">${symb()}<span class="g">${esc(S.shop.name)}</span><span style="text-align:right">${a ? '<span class="lab">Abo</span>Aktiv' : `<span class="lab">Stempel</span>${c.stamps}/${S.shop.goal}`}</span></div>
  ${a ? `<div class="strip">${cardV(c)}</div>` : stampSvg(c).replace('<svg ', '<svg class="strip" ')}<div class="two">${two('Karte von', c.name)}${a ? two('Stempel', `${c.stamps} gesammelt`) : two(full ? 'Jetzt einlösen' : 'Deine Prämie', S.shop.reward)}</div>${S.shop.booking && mine()[0] ? `<div class="two" style="padding-top:0"><div><span class="lab">Nächster Termin</span>${dayName(mine()[0].d)}, ${hm(mine()[0].t)} Uhr</div></div>` : ''}<span class="qr">${QR}</span></div>` }
const aboV = () => { const c = me(), a = S.shop.abo, back = '<button class="back" data-a="phone" data-v="wallet">Zurück zur Karte</button>'
  if (aboOk(c)) return `<div class="bk">${back}<h2>${esc(a.name)}</h2><p class="sub">${esc(S.shop.name)}</p><div class="mini" style="margin:14px 0">${cardV(c)}</div><div class="list"><div class="f">Preis<span class="r sub">${euro(c.abo.price)} im Monat</span></div><div class="f">${c.abo.stop ? 'Endet am' : 'Verlängert sich am'}<span class="r sub">${dateS(c.abo.stop ? c.abo.until : addDays(c.abo.until, 1))}</span></div></div><button class="btn ${c.abo.stop ? '' : 'del'}" data-a="abostop">${c.abo.stop ? 'Doch behalten' : 'Abo kündigen'}</button></div>`
  return `<div class="bk">${back}<h2>${esc(a.name)}</h2><p class="sub">${esc(S.shop.name)}</p><div class="mini price"><b>${euro(a.price)}</b><span>im Monat</span></div><div class="list">${[a.text, 'Gilt einmal am Tag', 'Jederzeit zum Monatsende kündbar', 'Deine Stempel bleiben erhalten'].map(x => `<div class="f chk">${ic('ok')}<span>${esc(x)}</span></div>`).join('')}</div><button class="btn" data-a="abobuy" style="background:#111114">Zahlungspflichtig abschließen</button><p class="note">In der Demo wird nichts abgebucht.</p></div>`
}
const bookV = () => {
  const b = S.bk, back = '<button class="back" data-a="phone" data-v="wallet">Zurück zur Karte</button>'
  if (b.done) return `<div class="bk"><div class="ok" style="padding-top:90px"><span class="c">${ic('ok')}</span><h2>${b.title}</h2><p class="sub">${esc(b.done)}</p></div><button class="btn" data-a="phone" data-v="wallet">Zur Karte</button></div>`
  const days = openDays(), day = days[b.day] ?? days[0], staffed = crew()[0] !== '', opts = staffed ? ['Egal wer', ...crew()] : [], sv = S.shop.services[b.service], old = S.bookings.find(x => x.id === b.move)
  const list = day ? starts(day, staffed && b.staff > 0 ? [opts[b.staff]] : crew(), sv.min, b.move) : []
  if (!list.includes(b.t)) b.t = null
  return `<div class="bk">${back}<h2>${old ? 'Termin verschieben' : 'Termin buchen'}</h2><p class="sub">${old ? `Bisher: ${dayName(old.d)}, ${hm(old.t)} Uhr` : esc(S.shop.name)}</p>
  ${!old && mine().length ? `<h3>Deine Termine</h3>${mine().map(x => `<div class="list" style="margin-bottom:8px"><div class="row"><span class="g"><b>${dayName(x.d)}, ${hm(x.t)} Uhr</b><small>${esc(x.service)}${x.staff && S.shop.useStaff ? ' bei ' + esc(x.staff) : ''}</small></span></div><div class="duo"><button data-a="move" data-v="${x.id}">Verschieben</button><button class="red" data-a="cancel" data-v="${x.id}">Absagen</button></div></div>`).join('')}` : ''}
  <h3>Was brauchst du?</h3><div class="list">${S.shop.services.map((x, i) => `<button class="row pick" data-a="bk" data-k="service" data-v="${i}" aria-pressed="${b.service === i}"><span class="g"><b>${esc(x.name)}</b><small>${x.min} Min</small></span>${x.price ? `<span class="num">${euro(x.price)}</span>` : ''}<i></i></button>`).join('')}</div>
  ${staffed ? `<h3>Bei wem?</h3><div class="chips">${opts.map((x, i) => `<button data-a="bk" data-k="staff" data-v="${i}" aria-pressed="${b.staff === i}">${esc(x)}</button>`).join('')}</div>` : ''}
  <h3>Wann?</h3>${day ? `<div class="chips">${days.map((d, i) => `<button data-a="bk" data-k="day" data-v="${i}" aria-pressed="${d === day}">${d.short}</button>`).join('')}</div>
  ${list.length ? `<div class="times" style="margin-top:10px">${list.map(t => `<button data-a="bk" data-k="t" data-v="${t}" aria-pressed="${b.t === t}">${hm(t)}</button>`).join('')}</div>` : '<p class="note">An diesem Tag ist dafür nichts mehr frei.</p>'}` : '<p class="note">Gerade ist kein Termin möglich.</p>'}
  <button class="btn" data-a="book" ${b.t === null ? 'disabled' : ''}>${b.t === null ? 'Uhrzeit wählen' : `${day.name}, ${hm(b.t)} Uhr ${old ? 'nehmen' : 'buchen'}`}</button></div>`
}
const FRIENDS = ['Mara Vogt', 'Deniz Kurt', 'Paul Richter', 'Sofia Marino', 'Nils Berger', 'Aylin Kaya']
const inviteV = () => { const l = S.customers.filter(c => c.ref === S.me)
  return `<div class="bk"><button class="back" data-a="phone" data-v="wallet">Zurück zur Karte</button><h2>Freund einladen</h2><p class="sub">Ihr bekommt beide 1 Stempel extra, sobald dein Freund das erste Mal da war.</p>
  <div class="iqr">${QR}</div><p class="note">Dein Freund scannt den Code und hat die Karte.</p><button class="btn" data-a="friend" style="background:#111114">Freund meldet sich an</button><p class="note">In der Demo spielt dieser Knopf deinen Freund nach.</p>
  ${l.length ? `<h3>Deine Freunde</h3><div class="list">${l.map(c => `<div class="row"><span class="av">${esc(initials(c.name))}</span><span class="g"><b>${esc(c.name)}</b><small>${c.refDone ? 'War da: 1 Stempel extra für euch beide' : 'Hat die Karte, war noch nicht da'}</small></span></div>`).join('')}</div>` : ''}</div>` }
const joinV = () => `<div class="bk"><button class="back" data-a="phone" data-v="lock">Abbrechen</button><h2>Hol dir deine Stempelkarte</h2><p class="sub">${esc(S.shop.name)}: ${S.shop.goal} Stempel, dann ${esc(S.shop.reward)}.</p>
  <div class="mini" style="margin:14px 0">${stampSvg({ stamps: 0 })}</div><input class="in" id="jn" maxlength="40" placeholder="Dein Name" aria-label="Dein Name" autocomplete="off" value="${esc(S.join.name)}">
  <div class="list" style="margin-top:10px"><div class="f"><span class="l">Geburtstag<small class="sub" style="display:block">freiwillig, ohne Jahr</small></span><span class="r"><select id="jd" aria-label="Tag"><option value="">Tag</option>${opt(Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0')), S.join.d, x => +x + '.')}</select><select id="jm" aria-label="Monat"><option value="">Monat</option>${opt(Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')), S.join.m, x => new Date(2024, x - 1, 1).toLocaleDateString('de-DE', { month: 'short' }))}</select></span></div></div>
  <label class="ck"><input type="checkbox" id="jc" ${S.join.ok ? 'checked' : ''}><span>${esc(S.shop.name)} darf mir Angebote und Erinnerungen über die Karte schicken. Das kann ich jederzeit abstellen.</span></label>
  <button class="btn" id="jb" data-a="join" ${S.join.name.trim() ? '' : 'disabled'} style="background:${S.join.name.trim() ? '#111114' : ''}">${S.os === 'iphone' ? 'Zu Apple Wallet hinzufügen' : 'Zu Google Wallet hinzufügen'}</button></div>`
function kunde() {
  const c = me(), el = $('#kunde'), sy = el.querySelector('.bk,.wal')?.scrollTop ?? 0, cl = [...el.querySelectorAll('.chips')].map(x => x.scrollLeft)
  el.className = 'phone ' + S.os
  el.style.setProperty('--card', S.shop.color); $('#shop').style.setProperty('--card', S.shop.color)
  if ((S.phone === 'book' && !S.shop.booking) || (S.phone === 'abo' && !S.shop.abo.on && !aboOk(c)) || (S.phone === 'invite' && !S.shop.invite)) S.phone = 'wallet'
  if (S.phone === 'lock') el.innerHTML = `<div class="lock">${APP ? '' : status}<div class="clock"><p>${today().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</p><b data-clock></b></div>
    <div class="stack" aria-live="polite">${S.nts.slice(-4).map((n, i, a) => `<button class="nt ${fresh && i === a.length - 1 ? 'new' : ''}" ${n.rev ? `data-a="review" data-v="${S.nts.indexOf(n)}"` : 'data-a="phone" data-v="wallet"'}><span class="ic">${symb()}</span><span><b>${esc(S.shop.name)}<i>${esc(n.when)}</i></b>${esc(n.text)}</span></button>`).join('')}</div><div class="home"></div></div>`
  else el.innerHTML = (APP ? '' : status) + (S.phone === 'wallet' ? `<div class="wal"><h2>Wallet</h2>${S.os === 'iphone' ? '<div class="other" style="background:#3a3a42">Girokarte</div><div class="other" style="background:#0f7f74">Fitnessstudio</div>' : ''}${passV(c)}</div>` : S.phone === 'book' ? bookV() : S.phone === 'abo' ? aboV() : S.phone === 'invite' ? inviteV() : joinV()) + '<div class="home" style="margin-top:8px"></div>'
  const n = el.querySelector('.bk,.wal'); if (n) n.scrollTop = sy
  el.querySelectorAll('.chips').forEach((x, i) => { x.scrollLeft = cl[i] ?? 0 })
  $('#acts').innerHTML = `${APP ? '<button class="on" data-a="side" data-v="shop">Zurück zur App</button>' : ''}<button data-a="near">Am Laden vorbeigehen</button><button data-a="phone" data-v="${S.phone === 'lock' ? 'wallet' : 'lock'}">${S.phone === 'lock' ? 'Karte öffnen' : 'Sperrbildschirm'}</button>${S.shop.booking ? '<button data-a="phone" data-v="book">Termine</button>' : ''}${S.shop.abo.on || aboOk(c) ? '<button data-a="phone" data-v="abo">Abo</button>' : ''}${S.shop.invite ? '<button data-a="phone" data-v="invite">Freund einladen</button>' : ''}<button data-a="phone" data-v="join">Neuer Kunde</button><button data-a="next">Nächster Tag</button><button data-a="os">${S.os === 'iphone' ? 'Android zeigen' : 'iPhone zeigen'}</button>`
  fresh = 0; clock()
}
const clock = () => document.querySelectorAll('[data-clock]').forEach(e => { e.textContent = today().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) })
const sideOnly = () => matchMedia(APP ? '(max-width:899px)' : '(max-width:699px)').matches
function notify(text, when = 'jetzt') {
  S.nts.forEach(n => { n.when = 'vorhin' }); S.nts.push({ text, when }); S.nts = S.nts.slice(-4); S.phone = 'lock'; fresh = 1
  if (sideOnly() && document.body.dataset.side === 'shop') { S.unseen = true; if (!APP) $('#dot').hidden = false }
}
function toast(t) {
  $('.toast')?.remove(); clearTimeout(toastTimer)
  const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t
  $(mv.open ? '#chef' : document.body.dataset.side === 'kunde' && sideOnly() ? '#kunde' : '#shop').append(d); toastTimer = setTimeout(() => d.remove(), 2800)
}
let pick = ''
// Der Zugangslink bringt den Ladennamen mit: #laden=Name. Er gilt nur beim ersten Start, danach zählt, was der Laden selbst einträgt.
const given = (() => { try { return decodeURIComponent((/^#laden=([^#]*)/.exec(location.hash) || [])[1] || '').trim().slice(0, 30) } catch { return '' } })()
const accessUrl = name => location.href.split('#')[0] + (name ? '#laden=' + encodeURIComponent(name).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16)) : '')
/* ---------- Übersicht für den Betreiber (#chef). Beispieldaten, nur in diesem Browser. */
const MKEY = 'stammkarte-meine-1'
const mSeed = () => ({ list: [
  { id: 'm1', kind: 'barber', name: B.barber.name, mail: 'kante@beispiel.de', price: 49, state: 'aktiv', n: 212, st: 318, seen: 'heute' },
  { id: 'm2', kind: 'wasch', name: B.wasch.name, mail: 'blinkwerk@beispiel.de', price: 49, state: 'aktiv', n: 340, st: 405, seen: 'heute' },
  { id: 'm3', kind: 'imbiss', name: B.imbiss.name, mail: 'grillecke@beispiel.de', price: 49, state: 'aktiv', n: 96, st: 187, seen: 'gestern' },
  { id: 'm4', kind: 'cafe', name: B.cafe.name, mail: 'morgenrot@beispiel.de', price: 49, state: 'test', days: 9, n: 31, st: 58, seen: 'heute' },
  { id: 'm5', kind: 'kosmetik', name: B.kosmetik.name, mail: 'samt@beispiel.de', price: 49, state: 'offen', n: 128, st: 74, seen: 'heute' }
] })
let M = null, mv = { open: CHEF, page: 'list', id: '' }
const mNew = () => ({ name: '', mail: '', price: '49', days: '14' })
let mf = mNew()
const mLoad = () => { try { const m = JSON.parse(localStorage.getItem(MKEY)); if (Array.isArray(m?.list)) return m } catch {} return mSeed() }
const mSave = () => { try { localStorage.setItem(MKEY, JSON.stringify(M)) } catch {} }
const mShop = () => M.list.find(x => x.id === mv.id)
const mPrice = v => { const n = Number(String(v).trim().replace(',', '.')); return String(v).trim() && n >= 0 && n < 10000 ? Math.round(n * 100) / 100 : null }
const mOk = () => !!mf.name.trim() && /^\S+@\S+\.\S+$/.test(mf.mail.trim()) && mPrice(mf.price) !== null
const MS = { aktiv: 'Aktiv', test: 'Testet', offen: 'Offen', zu: 'Gesperrt' }
const mTile = x => `<span class="ti" style="background:${x.kind ? B[x.kind].color : '#8a8a93'}">${x.kind ? `<svg viewBox="0 0 24 24">${Stamps.icon(B[x.kind].symbol, '#fff')}</svg>` : '<b>?</b>'}</span>`
const mInfo = x => x.state === 'offen' ? 'Zahlung ist offen' : x.state === 'zu' ? 'Kommt nicht mehr rein' : x.state === 'test' ? (x.kind ? '' : 'Eingeladen, ') + (x.kind ? 'Noch ' : 'noch ') + (x.days === 1 ? '1 Tag' : x.days + ' Tage') : x.n + ' Kunden'
const mPages = {
  list: () => { const paid = M.list.filter(x => x.state === 'aktiv'), due = M.list.filter(x => x.state === 'offen').length
    return `<h2>Meine Läden</h2><div class="m3"><div><b>${M.list.length}</b><span>${M.list.length === 1 ? 'Laden' : 'Läden'}</span></div><div><b>${euro(paid.reduce((a, x) => a + x.price, 0))}</b><span>im Monat</span></div><div><b class="${due ? 'late' : ''}">${due}</b><span>nicht bezahlt</span></div></div>
    <div class="list">${M.list.map(x => `<button class="row" data-a="mopen" data-v="${x.id}">${mTile(x)}<span class="g"><b>${esc(x.name)}</b><small>${mInfo(x)}</small></span><span class="pl ${x.state}">${MS[x.state]}</span></button>`).join('')}</div>
    <button class="btn" data-a="mpage" data-v="new">Neuen Laden anlegen</button><button class="btn plain" data-a="mreset">Beispiel zurücksetzen</button>
    <p class="note">Vorführung: Alle Läden und Zahlen sind Beispiele.<br>Stand: __STAND__ Uhr</p>` },
  new: () => `<button class="back" data-a="mhome">Zurück</button><h2>Neuer Laden</h2><div class="list" style="margin-top:14px">
    <div class="f"><label for="mf-name">Name</label><input type="text" id="mf-name" data-mf="name" maxlength="30" placeholder="Name vom Laden" autocomplete="off" value="${esc(mf.name)}"></div>
    <div class="f"><label for="mf-mail">E-Mail</label><input type="email" id="mf-mail" data-mf="mail" maxlength="60" placeholder="name@laden.de" autocomplete="off" value="${esc(mf.mail)}"></div>
    <div class="f"><label for="mf-price">Preis im Monat in €</label><input type="text" inputmode="decimal" id="mf-price" data-mf="price" maxlength="7" value="${esc(mf.price)}"></div>
    <div class="f"><label for="mf-days">Kostenlos testen</label><span class="r"><select id="mf-days" data-mf="days">${opt(['0', '7', '14', '30'], mf.days, x => x === '0' ? 'nein' : x + ' Tage')}</select></span></div></div>
    <p class="note">Der Name steht beim Laden schon drin. Die Branche wählt er selbst, wenn er das erste Mal reingeht.</p><button class="btn" id="mgo" data-a="madd" ${mOk() ? '' : 'disabled'}>Laden anlegen</button>`,
  shop: () => { const x = mShop(), f = (a, b) => `<div class="f">${a}<span class="r sub">${b}</span></div>`
    return `<button class="back" data-a="mhome">Zurück</button><div class="mh">${mTile(x)}<h2>${esc(x.name)}</h2></div><span class="pl ${x.state}">${MS[x.state]}</span>
    <div class="list" style="margin-top:14px">${f('Branche', x.kind ? B[x.kind].label : 'wählt er noch')}${f('E-Mail', esc(x.mail))}${f('Kunden mit Karte', x.n)}${f('Stempel diesen Monat', x.st)}${f('Zuletzt angemeldet', x.seen)}
    <div class="f"><label for="m-price">Preis im Monat in €</label><input type="text" inputmode="decimal" id="m-price" data-mp maxlength="7" value="${(x.price % 1 ? x.price.toFixed(2) : String(x.price)).replace('.', ',')}"></div>
    ${x.state === 'offen' ? `<div class="f">Dieser Monat<span class="r late">${euro(x.price)} offen</span></div>` : ''}${x.state === 'test' ? f('Kostenlos', x.days === 1 ? 'noch 1 Tag' : `noch ${x.days} Tage`) : ''}</div>
    ${x.state === 'offen' ? `<button class="btn" data-a="mremind" ${x.reminded ? 'disabled' : ''}>${x.reminded ? 'Heute schon erinnert' : 'An Zahlung erinnern'}</button><button class="btn soft" data-a="mpaid">Als bezahlt eintragen</button>` : ''}
    ${x.kind ? `<button class="btn ${x.state === 'offen' ? 'soft' : ''}" data-a="mview">Laden ansehen</button>` : ''}${x.state === 'zu' ? '' : `<button class="btn ${x.kind ? 'soft' : ''}" data-a="share">Zugang verschicken</button>`}
    ${x.state === 'zu' ? '<button class="btn soft" data-a="mlock">Zugang wieder freigeben</button>' : '<button class="btn del" data-a="mlock">Zugang sperren</button>'}
    <p class="note">In der Vorführung sind Zahlung, Erinnerung und Sperre nur nachgespielt.</p>` }
}
const vStart = () => `<div class="st"><h1>Willkommen${given ? ',<br>' + esc(given) : ''}</h1><p>Was für einen Laden hast du?</p><div class="list">${Object.entries(B).map(([k, b]) => `<button class="row pick" data-a="choose" data-v="${k}" aria-pressed="${pick === k}"><span class="ti" style="background:${b.color}"><svg viewBox="0 0 24 24">${Stamps.icon(b.symbol, '#fff')}</svg></span><span class="g"><b>${b.label}</b></span><i></i></button>`).join('')}</div><button class="btn" data-a="begin" ${pick ? '' : 'disabled'}>${pick ? 'Als ' + B[pick].label + ' starten' : 'Branche wählen'}</button></div>`
function all() {
  document.body.toggleAttribute('data-chef', mv.open)
  $('#chef') && ($('#chef').innerHTML = mv.open ? `<div class="mw">${mPages[mv.page]()}</div>` : '')
  if (mv.open) { mSave(); return }
  document.body.toggleAttribute('data-start', !S)
  if (!S) { $('#start').innerHTML = vStart(); return }
  if ($('#start')) $('#start').innerHTML = ''
  if (CHEF || !APP) $('#branche').innerHTML = (CHEF ? '<button class="zl" data-a="mhome">Meine Läden</button>' : '') + kinds() + (APP ? '<button class="zug" data-a="share">Zugang kopieren</button>' : '')
  shop(); kunde(); save()
}
const kinds = () => Object.entries(B).map(([k, b]) => `<button data-a="kind" data-v="${k}" aria-pressed="${S.kind === k}">${b.label}</button>`).join('')

const stamp = c => {
  if (aboToday(c)) { S.sheet = { type: 'abo', id: c.id, no: true }; return }
  if (aboOk(c)) {
    c.prev = c.last; c.last = now(); c.abo.used++; c.abo.day = dayKey(now())
    if (c.id === S.me) notify(`${S.shop.abo.name}: gute Fahrt! ${units(c.abo.used)} in diesem Monat.`.replace('gute Fahrt', S.kind === 'wasch' ? 'gute Fahrt' : 'viel Spaß'))
    S.sheet = { type: 'abo', id: c.id, cr: credit(c) }; return
  }
  c.prev = c.last; c.last = now(); c.stamps++
  if (c.id === S.me) notify(c.stamps >= S.shop.goal ? `Karte voll! Deine Prämie: ${S.shop.reward}` : `Dein Stempelstand: ${c.stamps}/${S.shop.goal}`)
  const cr = credit(c)
  S.sheet = { type: 'done', id: c.id, cr, by: friendCame(c) }
}
const write = (text, to) => { S.msgTab = 'self'; S.draft = text; if (to) S.to = to; S.tab = 'nachricht'; S.sheet = null }
const A = {
  kind: d => { S = seed(d.v); lastTab = null },
  reset: () => { if (!confirm('Alles zurück auf Anfang? Deine Einträge und Einstellungen werden gelöscht.')) return; S = seed(S.kind); lastTab = null },
  mhome: () => { mv = { open: true, page: 'list', id: '' }; document.body.dataset.side = 'shop'; scrollTo(0, 0) },
  mpage: d => { mv.page = d.v; mf = mNew(); scrollTo(0, 0) },
  mopen: d => { mv = { open: true, page: 'shop', id: d.v }; scrollTo(0, 0) },
  mreset: () => { if (!confirm('Übersicht zurück auf Anfang? Selbst angelegte Läden werden gelöscht.')) return; M = mSeed() },
  madd: () => {
    if (!mOk()) return
    const days = +mf.days, x = { id: 'm' + Date.now(), kind: '', name: mf.name.trim(), mail: mf.mail.trim(), price: mPrice(mf.price), state: days ? 'test' : 'offen', days, n: 0, st: 0, seen: 'noch nie' }
    M.list.unshift(x); mv = { open: true, page: 'shop', id: x.id }; scrollTo(0, 0); return `${x.name} ist angelegt. Jetzt den Zugang verschicken.`
  },
  mremind: () => { mShop().reminded = true; return 'Erinnerung ist raus (nur nachgespielt)' },
  mpaid: () => { const x = mShop(); x.state = 'aktiv'; x.reminded = false; return 'Als bezahlt eingetragen' },
  mlock: () => { const x = mShop()
    if (x.state === 'zu') { x.state = x.before ?? 'aktiv'; return `${x.name} kommt wieder rein` }
    if (!confirm(`Zugang für ${x.name} sperren?`)) return
    x.before = x.state; x.state = 'zu'; return `${x.name} ist gesperrt`
  },
  mview: () => { const x = mShop(); if (S?.kind !== x.kind || S.shop.name !== x.name) { S = seed(x.kind); S.shop.name = x.name } lastTab = null; S.tab = 'heute'; S.sub = ''; S.sheet = null; mv.open = false; document.body.dataset.side = 'shop'; scrollTo(0, 0) },
  choose: d => { pick = d.v },
  begin: () => { S = seed(pick); if (given) S.shop.name = given; lastTab = null },
  share: () => {
    const url = accessUrl(mv.open && mv.page === 'shop' ? mShop().name : '')
    if (sideOnly() && navigator.share) { navigator.share({ title: 'Stammkarte', url }).catch(() => {}); return }
    if (!navigator.clipboard) return prompt('Diesen Link verschicken:', url) && ''
    navigator.clipboard.writeText(url).then(() => toast('Link kopiert. Jetzt an den Laden schicken.'), () => prompt('Diesen Link verschicken:', url))
  },
  side: d => { document.body.dataset.side = d.v; if (d.v === 'kunde') { S.unseen = false; if (!APP) $('#dot').hidden = true } sideBtns() },
  tab: d => { S.tab = d.v; S.sub = ''; S.sheet = null; if (d.late) { S.only = d.late === 'abo' ? 'abo' : d.late === '1'; S.q = '' } },
  day: d => { S.day = +d.v },
  only: d => { S.only = d.v === 'abo' ? 'abo' : d.v === '1' },
  open: d => { S.sheet = { type: 'c', id: d.v } },
  close: () => { S.sheet = null },
  slot: d => { S.sheet = { type: 'slot', d: (openDays()[S.day] ?? openDays()[0]).key, t: +d.t, from: +d.t, end: +d.end, staff: d.v, name: '', service: 0 } },
  bopen: d => { S.sheet = { type: 'booking', id: d.v } },
  pick: d => { S.sheet.name = cust(d.v).name },
  bserv: d => { S.sheet.service = +d.v },
  bstart: d => { S.sheet.t = +d.v },
  bsave: () => {
    const s = S.sheet; if (!slotOk(s)) return
    const name = s.name.trim(), sv = S.shop.services[s.service], c = S.customers.find(x => x.name === name)
    S.bookings.push({ id: 'b' + Date.now(), d: s.d, t: s.t, len: sv.min, price: sv.price, staff: s.staff, cid: c?.id, name, service: sv.name })
    if (c?.id === S.me) notify(`Dein Termin: ${sv.name}, ${dayName(s.d)}, ${hm(s.t)} Uhr`)
    S.sheet = null; return `Eingetragen: ${name}, ${hm(s.t)} Uhr`
  },
  bpause: () => { const s = S.sheet; S.bookings.push({ id: 'b' + Date.now(), d: s.d, t: s.t, len: Math.min(s.end - s.t, slotRoom(s)), price: 0, staff: s.staff, name: 'Pause', service: '', pause: true }); S.sheet = null; return `Ab ${hm(s.t)} Uhr blockiert` },
  bdel: () => {
    const b = S.bookings.find(x => x.id === S.sheet.id); S.bookings = S.bookings.filter(x => x !== b); S.sheet = null
    if (b.cid === S.me) notify(`Dein Termin fällt aus: ${dayName(b.d)}, ${hm(b.t)} Uhr`)
    return b.pause ? 'Zeit ist wieder frei' : 'Termin gelöscht'
  },
  sub: d => { S.sub = d.v },
  msgtab: d => { S.msgTab = d.v },
  auto: d => { S.shop.auto[d.v].on = !S.shop.auto[d.v].on },
  open1: d => { S.shop.hours[d.v] = S.shop.hours[d.v] ? null : [540, 1080]; S.day = 0; S.bk.day = 0 },
  svadd: () => { S.shop.services.push({ name: 'Neue Leistung', price: 20, min: 30 }) },
  svdel: d => { S.shop.services.splice(+d.v, 1); S.bk.service = 0 },
  // Demo: springt einen Tag weiter und verschickt, was die Automatik an diesem Morgen verschicken würde.
  next: () => {
    S.skip++; S.day = 0; S.bk.day = 0; S.sheet = null; S.tab = 'nachricht'; S.msgTab = 'auto'
    const a = S.shop.auto, key = dayKey(now()), out = [], log = (text, to, l, track) => { if (l.length) { logSent(text, 'Automatisch: ' + to, l, track); out.push(l.length) } }
    if (a.review.on && a.review.text.trim()) {
      const l = S.customers.filter(c => c.consent && !c.asked && c.last && dayKey(c.last) === addDays(key, -1))
      l.forEach(c => { c.asked = true; c.msg = a.review.text; if (c.id === S.me) { notify(a.review.text); S.nts[S.nts.length - 1].rev = true } }); S.rev.asked += l.length; log(a.review.text, 'Google-Bewertung', l, false)
    }
    if (a.late.on && a.late.text.trim()) {
      const l = S.customers.filter(c => c.consent && isLate(c) && c.lateSent !== c.last)
      l.forEach(c => { c.lateSent = c.last; c.msg = a.late.text; if (c.id === S.me) notify(a.late.text) }); log(a.late.text, 'Lange nicht da', l)
    }
    if (a.bday.on && a.bday.text.trim()) {
      const l = S.customers.filter(c => c.consent && c.bday === key.slice(5))
      l.forEach(c => { c.msg = a.bday.text; if (c.id === S.me) notify(a.bday.text) }); log(a.bday.text, 'Geburtstag', l)
    }
    const all1 = (k, name) => { const l = S.customers.filter(c => c.consent); l.forEach(c => { c.msg = a[k].text; if (c.id === S.me) notify(a[k].text) }); log(a[k].text, name, l) }
    if (a.lunch?.on && a.lunch.text.trim() && a.lunch.days.includes(noon(key).getDay()) && S.shop.hours[noon(key).getDay()]) all1('lunch', 'Mittagsangebot')
    // Das Wetter ist in der Demo ausgedacht: jeder dritte Tag leitet eine trockene Strecke ein.
    if (a.sun?.on && a.sun.text.trim() && S.skip % 3 === 1 && !(S.skip - a.sun.last < 7)) { a.sun.last = S.skip; all1('sun', 'Gutes Wetter') }
    for (const c of S.customers) if (c.abo && c.abo.until < key) {
      if (c.abo.stop || !S.shop.abo.on) { c.abo = null; if (c.id === S.me) notify(`${S.shop.abo.name} ist beendet. Du sammelst wieder Stempel.`) }
      else c.abo = { ...c.abo, until: nextMonth(c.abo.until), used: 0 }
    }
    if (S.shop.booking && a.remind.on) {
      const l = S.bookings.filter(b => b.d === addDays(key, 1) && b.cid)
      l.filter(b => b.cid === S.me).forEach(b => notify(`Morgen, ${hm(b.t)} Uhr: ${b.service}${b.staff && S.shop.useStaff ? ' bei ' + b.staff : ''}. Bis dann!`))
      log('Erinnerung an den Termin morgen', 'Termin', [...new Set(l.map(b => b.cid))].map(cust).filter(Boolean), false)
    }
    // Demo: ein paar angeschriebene Kunden und eingeladene Freunde kommen an diesem Tag vorbei
    let came = 0
    S.customers.forEach((c, i) => {
      const m = S.sent.find(m => m.ids?.includes(c.id) && now() - m.at <= 7 * DAY)
      if (c.id === S.me || !((c.ref && !c.refDone) || (m && !m.came.includes(c.id) && (i * 31 + S.skip * 17) % 9 === 0))) return
      came++; credit(c); c.last = now()
      if (aboOk(c)) { c.abo.used++; c.abo.day = key } else if (c.stamps >= S.shop.goal) { c.stamps = Math.min(c.extra ?? 0, S.shop.goal); c.extra = 0; c.rewards++ } else c.stamps++
      friendCame(c)
    })
    const n = out.reduce((x, y) => x + y, 0)
    return `${today().toLocaleDateString('de-DE', { weekday: 'long' })}: ${n ? (n === 1 ? '1 Nachricht' : n + ' Nachrichten') + ' automatisch verschickt' : 'heute war nichts zu verschicken'}${came ? `, ${came === 1 ? '1 Kunde kam' : came + ' Kunden kamen'} vorbei` : ''}`
  },
  lday: d => { const l = S.shop.auto.lunch, n = +d.v; l.days = l.days.includes(n) ? l.days.filter(x => x !== n) : [...l.days, n] },
  abosw: () => { S.shop.abo.on = !S.shop.abo.on },
  abobuy: () => { const c = me(), t = dayKey(now()); c.abo = { until: addDays(nextMonth(t), -1), used: 0, day: '', price: S.shop.abo.price, stop: false }; S.phone = 'wallet'; S.tab = 'heute'; S.sheet = null; return `Neues Abo: ${c.name}, ${euro(c.abo.price)} im Monat` },
  abostop: () => { const c = me(); c.abo.stop = !c.abo.stop; return c.abo.stop ? `Gekündigt. Läuft noch bis ${dateS(c.abo.until)}.` : 'Abo läuft weiter' },
  move: d => { const b = S.bookings.find(x => x.id === d.v), i = S.shop.services.findIndex(x => x.name === b.service); S.bk = { service: Math.max(0, i), staff: Math.max(0, crew().indexOf(b.staff) + 1), day: Math.max(0, openDays().findIndex(x => x.key === b.d)), t: null, move: b.id } },
  cancel: d => {
    const b = S.bookings.find(x => x.id === d.v); S.bookings = S.bookings.filter(x => x !== b)
    S.bk = { service: 0, staff: 0, day: 0, t: null }; S.tab = 'heute'; S.sheet = null; S.day = Math.max(0, openDays().findIndex(x => x.key === b.d))
    return `${b.name} hat abgesagt: ${dayName(b.d)}, ${hm(b.t)} Uhr`
  },
  scan: () => { const c = me(); !aboOk(c) && c.stamps >= S.shop.goal ? S.sheet = { type: 'c', id: c.id } : stamp(c) },
  stamp: () => stamp(cust(S.sheet.id)),
  undo: () => { const c = cust(S.sheet.id), a = S.sheet.type === 'abo'; if (a) { c.abo.used--; c.abo.day = '' } else c.stamps--; c.last = c.prev ?? null; uncredit(S.sheet.cr, c); if (S.sheet.by) { const by = cust(S.sheet.by); unextra(c); unextra(by); c.refDone = false; if (by.id === S.me) S.nts.pop() } if (c.id === S.me) S.nts.pop(); S.sheet = null; return a ? 'Zurückgenommen' : 'Stempel zurückgenommen' },
  redeem: () => { const c = cust(S.sheet.id); c.stamps = Math.min(c.extra ?? 0, S.shop.goal); c.extra = 0; c.rewards++; if (c.id === S.me) notify(`Prämie eingelöst: ${S.shop.reward}`); S.sheet = { type: 'done', id: c.id, redeemed: true } },
  write: () => write('', S.sheet.id),
  tpl: d => write(S.shop.tpl[d.v]),
  fill: () => { const day = openDays()[S.day] ?? openDays()[0], g = gap(day); write(`${day.i > 1 ? 'Am ' : ''}${day.name} ${hShort(g[0])} bis ${hShort(g[1])} Uhr noch frei. Kommst du vorbei?`, 'all') },
  to: d => { S.to = d.v },
  send: () => {
    const text = S.draft.trim(), l = reach(); if (!text || !l.length) return
    if (l.some(c => c.msg === text)) return 'Dieser Text kam zuletzt schon. Ändere ihn leicht, sonst zeigt das Handy nichts an.'
    l.forEach(c => { c.msg = text })
    logSent(text, S.to === 'all' ? 'Alle' : S.to === 'late' ? 'Lange nicht da' : l[0].name, l); S.draft = ''
    if (l.some(c => c.id === S.me)) notify(text)
    return `Verschickt an ${people(l.length)}`
  },
  color: d => { S.shop.color = d.v }, symbol: d => { S.shop.symbol = d.v },
  step: d => { const [lo, hi] = d.k === 'goal' ? [3, 12] : [3, 90]; S.shop[d.k] = Math.min(hi, Math.max(lo, S.shop[d.k] + +d.v)); if (d.k === 'goal') S.customers.forEach(c => { c.stamps = Math.min(c.stamps, S.shop.goal) }) },
  sw: d => { S.shop[d.k] = !S.shop[d.k]; S.bk.staff = 0 },
  addstaff: () => { const n = $('#newstaff').value.trim(); if (!n) return 'Bitte einen Namen eintragen'; if (S.shop.staff.includes(n)) return 'Den Namen gibt es schon'; S.shop.staff.push(n) },
  delstaff: d => { S.shop.staff.splice(+d.v, 1); S.bk.staff = 0 },
  near: () => notify(S.shop.near, 'In der Nähe'),
  phone: d => { if (d.v === 'book') S.bk = { service: 0, staff: 0, day: 0, t: null }; S.phone = d.v },
  os: () => { S.os = S.os === 'iphone' ? 'android' : 'iphone' },
  bk: d => { S.bk[d.k] = +d.v },
  book: () => {
    const b = S.bk, day = openDays()[b.day] ?? openDays()[0], sv = S.shop.services[b.service], c = me(), old = S.bookings.find(x => x.id === b.move)
    const staff = b.staff > 0 ? crew()[b.staff - 1] : crew().find(x => fits(day, x, b.t, sv.min, b.move))
    if (staff === undefined || !fits(day, staff, b.t, sv.min, b.move)) return 'Diese Zeit ist gerade weg'
    S.bookings = S.bookings.filter(x => x !== old)
    S.bookings.push({ id: 'b' + Date.now(), d: day.key, t: b.t, len: sv.min, price: sv.price, staff, cid: c.id, name: c.name, service: sv.name })
    b.title = old ? 'Termin verschoben' : 'Termin steht'
    b.done = `${sv.name}${staff ? ' bei ' + staff : ''}, ${day.long}, ${hm(b.t)} Uhr`
    S.tab = 'heute'; S.day = openDays().findIndex(x => x.key === day.key); S.sheet = null
    return `${old ? 'Verschoben' : 'Neuer Termin'}: ${c.name}, ${day.name} ${hm(b.t)} Uhr`
  },
  friend: () => {
    const used = S.customers.map(c => c.name), name = FRIENDS.find(x => !used.includes(x)) ?? `Freund ${S.customers.length}`
    const c = { id: 'n' + Date.now(), name, bday: '', stamps: 0, rewards: 0, last: null, cycle: S.shop.cycle, consent: true, msg: '', abo: null, ref: S.me, refDone: false }
    S.customers.push(c); S.tab = 'kunden'; S.only = false; S.q = ''; S.sheet = { type: 'c', id: c.id }
    return `${name} hat jetzt eine Karte. Gib in der App den ersten Stempel.`
  },
  review: d => { const n = S.nts[d.v]; if (!n.done) { n.done = true; S.rev.taps++ } return 'Hier öffnet sich die Google-Seite vom Laden' },
  join: () => {
    const name = S.join.name.trim(); if (!name) return
    const c = { id: 'n' + Date.now(), name, bday: S.join.d && S.join.m && +S.join.d <= new Date(2024, +S.join.m, 0).getDate() ? `${S.join.m}-${S.join.d}` : '', stamps: 0, rewards: 0, last: null, cycle: S.shop.cycle, consent: S.join.ok, msg: '', abo: null }
    S.customers.push(c); S.me = c.id; S.nts = []; S.join = { name: '', ok: false, d: '', m: '' }; S.phone = 'wallet'; S.tab = 'kunden'; S.only = false; S.q = ''; S.sheet = null
    return `Neue Karte: ${name}`
  }
}
const sideBtns = () => document.querySelectorAll('.side button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === document.body.dataset.side))

function start(old) {
  if (APP && /#neu$/.test(location.hash)) { try { localStorage.removeItem(KEY) } catch {} history.replaceState(null, '', accessUrl(given)) }
  if (CHEF) M = mLoad()
  window.addEventListener('hashchange', () => location.reload())
  S = old?.S?.seeded === dayKey(Date.now()) ? old.S : load() ?? (APP && !CHEF ? null : seed('barber'))
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-a]')
    if (!t || t.disabled || (t.hasAttribute('data-self') && e.target !== t)) return
    const inShade = t.hasAttribute('data-self'), msg = A[t.dataset.a](inShade ? {} : t.dataset)
    // Fokus nach dem Neuzeichnen auf dem gleichen Knopf lassen
    const sel = `[data-a="${t.dataset.a}"]` + ['k', 'v'].map(k => t.dataset[k] !== undefined ? `[data-${k}="${CSS.escape(t.dataset[k])}"]` : '').join('')
    const host = t.closest('.phone')?.id
    all()
    ;((S?.sheet && host === 'shop' && ($('#shop .sheet ' + sel) || $('#shop .sheet button'))) || $((host ? '#' + host + ' ' : '') + sel))?.focus({ preventScroll: true })
    if (msg) toast(msg)
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.id === 'bn') $('#bsave').click()
    if (e.key === 'Escape' && S?.sheet) { S.sheet = null; all() } })
  document.addEventListener('input', e => {
    const t = e.target
    if (t.dataset.mf) { mf[t.dataset.mf] = t.value; $('#mgo').disabled = !mOk(); return }
    if (t.dataset.mp !== undefined) { const n = mPrice(t.value); if (n !== null) { mShop().price = n; mSave() } return }
    if (t.id === 'avg') { const n = mPrice(t.value); if (n !== null) { S.shop.avg = n; $('#erf').innerHTML = erfH(); save() } return }
    if (t.id === 'q') { S.q = t.value; $('#lc').innerHTML = listC() }
    else if (t.id === 'bn') { S.sheet.name = t.value; $('#hits').innerHTML = hits(); $('#bsave').disabled = !slotOk(S.sheet) }
    else if (t.id === 'draft') { S.draft = t.value; $('#cnt').textContent = S.draft.length + '/160'; $('#send').disabled = !(S.draft.trim() && reach().length) }
    else if (t.id === 'jn') { S.join.name = t.value; const ok = !!t.value.trim(); $('#jb').disabled = !ok; $('#jb').style.background = ok ? '#111114' : '' }
    else if (t.id === 'jc') S.join.ok = t.checked
    else if (t.id === 'jd' || t.id === 'jm') S.join[t.id[1]] = t.value
    else if (t.dataset.auto) S.shop.auto[t.dataset.auto].text = t.value
    else if (t.dataset.abo) { const a = S.shop.abo, v = t.value.trim(); if (t.dataset.abo === 'price') { const n = Number(v.replace(',', '.')); if (v && n > 0 && n < 10000) a.price = Math.round(n * 100) / 100 } else if (v) a[t.dataset.abo] = v; if (S.phone !== 'join') kunde() }
    else if (t.dataset.hr) { const h = S.shop.hours[t.dataset.hr], e = +t.dataset.e; h[e] = +t.value; if (h[1] - h[0] < 60) { h[1 - e] = e ? h[1] - 60 : h[0] + 60; if (h[0] < 300) { h[0] = 300; h[1] = 360 } if (h[1] > 1380) { h[1] = 1380; h[0] = 1320 } } S.day = 0; S.bk.day = 0; all(); $('#' + t.id)?.focus() }
    else if (t.dataset.sv) { const x = S.shop.services[t.dataset.sv], v = t.value.trim(); if (t.dataset.e === 'name') x.name = v || 'Leistung'; else if (t.dataset.e === 'min') x.min = +v; else { const n = Number(v.replace(',', '.')); if (n >= 0 && n < 10000) x.price = Math.round(n * 100) / 100 } if (S.phone !== 'join') kunde() }
    else if (t.dataset.k) { S.shop[t.dataset.k] = t.value; if (S.phone !== 'join') kunde() }
    save()
  })
  window.claude?.hot?.snapshot?.(() => ({ S }))
  sideBtns(); all(); setInterval(clock, 15000)
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {})
}
