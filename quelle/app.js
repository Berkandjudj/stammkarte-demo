{
const QR = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 25" shape-rendering="crispEdges"><path fill="#ffffff" d="M0 0h25v25H0z"/><path stroke="#000000" d="M0 0.5h7m2 0h1m1 0h5m2 0h7M0 1.5h1m5 0h1m5 0h5m1 0h1m5 0h1M0 2.5h1m1 0h3m1 0h1m1 0h1m1 0h4m1 0h1m2 0h1m1 0h3m1 0h1M0 3.5h1m1 0h3m1 0h1m1 0h2m4 0h2m2 0h1m1 0h3m1 0h1M0 4.5h1m1 0h3m1 0h1m1 0h1m6 0h2m1 0h1m1 0h3m1 0h1M0 5.5h1m5 0h1m1 0h1m2 0h1m6 0h1m5 0h1M0 6.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M8 7.5h1m2 0h2m1 0h1m1 0h1M0 8.5h1m1 0h5m3 0h2m6 0h5M2 9.5h2m4 0h4m1 0h3m3 0h1m1 0h1M0 10.5h1m1 0h1m1 0h1m1 0h2m1 0h2m2 0h6m4 0h2M0 11.5h1m1 0h2m3 0h1m3 0h1m1 0h1m2 0h4m4 0h1M0 12.5h2m3 0h2m2 0h1m1 0h2m1 0h1m3 0h7M0 13.5h1m1 0h1m5 0h2m6 0h1m2 0h1m2 0h2M0 14.5h1m1 0h1m1 0h3m3 0h3m2 0h2m1 0h1m1 0h1m2 0h2M0 15.5h1m2 0h1m4 0h1m1 0h2m2 0h3m1 0h1m4 0h1M0 16.5h1m2 0h2m1 0h4m1 0h1m4 0h7m1 0h1M8 17.5h1m1 0h1m1 0h5m3 0h1m1 0h3M0 18.5h7m3 0h1m2 0h2m1 0h1m1 0h1m1 0h1m2 0h2M0 19.5h1m5 0h1m1 0h1m3 0h2m2 0h1m3 0h1m2 0h1M0 20.5h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h1m1 0h10M0 21.5h1m1 0h3m1 0h1m1 0h3m6 0h6m1 0h1M0 22.5h1m1 0h3m1 0h1m1 0h5m5 0h2m2 0h1m1 0h1M0 23.5h1m5 0h1m4 0h1m2 0h6m4 0h1M0 24.5h7m1 0h4m6 0h1m2 0h4"/></svg>`
const $ = s => document.querySelector(s)
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const DAY = 864e5, APP = document.body.hasAttribute('data-app'), ALLE = APP && location.hash === '#alle', CHEF = ALLE || (APP && location.hash === '#chef')
// #alle: wie #chef, startet aber direkt in der App und zeigt die Branchen immer oben, auch auf dem Handy.
// #karte=branche~name~farbe~stempel~prämie~sticker~termine: Link für Kunden (Plakat, Instagram). Zeigt nur die Karte, nicht die App vom Laden.
const JOIN = APP && /^#karte=(barber|cafe|kosmetik|wasch|imbiss)~/.test(location.hash) ? location.hash.slice(7) : ''
// #test oder #test=Name: Probelink. 7 Tage nach dem Start wird alles gelöscht, danach geht es auf diesem Gerät nicht noch einmal. Eigener Speicher.
const TEST = APP && /^#test(=|$)/.test(location.hash), TKEY = 'stammkarte-probe-start-1', TAGE = 7
// #anmelden: So meldet sich ein Laden später selbst an. Nur zum Vorführen, beginnt bei jedem Öffnen von vorn. Die Anmeldung steht danach in „Meine Läden“ auf dem gleichen Gerät.
const ANM = APP && location.hash === '#anmelden'
// Der Laden wählt einmal seine Branche und behält sie. #chef zeigt alle Branchen zum Vorführen und hat einen eigenen Speicher, #neu startet die Auswahl noch einmal.
const KEY = JOIN ? 'stammkarte-karte-1' : CHEF ? 'stammkarte-chef-1' : TEST ? 'stammkarte-probe-1' : ANM ? 'stammkarte-anmelden-1' : APP ? 'stammkarte-laden-1' : 'stammkarte-demo-2'
// Sprache der Texte, die gerade gezeichnet werden. Die App vom Laden bleibt deutsch, nur das Kundenhandy wechselt.
let UL = 'de'
const LOC = { de: 'de-DE', en: 'en-GB', tr: 'tr-TR' }, LANGS = { de: 'Deutsch', en: 'English', tr: 'Türkçe' }
const L = (t, ...a) => (UL === 'de' ? t : Sprachen[UL][t] ?? t).replace(/\{(\d)\}/g, (_, i) => a[i])
const klang = () => (S.phone === 'join' ? S.join.lang : me()?.lang) ?? 'de'
const speak = (f, l = me()?.lang ?? 'de') => { UL = l; try { return f() } finally { UL = 'de' } }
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
const uhr = t => UL === 'de' ? hm(t) + ' Uhr' : hm(t)
const hShort = t => t % 60 ? hm(t) : String(t / 60)
const euro = n => n.toLocaleString('de-DE', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €'
const minNow = () => today().getHours() * 60 + today().getMinutes()
// Urlaub und freie Tage: S.shop.off = [{ id, who, from, to, why }]. who leer heißt: der ganze Laden ist zu, sonst hat ein Mitarbeiter frei. why sehen auch die Kunden.
const offAt = (key, who = '') => S?.shop?.off?.find(o => o.who === who && o.from <= key && key <= o.to)
const mkDay = (key, hours) => {
  const d = noon(key), i = Math.round((d - noon(dayKey(now()))) / DAY), h = hours === S?.shop?.hours && offAt(key) ? null : hours[d.getDay()], loc = LOC[UL], short = d.toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'numeric' }), rel = i === 0 ? L('Heute') : i === 1 ? L('Morgen') : ''
  return { key, i, open: h?.[0], close: h?.[1], name: rel || d.toLocaleDateString(loc, { weekday: 'long' }), short: rel || short, long: d.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long' }) }
}
// Die nächsten offenen Tage. Heute zählt nur, solange noch eine halbe Stunde übrig ist.
const openDays = (n = 6, hours = S.shop.hours) => {
  const out = [], t0 = dayKey(now())
  // Urlaubstage zählen nicht mit, damit danach gleich wieder gebucht werden kann
  for (let i = 0, left = 28; left > 0 && i < 500 && out.length < n; i++) {
    const d = mkDay(addDays(t0, i), hours); if (hours !== S?.shop?.hours || !offAt(d.key)) left--
    if (d.open === undefined || (i === 0 && minNow() > d.close - 30)) continue
    out.push(d)
  }
  return out
}
const dayName = key => { const d = mkDay(key, S.shop.hours); return d.i === 0 || d.i === 1 ? d.name : d.long }

// Üblicher Umsatz pro Besuch, der Laden kann ihn unter „Erfolg“ ändern
// Sticker zur Auswahl, passend zur Branche
const STICK = { barber: ['schere', 'rasierer', 'bart', 'kamm', 'foehn', 'stange'], cafe: ['kaffee', 'becher', 'bohne', 'croissant', 'kuchen'], kosmetik: ['stern', 'lack', 'lippen', 'auge', 'blume', 'spiegel'], wasch: ['auto', 'tropfen', 'schaum', 'felge', 'glanz'], imbiss: ['essen', 'doener', 'burger', 'pommes', 'pizza', 'trinken'] }
const STNAME = { logo: 'Dein Logo', schere: 'Schere', rasierer: 'Rasierer', bart: 'Bart', kamm: 'Kamm', foehn: 'Föhn', stange: 'Barberstange', kaffee: 'Tasse', becher: 'Becher', bohne: 'Kaffeebohne', croissant: 'Croissant', kuchen: 'Kuchen', stern: 'Stern', lack: 'Nagellack', lippen: 'Lippenstift', auge: 'Wimpern', blume: 'Blume', spiegel: 'Spiegel', auto: 'Auto', tropfen: 'Tropfen', schaum: 'Schaum', felge: 'Felge', glanz: 'Glanz', essen: 'Besteck', doener: 'Döner', burger: 'Burger', pommes: 'Pommes', pizza: 'Pizza', trinken: 'Getränk', haken: 'Haken' }
// Fertige Texte. __ füllt der Laden selbst aus, vorher lässt sich die Nachricht nicht verschicken.
const OFFERS = { barber: ['20 % auf jeden Haarschnitt.', 'Bart gratis zu jedem Haarschnitt.'], cafe: ['Stück Kuchen zum Kaffee für 2 €.', '2 Kaffee zum Preis von einem.'], kosmetik: ['20 % auf die Gesichtspflege.', 'Maniküre für 29 € statt 35 €.'], wasch: ['Glanzwäsche zum Preis der Basiswäsche.', '20 % auf die Innenreinigung.'], imbiss: ['Getränk gratis zu jedem Essen.', 'Heute und morgen: Döner für 5 €.'] }
const vorlagen = () => { const bk = S.shop.booking; return {
  Allgemein: S.shop.tpl, Angebote: OFFERS[S.kind],
  ...(bk ? { 'Freie Termine': ['Heute ist kurzfristig ein Termin frei. Wer mag?', 'Morgen sind noch Zeiten frei. Such dir eine aus.', 'Diese Woche haben wir länger offen für dich.'] } : {}),
  Feiertage: [...(bk ? ['Vor den Feiertagen wird es voll. Sichere dir jetzt deinen Termin.'] : []), 'Frohe Weihnachten und danke für deine Treue!', 'Guten Rutsch! Ab dem __ sind wir wieder für dich da.', 'Frohe Ostern wünscht dir dein Team.', 'Wir wünschen dir ein schönes Zuckerfest!'],
  Urlaub: ['Wir machen Urlaub vom __ bis zum __. Danach sind wir wieder für dich da.', 'Am __ haben wir geschlossen.', 'Wir sind zurück aus dem Urlaub. Komm vorbei!'],
  Neues: ['Wir haben jetzt länger offen: bis __ Uhr.', 'Neu im Team: __. Schau vorbei!', 'Wir haben renoviert. Komm gucken!']
} }
const AVG = { barber: 30, cafe: 7, kosmetik: 55, wasch: 14, imbiss: 11 }
const REVIEW = 'Wie war es bei uns? Über eine ehrliche Bewertung bei Google freuen wir uns.'
// Ältere gespeicherte Stände um neue Felder ergänzen
// Frühere Besuche für die Beispielkunden. Wer selbst eingetragen wurde, startet mit dem letzten Besuch.
const pastVisits = (s, c, i) => {
  if (!c.last) return []
  if (c.id[0] !== 'k') return [{ at: c.last, k: 's' }]
  const sv = s.shop.services, st = s.shop.useStaff ? s.shop.staff : [], n = Math.max(1, c.rewards * s.shop.goal + c.stamps), log = []
  for (let j = 0; j < Math.min(n, 24); j++) {
    const at = c.last - Math.round(j * c.cycle + (j ? (i + j * 5) % 3 : 0)) * DAY
    log.unshift({ at, k: 's', ...(s.shop.booking ? { sv: sv[(j % 4 === 3 ? i + 1 : i) % sv.length].name, st: st[(j % 5 === 4 ? i + 1 : i) % st.length] ?? '' } : {}) })
    if (c.rewards && j === c.stamps) log.splice(1, 0, { at, k: 'p' })
  }
  return log
}
const upgrade = s => {
  s.shop.avg ??= AVG[s.kind]; s.shop.invite ??= true; s.shop.reviewUrl ??= ''; s.shop.auto.review ??= { on: true, text: REVIEW }; s.rev ??= { asked: 0, taps: 0 }
  s.shop.home ??= null; s.shop.off ??= []; s.shop.off.forEach(o => { o.why ??= '' })
  s.todo ??= { items: [], log: {}, who: '' }
  s.shop.logo ??= ''; s.shop.banner ??= ''; s.plan ??= []; s.offer ??= null; s.tg ??= 'Allgemein'; s.comp ??= { later: false, d: '', h: 600, until: '' }; s.join.lang ??= 'de'
  s.customers.forEach((c, i) => { c.log ??= pastVisits(s, c, i) })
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
  // Termine der letzten Woche passend zu den Besuchen, dazu zwei verpasste
  const shopNow = { booking: p.booking, useStaff: p.useStaff, staff: p.staff, services, goal: p.goal }, used = {}
  customers.forEach((c, i) => { c.log = pastVisits({ shop: shopNow }, c, i) })
  const before = (c, d, sv, staff, miss) => { const s0 = services.find(x => x.name === sv) ?? services[0], o = p.hours[noon(d).getDay()][0], k = d + staff, at = used[k] ?? o + 60; used[k] = at + Math.max(60, s0.min); bookings.push({ id: 'v' + bookings.length, d, t: at, len: s0.min, price: s0.price, staff, cid: c.id, name: c.name, service: s0.name, ...(miss ? { miss: true } : {}) }) }
  if (p.booking) {
    const back = []; for (let i = 1; back.length < 5; i++) { const d = addDays(dayKey(t), -i); if (p.hours[noon(d).getDay()]) back.push(d) }
    customers.forEach(c => { const d = dayKey(c.last), e = c.log[c.log.length - 1]; if (back.includes(d) && e.sv) before(c, d, e.sv, e.st) })
    const soon = [...new Set(bookings.filter(b => b.d > dayKey(t)).map(b => b.cid))].map(id => customers.find(c => c.id === id)).filter(c => !back.includes(dayKey(c.last)))
    soon.slice(0, 2).forEach((c, i) => before(c, back[i ? 3 : 0], services[i].name, p.staff[i] ?? '', true))
  }
  return upgrade({
    kind, seeded: dayKey(t), skip: 0, customers, bookings, sent, rev: { asked: 38, taps: 11 }, me: 'k0',
    shop: { ...p, services, hours: p.hours.map(h => h && [...h]), staff: [...p.staff], near: p.near ?? 'In der Nähe? Komm kurz rein.', abo: { on: false, name: 'Monats-Flat', price: 29, text: 'So oft kommen, wie du willst', ...p.abo }, unit: p.unit ?? 'Besuch', units: p.units ?? 'Besuche',
      auto: { ...JSON.parse(JSON.stringify(p.auto ?? {})), remind: { on: true }, late: { on: true, text: p.late }, bday: { on: true, text: 'Alles Gute zum Geburtstag! Komm vorbei, wir haben etwas für dich.' } } },
    tab: 'heute', sub: '', msgTab: 'self', day: 0, q: '', only: false, to: 'all', draft: '', sheet: null,
    phone: 'lock', os: 'iphone', nts: [], bk: { service: 0, staff: 0, day: 0, t: null }, join: { name: '', ok: false, d: '', m: '', lang: 'de' }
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
// Probelink: Start merken, Rest ausrechnen und nach Ablauf aufräumen
const probeAb = () => { try { return Number(localStorage.getItem(TKEY)) || 0 } catch { return 0 } }
const probeRest = () => Math.min(TAGE, Math.ceil((probeAb() + TAGE * DAY - Date.now()) / DAY))
const probeUm = () => TEST && !!probeAb() && Date.now() >= probeAb() + TAGE * DAY
const probeStart = () => { if (!probeAb()) try { localStorage.setItem(TKEY, Date.now()) } catch {} }
const probeEnde = () => { S = null; try { localStorage.removeItem(KEY) } catch {} }
const save = () => { if (S) try { localStorage.setItem(KEY, JSON.stringify(S)) } catch {} }

const me = () => S.customers.find(c => c.id === S.me)
const cust = id => S.customers.find(c => c.id === id)
const daysOff = c => c.last ? Math.floor((now() - c.last) / DAY) : null
const isLate = c => c.last !== null && daysOff(c) >= c.cycle * 1.5
const ago = c => { const d = daysOff(c); return d === null ? 'neu dabei' : d === 0 ? 'heute da' : d === 1 ? 'gestern da' : `vor ${d} Tagen da` }
const audience = to => to === 'all' ? S.customers : to === 'late' ? S.customers.filter(isLate) : S.customers.filter(c => c.id === to)
const target = () => audience(S.to)
const reach = () => target().filter(c => c.consent)
const people = n => n === 1 ? '1 Kunde' : n + ' Kunden'
const initials = n => n.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase()
const look = () => ({ symbol: S.shop.symbol, color: S.shop.color, logo: S.shop.logo, banner: S.shop.banner })
const full = c => !aboOk(c) && c.stamps >= S.shop.goal
const stampSvg = c => Stamps.stampsSvg({ stamps: c.stamps, goal: S.shop.goal, ...look(), ...(c.id && full(c) ? { color: '#7a4d00', banner: '' } : {}) })
const mini = c => `<div class="mini ${full(c) ? 'gold' : ''}">${cardV(c)}</div>`
const sticker = (n, color) => n === 'logo' && S.shop.logo ? `<img class="lg" src="${S.shop.logo}" alt="">` : `<svg viewBox="0 0 24 24" aria-hidden="true">${Stamps.icon(n === 'logo' ? B[S.kind].symbol : n, color)}</svg>`
// Zeichen des Ladens: sein Logo, sonst der Sticker
const symb = (color = '#fff') => sticker(S.shop.logo ? 'logo' : S.shop.symbol, color)

const aboOk = c => !!c.abo && c.abo.until >= dayKey(now())
const aboToday = c => aboOk(c) && c.abo.day === dayKey(now())
const nextMonth = key => { const d = noon(key), day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + 1); d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return dayKey(d) }
const dateS = key => noon(key).toLocaleDateString(LOC[UL], { day: 'numeric', month: 'long' })
const units = n => `${n} ${L(n === 1 ? S.shop.unit : S.shop.units)}`
const cardV = c => aboOk(c) ? `<div class="abo" ${S.shop.banner ? `style="background:linear-gradient(#0007,#0007),url(${S.shop.banner}) center/cover"` : ''}>${symb()}<div><b>${esc(S.shop.abo.name)}</b>${L('{0} in diesem Monat', units(c.abo.used))}<br>${L(c.abo.stop ? 'Endet am {0}' : 'Läuft bis {0}', dateS(c.abo.until))}</div></div>` : stampSvg(c)
const crew = () => S.shop.useStaff && S.shop.staff.length ? S.shop.staff : ['']
const dayBookings = day => S.bookings.filter(b => b.d === day.key).sort((a, b) => a.t - b.t)
// Freie Strecken [von, bis] eines Mitarbeiters an einem Tag. except: Termin, der gerade verschoben wird.
const freeOf = (day, staff, except) => {
  if (day.open === undefined || (staff && offAt(day.key, staff))) return []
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
const extra = c => { if (c.stamps < S.shop.goal) { c.stamps++; c.opened = false } else c.extra = (c.extra ?? 0) + 1 }
const unextra = c => { if (c.extra) c.extra--; else c.stamps = Math.max(0, c.stamps - 1) }
// Erster Besuch eines geworbenen Kunden: beide bekommen einen Stempel extra
const friendCame = c => {
  const by = c.ref && !c.refDone && S.shop.invite && cust(c.ref); if (!by) return ''
  c.refDone = true; extra(c); extra(by)
  if (by.id === S.me) notify(speak(() => L('{0} war da! Du bekommst 1 Stempel extra: {1}/{2}', c.name.split(' ')[0], by.stamps, S.shop.goal)))
  return by.id
}
const money = m => (m.came.length - m.free.length) * S.shop.avg
const recent = () => S.sent.filter(m => m.ids && now() - m.at < 30 * DAY)
const total = () => { const l = recent(); return { n: l.reduce((a, m) => a + m.came.length, 0), eur: l.reduce((a, m) => a + money(m), 0) } }
const past = b => b.d < dayKey(now()) || (b.d === dayKey(now()) && b.t <= minNow())
const missed = cid => cid && S.shop.booking ? S.bookings.filter(b => b.cid === cid && b.miss).length : 0
const missT = n => n + '× nicht erschienen'
// Ein Eintrag pro Tag: Stempel, Termin und Prämie gehören zusammen
const timeline = c => {
  const m = {}, at = k => m[k] ??= { d: k, sv: '', st: '' }
  c.log.forEach(e => { const x = at(dayKey(e.at)); if (e.k === 'p') x.gift = true; else { x.was = true; if (e.sv) { x.sv = e.sv; x.st = e.st } } })
  if (S.shop.booking) S.bookings.filter(b => b.cid === c.id && past(b)).forEach(b => { const x = at(b.d); x.sv = b.service; x.st = b.staff; if (b.miss) x.miss = true })
  return Object.values(m).sort((a, b) => b.d.localeCompare(a.d))
}
const top = l => { const n = {}; l.filter(Boolean).forEach(x => { n[x] = (n[x] ?? 0) + 1 }); const e = Object.entries(n).sort((a, b) => b[1] - a[1])[0]; return e && e[1] > 1 ? e[0] : '' }
const favorite = c => {
  const l = timeline(c).filter(x => !x.miss), sv = top(l.map(x => x.sv))
  if (sv) { const st = S.shop.useStaff ? top(l.filter(x => x.sv === sv).map(x => x.st)) : ''; return ['Bucht meistens', sv + (st ? ' bei ' + st : '')] }
  const wd = top(l.filter(x => x.was).map(x => noon(x.d).toLocaleDateString('de-DE', { weekday: 'long' })))
  return wd ? ['Kommt meistens am', wd] : null
}
const dShort = key => { const d = noon(key); return key === dayKey(now()) ? L('heute') : d.toLocaleDateString(LOC[UL], { day: 'numeric', month: 'short', ...(d.getFullYear() !== today().getFullYear() ? { year: 'numeric' } : {}) }) }
const verlauf = (c, all) => { const l = timeline(c)
  return l.length ? `<div class="list" style="margin-top:12px">${l.slice(0, all ? 99 : 6).map(x => `<div class="row"><span class="g"><b>${esc(x.sv || 'Besuch')}</b><small class="${x.miss ? 'late' : ''}">${[x.miss ? 'Nicht erschienen' : x.was ? 'War da' : 'Termin', x.st && S.shop.useStaff ? 'bei ' + esc(x.st) : '', x.gift ? 'Prämie eingelöst' : ''].filter(Boolean).join(', ')}</small></span><span class="sub">${dShort(x.d)}</span></div>`).join('')}</div>${l.length > 6 && !all ? `<button class="btn soft" data-a="logall">Alle ${l.length} zeigen</button>` : ''}` : '<p class="note">Noch kein Besuch.</p>' }

// ---- Kacheln: bunte Symbole wie in den iPhone-Einstellungen
const TI = {
  karte: ['#0a66ff', '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 11h18"/>'],
  zeiten: ['#ef7d00', '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'],
  leistungen: ['#1b9a43', '<path d="M17.5 6.5a7 7 0 1 0 0 11M4.500 10.500h8M4.500 13.800h7"/>'],
  termine: ['#f0352b', '<rect x="4" y="5.500" width="16" height="14.500" rx="3"/><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4"/>'],
  abo: ['#5856d6', '<path d="M19.500 12a7.500 7.500 0 1 1-2.500-5.600M17.500 3v4h-4"/>'],
  kunden: ['#e2357a', '<path d="M12 19.500C6 15.500 4 12.500 4 9.500a4 4 0 0 1 8-1.200a4 4 0 0 1 8 1.200c0 3-2 6-8 10z"/>'],
  freunde: ['#0c8fa8', '<circle cx="9" cy="8.500" r="3.500"/><path d="M3 19c0-3.500 2.700-5.500 6-5.500s6 2 6 5.500M18 8v6M15 11h6"/>'],
  google: ['#e09600', '<path d="M12 4l2.400 5 5.600.7-4.100 3.800 1.100 5.500L12 16.300 7 19l1.100-5.500L4 9.700 9.600 9z"/>'],
  neu: ['#3a3a3f', '<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><path d="M14 14h2.500v2.500M20 14v6h-5"/>'],
  da: ['#1b9a43', '<circle cx="12" cy="12" r="8.500"/><path d="M8.300 12.300l2.500 2.500 5-5.300"/>'],
  bday: ['#e2357a', '<path d="M4 19.500h16M5.500 19.500V13a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v6.500M5.500 15.500c2 1.500 4.300 1.500 6.500 0 2.200 1.500 4.500 1.500 6.500 0M12 11V8M12 4.500v.5"/>'],
  gift: ['#e2357a', '<path d="M4.500 11.500v6.500a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-6.500M3.500 8h17v3.500h-17zM12 8v12M12 8c-1-3.500-5.500-4.500-5.500-2S9.500 8 12 8zM12 8c1-3.500 5.500-4.500 5.500-2S14.500 8 12 8z"/>'],
  urlaub: ['#e8590c', '<path d="M12 4a8.500 8.500 0 0 1 8.500 8h-17A8.500 8.500 0 0 1 12 4zM12 4v-1M12 12v6.500a2 2 0 0 0 4 0"/>'],
  liste: ['#0c8fa8', '<path d="M4 6.800l1.600 1.600L8.500 5.300M4 15.800l1.600 1.600 2.900-3.100M12 7.500h8M12 16.500h8"/>'],
  druck: ['#5856d6', '<path d="M7 8.500V4h10v4.500M7 17H5.500a2 2 0 0 1-2-2v-4.500a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2H17M7 14h10v6.500H7z"/>'],
  scan: ['#0a66ff', '<path d="M4 8.500V7a3 3 0 0 1 3-3h1.500M15.500 4H17a3 3 0 0 1 3 3v1.500M20 15.500V17a3 3 0 0 1-3 3h-1.500M8.500 20H7a3 3 0 0 1-3-3v-1.500M7.500 12h9"/>'],
  senden: ['#0a66ff', '<path d="M4.700 4.200h14.600a1.700 1.700 0 0 1 1.500 2.600l-7 12.600a1.700 1.700 0 0 1-3.100-.4l-1.900-7.200-5.200-4.700a1.700 1.700 0 0 1 1.100-2.900zM8.900 11.700l6-3.600"/>'],
  lunch: ['#c2570c', '<path d="M7 4v16M4.500 4v4.500a2.500 2.500 0 0 0 5 0V4M16.500 20v-6M16.500 14c-2 0-2.500-2-2.500-5s1-5 2.500-5z"/>'],
  sun: ['#e09600', '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>']
}
const tq = (k, c) => `<span class="tq" style="background:${c || TI[k][0]}" aria-hidden="true"><svg viewBox="0 0 24 24">${TI[k][1]}</svg></span>`
const tile = (icon, big, label, attr, cls = '') => `<button class="t ${cls}" ${attr}>${icon}<b class="${String(big).length > 8 ? 'xs' : String(big).length > 6 ? 's' : ''}">${big}</b><small>${label}</small></button>`

// ---- Verschicken: sofort oder geplant, auf Wunsch als Angebot mit Ablauf
const till = key => { const d = mkDay(key, S.shop.hours); return d.i <= 0 ? L('heute') : d.i === 1 ? L('morgen') : d.i < 7 ? d.name : dateS(key) }
const offerOn = () => S.offer && S.offer.until >= dayKey(now()) ? S.offer : null
const offerFor = c => { const o = offerOn(); return o && (o.ids.includes(c.id) || (o.to === 'all' && c.consent)) ? o : null }
const deliver = ({ text, to, until }) => {
  const l = audience(to).filter(c => c.consent); if (!l.length) return 0
  l.forEach(c => { c.msg = text }); logSent(text, to === 'all' ? 'Alle' : to === 'late' ? 'Lange nicht da' : l[0].name, l)
  if (until) { S.offer = { text, until, to, ids: l.map(c => c.id) }; S.sent[0].until = until }
  if (l.some(c => c.id === S.me)) notify(until ? text + ' ' + speak(() => L('Gültig bis {0}.', till(until))) : text)
  return l.length
}
const runPlan = limit => { const l = S.plan.filter(p => p.at <= limit).sort((a, b) => a.at - b.at); S.plan = S.plan.filter(p => !l.includes(p)); return l.map(deliver).filter(Boolean) }
const planAt = () => { const d = noon(S.comp.d || dayKey(now())); d.setHours(0, S.comp.h, 0, 0); return +d }
const canSend = () => !!S.draft.trim() && !S.draft.includes('__') && reach().length > 0 && (!S.comp.later || planAt() > now())
// „morgen“ mitten im Satz klein, „Mi., 30.12.“ bleibt
const inS = key => mkDay(key, S.shop.hours).short.replace(/^(Heute|Morgen)$/, x => x.toLowerCase())
const sendLabel = () => S.comp.later ? `Für ${inS(S.comp.d)}, ${hShort(S.comp.h)} Uhr planen` : `An ${people(reach().length)} senden`
const sendHint = () => S.draft.includes('__') ? 'Ersetze zuerst die Lücken __ im Text.' : S.comp.later && planAt() <= now() ? 'Diese Uhrzeit ist schon vorbei.' : ''
const agoD = at => { const d = Math.round((noon(dayKey(now())) - noon(dayKey(at))) / DAY); return d <= 0 ? 'heute' : d === 1 ? 'gestern' : `vor ${d} Tagen` }
const erfH = () => { const t = total(), l = recent(), fr = S.customers.filter(c => c.ref && c.refDone).length
  return `<div class="big"><b>${euro(t.eur)}</b><span>etwa, von ${people(t.n)} nach einer Nachricht</span></div>
  <h3>Nachrichten</h3>${l.length ? `<div class="list">${l.map(m => `<div class="row"><span class="g">${esc(m.text)}<small>${esc(m.to)}, ${people(m.n)}, ${agoD(m.at)}</small></span><span class="res"><b>${m.came.length === 1 ? '1 kam' : m.came.length + ' kamen'}</b>${euro(money(m))}</span></div>`).join('')}</div>` : '<p class="note">In den letzten 30 Tagen hast du nichts verschickt.</p>'}
  <h3>Neue Kunden und Bewertungen</h3><div class="list"><div class="f">Durch Freunde gekommen<span class="r"><b class="num">${fr}</b></span></div><div class="f">Um Google-Bewertung gebeten<span class="r"><b class="num">${S.rev.asked}</b></span></div><div class="f">Davon Google geöffnet<span class="r"><b class="num">${S.rev.taps}</b></span></div></div>` }
const vErfolg = () => `<button class="back" data-a="tab" data-v="heute">Zurück</button><h2>Erfolg</h2><p class="sub">Letzte 30 Tage</p><div id="erf">${erfH()}</div>
  <h3>So wird gerechnet</h3><div class="list"><div class="f"><label for="avg">Umsatz pro Besuch in €</label><input type="text" inputmode="decimal" id="avg" maxlength="7" value="${String(S.shop.avg).replace('.', ',')}"></div></div>
  <p class="note">Gezählt wird, wer bis zu 7 Tage nach einer Nachricht einen Stempel bekommt. Ob er nur deswegen kam, weiß die App nicht. Besuche mit Abo zählen mit 0 €.</p>`
// Ganz oben auf der Startseite: wer als Nächstes kommt
// Was auf einer Kachel steht, bestimmt der Laden. Ohne eigene Wahl gilt: alles an, nur die Extras aus. Der Betrag vom Tag gilt für große Kachel und Kalender zusammen.
const EXTRA = ['frei', 'praemie']
const zeig = k => S.shop.zeig?.[k] ?? !EXTRA.includes(k)
const INHALT = {
  hero: () => S.shop.booking ? [['geld', 'Betrag vom Tag', shown().includes('plan') ? 'Gilt auch im Terminkalender' : ''], ['teil', 'Wie viele Termine fertig sind'], ['was', S.shop.useStaff ? 'Leistung und Mitarbeiter' : 'Leistung'], ['miss', 'Hinweis „verpasst“', 'Bei Kunden, die nicht kamen'], ['frei', 'Nächste freie Zeit']] : [['gestern', 'Vergleich mit gestern'], ['zuletzt', 'Wer zuletzt da war'], ['praemie', 'Heute eingelöste Prämien']],
  plan: () => [['geld', 'Betrag vom Tag', shown().includes('hero') ? 'Gilt auch in der großen Kachel' : '']],
  erfolg: () => [['egeld', 'Betrag', 'Sonst steht dort, wie viele Kunden kamen']],
  abo: () => [['ageld', 'Betrag im Monat']]
}
const naechsteFrei = () => { for (const d of openDays()) { const l = crew().flatMap(st => freeOf(d, st)).map(x => x[0]); if (l.length) return `${d.i === 0 ? '' : d.name + ' '}${hm(Math.min(...l))}` } return 'gerade keine' }
const zusatz = () => S.shop.booking ? zeig('frei') ? tagZ(null, 'Nächste freie Zeit', naechsteFrei()) : '' : zeig('praemie') ? tagZ(null, 'Heute eingelöste Prämien', String(S.customers.reduce((a, c) => a + c.log.filter(x => x.k === 'p' && dayKey(x.at) === dayKey(now())).length, 0))) : ''
// Unterer Teil der großen Kachel: der Tag auf einen Blick
const tagZ = (teil, links, rechts) => `<span class="hb"><span>${links}</span>${teil === null ? '' : `<i class="hp"><i style="width:${Math.round(Math.min(1, teil) * 100)}%"></i></i>`}${rechts ? `<span>${rechts}</span>` : ''}</span>`
const summe = l => { const n = l.reduce((a, b) => a + b.price, 0); return n && zeig('geld') ? euro(n) : '' }
const tagTermine = day => { const l = S.bookings.filter(b => !b.pause && !b.miss && b.d === dayKey(now())), n = l.length, done = l.filter(b => b.t + b.len <= minNow()).length
  if (!zeig('teil')) { const e = summe(n ? l : dayBookings(day).filter(b => !b.pause && !b.miss)); return e ? tagZ(null, n ? 'Einnahmen heute' : 'Einnahmen an diesem Tag', e) : '' }
  if (!n) { const m = dayBookings(day).filter(b => !b.pause && !b.miss); return tagZ(null, m.length === 1 ? '1 Termin an diesem Tag' : `${m.length} Termine an diesem Tag`, summe(m)) }
  return tagZ(done / n, done === n ? n === 1 ? 'Heute 1 Termin fertig' : `Alle ${n} Termine fertig` : n === 1 ? 'Heute 1 Termin' : `${done} von ${n} Terminen fertig`, summe(l)) }
// Vergleich mit dem letzten Tag, an dem offen war
const tagKunden = n => { if (!zeig('gestern')) return ''; let k = dayKey(now()), i = 0; do k = addDays(k, -1); while (mkDay(k, S.shop.hours).open === undefined && i++ < 60)
  const v = S.customers.filter(c => c.log.some(x => x.k === 's' && dayKey(x.at) === k)).length, wann = i ? 'Am ' + noon(k).toLocaleDateString('de-DE', { weekday: 'long' }) : 'Gestern'
  return v ? tagZ(n / v, n > v ? `Schon mehr als ${i ? wann.replace('Am', 'am') : 'gestern'}` : `${wann} ${v === 1 ? 'war es 1' : 'waren es ' + v}`, n > v ? `${v}` : '') : '' }
const nextUp = days => {
  const real = b => !b.pause && !b.miss, left = S.bookings.filter(b => real(b) && b.d === dayKey(now()) && b.t + b.len > minNow())
  const day = left.length ? days[0]?.i === 0 ? days[0] : mkDay(dayKey(now()), S.shop.hours) : (k => k && mkDay(k, S.shop.hours))(S.bookings.filter(b => real(b) && b.d > dayKey(now())).map(b => b.d).sort()[0])
  const l = left.length ? left.sort((a, b) => a.t - b.t) : day ? dayBookings(day).filter(real) : []
  const what = b => esc([b.service, S.shop.useStaff && b.staff ? 'bei ' + b.staff : ''].filter(Boolean).join(' ')), f = l[0]
  const mi = b => missed(b.cid) && zeig('miss') ? `<span class="mi">${missed(b.cid)}× verpasst</span>` : ''
  const hero = f ? `<button class="t hero ter" data-a="bopen" data-v="${f.id}"><b class="uz"><span>${hm(f.t)}</span>${mi(f)}</b><span class="g"><small class="st1">${left.length ? f.t <= minNow() ? 'Läuft gerade' : 'Nächster Termin' : `Nächster Termin: ${day.name}`}</small><b>${esc(f.name)}</b>${zeig('was') ? `<small>${what(f)}</small>` : ''}</span>${tagTermine(day)}${zusatz()}</button>` : `<div class="t hero ter"><span class="g"><small class="st1">Termine</small><b>Noch keine Termine</b><small>${shown().includes('plan') ? 'Unten kannst du selbst einen eintragen.' : 'Sobald jemand bucht, steht es hier.'}</small></span></div>`
  const more = `${l.length > 1 ? `<h3 class="nx">Danach<small>${left.length ? 'noch ' : ''}${l.length === 2 ? '1 Termin' : l.length - 1 + ' Termine'}</small></h3>` : ''}<div class="list${l.length > 1 ? '' : ' solo'}">${l.slice(1, 3).map(b => `<button class="row" data-a="bopen" data-v="${b.id}"><time>${hm(b.t)}</time><span class="g"><b>${esc(b.name)}</b><small>${what(b)}${left.length && b.t <= minNow() ? ', läuft gerade' : ''}</small></span>${mi(b)}</button>`).join('')}<button class="row" data-a="tab" data-v="vorbei"><span class="g">Letzte Termine<small>Wer war nicht da?</small></span><span class="sub">${ic('vor')}</span></button></div>`
  return [hero, more]
}
const cameToday = () => { const l = S.customers.filter(c => c.last && dayKey(c.last) === dayKey(now())).sort((a, b) => b.last - a.last)
  return [l.length ? `<button class="t hero ter" data-a="open" data-v="${l[0].id}"><b class="uz">${l.length}</b><span class="g"><small class="st1">Heute</small><b>${l.length === 1 ? 'Kunde war da' : 'Kunden waren da'}</b>${zeig('zuletzt') ? `<small>Zuletzt ${esc(l[0].name)}</small>` : ''}</span>${tagKunden(l.length)}${zusatz()}</button>` : '<div class="t hero ter"><span class="g"><small class="st1">Heute</small><b>Noch kein Kunde da</b><small>Sobald du eine Karte scannst, steht es hier.</small></span></div>', ''] }
const vVorbei = () => { const l = S.bookings.filter(b => !b.pause && past(b) && b.d >= addDays(dayKey(now()), -7)).sort((a, b) => b.d.localeCompare(a.d) || b.t - a.t), days = [...new Set(l.map(b => b.d))]
  return `<button class="back" data-a="tab" data-v="heute">Zurück</button><h2>Letzte Termine</h2><p class="sub">War jemand nicht da? Tippe den Termin an.</p>${days.map(d => `<h3>${mkDay(d, S.shop.hours).i === 0 ? 'Heute' : noon(d).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</h3><div class="list">${l.filter(b => b.d === d).map(b => `<button class="row" data-a="bopen" data-v="${b.id}"><time>${hm(b.t)}</time><span class="g"><b>${esc(b.name)}</b><small>${esc(b.service)}${S.shop.useStaff && b.staff ? ' bei ' + esc(b.staff) : ''}</small></span>${b.miss ? '<span class="mi">nicht da</span>' : ''}</button>`).join('')}</div>`).join('') || '<p class="note">In den letzten 7 Tagen gab es keine Termine.</p>'}` }
/* Checkliste: startet leer, jeder Laden trägt nur eigene Aufgaben ein. log merkt sich pro Tag, was wann von wem abgehakt wurde. */
const WHEN = [['m', 'Morgens'], ['z', 'Zwischendurch'], ['a', 'Abends']]
const due = key => offAt(key) ? [] : S.todo.items.filter(x => { const d = noon(key).getDay(); return x.from <= key && (!x.gone || key < x.gone) && (x.days.length ? x.days.includes(d) : !!S.shop.hours[d]) })
const ticked = key => S.todo.log[key] ?? {}
const live = () => S.todo.items.filter(x => !x.gone)
const who = () => S.shop.useStaff && S.shop.staff.includes(S.todo.who) ? S.todo.who : ''
const daysT = x => { const l = WD.filter(([d]) => x.days.includes(d)); return !l.length ? 'jeden Tag' : l.length === 1 ? 'jeden ' + l[0][1] : l.map(([, n]) => n.slice(0, 2)).join(', ') }
// Bis wann etwas erledigt sein soll. Danach gilt es als überfällig und am Haus erscheint der rote Punkt.
const limit = (when, key = dayKey(now())) => { const [a, z] = S.shop.hours[noon(key).getDay()] ?? [540, 1080]; return when === 'm' ? Math.min(Math.max(720, a + 60), z) : when === 'z' ? z - 60 : z }
// Eigene Uhrzeit der Aufgabe, sonst die Frist der Tageszeit
const dueAt = x => x.t ?? limit(x.when)
const whenOf = t => t < 720 ? 'm' : t < limit('z') ? 'z' : 'a'
const QTIMES = Array.from({ length: 76 }, (_, i) => 300 + i * 15)
const minOf = at => new Date(at).getHours() * 60 + new Date(at).getMinutes()
const over = () => { const key = dayKey(now()), t = minNow(); return due(key).filter(x => !ticked(key)[x.id] && t >= dueAt(x) && !(x.at && dayKey(x.at) === key && minOf(x.at) >= dueAt(x))) }
// Wer die Checkliste von der Startseite nimmt, bekommt auch keinen roten Punkt
const overN = () => shown().includes('check') ? over().length : 0
const checkTile = () => { const key = dayKey(now()), l = due(key), n = l.filter(x => ticked(key)[x.id]).length, all = l.length > 0 && n === l.length, o = over().length
  return `<button class="t wide" data-a="tab" data-v="check">${all ? tq('da') : tq('liste')}<span class="g"><b>Checkliste</b><small>${!live().length ? 'Eigene Aufgaben eintragen' : !l.length ? 'Heute steht nichts an' : all ? 'Alles erledigt' : `${n} von ${l.length} erledigt`}${o ? `<span class="rot">, ${o} überfällig</span>` : ''}</small></span>${l.length ? `<span class="pb tb"><i style="width:${n / l.length * 100}%"></i></span>` : ''}<span class="sub">${ic('vor')}</span></button>` }
const li = p => `<svg class="li" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`
const LI = { stift: '<path d="M7 17l.8-3.300 7.200-7.200 2.500 2.500-7.200 7.200z"/>', bild: '<path d="M5 8.500h3l1.400-2h5.200l1.400 2h3v9.500H5z"/><circle cx="12" cy="13" r="2.700"/>', plus: '<path d="M12 5v14M5 12h14"/>', hoch: '<path d="M6 14.500l6-6 6 6"/>', runter: '<path d="M6 9.500l6 6 6-6"/>' }
const td = (x, h) => `<div class="td"><div class="sl">${h}</div><button class="lo" data-a="tdel" data-v="${x.id}" tabindex="-1" aria-hidden="true">Löschen</button></div>`
const vCheck = () => {
  const key = dayKey(now()), l = due(key), done = ticked(key), open = l.filter(x => !done[x.id]), fin = l.filter(x => done[x.id]), rest = live().filter(x => !l.includes(x)), team = S.shop.useStaff ? S.shop.staff : [], late = over(), ed = S.tedit
  const head = b => `<button class="back" data-a="tab" data-v="heute">Zurück</button><div class="kopf"><h2>Checkliste</h2>${b}</div><p class="sub">${today().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</p>`
  const old = Array.from({ length: 7 }, (_, i) => addDays(key, -1 - i)).map(k => [k, due(k)]).filter(([, a]) => a.length)
  const hist = `${old.length ? `<h3>Letzte 7 Tage</h3><div class="list">${old.map(([k, a]) => { const o = a.filter(x => !ticked(k)[x.id]); return `<div class="row his"><span class="g"><b>${noon(k).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</b>${o.length ? `<small>Offen: ${o.map(x => esc(x.text)).join(', ')}</small>` : ''}</span><span class="${o.length ? 'r late' : 'r good'}">${o.length ? `${o.length} offen` : 'alles erledigt'}</span></div>` }).join('')}</div>` : ''}<div class="list zettel"><button class="row" data-a="tprint">${tq('druck')}<span class="g"><b>Wochenzettel drucken</b><small>Letzte 7 Tage mit Haken, Uhrzeit und Name</small></span></button></div>`
  if (!live().length) return `${head('')}<div class="leer">${tq('liste')}<b>Noch keine Aufgaben</b><small>Trage ein, was in deinem Laden zu tun ist. Jeden Tag beginnt die Liste wieder ohne Haken.</small></div><button class="btn" data-a="tadd">Erste Aufgabe eintragen</button>${old.length ? hist : ''}`
  const add = `<button class="btn soft" data-a="tadd">${li(LI.plus)}Aufgabe hinzufügen</button>`
  // Bearbeiten: alle Aufgaben, antippen zum Ändern, Pfeile für die Reihenfolge
  if (ed) return `${head('<button class="bea" data-a="tmode">Fertig</button>')}${WHEN.map(([k, t]) => { const a = live().filter(x => x.when === k); return a.length ? `<h3>${t}</h3><div class="list">${a.map((x, i) => td(x, `<button class="tk" data-a="tedit" data-v="${x.id}"><span class="g"><b>${esc(x.text)}</b><small>${daysT(x)[0].toUpperCase() + daysT(x).slice(1)}${x.t != null ? `, ${hm(x.t)} Uhr` : ''}</small></span></button><button class="pf" data-a="tmove" data-k="-1" data-v="${x.id}" aria-label="${esc(x.text)} nach oben" ${i ? '' : 'disabled'}>${li(LI.hoch)}</button><button class="pf" data-a="tmove" data-k="1" data-v="${x.id}" aria-label="${esc(x.text)} nach unten" ${i < a.length - 1 ? '' : 'disabled'}>${li(LI.runter)}</button>`)).join('')}</div>` : '' }).join('')}<p class="note">Zum Ändern antippen. Zum Löschen nach links wischen.</p>${add}`
  const row = x => { const d = done[x.id]; return td(x, `<button class="tk" data-a="tick" data-v="${x.id}" aria-pressed="${!!d}"><i>${d ? ic('ok') : ''}</i><span class="g"><b>${esc(x.text)}</b>${d ? `<small>${d.by ? esc(d.by) + ', ' : ''}${hm(minOf(d.at))} Uhr</small>` : late.includes(x) ? '<small class="rot">überfällig</small>' : ''}</span>${x.t != null ? `<time class="${late.includes(x) ? 'rot' : ''}">${hm(x.t)}</time>` : ''}</button>`) }
  return `${head('<button class="bea" data-a="tmode">Bearbeiten</button>')}${l.length ? `<div class="stand"><div><b>${open.length ? `${fin.length} von ${l.length} erledigt` : 'Alles erledigt'}</b>${late.length ? `<span class="rot">${late.length} überfällig</span>` : ''}</div><span class="pb"><i style="width:${fin.length / l.length * 100}%"></i></span></div>` : `<p class="note">${offAt(key) ? 'Dein Laden hat heute geschlossen. Es steht nichts an.' : 'Heute steht nichts an.'}</p>`}
  ${open.length && team.length ? `<div class="wer"><span>Wer hakt ab?</span><div class="chips">${team.map(x => `<button data-a="twho" data-v="${esc(x)}" aria-pressed="${who() === x}">${esc(x)}</button>`).join('')}</div></div>` : ''}
  ${WHEN.map(([k, t]) => { const a = open.filter(x => x.when === k); return a.length ? `<h3>${t}${a.some(x => x.t == null) ? `<small>bis ${hm(limit(k))} Uhr</small>` : ''}</h3><div class="list">${a.map(row).join('')}</div>` : '' }).join('')}
  ${fin.length ? `<div class="list fin"><button class="row" data-a="tfold" aria-expanded="${!!S.tfold}"><span class="g"><b>${fin.length} erledigt</b></span>${li(S.tfold ? LI.hoch : LI.runter)}</button>${S.tfold ? fin.map(row).join('') : ''}</div>` : ''}
  ${add}
  ${rest.length ? `<h3>Nicht heute</h3><div class="list">${rest.map(x => td(x, `<span class="tk"><span class="g"><b>${esc(x.text)}</b><small>${WHEN.find(w => w[0] === x.when)[1]}, ${daysT(x)}</small></span>${x.t != null ? `<time>${hm(x.t)}</time>` : ''}</span>`)).join('')}</div>` : ''}${hist}`
}
// Wochenzettel: die letzten 7 Tage samt heute. Gleiche Aufgaben stehen in einer Zeile, auch wenn ihre Tage geändert wurden.
const week = () => {
  const key = dayKey(now()), ks = Array.from({ length: 7 }, (_, i) => addDays(key, i - 6)), rows = [], d = (k, o) => noon(k).toLocaleDateString('de-DE', o)
  for (const x of S.todo.items) if (ks.some(k => due(k).includes(x))) { const o = rows.find(y => y.text === x.text && y.when === x.when); o ? o.x.push(x) : rows.push({ text: x.text, when: x.when, x: [x] }) }
  const uz = y => y.x[y.x.length - 1].t
  const cell = (y, k) => { const x = due(k).find(x => y.x.includes(x)); if (!x) return '<td class="no"></td>'; const t = ticked(k)[x.id]; return t ? `<td><b>✓</b>${hm(minOf(t.at))}${t.by ? `<br>${esc(t.by)}` : ''}</td>` : '<td><i></i></td>' }
  return `<div class="wz"><h1>${esc(S.shop.name)}</h1><p>Checkliste, ${d(ks[0], { day: 'numeric', month: 'long' })} bis ${d(key, { day: 'numeric', month: 'long', year: 'numeric' })}</p><table><thead><tr><th>Aufgabe</th>${ks.map(k => `<th>${d(k, { weekday: 'short' })}<br>${d(k, { day: 'numeric', month: 'numeric' })}</th>`).join('')}</tr></thead>${WHEN.map(([w, t]) => { const a = rows.filter(y => y.when === w); return a.length ? `<tbody><tr><th colspan="8" class="gr">${t}</th></tr>${a.map(y => `<tr><td class="au">${esc(y.text)}${uz(y) != null ? `<br><small>${hm(uz(y))} Uhr</small>` : ''}</td>${ks.map(k => cell(y, k)).join('')}</tr>`).join('')}</tbody>` : '' }).join('')}</table><p class="lg"><b>✓</b> erledigt &nbsp;&nbsp; <i></i> offen &nbsp;&nbsp; <span class="no"></span> an diesem Tag nicht dran</p></div>`
}
const taskSheet = s => `<div class="top"><h2>${s.id ? 'Aufgabe ändern' : 'Neue Aufgabe'}</h2><button class="x" data-a="close" aria-label="Schließen">${ic('x')}</button></div>
  <input class="in" id="tn" maxlength="60" placeholder="Was ist zu tun?" aria-label="Was ist zu tun?" autocomplete="off" value="${esc(s.text)}">
  <h3>Wann?</h3><div class="chips wrap">${WHEN.map(([k, t]) => `<button data-a="twhen" data-v="${k}" aria-pressed="${s.when === k}">${t}</button>`).join('')}</div>
  <div class="list uhrz"><div class="f"><label for="tt">Uhrzeit</label><span class="r"><select id="tt"><option value="">egal</option>${opt(QTIMES, s.t, t => hm(t) + ' Uhr')}</select></span></div></div>
  <h3>An welchen Tagen?</h3><div class="chips wrap tage"><button data-a="tday" data-v="" aria-pressed="${!s.days.length}">Jeden Tag</button>${WD.map(([d, n]) => `<button data-a="tday" data-v="${d}" aria-label="${n}" aria-pressed="${s.days.includes(d)}">${n.slice(0, 2)}</button>`).join('')}</div>
  ${s.days.length ? '' : '<p class="note">Jeden Tag heißt: immer, wenn dein Laden geöffnet hat.</p>'}
  ${s.id ? `<button class="btn" id="tsave" data-a="tsave" ${s.text.trim() ? '' : 'disabled'}>Speichern</button><button class="btn plain red" data-a="tdel">Aufgabe löschen</button>` : `<div class="zwei"><button class="btn soft" id="tnext" data-a="tnext" ${s.text.trim() ? '' : 'disabled'}>Speichern, nächste</button><button class="btn" id="tsave" data-a="tsave" ${s.text.trim() ? '' : 'disabled'}>Speichern</button></div>`}`
const taskSave = () => {
  const s = S.sheet, T = S.todo, text = s.text.trim(), key = dayKey(now()), days = [...s.days].sort(), old = T.items.find(x => x.id === s.id); if (!text) return false
  const neu = { id: 'a' + Date.now() + T.items.length, text, when: s.when, t: s.t, days, from: key, at: now() }
  if (!old) T.items.push(neu)
  // Andere Tage gelten erst ab heute, sonst stimmt der Rückblick nicht mehr
  else if (old.from < key && String(old.days) !== String(days)) { old.gone = key; T.items.splice(T.items.indexOf(old) + 1, 0, neu); const d = ticked(key)[old.id]; if (d) { T.log[key][neu.id] = d; delete T.log[key][old.id] } }
  else Object.assign(old, { text, days }, old.when === s.when && (old.t ?? null) === s.t ? {} : { when: s.when, t: s.t, at: now() })
  // Mit Uhrzeit reiht sich die Aufgabe nach der Zeit ein. Die Pfeile können das danach ändern.
  const x = T.items.find(y => y.id === (T.items.includes(neu) ? neu : old).id)
  if (s.t !== null && (!old || (s.t0 ?? null) !== s.t || s.w0 !== s.when)) { const rest = T.items.filter(y => y !== x), i = rest.findIndex(y => !y.gone && y.when === x.when && y.t != null && y.t > x.t), l = rest.reduce((a, y, n) => !y.gone && y.when === x.when && y.t != null && y.t <= x.t ? n + 1 : a, -1); if (l >= 0) rest.splice(l, 0, x); else if (i >= 0) rest.splice(i, 0, x); else rest.push(x); T.items = rest }
  return true
}
/* Urlaub */
const offs = () => S.shop.off.filter(o => o.to >= dayKey(now()) && (!o.who || crew().includes(o.who))).sort((a, b) => a.from.localeCompare(b.from) || a.who.localeCompare(b.who))
const dayL = key => noon(key).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })
const rangeT = o => o.from === o.to ? dayL(o.from) : `${o.from.slice(0, 7) === o.to.slice(0, 7) ? noon(o.from).getDate() + '.' : dateS(o.from)} bis ${dateS(o.to)}`
// Termine, die in die freie Zeit fallen
const offHits = o => S.bookings.filter(b => !b.pause && !past(b) && b.d >= o.from && b.d <= o.to && (!o.who || b.staff === o.who)).sort((a, b) => a.d.localeCompare(b.d) || a.t - b.t)
// Gründe zum Antippen, daneben geht jeder eigene Text
const WHY = { Urlaub: 'Wegen Urlaub', Feiertag: 'Wegen des Feiertags', Krankheit: 'Wegen Krankheit', Umbau: 'Wegen Umbau', Fortbildung: 'Wegen Fortbildung' }
const whyL = o => WHY[o.why] ? L(o.why) : o.why
// Hinweis auf dem Kundenhandy: wann und warum geschlossen ist
const zuB = o => { const key = dayKey(now()), on = o.from <= key
  return `<div class="zub">${tq(o.why === 'Urlaub' ? 'urlaub' : 'zeiten')}<span class="g"><b>${L(on ? 'Heute geschlossen' : 'Geschlossen')}${o.why ? ': ' + esc(whyL(o)) : ''}</b>${on && o.to === key ? '' : `<small>${on ? L('bis {0}', dateS(o.to)) : o.from === o.to ? dateS(o.from) : L('{0} bis {1}', dateS(o.from), dateS(o.to))}</small>`}</span></div>` }
const offText = o => { const key = dayKey(now()); let k = addDays(o.to, 1), i = 0; while (mkDay(k, S.shop.hours).open === undefined && i++ < 60) k = addDays(k, 1)
  const wann = o.from === o.to ? o.from === key ? 'heute' : 'am ' + dayL(o.from) : o.from <= key ? 'bis ' + dateS(o.to) : 'vom ' + rangeT(o)
  return `${WHY[o.why] ? `${WHY[o.why]} haben wir ${wann} geschlossen.` : `Wir haben ${wann} geschlossen${o.why ? ': ' + o.why.replace(/\.$/, '') : ''}${/[!?]$/.test(o.why) ? '' : '.'}`} Ab ${dayL(k)} sind wir wieder für dich da.` }
const offState = () => { const o = offs().find(x => !x.who) ?? offs()[0], key = dayKey(now()); if (!o) return ['', 'nichts eingetragen']; const on = o.from <= key
  return o.who ? [`${o.who} hat ${on ? '' : 'bald '}frei`, rangeT(o)] : [on ? 'Heute geschlossen' : 'Bald geschlossen', (on ? o.to === key ? 'nur heute' : 'bis ' + dateS(o.to) : rangeT(o)) + (o.why ? ', ' + o.why : '')] }
const offTile = () => { const [a, b] = offState(); return `<button class="t wide" data-a="offpage">${tq('urlaub')}<span class="g"><b>${esc(a || 'Urlaub und Feiertage')}</b><small>${esc(a ? b : 'Tage, an denen du geschlossen hast')}</small></span><span class="sub">${ic('vor')}</span></button>` }
const vOff = () => { const l = offs(), shop = l.find(o => !o.who)
  return `${l.length ? `<div class="list">${l.map(o => { const n = S.shop.booking ? offHits(o).length : 0; return `<div class="td"><div class="sl"><button class="tk" data-a="oedit" data-v="${o.id}"><span class="g"><b>${rangeT(o)}</b><small>${o.who ? esc(o.who) + ' hat frei' : 'Laden geschlossen' + (o.why ? ', ' + esc(o.why) : '')}${n ? `<span class="rot">, ${n === 1 ? '1 Termin' : n + ' Termine'} noch eingetragen</span>` : ''}</small></span><span class="sub">${ic('vor')}</span></button></div><button class="lo" data-a="odel" data-v="${o.id}" tabindex="-1" aria-hidden="true">Löschen</button></div>` }).join('')}</div>`
    : `<div class="leer">${tq('urlaub')}<b>Nichts eingetragen</b><small>Trage ein, wann du geschlossen hast.${S.shop.booking ? ' An diesen Tagen kann niemand buchen.' : ''}</small></div>`}
  <button class="btn ${l.length ? 'soft' : ''}" data-a="oadd">${l.length ? li(LI.plus) : ''}Freie Tage eintragen</button>
  ${shop ? `<h3>Kunden Bescheid geben</h3><div class="list"><button class="row" data-a="omsg" data-v="${shop.id}"><span class="g">${esc(offText(shop))}</span><span class="sub">${ic('vor')}</span></button></div><p class="note">Tippe den Text an. Du kannst ihn vor dem Senden noch ändern.</p>` : ''}
  <p class="note">An freien Tagen ruht auch die Checkliste${S.shop.auto.lunch ? ', und Mittagsangebote werden nicht verschickt' : ''}.</p>` }
const offOk = s => { const min = s.id && s.f0 < dayKey(now()) ? s.f0 : dayKey(now()); return /^\d{4}-\d\d-\d\d$/.test(s.from) && /^\d{4}-\d\d-\d\d$/.test(s.to) && s.from >= min && s.to >= s.from && s.to >= dayKey(now()) && s.to <= addDays(dayKey(now()), 400) }
const offInfo = s => {
  if (!offOk(s)) return `<p class="note" style="color:var(--red)">${s.from && s.to && s.to < s.from ? 'Der letzte Tag liegt vor dem ersten.' : 'Bitte wähle Tage ab heute.'}</p><button class="btn" disabled>${s.id ? 'Speichern' : 'Eintragen'}</button>`
  const l = S.shop.booking ? offHits(s) : [], n = l.length, days = Math.round((noon(s.to) - noon(s.from)) / DAY) + 1, no = [...new Set(l.filter(b => !b.cid).map(b => b.name))], w = s.id ? 'Speichern' : 'Eintragen', nt = n === 1 ? '1 Termin' : n + ' Termine'
  return `<p class="note">${days === 1 ? '1 Tag' : days + ' Tage'}: ${s.from === s.to ? dayL(s.from) : `${dayL(s.from)} bis ${dayL(s.to)}`}</p>${n ? `<h3>${n === 1 ? 'Da liegt schon 1 Termin' : `Da liegen schon ${nt}`}</h3><div class="list">${l.slice(0, s.all || n < 5 ? n : 3).map(b => `<div class="row"><span class="g"><b>${esc(b.name)}</b><small>${[b.service, S.shop.useStaff && b.staff ? 'bei ' + b.staff : ''].filter(Boolean).map(esc).join(' ')}</small></span><span class="sub">${mkDay(b.d, S.shop.hours).short}, ${hm(b.t)}</span></div>`).join('')}${s.all || n < 5 ? '' : `<button class="row mehr" data-a="oall">Alle ${n} zeigen</button>`}</div>
    <p class="note">Beim Absagen bekommen die Kunden eine Nachricht.${no.length ? ` ${no.map(esc).join(', ')} ${no.length === 1 ? 'hat' : 'haben'} keine Karte. Bitte sag selbst Bescheid.` : ''}</p><button class="btn" data-a="osave" data-v="weg">${w} und ${nt} absagen</button><button class="btn soft" data-a="osave">${w}, ${n === 1 ? 'Termin' : 'Termine'} behalten</button>` : `<button class="btn" data-a="osave">${w}</button>`}` }
const offSheet = s => { const team = S.shop.booking && S.shop.useStaff ? S.shop.staff : [], key = dayKey(now()), min = s.id && s.f0 < key ? s.f0 : key
  return `<div class="top"><h2>${s.id ? 'Freie Tage ändern' : 'Freie Tage eintragen'}</h2><button class="x" data-a="close" aria-label="Schließen">${ic('x')}</button></div>
  ${team.length ? `<h3>Wer hat frei?</h3><div class="chips wrap"><button data-a="owho" data-v="" aria-pressed="${!s.who}">Ganzer Laden</button>${team.map(x => `<button data-a="owho" data-v="${esc(x)}" aria-pressed="${s.who === x}">${esc(x)}</button>`).join('')}</div>` : ''}
  ${s.who ? '' : `<h3>Warum?</h3><div class="chips wrap">${Object.keys(WHY).map(x => `<button data-a="owhy" data-v="${x}" aria-pressed="${s.why === x}">${x}</button>`).join('')}</div><input class="in" id="ow" maxlength="40" placeholder="Oder selbst schreiben" aria-label="Warum geschlossen ist" autocomplete="off" value="${esc(s.why)}"><p class="note">Das sehen deine Kunden. Du kannst es auch leer lassen.</p>`}
  <h3>Wann?</h3><div class="list"><div class="f"><label for="of">Erster Tag</label><span class="r"><input type="date" id="of" min="${min}" value="${s.from}"></span></div><div class="f"><label for="ot">Letzter Tag</label><span class="r"><input type="date" id="ot" min="${min}" value="${s.to}"></span></div></div>
  <div id="oinfo">${offInfo(s)}</div>${s.id ? '<button class="btn plain red" data-a="odel">Freie Tage löschen</button>' : ''}` }
/* Startseite: jeder Laden bestimmt selbst, was auf „Heute“ steht. art: k = Kachel, z = Zahl (halbe Breite), l = Liste */
const HOME = {
  hero: ['termine', () => S.shop.booking ? 'Nächster Termin' : 'Kunden heute', 'Große Kachel', 'k'],
  check: ['liste', () => 'Checkliste', 'Kachel', 'k'],
  karten: ['karte', () => 'Alle Karten', 'Zahl', 'z'],
  woche: ['da', () => 'In 7 Tagen da', 'Zahl', 'z'],
  late: ['zeiten', () => 'Lange nicht da', 'Zahl', 'z', null, '#e8590c'],
  erfolg: ['leistungen', () => 'Durch Nachrichten', 'Zahl', 'z', null, '#e09600'],
  abo: ['abo', () => 'Abos', 'Kachel', 'k', () => S.shop.abo.on || S.customers.some(aboOk)],
  danach: ['termine', () => 'Weitere Termine', 'Liste', 'l', () => S.shop.booking],
  plan: ['zeiten', () => 'Terminkalender', 'Tage und freie Zeiten', 'l', () => S.shop.booking],
  schnell: ['senden', () => 'Schnell verschicken', 'Fertige Nachrichten', 'l'],
  liste: ['kunden', () => 'Lange nicht da', 'Liste mit Namen', 'l'],
  bday: ['bday', () => 'Geburtstage', 'Liste, nächste 7 Tage', 'l'],
  scan: ['scan', () => 'Karte scannen', 'Kachel zum Antippen', 'k'],
  frei: ['urlaub', () => 'Urlaub und Feiertage', 'Kachel', 'k']
}
// Urlaub steht von selbst oben, sobald er in den nächsten 7 Tagen beginnt oder läuft
const homeStd = () => [...(offs().some(o => o.from <= addDays(dayKey(now()), 7)) ? ['frei'] : []), 'hero', 'check', 'karten', 'woche', 'late', 'erfolg', 'abo', 'danach', 'plan', ...(S.shop.booking ? [] : ['schnell']), 'liste']
const canShow = k => !!HOME[k] && (HOME[k][4]?.() ?? true)
const homeAll = () => S.shop.home ?? homeStd()
const shown = () => homeAll().filter(canShow)
const tagT = () => today().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })
const homeBlocks = () => {
  const days = openDays(), up = S.shop.booking ? nextUp(days) : cameToday()
  return {
    hero: () => up[0], danach: () => up[1], check: checkTile, frei: offTile, plan: () => planH(days),
    karten: () => tile(tq('karte'), S.customers.length, 'Karten', 'data-a="tab" data-v="kunden" data-late="0"', 'zahl'),
    woche: () => { const week = S.customers.filter(c => c.last && daysOff(c) < 7).length; return tile(tq('da'), week, 'in 7 Tagen da', 'data-a="tab" data-v="kunden" data-late="0"', 'zahl') },
    late: () => { const late = S.customers.filter(isLate).length; return tile(tq('zeiten', '#e8590c'), late, 'lange nicht da', 'data-a="tab" data-v="kunden" data-late="1"', late ? 'zahl late' : 'zahl') },
    erfolg: () => { const er = total(); if (!zeig('egeld')) return tile(tq('leistungen', '#e09600'), er.n, 'durch Nachrichten da', `data-a="tab" data-v="erfolg" aria-label="Erfolg: ${er.n === 1 ? '1 Kunde kam' : er.n + ' Kunden kamen'} nach Nachrichten"`, 'zahl'); return tile(tq('leistungen', '#e09600'), euro(er.eur), 'durch Nachrichten', `data-a="tab" data-v="erfolg" aria-label="Erfolg: ${euro(er.eur)}, ${er.n === 1 ? '1 Kunde kam' : er.n + ' Kunden kamen'} nach Nachrichten"`, 'zahl') },
    abo: () => { const abos = S.customers.filter(aboOk); return `<button class="t wide" data-a="tab" data-v="kunden" data-late="abo">${tq('abo')}<span class="g"><b>${abos.length === 1 ? '1 Abo' : abos.length + ' Abos'}</b><small>${esc(S.shop.abo.name)}</small></span>${zeig('ageld') ? `<span class="num">${euro(abos.reduce((a, c) => a + c.abo.price, 0))} im Monat</span>` : ''}</button>` },
    scan: () => `<button class="t wide" data-a="tab" data-v="scan">${tq('scan')}<span class="g"><b>Karte scannen</b><small>Stempel geben oder Prämie einlösen</small></span><span class="sub">${ic('vor')}</span></button>`,
    schnell: () => `<h3>Schnell verschicken</h3><div class="list">${S.shop.tpl.map((t, i) => `<button class="row" data-a="tpl" data-v="${i}"><span class="g">${esc(t)}</span></button>`).join('')}</div>`,
    liste: () => { const l = S.customers.filter(isLate).sort((a, b) => daysOff(b) / b.cycle - daysOff(a) / a.cycle).slice(0, 3); return l.length ? `<h3>Lange nicht da</h3><div class="list">${l.map(rowC).join('')}</div>` : '' },
    bday: () => { const ks = Array.from({ length: 8 }, (_, i) => addDays(dayKey(now()), i)), l = ks.flatMap(k => S.customers.filter(c => c.bday === k.slice(5)).map(c => [k, c]))
      return `<h3>Geburtstage</h3>${l.length ? `<div class="list">${l.map(([k, c]) => `<button class="row" data-a="open" data-v="${c.id}"><span class="av">${esc(initials(c.name))}</span><span class="g"><b>${esc(c.name)}</b></span><span class="sub">${k === ks[0] ? 'heute' : k === ks[1] ? 'morgen' : bdayText(c.bday)}</span></button>`).join('')}</div>` : '<p class="note">In den nächsten 7 Tagen hat niemand Geburtstag.</p>'}` }
  }
}
// Zahlen stehen zu zweit nebeneinander. Bleibt eine allein, bekommt sie die ganze Breite.
const isZ = k => !!k && HOME[k][3] === 'z'
const breit = (l, i) => { let n = 0; while (isZ(l[i - n - 1])) n++; return !isZ(l[i]) || (n % 2 === 0 && !isZ(l[i + 1])) }
const what = k => HOME[k][1]() + (HOME[k][2].startsWith('Liste') ? ', Liste' : '')
const nameH = () => `<h2 class="marke"><button class="mz${S.shop.logo ? ' bild' : ''}" data-a="logo" aria-label="${S.shop.logo ? 'Logo ändern' : 'Eigenes Logo hochladen'}">${symb()}${S.shop.logo ? '' : `<i>${li(LI.plus)}</i>`}</button><span>${esc(S.shop.name)}</span></h2>`
const vHeute = () => {
  const l = shown(), show = homeBlocks()
  // Aufeinanderfolgende Kacheln teilen sich ein Raster
  let h = '', grid = false
  l.forEach((k, i) => {
    if (HOME[k][3] === 'l') { if (grid) h += '</div>'; grid = false; h += show[k](); return }
    if (!grid) h += '<div class="tiles">'; grid = true
    h += isZ(k) && breit(l, i) ? show[k]().replace('class="t ', 'class="t ganz ') : show[k]()
  })
  return `${nameH()}<p class="sub tag"><span>${tagT()}</span><button class="bea" data-a="tab" data-v="start" aria-label="Startseite bearbeiten">Bearbeiten</button></p>${h}${grid ? '</div>' : ''}${l.length ? '' : '<div class="leer"><b>Hier ist gerade nichts</b><small>Tippe oben auf „Bearbeiten“ und wähle aus, was auf deiner Startseite stehen soll.</small></div>'}`
}
/* Startseite bearbeiten wie auf dem iPhone: dieselbe Seite, alles wackelt. Halten und ziehen verschiebt, Minus entfernt, Plus fügt hinzu. */
const block = (k, voll, show, knopf) => `<div class="eb ${HOME[k][3]}${voll ? ' voll' : ''}" data-b="${k}"><div class="ew"><div class="ei" inert aria-hidden="true">${show[k]() || `<div class="t wide">${tq(HOME[k][0], HOME[k][5])}<span class="g"><b>${HOME[k][1]()}</b><small>Gerade ist hier nichts</small></span></div>`}</div>${knopf}</div></div>`
const vStartseite = () => {
  const l = shown(), show = homeBlocks()
  return `${nameH()}<div class="edbar"><button class="hinz" data-a="hadd">${li(LI.plus)}Hinzufügen</button><button class="fert" data-a="tab" data-v="heute">Fertig</button></div>
  <p class="note edh">${l.length ? 'Ziehen verschiebt, der Stift ändert den Inhalt.' : 'Tippe auf „Hinzufügen“ und wähle aus, was hier stehen soll.'}</p>
  <div class="tiles edit">${l.map((k, i) => block(k, breit(l, i), show, `<button class="wegb" data-a="hoff" data-v="${k}" aria-label="${what(k)} entfernen">${li('<path d="M6.500 12h11"/>')}</button>${INHALT[k] ? `<button class="stift" data-a="kachel" data-v="${k}" aria-label="${what(k)}: Inhalt ändern">${li(LI.stift)}</button>` : ''}<span class="pfe"><button data-a="hmove" data-k="-1" data-v="${k}" aria-label="${what(k)} nach oben" ${i ? '' : 'disabled'}>${li(LI.hoch)}</button><button data-a="hmove" data-k="1" data-v="${k}" aria-label="${what(k)} nach unten" ${i < l.length - 1 ? '' : 'disabled'}>${li(LI.runter)}</button></span>`)).join('')}</div>
  ${S.shop.home || S.shop.zeig ? '<button class="btn plain" data-a="hstd">Wie am Anfang</button>' : ''}`
}
const kachelSheet = k => `<div class="top"><h2>${HOME[k][1]()}</h2><button class="x" data-a="close" aria-label="Schließen">${ic('x')}</button></div><div class="gal vor">${block(k, true, homeBlocks(), '')}</div>
  <h3>Was soll hier stehen?</h3><div class="list">${INHALT[k]().map(([x, t, sub]) => `<div class="f"><span class="g">${t}${sub ? `<small>${sub}</small>` : ''}</span><button class="sw" role="switch" aria-checked="${zeig(x)}" aria-label="${t}" data-a="zeig" data-v="${x}"></button></div>`).join('')}</div><button class="btn" data-a="close">Fertig</button>`
const logoSheet = () => `<div class="top"><h2>Dein Logo</h2><button class="x" data-a="close" aria-label="Schließen">${ic('x')}</button></div><div class="logv"><img src="${S.shop.logo}" alt="Dein Logo"></div><p class="note" style="text-align:center">Es steht auch auf der Karte deiner Kunden.</p><button class="btn" data-a="upl" data-v="logo">Anderes Bild auswählen</button><button class="btn plain red" data-a="updel" data-v="logo">Logo entfernen</button>`
const addSheet = () => {
  const l = shown(), rest = Object.keys(HOME).filter(k => canShow(k) && !l.includes(k)), show = homeBlocks()
  return `<div class="top"><h2>Hinzufügen</h2><button class="x" data-a="close" aria-label="Schließen">${ic('x')}</button></div>${rest.length ? `<p class="note" style="padding:0 0 4px">Tippe an, was auf deine Startseite soll.</p>${rest.map(k => `<div class="gal"><b>${HOME[k][1]()}</b><small>${HOME[k][2]}</small>${block(k, true, show, `<button class="alles" data-a="hon" data-v="${k}" aria-label="${what(k)} hinzufügen"><i>${li(LI.plus)}</i></button>`)}</div>`).join('')}` : '<div class="leer"><b>Alles ist schon da</b><small>Jeder Baustein steht schon auf deiner Startseite.</small></div>'}`
}
// Merkt sich, wo die Bausteine standen, damit sie beim nächsten Zeichnen an ihren neuen Platz gleiten
let vorher = null
const ruhig = () => matchMedia('(prefers-reduced-motion:reduce)').matches
const orte = g => new Map([...g.children].map(e => [e.dataset.b, [e.offsetLeft, e.offsetTop]]))
const gleiten = (g, alt, ohne) => { if (!ruhig()) for (const e of g.children) { if (e === ohne) continue; const o = alt.get(e.dataset.b), x = o ? o[0] - e.offsetLeft : 0, y = o ? o[1] - e.offsetTop : 0
  if (!o) e.animate([{ transform: 'scale(.5)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.2,.9,.3,1.2)' }); else if (x || y) e.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: 'none' }], { duration: 230, easing: 'cubic-bezier(.2,.8,.3,1)' }) } }
const planH = days => {
  let h = ''
  const day = days[S.day] ?? days[0]
  if (!day) h += `<h3>Termine</h3><p class="note">Kein Tag ist geöffnet. Trage deine Öffnungszeiten unter „Laden“ ein.</p>`
  else {
    const g = gap(day), list = dayBookings(day), real = list.filter(b => !b.pause && !b.miss), sum = real.reduce((a, b) => a + b.price, 0)
    // Freie Strecken an vollen Stunden teilen, damit jede Zeile antippbar bleibt
    const free = crew().flatMap(st => freeOf(day, st).flatMap(([a, z]) => { const o = []; while (a < z) { const e = Math.min(z, (Math.floor(a / 60) + 1) * 60); if (e - a >= 15) o.push({ t: a, end: e, staff: st }); a = e } return o }))
    const rows = [...new Set([...list, ...free].map(x => x.t))].sort((a, b) => a - b)
    h += `<h3>Termine</h3><div class="chips">${days.map((d, i) => `<button data-a="day" data-v="${i}" aria-pressed="${d === day}">${d.short}</button>`).join('')}</div>`
    const zu = offs().filter(o => o.who ? offAt(day.key, o.who) === o : o.from <= days[days.length - 1].key)
    if (zu.length) h += `<p class="note">${zu.map(o => o.who ? `${esc(o.who)} hat ${day.i === 0 ? 'heute ' : ''}frei` : `Geschlossen: ${rangeT(o)}${o.why ? ` (${esc(o.why)})` : ''}`).join('. ')}.</p>`
    if (g) h += `<button class="btn" data-a="fill">Freie Zeit anbieten: ${hShort(g[0])}–${hShort(g[1])} Uhr</button>`
    h += `<p class="note">${real.length === 1 ? '1 Termin' : real.length + ' Termine'}${sum && zeig('geld') ? ', ' + euro(sum) : ''}. Tippe auf eine freie Zeit, um selbst einzutragen.</p><div class="list" style="margin-top:8px">${rows.map(t =>
      `<div class="slot"><time>${hm(t)}</time><div>${list.filter(b => b.t === t).map(b => `<button class="${b.pause ? 'pause' : ''}" data-a="bopen" data-v="${b.id}"><b>${esc(b.name)}</b>${[b.service, S.shop.useStaff ? b.staff : ''].filter(Boolean).map(esc).join(' · ')}<br>bis ${hm(b.t + b.len)}${b.miss ? '<i class="mi">nicht da</i>' : missed(b.cid) ? `<i class="mi">${missed(b.cid)}× verpasst</i>` : ''}</button>`).join('')}${free.filter(f => f.t === t).map(f => `<button class="free" data-a="slot" data-t="${t}" data-end="${f.end}" data-v="${esc(f.staff)}"><b>+ Frei</b>${esc(f.staff)}</button>`).join('')}</div></div>`).join('')}</div>`
  }
  return h
}
const rowC = c => `<button class="row" data-a="open" data-v="${c.id}"><span class="av a${[...c.name].reduce((a, x) => a + x.charCodeAt(0), 0) % 6}">${esc(initials(c.name))}</span><span class="g"><b>${esc(c.name)}</b><small class="${isLate(c) ? 'spaet' : ''}">${ago(c)}${isLate(c) ? `, sonst alle ${c.cycle}` : ''}</small></span><span class="num ${aboOk(c) ? 'isabo' : c.stamps >= S.shop.goal ? 'full' : ''}">${aboOk(c) ? 'Abo' : c.stamps >= S.shop.goal ? 'Voll' : `${c.stamps}/${S.shop.goal}`}${aboOk(c) ? '' : `<i class="pb"><i style="width:${Math.min(100, c.stamps / S.shop.goal * 100)}%"></i></i>`}</span></button>`
const listC = () => {
  const q = S.q.trim().toLowerCase()
  const l = S.customers.filter(c => (S.only === 'abo' ? aboOk(c) : !S.only || isLate(c)) && c.name.toLowerCase().includes(q)).sort((a, b) => S.only === true ? daysOff(b) / b.cycle - daysOff(a) / a.cycle : a.name.localeCompare(b.name, 'de'))
  return l.length ? l.map(rowC).join('') : `<p class="row sub">${q ? 'Kein Kunde mit diesem Namen.' : S.only === 'abo' ? 'Noch hat niemand ein Abo.' : 'Alle Stammkunden waren zuletzt da.'}</p>`
}
const vKunden = () => `<h2>Kunden</h2><div class="tiles flt"><button class="t" data-a="only" data-v="0" aria-pressed="${!S.only}"><b>${S.customers.length}</b><small>Alle</small></button><button class="t" data-a="only" data-v="1" aria-pressed="${S.only === true}"><b>${S.customers.filter(isLate).length}</b><small>Lange nicht da</small></button>${S.shop.abo.on || S.customers.some(aboOk) ? `<button class="t" data-a="only" data-v="abo" aria-pressed="${S.only === 'abo'}"><b>${S.customers.filter(aboOk).length}</b><small>Mit Abo</small></button>` : ''}</div>
  <input class="in" id="q" type="search" placeholder="Name suchen" aria-label="Name suchen" value="${esc(S.q)}"><div class="list" id="lc" style="margin-top:12px">${listC()}</div>`
const vScan = () => { const c = me(), isFull = full(c)
  return `<h2>Scannen</h2><p class="sub">Code auf der Karte vom Kunden vor die Kamera halten.</p><div class="finder">${QR}</div>
  <button class="btn" data-a="scan">${isFull ? 'Volle Karte' : 'Karte'} von ${esc(c.name.split(' ')[0])} scannen</button><p class="note">In der Demo ist die Kamera nachgestellt.</p>` }
const autoCard = (k, title, sub, field) => { const a = S.shop.auto; return `<div class="list" style="margin-top:12px"><div class="f">${tq({ remind: 'termine', late: 'kunden', bday: 'bday', review: 'google' }[k] || k)}<span class="g"><b>${title}</b><small class="sub" style="display:block">${sub}</small></span><button class="sw" role="switch" aria-checked="${a[k].on}" aria-label="${title}" data-a="auto" data-v="${k}"></button></div>${field && a[k].on && a[k].days ? `<div class="wd">${WD.map(([d, n]) => `<button data-a="lday" data-v="${d}" aria-label="${n}" aria-pressed="${a[k].days.includes(d)}">${n.slice(0, 2)}</button>`).join('')}</div>` : ''}${field && a[k].on ? `<textarea class="in" id="auto-${k}" data-auto="${k}" maxlength="160" aria-label="Text: ${title}" style="min-height:76px;border-radius:0">${esc(a[k].text)}</textarea>` : ''}</div>` }
const reviewCard = () => autoCard('review', 'Google-Bewertung', 'Am Tag nach dem Besuch, einmal pro Kunde', true)
const vAuto = () => { const a = S.shop.auto, card = autoCard
  return `${S.shop.booking ? card('remind', 'Termin-Erinnerung', 'Einen Tag vor dem Termin') : ''}${card('late', 'Lange nicht da', 'Einmal, wenn ein Stammkunde ausbleibt', true)}${card('bday', 'Geburtstag', 'Am Tag selbst', true)}${reviewCard()}${a.lunch ? card('lunch', 'Mittagsangebot', 'Um 11 Uhr an diesen Tagen', true) : ''}${a.sun ? card('sun', 'Gutes Wetter', 'Wenn es trocken bleibt, höchstens einmal pro Woche', true) : ''}
  <button class="btn soft" data-a="next">Nächsten Tag abspielen</button><p class="note">Nur in der Demo: So siehst du, was die App von allein verschickt.</p>`
}
const sentList = () => S.sent.length ? `<h3>Verschickt</h3><div class="list">${S.sent.map(m => { const d = new Date(m.at), old = dayKey(d) !== dayKey(now())
  return `<div class="row"><span class="g">${esc(m.text)}<small>${esc(m.to)}, ${people(m.n)}${m.until ? `, Angebot bis ${noon(m.until).toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' })}` : ''}${m.ids ? `, ${m.came.length} ${m.came.length === 1 ? 'kam' : 'kamen'}` : ''}, ${old ? d.toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' }) + ' ' : ''}${d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr</small></span></div>` }).join('')}</div>` : ''
const vNachricht = () => `<h2>Nachricht</h2><div class="seg"><button data-a="msgtab" data-v="self" aria-pressed="${S.msgTab === 'self'}">Schreiben</button><button data-a="msgtab" data-v="auto" aria-pressed="${S.msgTab === 'auto'}">Automatisch</button></div>${S.msgTab === 'auto' ? vAuto() : vSelf()}${sentList()}`
const vSelf = () => {
  const n = reach().length, one = cust(S.to), off = target().length - n, o = offerOn(), c = S.comp
  const soon = Array.from({ length: 15 }, (_, i) => mkDay(addDays(dayKey(now()), i), S.shop.hours)), dn = x => soon.find(d => d.key === x)?.short ?? dateS(x)
  const groups = vorlagen(), tg = groups[S.tg] ? S.tg : 'Allgemein'
  return `<div class="chips" style="margin-bottom:12px"><button data-a="to" data-v="all" aria-pressed="${S.to === 'all'}">Alle</button><button data-a="to" data-v="late" aria-pressed="${S.to === 'late'}">Lange nicht da</button>${one ? `<button data-a="to" data-v="${one.id}" aria-pressed="true">${esc(one.name.split(' ')[0])}</button>` : ''}</div>
  <textarea class="in" id="draft" maxlength="160" placeholder="Was sollen deine Kunden lesen?" aria-label="Nachricht">${esc(S.draft)}</textarea><p class="count" id="cnt">${S.draft.length}/160</p>
  <div class="list"><div class="f"><label for="c-until">Angebot gilt bis</label><span class="r"><select id="c-until" data-comp="until"><option value="">kein Angebot</option>${opt(soon.filter(d => !c.later || d.key >= c.d).map(d => d.key), c.until, dn)}</select></span></div>
  <div class="f"><span class="l">Später verschicken</span><button class="sw" role="switch" aria-checked="${c.later}" aria-label="Später verschicken" data-a="later"></button></div>${c.later ? `<div class="f"><span class="l">Wann</span><span class="r"><select id="c-d" data-comp="d" aria-label="Tag">${opt(soon.map(d => d.key), c.d, dn)}</select><select id="c-h" data-comp="h" aria-label="Uhrzeit">${opt(TIMES.filter(t => t >= 480 && t <= 1260), c.h, hm)}</select></span></div>` : ''}</div>
  <p class="note late" id="hint" ${sendHint() ? '' : 'hidden'}>${sendHint()}</p><button class="btn" id="send" data-a="send" ${canSend() ? '' : 'disabled'}>${sendLabel()}</button>
  ${off ? `<p class="note">${off === 1 ? '1 Kunde hat' : off + ' Kunden haben'} Nachrichten nicht erlaubt und ${off === 1 ? 'bekommt' : 'bekommen'} nichts.</p>` : ''}
  ${o ? `<h3>Angebot läuft</h3><div class="list"><div class="row"><span class="g">${esc(o.text)}<small>Steht auf der Karte bis ${till(o.until)}</small></span><button class="link red" data-a="offend">Beenden</button></div></div>` : ''}
  ${S.plan.length ? `<h3>Geplant</h3><div class="list">${[...S.plan].sort((a, b) => a.at - b.at).map(p => `<div class="row"><span class="g">${esc(p.text)}<small>${mkDay(dayKey(p.at), S.shop.hours).short}, ${new Date(p.at).toLocaleTimeString('de-DE', { hour: 'numeric', minute: '2-digit' })} Uhr, ${p.to === 'all' ? 'Alle' : p.to === 'late' ? 'Lange nicht da' : esc(cust(p.to)?.name ?? '')}</small></span><button class="link red" data-a="plandel" data-v="${p.id}">Löschen</button></div>`).join('')}</div>` : ''}
  <h3>Vorlagen</h3><div class="chips">${Object.keys(groups).map(k => `<button data-a="tg" data-v="${k}" aria-pressed="${k === tg}">${k}</button>`).join('')}</div>
  <div class="list" style="margin-top:10px">${groups[tg].map((t, i) => `<button class="row" data-a="tpl" data-v="${i}" data-k="${tg}"><span class="g">${esc(t)}</span></button>`).join('')}</div>`
}
const txt = (k, label) => `<div class="f"><label for="s-${k}">${label}</label><input type="text" id="s-${k}" data-k="${k}" maxlength="40" value="${esc(S.shop[k])}"></div>`
const step = (k, label, unit) => `<div class="f"><span class="l">${label}</span><span class="r"><button class="step" data-a="step" data-k="${k}" data-v="-1" aria-label="${label} weniger">−</button><b class="num">${S.shop[k]}${unit}</b><button class="step" data-a="step" data-k="${k}" data-v="1" aria-label="${label} mehr">+</button></span></div>`
const sw = (k, label) => `<div class="f"><span class="l">${label}</span><button class="sw" role="switch" aria-checked="${S.shop[k]}" aria-label="${label}" data-a="sw" data-k="${k}"></button></div>`
const TIMES = Array.from({ length: 37 }, (_, i) => 300 + i * 30)
const opt = (list, v, f) => list.map(x => `<option value="${x}" ${x === v ? 'selected' : ''}>${f(x)}</option>`).join('')
const WD = [[1, 'Montag'], [2, 'Dienstag'], [3, 'Mittwoch'], [4, 'Donnerstag'], [5, 'Freitag'], [6, 'Samstag'], [0, 'Sonntag']]
// ---- Link und Plakat für neue Kunden
const joinUrl = () => location.href.split('#')[0] + '#karte=' + [S.kind, S.shop.name, S.shop.color.slice(1), S.shop.goal, S.shop.reward, S.shop.symbol === 'logo' ? B[S.kind].symbol : S.shop.symbol, S.shop.booking ? 1 : 0].map(x => encodeURIComponent(String(x).replace(/~/g, '-')).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16))).join('~')
let qrOld = ['', null]
const qrPath = () => { const u = joinUrl(); if (qrOld[0] !== u) { const q = qrcode(0, 'M'); q.addData(u, 'Byte'); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; qrOld = [u, { n, d }] } return qrOld[1] }
const joinQR = () => { const { n, d } = qrPath(); return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><path fill="#fff" d="M-2-2h${n + 4}v${n + 4}h-${n + 4}z"/><path d="${d}"/></svg>` }
const poster = () => { const s = S.shop, { n, d } = qrPath(), fit = (t, w, max) => Math.min(max, w / (Math.max(1, t.length) * .56)).toFixed(1), line = `${s.goal} Stempel sammeln, dann:`
  const tx = (y, size, t, fill, w = 700) => `<text x="105" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="${fill}">${esc(t)}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" role="img" aria-label="Plakat für ${esc(s.name)}" font-family="-apple-system,Inter,system-ui,sans-serif"><path fill="#fff" d="M0 0h210v297H0z"/><path fill="${s.color}" d="M0 0h210v128H0z"/>${s.banner ? `<svg width="210" height="128" viewBox="0 0 210 128"><image href="${s.banner}" width="210" height="128" preserveAspectRatio="xMidYMid slice"/><path fill="${s.color}" fill-opacity=".45" d="M0 0h210v128H0z"/><path fill="#000" fill-opacity=".25" d="M0 0h210v128H0z"/></svg>` : ''}
  <circle cx="105" cy="33" r="19" fill="#fff"/>${s.logo ? `<clipPath id="plk"><circle cx="105" cy="33" r="18"/></clipPath><image href="${s.logo}" x="87" y="15" width="36" height="36" clip-path="url(#plk)"/>` : `<g transform="translate(91.800 19.800) scale(1.100)">${Stamps.icon(s.symbol === 'logo' ? B[S.kind].symbol : s.symbol, s.color)}</g>`}
  ${tx(72, fit(s.name, 180, 17), s.name, '#fff')}${tx(91, 9, line, '#fff', 500)}${tx(110, fit(s.reward, 184, 15), s.reward, '#fff')}
  <svg x="60" y="142" width="90" height="90" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><path d="${d}" fill="#111114"/></svg>
  ${tx(251, 10.5, 'Kamera öffnen und Code scannen', '#111114')}${tx(264, 7.5, 'Deine Stempelkarte liegt dann im Handy.', '#55555d', 400)}${tx(274, 7.5, 'Keine App nötig. Für iPhone und Android.', '#55555d', 400)}</svg>` }
const SUBS = {
  karte: ['Karte gestalten', () => S.shop.reward, () => { const up = (k, t, sub) => `<div class="upl"><button class="upb" data-a="upl" data-v="${k}" aria-label="${t} hochladen">${S.shop[k] ? `<img src="${S.shop[k]}" alt="">` : `<span class="plus">+</span>`}<b>${t}</b><small>${S.shop[k] ? 'Ändern' : sub}</small></button>${S.shop[k] ? `<button class="link red" data-a="updel" data-v="${k}" aria-label="${t} entfernen">Entfernen</button>` : ''}</div>`
    return `<div class="mini" id="mini">${stampSvg(me())}</div><div class="ups">${up('logo', 'Dein Logo', 'Bild auswählen')}${up('banner', 'Titelbild', 'Foto vom Laden')}</div>
    <h3>Sticker</h3><div class="list"><div class="cols">${[...(S.shop.logo ? ['logo'] : []), ...new Set([...STICK[S.kind], 'stern', 'haken'])].map(n => `<button data-a="symbol" data-v="${n}" aria-label="${STNAME[n]}" title="${STNAME[n]}" aria-pressed="${S.shop.symbol === n}">${sticker(n, '#111114')}</button>`).join('')}</div></div>
    <h3>Farbe</h3><div class="list"><div class="cols">${COLORS.map((c, i) => `<button data-a="color" data-v="${c}" aria-label="Farbe ${i + 1}" aria-pressed="${S.shop.color === c}" style="background:${c}"></button>`).join('')}</div></div>
    <h3>Text</h3><div class="list">${txt('name', 'Name')}${txt('reward', 'Prämie')}${step('goal', 'Stempel', '')}</div>` }],
  zeiten: ['Öffnungszeiten', () => { const n = S.shop.hours.filter(Boolean).length; return n === 1 ? '1 Tag offen' : n + ' Tage offen' }, () => `<div class="list">${WD.map(([d, n]) => { const h = S.shop.hours[d]
    return `<div class="f hrs"><span class="l">${n}</span>${h ? `<span class="r"><select id="h${d}a" data-hr="${d}" data-e="0" aria-label="${n} von">${opt(TIMES, h[0], hm)}</select>–<select id="h${d}z" data-hr="${d}" data-e="1" aria-label="${n} bis">${opt(TIMES, h[1], hm)}</select></span>` : '<span class="r sub">geschlossen</span>'}<button class="sw" role="switch" aria-checked="${!!h}" aria-label="${n} geöffnet" data-a="open1" data-v="${d}"></button></div>` }).join('')}</div><p class="note">Kunden können nur in dieser Zeit buchen. Schon eingetragene Termine bleiben stehen.</p>`],
  urlaub: ['Urlaub und Feiertage', () => { const [a, b] = offState(); return /^Heute/.test(a) ? 'heute geschlossen' : b }, vOff],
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
  neu: ['Neue Kunden', () => 'Plakat und Link', () => `<div class="plakat">${poster()}</div><button class="btn" data-a="print">Plakat drucken</button><p class="note">Für die Kasse oder das Schaufenster, Größe A4. Kunden scannen den Code und holen sich die Karte.</p>
    <h3>Link für Instagram</h3><div class="list"><div class="f"><span class="lnk">${esc(joinUrl())}</span></div></div><button class="btn soft" data-a="joinlink">Link kopieren</button><p class="note">Bei Instagram: Profil bearbeiten, dann „Links“. Derselbe Link geht auch für WhatsApp und deine Internetseite.</p><p class="note">Vorführung: Der Code funktioniert wirklich und öffnet die Karte im Browser. Neue Kunden kommen aber noch nicht in deiner Liste an, dafür fehlt der Server. Nach Änderungen an Name oder Karte gilt ein neuer Code.</p>`]
}
const vLaden = () => S.sub ? `<button class="back" data-a="sub" data-v="">Zurück</button><h2 style="margin-bottom:14px">${SUBS[S.sub][0]}</h2>${SUBS[S.sub][2]()}`
  : `<h2 style="margin-bottom:14px">Laden</h2><div class="tiles shp">${Object.entries(SUBS).filter(([k]) => k !== 'leistungen' || S.shop.booking).map(([k, [t, v]]) => `<button class="t" data-a="sub" data-v="${k}">${tq(k)}<span class="g"><b>${t}</b><small>${esc(v())}</small></span></button>`).join('')}</div>${APP ? `
  ${CHEF ? `<h3>Nur für dich</h3><div class="chips wrap" role="group" aria-label="Branche">${kinds()}</div><button class="btn soft" data-a="share">Zugang für einen Laden kopieren</button><p class="note">Der Laden wählt beim ersten Öffnen seine Branche und sieht danach nur noch diese.</p>` : ''}
  <button class="btn plain" data-a="reset">Beispiel zurücksetzen</button><p class="note">Alle Kunden, Termine und Zahlen sind Beispiele.<br>Stand: __STAND__ Uhr</p>` : ''}`

const hits = () => {
  const q = S.sheet.name.trim().toLowerCase()
  if (!q) return ''
  const l = S.customers.filter(c => c.name.toLowerCase().includes(q) && c.name !== S.sheet.name).slice(0, 3)
  return l.length ? `<div class="list" style="margin-top:8px">${l.map(c => `<button class="row" data-a="pick" data-v="${c.id}"><span class="av">${esc(initials(c.name))}</span><span class="g"><b>${esc(c.name)}</b><small class="${missed(c.id) ? 'late' : ''}">${missed(c.id) ? missT(missed(c.id)) : ago(c)}</small></span></button>`).join('')}</div>` : ''
}
const slotRoom = s => { const f = freeOf(mkDay(s.d, S.shop.hours), s.staff).find(([a, z]) => s.t >= a && s.t < z); return f ? f[1] - s.t : 0 }
const slotOk = s => !!s.name.trim() && S.shop.services[s.service].min <= slotRoom(s)
const dl = x => `<div class="f">${x[0]}<span class="r sub">${esc(x[1])}</span></div>`
const slotSheet = s => {
  const b = s.type === 'booking' ? S.bookings.find(x => x.id === s.id) : s
  const top = `<div class="top"><div><h2>${dayName(b.d)}, ${hm(b.t)} Uhr</h2>${b.staff && S.shop.useStaff ? `<p class="sub">bei ${esc(b.staff)}</p>` : ''}</div><button class="x" data-a="close" aria-label="Schließen">${ic('x')}</button></div>`
  let h
  if (s.type === 'booking') h = `<div class="list">${[[b.pause ? 'Blockiert' : 'Kunde', b.name], b.service && ['Leistung', b.service], ['Dauer', b.len + ' Min'], b.price && ['Preis', euro(b.price)]].filter(Boolean).map(dl).join('')}${!b.pause && missed(b.cid) - (b.miss ? 1 : 0) > 0 ? `<div class="f">Achtung<span class="r late">${missT(missed(b.cid) - (b.miss ? 1 : 0))}</span></div>` : ''}</div>${!b.pause && past(b) ? `<button class="btn ${b.miss ? 'soft' : ''}" data-a="miss">${b.miss ? 'War doch da' : 'Nicht erschienen'}</button>` : ''}<button class="btn del" data-a="bdel">${b.pause ? 'Zeit wieder freigeben' : 'Termin löschen'}</button>`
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
const soonOf = c => S.shop.booking && S.bookings.filter(b => b.cid === c.id && !past(b)).sort((a, b) => a.d.localeCompare(b.d) || a.t - b.t)[0]
const sheet = () => {
  const s = S.sheet; if (!s) return ''
  if (s.type === 'slot' || s.type === 'booking') return slotSheet(s)
  if (s.type === 'hadd') return `<div class="shade" data-a="close" data-self><div class="sheet" role="dialog" aria-modal="true">${addSheet()}</div></div>`
  if (s.type === 'kachel' || s.type === 'logo') return `<div class="shade" data-a="close" data-self><div class="sheet" role="dialog" aria-modal="true">${s.type === 'logo' ? logoSheet() : kachelSheet(s.k)}</div></div>`
  if (s.type === 'off') return `<div class="shade" data-a="close" data-self><div class="sheet" role="dialog" aria-modal="true">${offSheet(s)}</div></div>`
  if (s.type === 'task') return `<div class="shade" data-a="close" data-self><div class="sheet" role="dialog" aria-modal="true">${taskSheet(s)}</div></div>`
  const c = cust(s.id), full = c.stamps >= S.shop.goal
  const head = t => `<div class="top"><h2>${t}</h2><button class="x" data-a="close" aria-label="Schließen">${ic('x')}</button></div>`
  let h
  if (s.type === 'abo') h = `<div class="ok"><span class="c ${s.no ? 'no' : ''}">${ic(s.no ? 'x' : 'ok')}</span><h2>${s.no ? 'Heute schon benutzt' : 'Abo ist gültig'}</h2><p class="sub">${esc(c.name)}, ${s.no ? 'das Abo gilt einmal am Tag' : `${units(c.abo.used)} in diesem Monat`}</p></div><div class="mini">${cardV(c)}</div><button class="btn" data-a="close">Fertig</button>${s.no ? '' : '<button class="btn plain" data-a="undo">Zurücknehmen</button>'}`
  else if (s.type === 'done') h = `<div class="ok"><span class="c">${ic('ok')}</span><h2>${s.redeemed ? 'Prämie eingelöst' : 'Stempel für ' + esc(c.name.split(' ')[0])}</h2><p class="sub">${s.redeemed ? esc(S.shop.reward) : full ? 'Karte ist voll: ' + esc(S.shop.reward) : `Noch ${S.shop.goal - c.stamps} bis zur Prämie`}${s.by ? `<br>Geworben von ${esc(cust(s.by).name)}: beide haben 1 Stempel extra` : ''}</p></div>${mini(c)}
    ${full ? '<button class="btn" data-a="redeem">Prämie jetzt einlösen</button>' : ''}<button class="btn ${full ? 'plain' : ''}" data-a="close">Fertig</button>${s.redeemed ? '' : '<button class="btn plain" data-a="undo">Stempel zurücknehmen</button>'}`
  else h = head(esc(c.name)) + `<div class="seg"><button data-a="cv" data-v="" aria-pressed="${!s.v}">Überblick</button><button data-a="cv" data-v="log" aria-pressed="${s.v === 'log'}">Verlauf</button></div>` + (s.v === 'log' ? verlauf(c, s.all) : `<div style="margin-top:12px">${mini(c)}</div><div class="list" style="margin-top:12px">${favorite(c) ? dl(favorite(c)) : ''}${soonOf(c) ? dl(['Nächster Termin', `${mkDay(soonOf(c).d, S.shop.hours).short}, ${hm(soonOf(c).t)} Uhr`]) : ''}${missed(c.id) ? `<div class="f">Termin verpasst<span class="r late">${missT(missed(c.id))}</span></div>` : ''}<div class="f">Letzter Besuch<span class="r sub">${ago(c)}</span></div><div class="f">Kommt etwa alle<span class="r sub">${c.cycle} Tage</span></div><div class="f">Prämien bisher<span class="r sub">${c.rewards}</span></div>${c.bday ? `<div class="f">Geburtstag<span class="r sub">${bdayText(c.bday)}</span></div>` : ''}${c.ref && cust(c.ref) ? `<div class="f">Geworben von<span class="r sub">${esc(cust(c.ref).name)}</span></div>` : ''}<div class="f">Nachrichten<span class="r sub">${c.consent ? 'erlaubt' : 'nicht erlaubt'}</span></div></div>`) + `
    ${aboOk(c) ? `<button class="btn" data-a="stamp">${esc(S.shop.unit)} eintragen</button>` : full ? '<button class="btn" data-a="redeem">Prämie einlösen</button>' : '<button class="btn" data-a="stamp">Stempel geben</button>'}<button class="btn soft" data-a="write" ${c.consent ? '' : 'disabled'}>Nachricht schreiben</button>`
  return `<div class="shade" data-a="close" data-self><div class="sheet" role="dialog" aria-modal="true">${h}</div></div>`
}
// Leiste unten: schwebend, nur Symbole. Der Name steht für Vorlesehilfen in aria-label.
const TABI = {
  heute: '<path d="M4 10.600a2 2 0 0 1 .7-1.500l5.900-5.200a2.100 2.100 0 0 1 2.800 0l5.900 5.200a2 2 0 0 1 .7 1.500v8a1.900 1.900 0 0 1-1.900 1.900H15V16a3 3 0 0 0-6 0v4.500H5.900A1.900 1.900 0 0 1 4 18.600z"/>',
  kunden: '<circle cx="9.200" cy="8" r="3.700"/><path d="M2.800 19.800c0-3.500 2.800-5.900 6.400-5.900s6.400 2.400 6.400 5.900M16.200 4.700a3.500 3.500 0 0 1 0 6.600M18.300 14.500c1.900.8 3 2.700 3 5.300"/>',
  scan: '<path d="M3.500 8.500V7A3.500 3.500 0 0 1 7 3.500h1.500M15.500 3.500H17A3.500 3.500 0 0 1 20.500 7v1.500M20.500 15.500V17a3.500 3.500 0 0 1-3.500 3.500h-1.500M8.500 20.500H7A3.500 3.500 0 0 1 3.500 17v-1.500M7.500 12h9"/>',
  nachricht: '<path d="M4.700 4.200h14.600a1.700 1.700 0 0 1 1.500 2.600l-7 12.600a1.700 1.700 0 0 1-3.100-.4l-1.900-7.200-5.200-4.700a1.700 1.700 0 0 1 1.100-2.900zM8.900 11.700l6-3.600"/>',
  laden: '<path d="M4.500 11.300V18A2.300 2.300 0 0 0 6.800 20.300h10.400A2.300 2.300 0 0 0 19.500 18v-6.700M3.200 9.300l1.500-4a2.200 2.200 0 0 1 2-1.400h10.600a2.200 2.200 0 0 1 2 1.400l1.500 4a2.900 2.900 0 0 1-5.800.3 2.950 2.950 0 0 1-6 0 2.900 2.900 0 0 1-5.800-.3zM10 16.300h4"/>'
}
const TABS = [['heute', 'Heute'], ['kunden', 'Kunden'], ['scan', 'Scannen'], ['nachricht', 'Nachricht'], ['laden', 'Laden']]
const VIEWS = { start: vStartseite, check: vCheck, vorbei: vVorbei, erfolg: vErfolg, heute: vHeute, kunden: vKunden, scan: vScan, nachricht: vNachricht, laden: vLaden }
let lastTab, lastDay, lastOver = 0
const where = () => S.tab + S.sub + (S.tab === 'nachricht' ? S.msgTab : '')
function shop() {
  lastOver = overN()
  const v = $('#shop .view'), top = v && lastTab === where() ? v.scrollTop : 0, cs = [...document.querySelectorAll('#shop .chips')].map(x => x.scrollLeft)
  $('#shop').innerHTML = (APP ? `<div class="abar">${CHEF && !ALLE ? '<button class="zl" data-a="mhome">Meine Läden</button>' : `<b class="tn">${TN}</b>`}<button data-a="side" data-v="kunde">Kundenhandy${S.unseen ? '<i></i>' : ''}</button></div>${TEST ? `<p class="prb">Test: ${probeRest() > 1 ? `noch ${probeRest()} Tage` : 'letzter Tag'}, dann ist alles weg</p>` : ANM ? `<p class="prb">Noch ${TAGE} Tage kostenlos testen</p>` : ''}` : status) + `<div class="view">${VIEWS[S.tab]()}</div><nav class="tabs">${TABS.map(([k, l]) => `<button data-a="tab" data-v="${k}" aria-label="${l}${k === 'heute' && lastOver ? `, ${lastOver} überfällig` : ''}" title="${l}" ${S.tab === k || (k === 'heute' && VIEWS[S.tab] && !TABI[S.tab]) ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${TABI[k]}</svg>${k === 'heute' && lastOver ? '<i class="pkt"></i>' : ''}</button>`).join('')}</nav>${sheet()}`
  $('#shop .view').scrollTop = top
  if (lastTab === where()) document.querySelectorAll('#shop .chips').forEach((x, i) => { x.scrollLeft = cs[i] ?? 0 })
  document.querySelectorAll('#shop .eb.l .ei').forEach(e => e.classList.toggle('lang', e.scrollHeight > e.clientHeight + 4))
  const g = $('#shop .edit'); if (g && vorher) gleiten(g, vorher); vorher = null
  lastTab = where(); lastDay = dayKey(now()); clock()
}

/* ---------- Kundenhandy ---------- */
const GIFT = '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#ff5a4e" d="M10 30h44v24a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z"/><path fill="#ffd35c" d="M27 30h10v28H27z"/><g class="lid"><path fill="none" stroke="#ffd35c" stroke-width="5" stroke-linejoin="round" d="M32 18C26 4 12 6 16 14c2 4 10 4 16 4zM32 18c6-14 20-12 16-4-2 4-10 4-16 4z"/><rect x="6" y="18" width="52" height="13" rx="3" fill="#ff766b"/><path fill="#ffe08a" d="M27 18h10v13H27z"/></g></svg>'
let pop = 0
const confetti = () => `<span class="conf" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => `<i style="--x:${Math.round(Math.cos(i * 2.4) * (60 + i * 5))}px;--y:${Math.round(Math.sin(i * 2.4) * (40 + i * 3) - 30)}px;--r:${i * 83}deg;background:${['#1246e6', '#ff5a4e', '#2fb457', '#fff', '#a34be0'][i % 5]}"></i>`).join('')}</span>`
// w: so steht die Karte im Wallet. Dort gibt es weder Geschenk zum Antippen noch Animation.
const passV = (c, w) => { const f = full(c), won = f && (w || c.opened), knall = pop && !w, a = aboOk(c), o = offerFor(c), next = S.shop.booking && mine()[0], one = (l, v) => `<div><span class="lab">${l}</span>${v}</div>`
  const strip = a ? `<div class="strip">${cardV(c)}</div>` : won ? `<div class="strip won">${knall ? GIFT + confetti() : ''}<div><b>${esc(S.shop.reward)}</b><span>${L('Zeig den Code an der Kasse')}</span></div></div>`
    : f ? `<button class="strip gift" data-a="gift" aria-label="${L('Geschenk öffnen')}">${GIFT}<span>${L('Antippen zum Öffnen')}</span></button>` : stampSvg(c).replace('<svg ', '<svg class="strip" ')
  return `<div class="pass ${won ? 'gold' : ''} ${won && knall ? 'pop' : ''}"><div class="h">${symb(won ? '#4a3200' : '#fff')}<span class="g">${esc(S.shop.name)}</span><span style="text-align:right">${a ? `<span class="lab">${L('Abo')}</span>${L('Aktiv')}` : `<span class="lab">${L('Stempel')}</span>${c.stamps}/${S.shop.goal}`}</span></div>
  ${strip}${o ? `<div class="offer"><span class="lab">${L('Angebot bis {0}', till(o.until))}</span>${esc(o.text)}</div>` : ''}<div class="foot"><div>${one(L('Karte von'), esc(c.name))}${a ? one(L('Stempel'), L('{0} gesammelt', c.stamps)) : f ? '' : one(L('Deine Prämie'), esc(S.shop.reward))}${next ? one(L('Nächster Termin'), `${mkDay(next.d, S.shop.hours).short}, ${uhr(next.t)}`) : w && S.shop.booking && S.os === 'iphone' ? one(L('Termin buchen'), L('oben auf ••• tippen')) : ''}</div><span class="qr">${QR}</span></div></div>` }
// Karte im Wallet. Auf dem iPhone stehen Links nur in den Details, bei Google direkt unter der Karte.
const linksV = () => { const ab = S.shop.abo, one = (v, t) => `<button data-a="phone" data-v="${v}">${t}</button>`
  return `${S.shop.booking ? one('book', L('Termin buchen')) : ''}${one('visits', L('Meine Besuche'))}${ab.on || aboOk(me()) ? one('abo', esc(ab.name)) : ''}${S.shop.invite ? one('invite', L('Freund einladen')) : ''}` }
const cardW = () => { const ios = S.os === 'iphone'
  return `<div class="wlt"><div class="wtop"><button data-a="phone" data-v="lock">${L('Fertig')}</button>${ios ? `<button class="dots" data-a="phone" data-v="info" aria-label="${L('Details der Karte')}"><i></i><i></i><i></i></button>` : ''}</div>${passV(me(), 1)}${ios ? '' : `<div class="lks">${linksV()}</div>`}</div>` }
const infoV = () => { const c = me()
  return `<div class="wlt"><div class="wtop"><b>${L('Details')}</b><button data-a="phone" data-v="card">${L('Fertig')}</button></div><div class="lks">${linksV()}</div><div class="lks inf">${[['Deine Prämie', S.shop.reward], ['Karte von', c.name]].map(([l, v]) => `<div><small>${L(l)}</small>${esc(v)}</div>`).join('')}</div></div>` }
// Leiste über den Seiten im Browser: So sieht man, dass man das Wallet verlassen hat.
const webV = () => JOIN || S.phone === 'join' ? '' : `<div class="web"><button data-a="phone" data-v="card" aria-label="${L('Zurück zum Wallet')}">${li('<path d="M14.5 6l-6 6 6 6"/>')}Wallet</button><span>${S.os === 'iphone' ? 'Safari' : 'Chrome'}</span></div>`
// Seite vom Kunden: oben, was noch fehlt, dann die Karte, darunter alles, was er tun kann
const walletV = () => { const c = me(), n = S.shop.goal - c.stamps, free = /gratis|kostenlos|umsonst/i.test(S.shop.reward), ab = S.shop.abo
  const kachel = (v, icon, t, sub, cls = '') => `<button class="t ${cls}" data-a="phone" data-v="${v}">${tq(icon)}<span class="g"><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`
  const [t, sub] = aboOk(c) ? [esc(ab.name), L('{0} in diesem Monat', units(c.abo.used))] : full(c) ? c.opened ? [L('Geschafft!'), L('Deine Prämie wartet im Laden auf dich.')] : [L('Deine Karte ist voll'), L('Da ist ein Geschenk für dich.')] : [L(free ? 'Noch {0} bis gratis' : 'Noch {0} bis zur Prämie', n), L(c.stamps === 1 ? '1 Stempel hast du schon.' : c.stamps ? '{0} Stempel hast du schon.' : 'Beim ersten Besuch geht es los.', c.stamps)]
  const ap = S.shop.booking && mine()[0], zu = offs().find(o => !o.who && o.from <= addDays(dayKey(now()), 14))
  // Der Termin steht groß oben und zusätzlich auf der Karte. Ein Tipp darauf ändert ihn.
  return `<div class="wal"><h2>${t}</h2><p class="sub">${sub}</p>${ap ? `<button class="apt" data-a="phone" data-v="book">${tq('termine')}<span class="g"><small>${L('Dein nächster Termin')}</small><b>${dayName(ap.d)}, ${uhr(ap.t)}</b><small>${ap.staff && S.shop.useStaff ? L('{0} bei {1}', esc(ap.service), esc(ap.staff)) : esc(ap.service)}</small></span><span class="chg">${L('Ändern')}</span></button>` : ''}${zu ? zuB(zu) : ''}
  ${passV(c)}<div class="tiles go">${S.shop.booking ? kachel('book', 'termine', L('Termin buchen'), '', 'blau') : ''}${kachel('visits', 'da', L('Meine Besuche'), '')}${ab.on || aboOk(c) ? kachel('abo', 'abo', esc(ab.name), aboOk(c) ? L(c.abo.stop ? 'Endet am {0}' : 'Läuft bis {0}', dateS(c.abo.until)) : L('{0} im Monat', euro(ab.price))) : ''}${S.shop.invite ? kachel('invite', 'freunde', L('Freund einladen'), L('1 Stempel extra für euch beide')) : ''}</div>
  ${langV()}</div>` }
const langV = () => `<div class="seg lng" role="group" aria-label="${L('Sprache')}">${Object.entries(LANGS).map(([k, n]) => `<button data-a="lang" data-v="${k}" lang="${k}" aria-pressed="${UL === k}">${n}</button>`).join('')}</div>`
const visitsV = () => { const c = me(), l = timeline(c), next = S.shop.booking ? mine() : []
  return `<div class="bk">${backB()}<h2>${L('Meine Besuche')}</h2><p class="sub">${esc(S.shop.name)}</p><div class="tiles"><div class="t">${tq('da')}<b>${l.filter(x => x.was).length}</b><small>${L('Besuche insgesamt')}</small></div><div class="t">${tq('gift')}<b>${c.rewards}</b><small>${L('Prämien bekommen')}</small></div></div>
  ${next.length ? `<h3>${L('Nächster Termin')}</h3><div class="list">${next.map(x => `<button class="row" data-a="phone" data-v="book"><span class="g"><b>${dayName(x.d)}, ${uhr(x.t)}</b><small>${x.staff && S.shop.useStaff ? L('{0} bei {1}', esc(x.service), esc(x.staff)) : esc(x.service)}</small></span><span class="sub">${ic('vor')}</span></button>`).join('')}</div>` : ''}
  <h3>${L('Bisher')}</h3>${l.length ? `<div class="list">${l.map(x => `<div class="row"><span class="g"><b>${x.sv ? x.st && S.shop.useStaff ? L('{0} bei {1}', esc(x.sv), esc(x.st)) : esc(x.sv) : L('Besuch im Laden')}</b>${x.miss || x.gift ? `<small>${L(x.miss ? 'Termin verpasst' : 'Prämie bekommen')}</small>` : ''}</span><span class="sub">${dShort(x.d)}</span></div>`).join('')}</div>` : `<p class="note">${L('Noch kein Besuch.')}</p>`}</div>` }
const backB = () => `<button class="back" data-a="phone" data-v="wallet">${L('Zurück')}</button>`
const aboV = () => { const c = me(), a = S.shop.abo
  if (aboOk(c)) return `<div class="bk">${backB()}<h2>${esc(a.name)}</h2><p class="sub">${esc(S.shop.name)}</p><div class="mini" style="margin:14px 0">${cardV(c)}</div><div class="list"><div class="f">${L('Preis')}<span class="r sub">${L('{0} im Monat', euro(c.abo.price))}</span></div><div class="f">${L(c.abo.stop ? 'Endet am' : 'Verlängert sich am')}<span class="r sub">${dateS(c.abo.stop ? c.abo.until : addDays(c.abo.until, 1))}</span></div></div><button class="btn ${c.abo.stop ? '' : 'del'}" data-a="abostop">${L(c.abo.stop ? 'Doch behalten' : 'Abo kündigen')}</button></div>`
  return `<div class="bk">${backB()}<h2>${esc(a.name)}</h2><p class="sub">${esc(S.shop.name)}</p><div class="mini price"><b>${euro(a.price)}</b><span>${L('im Monat')}</span></div><div class="list">${[a.text, L('Gilt einmal am Tag'), L('Jederzeit zum Monatsende kündbar'), L('Deine Stempel bleiben erhalten')].map(x => `<div class="f chk">${ic('ok')}<span>${esc(x)}</span></div>`).join('')}</div><button class="btn" data-a="abobuy" style="background:#111114">${L('Zahlungspflichtig abschließen')}</button><p class="note">${L('In der Demo wird nichts abgebucht.')}</p></div>`
}
const bookV = () => {
  const b = S.bk
  if (b.done) return `<div class="bk"><div class="ok" style="padding-top:90px"><span class="c">${ic('ok')}</span><h2>${b.title}</h2><p class="sub">${esc(b.done)}</p></div><button class="btn" data-a="phone" data-v="${JOIN ? 'wallet' : 'card'}">${L('Zur Karte')}</button></div>`
  const days = openDays(), day = days[b.day] ?? days[0], staffed = crew()[0] !== '', opts = staffed ? [L('Egal wer'), ...crew()] : [], sv = S.shop.services[b.service], old = S.bookings.find(x => x.id === b.move)
  const list = day ? starts(day, staffed && b.staff > 0 ? [opts[b.staff]] : crew(), sv.min, b.move) : []
  if (!list.includes(b.t)) b.t = null
  return `<div class="bk">${backB()}<h2>${L(old ? 'Termin verschieben' : 'Termin buchen')}</h2><p class="sub">${old ? L('Bisher: {0}, {1}', dayName(old.d), uhr(old.t)) : esc(S.shop.name)}</p>
  ${!old && mine().length ? `<h3>${L('Deine Termine')}</h3>${mine().map(x => `<div class="list" style="margin-bottom:8px"><div class="row"><span class="g"><b>${dayName(x.d)}, ${uhr(x.t)}</b><small>${x.staff && S.shop.useStaff ? L('{0} bei {1}', esc(x.service), esc(x.staff)) : esc(x.service)}</small></span></div><div class="duo"><button data-a="move" data-v="${x.id}">${L('Verschieben')}</button><button class="red" data-a="cancel" data-v="${x.id}">${L('Absagen')}</button></div></div>`).join('')}` : ''}
  <h3>${L('Was brauchst du?')}</h3><div class="list">${S.shop.services.map((x, i) => `<button class="row pick" data-a="bk" data-k="service" data-v="${i}" aria-pressed="${b.service === i}"><span class="g"><b>${esc(x.name)}</b><small>${L('{0} Min', x.min)}</small></span>${x.price ? `<span class="num">${euro(x.price)}</span>` : ''}<i></i></button>`).join('')}</div>
  ${staffed ? `<h3>${L('Bei wem?')}</h3><div class="chips">${opts.map((x, i) => `<button data-a="bk" data-k="staff" data-v="${i}" aria-pressed="${b.staff === i}">${esc(x)}</button>`).join('')}</div>` : ''}
  <h3>${L('Wann?')}</h3>${offs().filter(o => !o.who && (!day || o.from <= days[days.length - 1].key)).map(zuB).join('')}${day ? `<div class="chips">${days.map((d, i) => `<button data-a="bk" data-k="day" data-v="${i}" aria-pressed="${d === day}">${d.short}</button>`).join('')}</div>
  ${list.length ? `<div class="times" style="margin-top:10px">${list.map(t => `<button data-a="bk" data-k="t" data-v="${t}" aria-pressed="${b.t === t}">${hm(t)}</button>`).join('')}</div>` : `<p class="note">${L('An diesem Tag ist dafür nichts mehr frei.')}</p>`}` : `<p class="note">${L('Gerade ist kein Termin möglich.')}</p>`}
  <button class="btn" data-a="book" ${b.t === null ? 'disabled' : ''}>${b.t === null ? L('Uhrzeit wählen') : L(old ? '{0}, {1} nehmen' : '{0}, {1} buchen', day.name, uhr(b.t))}</button></div>`
}
const FRIENDS = ['Mara Vogt', 'Deniz Kurt', 'Paul Richter', 'Sofia Marino', 'Nils Berger', 'Aylin Kaya']
const inviteV = () => { const l = S.customers.filter(c => c.ref === S.me)
  return `<div class="bk">${backB()}<h2>${L('Freund einladen')}</h2><p class="sub">${L('Ihr bekommt beide 1 Stempel extra, sobald dein Freund das erste Mal da war.')}</p>
  <div class="iqr">${joinQR()}</div><p class="note">${L('Dein Freund scannt den Code und hat die Karte.')}</p>${JOIN ? '' : `<button class="btn" data-a="friend" style="background:#111114">${L('Freund meldet sich an')}</button><p class="note">${L('In der Demo spielt dieser Knopf deinen Freund nach.')}</p>`}
  ${l.length ? `<h3>${L('Deine Freunde')}</h3><div class="list">${l.map(c => `<div class="row"><span class="av">${esc(initials(c.name))}</span><span class="g"><b>${esc(c.name)}</b><small>${L(c.refDone ? 'War da: 1 Stempel extra für euch beide' : 'Hat die Karte, war noch nicht da')}</small></span></div>`).join('')}</div>` : ''}</div>` }
const joinV = () => `<div class="bk">${JOIN ? '' : `<button class="back" data-a="phone" data-v="lock">${L('Abbrechen')}</button>`}${langV()}<h2>${L('Hol dir deine Stempelkarte')}</h2><p class="sub">${esc(L('{0}: {1} Stempel, dann {2}.', S.shop.name, S.shop.goal, S.shop.reward))}</p>
  <div class="mini" style="margin:14px 0">${stampSvg({ stamps: 0 })}</div><input class="in" id="jn" maxlength="40" placeholder="${L('Dein Name')}" aria-label="${L('Dein Name')}" autocomplete="off" value="${esc(S.join.name)}">
  <div class="list" style="margin-top:10px"><div class="f"><span class="l">${L('Geburtstag')}<small class="sub" style="display:block">${L('freiwillig, ohne Jahr')}</small></span><span class="r"><select id="jd" aria-label="${L('Tag')}"><option value="">${L('Tag')}</option>${opt(Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0')), S.join.d, x => +x + (UL === 'de' ? '.' : ''))}</select><select id="jm" aria-label="${L('Monat')}"><option value="">${L('Monat')}</option>${opt(Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')), S.join.m, x => new Date(2024, x - 1, 1).toLocaleDateString(LOC[UL], { month: 'short' }))}</select></span></div></div>
  <label class="ck"><input type="checkbox" id="jc" ${S.join.ok ? 'checked' : ''}><span>${esc(L('{0} darf mir Angebote und Erinnerungen über die Karte schicken. Das kann ich jederzeit abstellen.', S.shop.name))}</span></label>
  <button class="btn" id="jb" data-a="join" ${S.join.name.trim() ? '' : 'disabled'} style="background:${S.join.name.trim() ? '#111114' : ''}">${L(S.os === 'iphone' ? 'Zu Apple Wallet hinzufügen' : 'Zu Google Wallet hinzufügen')}</button>${JOIN ? `<p class="note">${L('Vorführung: Die Karte öffnet sich hier im Browser, noch nicht im echten Wallet.')}</p>` : ''}</div>`
let lastPhone
function kunde() {
  const c = me(), el = $('#kunde'), sy = lastPhone === S.phone ? el.querySelector('.bk,.wal,.wlt')?.scrollTop ?? 0 : 0, cl = [...el.querySelectorAll('.chips')].map(x => x.scrollLeft)
  el.className = 'phone ' + S.os
  el.style.setProperty('--card', S.shop.color); el.style.setProperty('--shop', S.shop.color); $('#shop').style.setProperty('--card', S.shop.color)
  if ((S.phone === 'book' && !S.shop.booking) || (S.phone === 'abo' && !S.shop.abo.on && !aboOk(c)) || (S.phone === 'invite' && !S.shop.invite)) S.phone = 'wallet'
  if (S.phone === 'info' && S.os !== 'iphone') S.phone = 'card'
  const lang = el.lang = klang()
  speak(() => {
    if (S.phone === 'lock') el.innerHTML = `<div class="lock">${APP ? '' : status}<div class="clock"><p>${today().toLocaleDateString(LOC[UL], { weekday: 'long', day: 'numeric', month: 'long' })}</p><b data-clock></b></div>
    <div class="stack" aria-live="polite">${S.nts.slice(-4).map((n, i, a) => `<button class="nt ${fresh && i === a.length - 1 ? 'new' : ''}" ${n.rev ? `data-a="review" data-v="${S.nts.indexOf(n)}"` : 'data-a="phone" data-v="card"'}><span class="ic">${symb()}</span><span><b>${esc(S.shop.name)}<i>${esc(L(n.when))}</i></b>${esc(n.text)}</span></button>`).join('')}</div><div class="home"></div></div>`
    else el.innerHTML = (APP ? '' : status) + (S.phone === 'card' ? cardW() : S.phone === 'info' ? infoV() : webV() + (S.phone === 'wallet' ? walletV() : S.phone === 'book' ? bookV() : S.phone === 'abo' ? aboV() : S.phone === 'invite' ? inviteV() : S.phone === 'visits' ? visitsV() : joinV())) + '<div class="home" style="margin-top:8px"></div>'
  }, lang)
  const n = el.querySelector('.bk,.wal,.wlt'); if (n) n.scrollTop = sy
  el.querySelectorAll('.chips').forEach((x, i) => { x.scrollLeft = cl[i] ?? 0 })
  // Neben dem Handy steht nur, was etwas nachspielt. Alles für den Kunden ist auf dem Handy selbst.
  $('#acts').innerHTML = JOIN ? '' : `<small class="vfs">Nur zum Vorführen</small>${APP ? '<button class="on" data-a="side" data-v="shop">Zurück zur App</button>' : ''}<button data-a="phone" data-v="${S.phone === 'lock' ? 'card' : 'lock'}">${S.phone === 'lock' ? 'Karte öffnen' : 'Sperrbildschirm'}</button>${/^(lock|card|info)$/.test(S.phone) ? '<button data-a="phone" data-v="wallet">Code scannen</button>' : ''}${aboOk(c) ? '' : '<button data-a="fillup">Volle Karte zeigen</button>'}<button data-a="next">Nächster Tag</button><button data-a="near">Am Laden vorbeigehen</button><button data-a="phone" data-v="join">Neuer Kunde</button><button data-a="os">${S.os === 'iphone' ? 'Android zeigen' : 'iPhone zeigen'}</button>`
  lastPhone = S.phone; pop = 0; fresh = 0; clock()
}
const clock = () => document.querySelectorAll('[data-clock]').forEach(e => { e.textContent = today().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) })
const sideOnly = () => !!JOIN || matchMedia(APP ? '(max-width:899px)' : '(max-width:699px)').matches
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
const given = (() => { try { return decodeURIComponent((/^#(?:laden|test)=([^#]*)/.exec(location.hash) || [])[1] || '').trim().slice(0, 30) } catch { return '' } })()
const accessUrl = name => location.href.split('#')[0] + (name ? '#laden=' + encodeURIComponent(name).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16)) : '')
/* ---------- Übersicht für den Betreiber (#chef). Beispieldaten, nur in diesem Browser. */
const MKEY = 'stammkarte-meine-1'
const mSeed = () => ({ list: [
  { id: 'm1', kind: 'barber', name: B.barber.name, mail: 'kante@beispiel.de', price: 19, state: 'aktiv', n: 212, st: 318, seen: 'heute' },
  { id: 'm2', kind: 'wasch', name: B.wasch.name, mail: 'blinkwerk@beispiel.de', price: 29, state: 'aktiv', n: 340, st: 405, seen: 'heute' },
  { id: 'm3', kind: 'imbiss', name: B.imbiss.name, mail: 'grillecke@beispiel.de', price: 29, state: 'aktiv', n: 96, st: 187, seen: 'gestern' },
  { id: 'm4', kind: 'cafe', name: B.cafe.name, mail: 'morgenrot@beispiel.de', price: 29, state: 'test', days: 5, n: 31, st: 58, seen: 'heute' },
  { id: 'm5', kind: 'kosmetik', name: B.kosmetik.name, mail: 'samt@beispiel.de', price: 29, state: 'offen', n: 128, st: 74, seen: 'heute' }
] })
let M = null, mv = { open: CHEF && !ALLE, page: 'list', id: '' }
const mNew = () => ({ name: '', mail: '', price: '29', days: '7' })
let mf = mNew()
const mLoad = () => { try { const m = JSON.parse(localStorage.getItem(MKEY)); if (Array.isArray(m?.list)) { const neu = mSeed().list; m.list.forEach(x => { const y = neu.find(y => y.id === x.id); if (y && x.price === 49) x.price = y.price; mRest(x) }); return m } } catch {} return mSeed() }
// Selbst angemeldete Läden: Testtage zählen herunter, danach ist der Zugang gesperrt
const mRest = x => { if (x.at && x.state === 'test') { x.days = Math.min(TAGE, Math.ceil((x.at + TAGE * DAY - Date.now()) / DAY)); if (x.days < 1) { x.days = 0; x.before = 'offen'; x.state = 'zu' } } }
const mSave = () => { try { localStorage.setItem(MKEY, JSON.stringify(M)) } catch {} }
const mShop = () => M.list.find(x => x.id === mv.id)
const mPrice = v => { const n = Number(String(v).trim().replace(',', '.')); return String(v).trim() && n >= 0 && n < 10000 ? Math.round(n * 100) / 100 : null }
const mOk = () => !!mf.name.trim() && /^\S+@\S+\.\S+$/.test(mf.mail.trim()) && mPrice(mf.price) !== null
const MS = { aktiv: 'Aktiv', test: 'Testet', offen: 'Offen', zu: 'Gesperrt' }
const mTile = x => `<span class="ti" style="background:${x.kind ? B[x.kind].color : '#8a8a93'}">${x.kind ? `<svg viewBox="0 0 24 24">${Stamps.icon(B[x.kind].symbol, '#fff')}</svg>` : '<b>?</b>'}</span>`
const mInfo = x => x.state === 'offen' ? 'Zahlung ist offen' : x.state === 'zu' ? 'Kommt nicht mehr rein' : x.state === 'test' ? (x.kind ? '' : 'Eingeladen, ') + (x.kind ? 'Noch ' : 'noch ') + (x.days === 1 ? '1 Tag' : x.days + ' Tage') : x.n + ' Kunden'
const mPages = {
  list: () => { const paid = M.list.filter(x => x.state === 'aktiv'), due = M.list.filter(x => x.state === 'offen').length
    return `<p class="tn">${TN}</p><h2>Meine Läden</h2><div class="m3"><div><b>${M.list.length}</b><span>${M.list.length === 1 ? 'Laden' : 'Läden'}</span></div><div><b>${euro(paid.reduce((a, x) => a + x.price, 0))}</b><span>im Monat</span></div><div><b class="${due ? 'late' : ''}">${due}</b><span>nicht bezahlt</span></div></div>
    ${M.list.some(x => x.neu) ? `<p class="mneu">${(n => n === 1 ? '1 neue Anmeldung' : n + ' neue Anmeldungen')(M.list.filter(x => x.neu).length)}</p>` : ''}
    <div class="list">${M.list.map(x => `<button class="row" data-a="mopen" data-v="${x.id}">${mTile(x)}<span class="g"><b>${esc(x.name)}</b><small>${mInfo(x)}</small></span><span class="pl ${x.neu ? 'neu1' : x.state}">${x.neu ? 'Neu' : MS[x.state]}</span></button>`).join('')}</div>
    <button class="btn" data-a="mpage" data-v="new">Neuen Laden anlegen</button><button class="btn soft" data-a="mform">Anmeldung ansehen</button><button class="btn plain" data-a="mreset">Beispiel zurücksetzen</button>
    <p class="note">Vorführung: Alle Läden und Zahlen sind Beispiele.<br>Stand: __STAND__ Uhr</p>` },
  new: () => `<button class="back" data-a="mhome">Zurück</button><h2>Neuer Laden</h2><div class="list" style="margin-top:14px">
    <div class="f"><label for="mf-name">Name</label><input type="text" id="mf-name" data-mf="name" maxlength="30" placeholder="Name vom Laden" autocomplete="off" value="${esc(mf.name)}"></div>
    <div class="f"><label for="mf-mail">E-Mail</label><input type="email" id="mf-mail" data-mf="mail" maxlength="60" placeholder="name@laden.de" autocomplete="off" value="${esc(mf.mail)}"></div>
    <div class="f"><label for="mf-price">Preis im Monat in €</label><input type="text" inputmode="decimal" id="mf-price" data-mf="price" maxlength="7" value="${esc(mf.price)}"></div>
    <div class="f"><label for="mf-days">Kostenlos testen</label><span class="r"><select id="mf-days" data-mf="days">${opt(['0', '7', '14', '30'], mf.days, x => x === '0' ? 'nein' : x + ' Tage')}</select></span></div></div>
    <p class="note">Der Name steht beim Laden schon drin. Die Branche wählt er selbst, wenn er das erste Mal reingeht.</p><button class="btn" id="mgo" data-a="madd" ${mOk() ? '' : 'disabled'}>Laden anlegen</button>`,
  shop: () => { const x = mShop(), f = (a, b) => `<div class="f">${a}<span class="r sub">${b}</span></div>`
    return `<button class="back" data-a="mhome">Zurück</button><div class="mh">${mTile(x)}<h2>${esc(x.name)}</h2></div><span class="pl ${x.state}">${MS[x.state]}</span>
    <div class="list" style="margin-top:14px">${f('Branche', x.kind ? B[x.kind].label : 'wählt er noch')}${x.who ? f('Name', esc(x.who)) : ''}<div class="f">E-Mail<span class="r sub">${x.who ? `<a href="mailto:${esc(x.mail)}">${esc(x.mail)}</a>` : esc(x.mail)}</span></div>${x.tel ? `<div class="f">Telefon<span class="r"><a href="tel:${esc(x.tel.replace(/[^\d+]/g, ''))}">${esc(x.tel)}</a></span></div>` : ''}${x.city ? f('Stadt', esc(x.city)) : ''}${x.emp ? f('Mitarbeiter', esc(x.emp)) : ''}${x.via ? f('Gefunden über', esc(x.via)) : ''}${f('Kunden mit Karte', x.n)}${f('Stempel diesen Monat', x.st)}${f('Zuletzt angemeldet', x.seen)}
    <div class="f"><label for="m-price">Preis im Monat in €</label><input type="text" inputmode="decimal" id="m-price" data-mp maxlength="7" value="${(x.price % 1 ? x.price.toFixed(2) : String(x.price)).replace('.', ',')}"></div>
    ${x.state === 'offen' ? `<div class="f">Dieser Monat<span class="r late">${euro(x.price)} offen</span></div>` : ''}${x.state === 'test' ? f('Kostenlos', x.days === 1 ? 'noch 1 Tag' : `noch ${x.days} Tage`) : ''}</div>
    ${x.state === 'offen' ? `<button class="btn" data-a="mremind" ${x.reminded ? 'disabled' : ''}>${x.reminded ? 'Heute schon erinnert' : 'An Zahlung erinnern'}</button><button class="btn soft" data-a="mpaid">Als bezahlt eintragen</button>` : ''}
    ${x.kind ? `<button class="btn ${x.state === 'offen' ? 'soft' : ''}" data-a="mview">Laden ansehen</button>` : ''}${x.state === 'zu' ? '' : `<button class="btn ${x.kind ? 'soft' : ''}" data-a="share">Zugang verschicken</button>`}
    ${x.state === 'zu' ? '<button class="btn soft" data-a="mlock">Zugang wieder freigeben</button>' : '<button class="btn del" data-a="mlock">Zugang sperren</button>'}
    <p class="note">In der Vorführung sind Zahlung, Erinnerung und Sperre nur nachgespielt.</p>` }
}
// Logo: das t, das zurückkommt. Vorlagen liegen in logo/
const TN = `<svg viewBox="13 13 75 72" aria-hidden="true"><g fill="none" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"><path d="M34.5 20V60.5a17.5 17.5 0 0 0 35 0V48.5"/><path d="M19.5 37.5H49.5"/><path d="M58 58L69.5 46.5L81 58"/></g></svg>Tornami`
const vStart = () => `<div class="st"><p class="tn">${TN}</p><h1>Willkommen${given ? ',<br>' + esc(given) : ''}</h1><p>Was für einen Laden hast du?</p>${TEST ? `<p class="prh">Du kannst ${TAGE} Tage testen. Danach wird alles gelöscht, was du eingetragen hast. Trag bitte keine echten Kundendaten ein.</p>` : ''}<div class="list">${Object.entries(B).map(([k, b]) => `<button class="row pick" data-a="choose" data-v="${k}" aria-pressed="${pick === k}"><span class="ti" style="background:${b.color}"><svg viewBox="0 0 24 24">${Stamps.icon(b.symbol, '#fff')}</svg></span><span class="g"><b>${b.label}</b></span><i></i></button>`).join('')}</div><button class="btn" data-a="begin" ${pick ? '' : 'disabled'}>${pick ? 'Als ' + B[pick].label + ' starten' : 'Branche wählen'}</button></div>`
/* ---------- Anmeldung (#anmelden) */
const CODE = '482915', EMP = ['Nur ich', '2 bis 3', '4 bis 10', 'Mehr als 10'], VIA = ['Persönlich', 'Empfehlung', 'Instagram', 'TikTok', 'App Store', 'Google', 'Anders']
let an = { page: 'hi', name: '', kind: '', city: '', emp: '', who: '', mail: '', tel: '', via: '', ok: false, code: '', err: '', bad: '', login: false }
const anIn = (k, label, ph, x = '') => `<div class="af ${an.bad === k ? 'bad' : ''}"><label for="an-${k}">${label}</label><input class="in" id="an-${k}" data-an="${k}" placeholder="${ph}" value="${esc(an[k])}" ${x} ${an.bad === k ? 'aria-invalid="true" aria-describedby="an-err"' : ''}></div>`
const anSel = (k, label, list) => `<div class="af"><label for="an-${k}">${label} <small>freiwillig</small></label><select class="in" id="an-${k}" data-an="${k}">${opt(['', ...list], an[k], x => x || 'Auswählen')}</select></div>`
const anErr = () => an.err ? `<p class="aerr" id="an-err" role="alert">${an.err}</p>` : ''
const anTop = (back, n) => `<div class="atop"><button class="back" data-a="anpage" data-v="${back}">Zurück</button>${n ? `<span>Schritt ${n} von 3</span>` : ''}</div>`
const anBis = () => noon(addDays(dayKey(Date.now()), TAGE)).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })
// Was fehlt noch? Gibt das Feld und einen Satz dazu zurück.
const anMiss = { laden: () => !an.name.trim() ? ['name', 'Wie heißt dein Laden?'] : !an.kind ? ['kind', 'Was für einen Laden hast du?'] : !an.city.trim() ? ['city', 'In welcher Stadt ist dein Laden?'] : null,
  du: () => !/\S\s+\S/.test(an.who.trim()) ? ['who', 'Bitte trag deinen Vor- und Nachnamen ein.'] : !/^\S+@\S+\.\S{2,}$/.test(an.mail.trim()) ? ['mail', 'Diese E-Mail stimmt noch nicht ganz.'] : an.tel.replace(/\D/g, '').length < 6 ? ['tel', 'Diese Telefonnummer ist zu kurz.'] : !an.ok ? ['ok', 'Bitte stimme noch den AGB zu.'] : null,
  login: () => !/^\S+@\S+\.\S{2,}$/.test(an.mail.trim()) ? ['mail', 'Diese E-Mail stimmt noch nicht ganz.'] : !mLoad().list.some(x => x.mail.toLowerCase() === an.mail.trim().toLowerCase()) ? ['mail', 'Zu dieser E-Mail gibt es noch keinen Laden. Melde dich zuerst an.'] : null,
  code: () => an.code.replace(/\D/g, '') !== CODE ? ['code', 'Der Code stimmt nicht. Schau noch einmal nach.'] : null }
const anPages = {
  hi: () => `<p class="tn">${TN}</p><h1>Die Stempelkarte fürs Handy</h1><p>Stempel, Termine und Nachrichten für deinen Laden. ${TAGE} Tage kostenlos testen.</p><button class="btn" data-a="anpage" data-v="laden">Laden anmelden</button><button class="btn soft" data-a="anpage" data-v="login">Ich habe schon ein Konto</button><p class="akd"><b>Du bist Kunde?</b> Du brauchst keine App. Scanne einfach den Code in deinem Laden.</p>`,
  laden: () => `${anTop('hi', 1)}<h1>Dein Laden</h1>${anIn('name', 'Name vom Laden', 'So sehen ihn deine Kunden', 'type="text" maxlength="30" autocomplete="organization"')}
    <div class="af ${an.bad === 'kind' ? 'bad' : ''}"><span class="lb" id="an-kl">Branche</span><div class="akind" role="group" aria-labelledby="an-kl">${Object.entries(B).map(([k, b]) => `<button data-a="ankind" data-v="${k}" aria-pressed="${an.kind === k}"><span class="ti" style="background:${b.color}"><svg viewBox="0 0 24 24" aria-hidden="true">${Stamps.icon(b.symbol, '#fff')}</svg></span>${b.label}</button>`).join('')}</div></div>
    ${anIn('city', 'Stadt', 'Zum Beispiel Berlin', 'type="text" maxlength="40" autocomplete="address-level2"')}${anSel('emp', 'Wie viele arbeiten bei dir?', EMP)}${anErr()}<button class="btn" data-a="annext">Weiter</button>`,
  du: () => `${anTop('laden', 2)}<h1>Und du?</h1>${anIn('who', 'Vor- und Nachname', 'Dein Name', 'type="text" maxlength="50" autocomplete="name"')}${anIn('mail', 'E-Mail', 'name@laden.de', 'type="email" maxlength="60" autocomplete="email" autocapitalize="none" spellcheck="false"')}${anIn('tel', 'Telefon', 'Falls wir Fragen haben', 'type="tel" maxlength="24" autocomplete="tel"')}${anSel('via', 'Wie hast du uns gefunden?', VIA)}
    <label class="ck aok ${an.bad === 'ok' ? 'bad' : ''}"><input type="checkbox" id="an-ok" data-an="ok" ${an.ok ? 'checked' : ''}><span>Ich stimme den <a href="seite/agb.html" target="_blank" rel="noopener">AGB</a> und dem <a href="seite/vertrag-kundendaten.html" target="_blank" rel="noopener">Vertrag zu Kundendaten</a> zu. Wie ihr mit meinen Daten umgeht, steht in der <a href="seite/datenschutz.html" target="_blank" rel="noopener">Datenschutzerklärung</a>.</span></label>
    ${anErr()}<button class="btn" data-a="annext">Code schicken</button><p class="note">Vorführung: Deine Angaben bleiben auf diesem Gerät und werden nicht verschickt.</p>`,
  login: () => `${anTop('hi')}<h1>Willkommen zurück</h1><p>Wir schicken dir einen Code. Ein Passwort brauchst du nicht.</p>${anIn('mail', 'E-Mail', 'name@laden.de', 'type="email" maxlength="60" autocomplete="email" autocapitalize="none" spellcheck="false"')}${anErr()}<button class="btn" data-a="annext">Code schicken</button>`,
  code: () => `${anTop(an.login ? 'login' : 'du', an.login ? 0 : 3)}<h1>Schau in deine E&#8209;Mails</h1><p>Der Code ist unterwegs an <b class="amail">${esc(an.mail.trim())}</b></p>${anIn('code', 'Code mit 6 Zahlen', '000000', 'type="text" inputmode="numeric" maxlength="7" autocomplete="one-time-code"')}${anErr()}<button class="btn" data-a="annext">Bestätigen</button><p class="prh">Vorführung: Es kommt keine echte E-Mail. Dein Code ist <b>${CODE}</b>.</p>`,
  da: () => `<div class="ada"><span class="aok2">${ic('ok')}</span><h1>Willkommen,<br>${esc(an.name.trim())}!</h1><p>Du kannst jetzt alles kostenlos testen, bis ${anBis()}. Danach entscheidest du, ob du weitermachst.</p><button class="btn" data-a="anlos">Los geht’s</button></div>`
}
const vAnm = () => `<div class="st anm">${anPages[an.page]()}</div>`
const anDone = () => { const m = mLoad(), mail = an.mail.trim(), alt = m.list.find(x => x.who && x.mail.toLowerCase() === mail.toLowerCase())
  const x = { id: alt?.id ?? 'm' + Date.now(), kind: an.kind, name: an.name.trim(), mail, price: 29, state: 'test', days: TAGE, n: 0, st: 0, seen: 'heute', at: Date.now(), neu: true, who: an.who.trim(), tel: an.tel.trim(), city: an.city.trim(), emp: an.emp, via: an.via }
  m.list = [x, ...m.list.filter(y => y !== alt)]; try { localStorage.setItem(MKEY, JSON.stringify(m)) } catch {} }
const vEnde = () => `<div class="st"><p class="tn">${TN}</p><h1>Die ${TAGE} Tage sind um</h1><p>Alles, was du eingetragen hast, ist gelöscht. Hat dir Tornami gefallen? Schreib uns, dann melden wir uns bei dir.</p><a class="btn" href="mailto:kontakt@tornami.de?subject=${encodeURIComponent('Ich habe Tornami getestet' + (given ? ': ' + given : ''))}">E-Mail schreiben</a><p class="adr">kontakt@tornami.de</p></div>`
function all() {
  if (probeUm()) probeEnde()
  document.body.toggleAttribute('data-chef', mv.open)
  $('#chef') && ($('#chef').innerHTML = mv.open ? `<div class="mw">${mPages[mv.page]()}</div>` : '')
  if (mv.open) { mSave(); return }
  document.body.toggleAttribute('data-start', !S)
  if (!S) { $('#start').innerHTML = probeUm() ? vEnde() : ANM ? vAnm() : vStart(); return }
  if ($('#start')) $('#start').innerHTML = ''
  if (ALLE) $('#branche').innerHTML = Object.entries(B).map(([k, b]) => `<button data-a="kind" data-v="${k}" aria-pressed="${S.kind === k}"><svg viewBox="0 0 24 24" aria-hidden="true">${Stamps.icon(b.symbol, 'currentColor')}</svg>${b.label}</button>`).join('')
  else if (CHEF || !APP) $('#branche').innerHTML = (CHEF ? '<button class="zl" data-a="mhome">Meine Läden</button>' : '') + kinds() + (APP ? '<button class="zug" data-a="share">Zugang kopieren</button>' : '')
  shop(); kunde(); save()
}
const kinds = () => Object.entries(B).map(([k, b]) => `<button data-a="kind" data-v="${k}" aria-pressed="${S.kind === k}">${b.label}</button>`).join('')

// Besuch merken, mit der Leistung vom heutigen Termin. Wer doch kommt, hat ihn nicht verpasst.
const visit = c => { const b = S.bookings.find(b => b.cid === c.id && b.d === dayKey(now())); if (b) b.miss = false; c.log.push({ at: now(), k: 's', ...(b ? { sv: b.service, st: b.staff } : {}) }) }
const stamp = c => {
  if (aboToday(c)) { S.sheet = { type: 'abo', id: c.id, no: true }; return }
  if (aboOk(c)) {
    c.prev = c.last; c.last = now(); c.abo.used++; c.abo.day = dayKey(now()); visit(c)
    if (c.id === S.me) notify(speak(() => L(S.kind === 'wasch' ? '{0}: gute Fahrt! {1} in diesem Monat.' : '{0}: viel Spaß! {1} in diesem Monat.', S.shop.abo.name, units(c.abo.used))))
    S.sheet = { type: 'abo', id: c.id, cr: credit(c) }; return
  }
  c.prev = c.last; c.last = now(); c.stamps++; c.opened = false; visit(c)
  if (c.id === S.me) notify(speak(() => c.stamps >= S.shop.goal ? L('Karte voll! Ein Geschenk wartet auf dich.') : L('Dein Stempelstand: {0}/{1}', c.stamps, S.shop.goal)))
  const cr = credit(c)
  S.sheet = { type: 'done', id: c.id, cr, by: friendCame(c) }
}
const write = (text, to) => { S.comp.until = ''; S.msgTab = 'self'; S.draft = text; if (to) S.to = to; S.tab = 'nachricht'; S.sheet = null }
const copy = (url, title, done) => {
  if (sideOnly() && navigator.share) { navigator.share({ title, url }).catch(() => {}); return }
  if (!navigator.clipboard) return prompt('Diesen Link verschicken:', url) && ''
  navigator.clipboard.writeText(url).then(() => toast(done), () => prompt('Diesen Link verschicken:', url))
}
// Bild vom Handy verkleinern, damit es in den Speicher passt. cover: füllt das Format, sonst passt es ganz hinein.
// Ein weißes Logo ohne Hintergrund wäre auf Weiß unsichtbar. Dann kommt die Ladenfarbe dahinter.
const hell = (g, w, h) => { const p = g.getImageData(0, 0, w, h).data; let n = 0, sum = 0
  for (let i = 0; i < p.length; i += 4) if (p[i + 3] > 128) { n++; sum += .3 * p[i] + .59 * p[i + 1] + .11 * p[i + 2] }
  if (n && n < w * h * .9 && sum / n > 225) { let x0 = w, y0 = h, x1 = 0, y1 = 0, leer = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (p[(y * w + x) * 4 + 3] > 128) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) }
    leer = 1 - n / ((x1 - x0 + 1) * (y1 - y0 + 1)); if (leer > .04) { g.globalCompositeOperation = 'destination-over'; g.fillStyle = S.shop.color; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over' } } }
const shrink = (file, w, h, cover) => new Promise((ok, no) => {
  const u = URL.createObjectURL(file), i = new Image()
  i.onerror = () => { URL.revokeObjectURL(u); no() }
  i.onload = () => {
    const iw = i.naturalWidth || w, ih = i.naturalHeight || h, f = (cover ? Math.max : Math.min)(w / iw, h / ih), c = document.createElement('canvas'), g = c.getContext('2d')
    c.width = w; c.height = h
    const paint = () => g.drawImage(i, (w - iw * f) / 2, (h - ih * f) / 2, iw * f, ih * f)
    paint(); URL.revokeObjectURL(u)
    if (!cover) hell(g, w, h)
    let d = cover ? c.toDataURL('image/jpeg', .8) : c.toDataURL('image/png')
    if (d.length > 2e5) { g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); d = c.toDataURL('image/jpeg', .8) }
    ok(d)
  }
  i.src = u
})
const paper = h => { let e = $('#druck'); if (!e) { e = document.createElement('div'); e.id = 'druck'; document.body.append(e) } e.innerHTML = h; setTimeout(() => window.print(), 150) }
const A = {
  // Beim Wechsel der Branche fängt alles neu an, nur Checkliste und Startseite bleiben für jede Branche erhalten
  kind: d => { const all = { ...S.todos, [S.kind]: S.todo }, homes = { ...S.homes, [S.kind]: S.shop.home }, eigen = { ...S.eigen, [S.kind]: { zeig: S.shop.zeig, logo: S.shop.logo, symbol: S.shop.symbol } }, e = eigen[d.v]; S = seed(d.v); S.todos = all; S.homes = homes; S.eigen = eigen; S.shop.home = homes[d.v] ?? null; if (e?.zeig) S.shop.zeig = e.zeig; if (e?.logo) { S.shop.logo = e.logo; S.shop.symbol = e.symbol } lastTab = null
    const mine = all[d.v]; if (mine) { const t = dayKey(now()); S.todo = { ...mine, items: mine.items.map(x => ({ ...x, from: x.from > t ? t : x.from })) } } },
  reset: () => { if (!confirm('Alles zurück auf Anfang? Deine Einträge und Einstellungen werden gelöscht.')) return; S = seed(S.kind); lastTab = null },
  mhome: () => { mv = { open: true, page: 'list', id: '' }; document.body.dataset.side = 'shop'; scrollTo(0, 0) },
  mpage: d => { mv.page = d.v; mf = mNew(); scrollTo(0, 0) },
  mopen: d => { mv = { open: true, page: 'shop', id: d.v }; delete mShop().neu; scrollTo(0, 0) },
  mform: () => { location.hash = '#anmelden' },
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
  anpage: d => { an.page = d.v; an.login = d.v === 'login'; an.err = an.bad = an.code = ''; scrollTo(0, 0) },
  ankind: d => { an.kind = d.v; if (an.bad === 'kind') an.err = an.bad = '' },
  annext: () => { const f = anMiss[an.page](); if (f) { [an.bad, an.err] = f; setTimeout(() => { const e = $('#an-' + f[0]) ?? $('.akind button'); e?.focus({ preventScroll: true }); e?.closest('.af,.ck')?.scrollIntoView({ block: 'center' }) }); return }
    an.err = an.bad = ''; scrollTo(0, 0)
    if (an.page === 'laden') an.page = 'du'
    else if (an.page === 'code') { if (an.login) { const x = mLoad().list.find(x => x.mail.toLowerCase() === an.mail.trim().toLowerCase()); an.kind = x.kind || 'barber'; an.name = x.name; A.anlos() } else { anDone(); an.page = 'da' } }
    else { an.page = 'code'; an.code = '' } },
  anlos: () => { S = seed(an.kind); S.shop.name = an.name.trim(); lastTab = null; scrollTo(0, 0) },
  choose: d => { pick = d.v },
  begin: () => { if (TEST) probeStart(); S = seed(pick); if (given) S.shop.name = given; lastTab = null },
  share: () => {
    return copy(accessUrl(mv.open && mv.page === 'shop' ? mShop().name : ''), 'Tornami', 'Link kopiert. Jetzt an den Laden schicken.')
  },
  side: d => { document.body.dataset.side = d.v; if (d.v === 'kunde') { S.unseen = false; if (!APP) $('#dot').hidden = true } sideBtns() },
  tab: d => { S.tab = d.v; S.tedit = S.tfold = false; S.sub = ''; S.sheet = null; if (d.late) { S.only = d.late === 'abo' ? 'abo' : d.late === '1'; S.q = '' } },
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
    if (c?.id === S.me) notify(speak(() => L('Dein Termin: {0}, {1}, {2}', sv.name, dayName(s.d), uhr(s.t))))
    S.sheet = null; return `Eingetragen: ${name}, ${hm(s.t)} Uhr`
  },
  bpause: () => { const s = S.sheet; S.bookings.push({ id: 'b' + Date.now(), d: s.d, t: s.t, len: Math.min(s.end - s.t, slotRoom(s)), price: 0, staff: s.staff, name: 'Pause', service: '', pause: true }); S.sheet = null; return `Ab ${hm(s.t)} Uhr blockiert` },
  bdel: () => {
    const b = S.bookings.find(x => x.id === S.sheet.id); S.bookings = S.bookings.filter(x => x !== b); S.sheet = null
    if (b.cid === S.me && !past(b)) notify(speak(() => L('Dein Termin fällt aus: {0}, {1}', dayName(b.d), uhr(b.t))))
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
    // Im Urlaub lädt die Automatik niemanden ein. „Lange nicht da“ holt sie am ersten offenen Tag nach.
    const zu = offAt(key)
    if (!zu && a.late.on && a.late.text.trim()) {
      const l = S.customers.filter(c => c.consent && isLate(c) && c.lateSent !== c.last)
      l.forEach(c => { c.lateSent = c.last; c.msg = a.late.text; if (c.id === S.me) notify(a.late.text) }); log(a.late.text, 'Lange nicht da', l)
    }
    if (a.bday.on && a.bday.text.trim()) {
      const l = S.customers.filter(c => c.consent && c.bday === key.slice(5))
      l.forEach(c => { c.msg = a.bday.text; if (c.id === S.me) notify(a.bday.text) }); log(a.bday.text, 'Geburtstag', l)
    }
    const all1 = (k, name) => { const l = S.customers.filter(c => c.consent); l.forEach(c => { c.msg = a[k].text; if (c.id === S.me) notify(a[k].text) }); log(a[k].text, name, l) }
    if (!zu && a.lunch?.on && a.lunch.text.trim() && a.lunch.days.includes(noon(key).getDay()) && S.shop.hours[noon(key).getDay()]) all1('lunch', 'Mittagsangebot')
    // Das Wetter ist in der Demo ausgedacht: jeder dritte Tag leitet eine trockene Strecke ein.
    if (!zu && a.sun?.on && a.sun.text.trim() && S.skip % 3 === 1 && !(S.skip - a.sun.last < 7)) { a.sun.last = S.skip; all1('sun', 'Gutes Wetter') }
    for (const c of S.customers) if (c.abo && c.abo.until < key) {
      if (c.abo.stop || !S.shop.abo.on) { c.abo = null; if (c.id === S.me) notify(speak(() => L('{0} ist beendet. Du sammelst wieder Stempel.', S.shop.abo.name))) }
      else c.abo = { ...c.abo, until: nextMonth(c.abo.until), used: 0 }
    }
    if (S.shop.booking && a.remind.on) {
      const l = S.bookings.filter(b => b.d === addDays(key, 1) && b.cid)
      l.filter(b => b.cid === S.me).forEach(b => notify(speak(() => L('Morgen, {0}: {1}. Bis dann!', uhr(b.t), b.staff && S.shop.useStaff ? L('{0} bei {1}', b.service, b.staff) : b.service))))
      log('Erinnerung an den Termin morgen', 'Termin', [...new Set(l.map(b => b.cid))].map(cust).filter(Boolean), false)
    }
    // Was der Laden für diesen Tag geplant hat
    const end = today(); end.setHours(23, 59, 59); out.push(...runPlan(+end))
    // Demo: ein paar angeschriebene Kunden und eingeladene Freunde kommen an diesem Tag vorbei
    let came = 0
    if (!zu) S.customers.forEach((c, i) => {
      const m = S.sent.find(m => m.ids?.includes(c.id) && now() - m.at <= 7 * DAY)
      if (c.id === S.me || !((c.ref && !c.refDone) || (m && !m.came.includes(c.id) && (i * 31 + S.skip * 17) % 9 === 0))) return
      came++; credit(c); c.last = now()
      if (aboOk(c)) { c.abo.used++; c.abo.day = key } else if (c.stamps >= S.shop.goal) { c.stamps = Math.min(c.extra ?? 0, S.shop.goal); c.extra = 0; c.opened = false; c.rewards++; c.log.push({ at: now(), k: 'p' }) } else c.stamps++
      visit(c)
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
  undo: () => { const c = cust(S.sheet.id), a = S.sheet.type === 'abo'; if (a) { c.abo.used--; c.abo.day = '' } else c.stamps--; c.last = c.prev ?? null; c.log.pop(); uncredit(S.sheet.cr, c); if (S.sheet.by) { const by = cust(S.sheet.by); unextra(c); unextra(by); c.refDone = false; if (by.id === S.me) S.nts.pop() } if (c.id === S.me) S.nts.pop(); S.sheet = null; return a ? 'Zurückgenommen' : 'Stempel zurückgenommen' },
  redeem: () => { const c = cust(S.sheet.id); c.stamps = Math.min(c.extra ?? 0, S.shop.goal); c.extra = 0; c.opened = false; c.rewards++; c.log.push({ at: now(), k: 'p' }); if (c.id === S.me) notify(speak(() => L('Prämie eingelöst: {0}', S.shop.reward))); S.sheet = { type: 'done', id: c.id, redeemed: true } },
  write: () => write('', S.sheet.id),
  tpl: d => { const g = vorlagen(), sun = (7 - today().getDay()) % 7 || 7; write((g[d.k] ?? S.shop.tpl)[d.v]); S.comp.until = d.k === 'Angebote' ? addDays(dayKey(now()), sun) : '' },
  tg: d => { S.tg = d.v },
  later: () => { const c = S.comp; c.later = !c.later; if (c.later && c.d <= dayKey(now())) c.d = addDays(dayKey(now()), 1); if (c.later && c.until && c.until < c.d) c.until = c.d },
  plandel: d => { S.plan = S.plan.filter(p => p.id !== d.v); return 'Geplante Nachricht gelöscht' },
  offend: () => { S.offer = null; return 'Angebot ist von der Karte runter' },
  miss: () => { const b = S.bookings.find(x => x.id === S.sheet.id); b.miss = !b.miss; return b.miss ? `${b.name} war nicht da. Beim nächsten Termin siehst du das.` : 'Zurückgenommen' },
  cv: d => { S.sheet.v = d.v; S.sheet.all = false },
  logall: () => { S.sheet.all = true },
  updel: d => { S.sheet = null; S.shop[d.v] = ''; if (d.v === 'logo' && S.shop.symbol === 'logo') S.shop.symbol = B[S.kind].symbol; return d.v === 'logo' ? 'Logo entfernt' : 'Titelbild entfernt' },
  print: () => paper(poster()),
  joinlink: () => copy(joinUrl(), S.shop.name, 'Link kopiert. Jetzt bei Instagram einfügen.'),
  gift: () => { me().opened = true; pop = 1 },
  fillup: () => { const c = me(); c.stamps = S.shop.goal; c.opened = false; S.phone = 'wallet' },
  lang: d => { if (S.phone === 'join') S.join.lang = d.v; else me().lang = d.v },
  fill: () => { const day = openDays()[S.day] ?? openDays()[0], g = gap(day); write(`${day.i > 1 ? 'Am ' : ''}${day.name} ${hShort(g[0])} bis ${hShort(g[1])} Uhr noch frei. Kommst du vorbei?`, 'all') },
  to: d => { S.to = d.v },
  send: () => {
    const text = S.draft.trim(), l = reach(), c = S.comp; if (!canSend()) return
    if (c.later) {
      const at = planAt(); S.plan.push({ id: 'p' + Date.now() + S.plan.length, text, to: S.to, at, until: c.until }); S.draft = ''; S.comp = { later: false, d: '', h: 600, until: '' }
      return `Geplant für ${inS(dayKey(at))}, ${hShort(new Date(at).getHours() * 60 + new Date(at).getMinutes())} Uhr`
    }
    if (l.some(x => x.msg === text)) return 'Dieser Text kam zuletzt schon. Ändere ihn leicht, sonst zeigt das Handy nichts an.'
    deliver({ text, to: S.to, until: c.until }); S.draft = ''; c.until = ''
    return `Verschickt an ${people(l.length)}`
  },
  tick: d => { const T = S.todo, key = dayKey(now()), l = T.log[key] ??= {}
    if (l[d.v]) delete l[d.v]; else l[d.v] = { at: now(), by: who() }
    const from = addDays(key, -8); for (const k of Object.keys(T.log)) if (k < from) delete T.log[k]; T.items = T.items.filter(x => !x.gone || x.gone > from)
    if (l[d.v]) return due(key).every(x => l[x.id]) ? 'Super, für heute ist alles erledigt' : 'Erledigt: ' + T.items.find(x => x.id === d.v).text },
  hadd: () => { S.sheet = { type: 'hadd' } },
  hoff: d => { vorher = orte($('#shop .edit')); S.shop.home = homeAll().filter(k => k !== d.v) },
  // Neues kommt nach oben, damit man es gleich sieht
  hon: d => { vorher = orte($('#shop .edit')); $('#shop .view').scrollTop = 0; S.shop.home = [d.v, ...homeAll().filter(k => k !== d.v)]; S.sheet = null },
  hmove: d => { vorher = orte($('#shop .edit')); const h = [...homeAll()], l = h.filter(canShow), y = l[l.indexOf(d.v) + +d.k]; if (y) { const i = h.indexOf(d.v), j = h.indexOf(y); h[i] = y; h[j] = d.v; S.shop.home = h } },
  kachel: d => { S.sheet = { type: 'kachel', k: d.v } },
  zeig: d => { S.shop.zeig = { ...S.shop.zeig, [d.v]: !zeig(d.v) } },
  // Mit Logo erst zeigen, was da ist. Ohne Logo gleich die Fotos öffnen.
  logo: () => { if (S.shop.logo) S.sheet = { type: 'logo' }; else $('#up-logo').click() },
  upl: d => { $('#up-' + d.v).click() },
  hstd: () => { vorher = orte($('#shop .edit')); S.shop.home = null; delete S.shop.zeig; return 'Startseite ist wieder wie am Anfang' },
  offpage: () => { S.tab = 'laden'; S.sub = 'urlaub' },
  oadd: () => { const t = addDays(dayKey(now()), 1); S.sheet = { type: 'off', id: '', who: '', why: '', from: t, to: t } },
  oedit: d => { const o = S.shop.off.find(x => x.id === d.v); S.sheet = { type: 'off', ...o, f0: o.from } },
  oall: () => { S.sheet.all = true },
  owhy: d => { S.sheet.why = S.sheet.why === d.v ? '' : d.v },
  owho: d => { S.sheet.who = d.v },
  osave: d => { const s = S.sheet; if (!offOk(s)) return 'Bitte wähle Tage ab heute'
    const o = { id: s.id || 'u' + Date.now(), who: s.who, from: s.from, to: s.to, why: s.who ? '' : s.why.trim() }, weg = d.v === 'weg' ? offHits(o) : [], ids = [...new Set(weg.map(b => b.cid))].map(cust).filter(Boolean)
    S.shop.off = [...S.shop.off.filter(x => x.id !== o.id), o]; S.bookings = S.bookings.filter(b => !weg.includes(b)); S.day = 0; S.bk = { service: 0, staff: 0, day: 0, t: null }; S.sheet = null
    weg.filter(b => b.cid === S.me).forEach(b => notify(speak(() => L('Dein Termin fällt aus: {0}, {1}', dayName(b.d), uhr(b.t)) + (o.why ? '. ' + L('Grund: {0}', whyL(o)) : ''))))
    if (ids.length) logSent(`Dein Termin fällt aus.${o.why ? ` Grund: ${o.why.replace(/[.!?]$/, '')}.` : ''} Buche dir gern einen neuen.`, 'Abgesagte Termine', ids, false)
    return weg.length ? `Eingetragen, ${weg.length === 1 ? '1 Termin' : weg.length + ' Termine'} abgesagt` : s.id ? 'Gespeichert' : 'Freie Tage eingetragen' },
  // Läuft der Urlaub schon, endet er gestern. So stimmt der Rückblick der Checkliste weiter.
  odel: d => { const o = S.shop.off.find(x => x.id === (d.v ?? S.sheet.id)), key = dayKey(now()); if (o.from < key) o.to = addDays(key, -1); else S.shop.off = S.shop.off.filter(x => x !== o); S.sheet = null; S.day = 0; S.bk.day = 0; return 'Freie Tage gelöscht' },
  omsg: d => write(offText(S.shop.off.find(x => x.id === d.v)), 'all'),
  tfold: () => { S.tfold = !S.tfold },
  tmode: () => { S.tedit = !S.tedit },
  tmove: d => { const T = S.todo.items, x = T.find(x => x.id === d.v), a = live().filter(y => y.when === x.when), y = a[a.indexOf(x) + +d.k]; if (y) { const i = T.indexOf(x), j = T.indexOf(y); T[i] = y; T[j] = x } },
  tprint: () => paper(week()),
  twho: d => { S.todo.who = who() === d.v ? '' : d.v },
  tadd: () => { S.sheet = { type: 'task', id: '', text: '', when: 'm', t: null, days: [] } },
  tedit: d => { const x = S.todo.items.find(x => x.id === d.v); S.sheet = { type: 'task', id: x.id, text: x.text, when: x.when, t: x.t ?? null, t0: x.t ?? null, w0: x.when, days: [...x.days] } },
  twhen: d => { S.sheet.when = d.v },
  tday: d => { const s = S.sheet, n = +d.v; s.days = d.v === '' ? [] : s.days.includes(n) ? s.days.filter(x => x !== n) : [...s.days, n]; if (s.days.length === 7) s.days = [] },
  tsave: () => { const neu = !S.sheet.id; if (!taskSave()) return; S.sheet = null; if (neu && live().length === 1) return 'Tipp: Zum Löschen eine Aufgabe nach links wischen.' },
  tnext: () => { if (taskSave()) Object.assign(S.sheet, { text: '', t: null }) },
  tdel: d => { const T = S.todo, x = T.items.find(x => x.id === (d.v ?? S.sheet.id)), key = dayKey(now()); if (x.from < key) x.gone = key; else T.items = T.items.filter(y => y !== x); delete ticked(key)[x.id]; S.sheet = null; return 'Aufgabe gelöscht' },
  color: d => { S.shop.color = d.v }, symbol: d => { S.shop.symbol = d.v },
  step: d => { const [lo, hi] = d.k === 'goal' ? [3, 12] : [3, 90]; S.shop[d.k] = Math.min(hi, Math.max(lo, S.shop[d.k] + +d.v)); if (d.k === 'goal') S.customers.forEach(c => { c.stamps = Math.min(c.stamps, S.shop.goal) }) },
  sw: d => { S.shop[d.k] = !S.shop[d.k]; S.bk.staff = 0 },
  addstaff: () => { const n = $('#newstaff').value.trim(); if (!n) return 'Bitte einen Namen eintragen'; if (S.shop.staff.includes(n)) return 'Den Namen gibt es schon'; S.shop.staff.push(n) },
  delstaff: d => { const [n] = S.shop.staff.splice(+d.v, 1); S.shop.off = S.shop.off.filter(o => o.who !== n); S.bk.staff = 0 },
  near: () => offAt(dayKey(now())) ? 'Heute ist geschlossen, darum kommt kein Hinweis' : notify(S.shop.near, 'In der Nähe'),
  phone: d => { if (d.v === 'book') S.bk = { service: 0, staff: 0, day: 0, t: null }; S.phone = d.v },
  os: () => { S.os = S.os === 'iphone' ? 'android' : 'iphone' },
  bk: d => { S.bk[d.k] = +d.v },
  book: () => {
    const b = S.bk, day = openDays()[b.day] ?? openDays()[0], sv = S.shop.services[b.service], c = me(), old = S.bookings.find(x => x.id === b.move)
    const staff = b.staff > 0 ? crew()[b.staff - 1] : crew().find(x => fits(day, x, b.t, sv.min, b.move))
    if (staff === undefined || !fits(day, staff, b.t, sv.min, b.move)) return 'Diese Zeit ist gerade weg'
    S.bookings = S.bookings.filter(x => x !== old)
    S.bookings.push({ id: 'b' + Date.now(), d: day.key, t: b.t, len: sv.min, price: sv.price, staff, cid: c.id, name: c.name, service: sv.name })
    speak(() => { b.title = L(old ? 'Termin verschoben' : 'Termin steht'); b.done = `${staff ? L('{0} bei {1}', sv.name, staff) : sv.name}, ${mkDay(day.key, S.shop.hours).long}, ${uhr(b.t)}` })
    S.tab = 'heute'; S.day = openDays().findIndex(x => x.key === day.key); S.sheet = null
    return `${old ? 'Verschoben' : 'Neuer Termin'}: ${c.name}, ${day.name} ${hm(b.t)} Uhr`
  },
  friend: () => {
    const used = S.customers.map(c => c.name), name = FRIENDS.find(x => !used.includes(x)) ?? `Freund ${S.customers.length}`
    const c = { id: 'n' + Date.now(), name, bday: '', stamps: 0, rewards: 0, last: null, cycle: S.shop.cycle, consent: true, msg: '', abo: null, log: [], ref: S.me, refDone: false }
    S.customers.push(c); S.tab = 'kunden'; S.only = false; S.q = ''; S.sheet = { type: 'c', id: c.id }
    return `${name} hat jetzt eine Karte. Gib in der App den ersten Stempel.`
  },
  review: d => { const n = S.nts[d.v]; if (!n.done) { n.done = true; S.rev.taps++ } return 'Hier öffnet sich die Google-Seite vom Laden' },
  join: () => {
    const name = S.join.name.trim(); if (!name) return
    const c = { id: 'n' + Date.now(), name, bday: S.join.d && S.join.m && +S.join.d <= new Date(2024, +S.join.m, 0).getDate() ? `${S.join.m}-${S.join.d}` : '', stamps: 0, rewards: 0, last: null, cycle: S.shop.cycle, consent: S.join.ok, msg: '', abo: null, log: [], lang: S.join.lang }
    S.customers.push(c); S.me = c.id; S.nts = []; S.join = { name: '', ok: false, d: '', m: '', lang: S.join.lang }; S.joined = true; S.phone = 'wallet'; S.tab = 'kunden'; S.only = false; S.q = ''; S.sheet = null
    return `Neue Karte: ${name}`
  }
}
const sideBtns = () => document.querySelectorAll('.side button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === document.body.dataset.side))

// Kundenlink: Laden aus dem Link nachbauen. Wer die Karte schon geholt hat, sieht sie wieder.
function fromLink() {
  document.body.dataset.side = 'kunde'; document.body.setAttribute('data-join', '')
  const s = load(); if (s?.link === JOIN) return s
  const [kind, name, color, goal, reward, symbol, bk] = JOIN.split('~').map(x => { try { return decodeURIComponent(x) } catch { return '' } }), l = (navigator.language || '').slice(0, 2)
  S = seed(kind); S.link = JOIN; const o = S.shop
  o.name = (name || o.name).slice(0, 40); if (/^[0-9a-f]{6}$/i.test(color)) o.color = '#' + color
  if (+goal >= 3 && +goal <= 12) o.goal = Math.round(+goal)
  o.reward = (reward || o.reward).slice(0, 40); if (Stamps.names.includes(symbol)) o.symbol = symbol
  o.booking = bk === '1'; S.phone = 'join'; S.os = /android/i.test(navigator.userAgent) ? 'android' : 'iphone'; S.join.lang = LANGS[l] ? l : 'de'
  return S
}
function start(old) {
  if (APP && /#neu$/.test(location.hash)) { try { localStorage.removeItem(KEY) } catch {} history.replaceState(null, '', accessUrl(given)) }
  if (ANM) try { localStorage.removeItem(KEY) } catch {}
  if (ALLE) document.body.setAttribute('data-alle', '')
  if (CHEF) M = mLoad()
  window.addEventListener('hashchange', () => location.reload())
  S = JOIN ? fromLink() : old?.S?.seeded === dayKey(Date.now()) ? old.S : load() ?? (APP && !CHEF ? null : seed('barber'))
  if (TEST && S) probeStart()
  if (probeUm()) probeEnde()
  if (S && !JOIN) runPlan(now())
  // Bausteine der Startseite verschieben. Kurz halten hebt an, schnelles Wischen scrollt. Das Scrollen übernehmen wir hier selbst, damit sich beides nie in die Quere kommt.
  let zg = null, roll = 0
  const bild = (f, z) => { zg === z && requestAnimationFrame(t => { if (zg === z) { f(t); bild(f, z) } }) }
  const hebe = z => { const g = z.el.parentNode, r = z.el.getBoundingClientRect(); z.an = true; z.g = g; z.rx = (z.x - r.left) / r.width; z.ry = (z.y - r.top) / r.height; g.classList.add('zieht'); z.el.classList.add('hebt'); setze(z); bild(() => rand(z), z) }
  const setze = z => { const g = z.g.getBoundingClientRect(), w = z.el.offsetWidth, h = z.el.offsetHeight
    z.mx = z.x - g.left - z.rx * w + w / 2; z.my = z.y - g.top - z.ry * h + h / 2
    z.el.style.transform = `translate(${z.mx - w / 2 - z.el.offsetLeft}px,${z.my - h / 2 - z.el.offsetTop}px) scale(1.04)`; platz(z) }
  // Für jede mögliche Stelle ausrechnen, wo der Baustein stünde, und die nächste zum Finger nehmen
  const platz = z => {
    const els = [...z.g.children], ids = els.map(e => e.dataset.b), k = z.el.dataset.b, rest = ids.filter(x => x !== k), hoch = Object.fromEntries(els.map(e => [e.dataset.b, e.offsetHeight])), W = z.g.clientWidth, G = 14, now0 = ids.indexOf(k)
    const mitte = l => { let y = 0, links = null; for (let i = 0; i < l.length; i++) { const x = l[i], h = hoch[x], b = breit(l, i); if (b) { if (x === k) return [W / 2, y + h / 2]; y += h + G } else if (links === null) { if (x === k) return [W / 4, y + h / 2]; links = h } else { if (x === k) return [W * .75, y + h / 2]; y += Math.max(links, h) + G; links = null } } }
    let best = now0, weg = Infinity
    for (let i = 0; i <= rest.length; i++) {
      // Breite Bausteine schieben sich nicht zwischen zwei Zahlen, die nebeneinander stehen
      if (!isZ(k) && i !== now0 && isZ(rest[i - 1]) && isZ(rest[i])) { let n = 0; while (isZ(rest[i - n - 1])) n++; if (n % 2) continue }
      const [x, y] = mitte([...rest.slice(0, i), k, ...rest.slice(i)]), d = Math.hypot(isZ(k) ? x - z.mx : 0, y - z.my) - (i === now0 ? 8 : 0)
      if (d < weg) { weg = d; best = i }
    }
    if (best === now0) return
    const alt = orte(z.g), l = [...rest.slice(0, best), k, ...rest.slice(best)], of = Object.fromEntries(els.map(e => [e.dataset.b, e]))
    // Der gezogene Baustein selbst bleibt im Dokument, wo er ist, sonst verliert das iPhone den Finger
    l.forEach((x, i) => { if (i < best) z.g.insertBefore(of[x], z.el); else if (i > best) z.g.append(of[x]) })
    l.forEach((x, i) => of[x].classList.toggle('voll', breit(l, i))); z.neu = l
    gleiten(z.g, alt, z.el); const w = z.el.offsetWidth, h = z.el.offsetHeight
    z.el.style.transform = `translate(${z.mx - w / 2 - z.el.offsetLeft}px,${z.my - h / 2 - z.el.offsetTop}px) scale(1.04)`
  }
  // Am oberen und unteren Rand läuft die Seite mit, aber erst, wenn der Finger dort kurz bleibt
  const rand = z => { const v = $('#shop .view'), r = v.getBoundingClientRect(), o = r.top + 76 - z.y, u = z.y - (r.bottom - 104), d = o > 0 ? -Math.min(9, 2 + o / 8) : u > 0 ? Math.min(9, 2 + u / 8) : 0; if (!d) z.seit = 0; else z.seit ||= performance.now(); if (d && performance.now() - z.seit > 280) { const t = v.scrollTop; v.scrollTop += d; if (v.scrollTop !== t) setze(z) } }
  document.addEventListener('pointerdown', e => {
    cancelAnimationFrame(roll); if (zg) return
    const el = e.target.closest?.('#shop .edit .eb'); const kn = e.target.closest?.('button'); if (!el || !e.isPrimary || e.button || (kn && e.pointerType === 'mouse')) return
    // Auf dem Minus geht nur Tippen und Scrollen, kein Anheben
    const z = zg = { el, id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, s0: $('#shop .view').scrollTop, spur: [] }
    if (e.pointerType !== 'mouse') z.t = setTimeout(() => { if (zg === z && !z.scrollt && !kn) hebe(z) }, 150)
  })
  document.addEventListener('pointermove', e => {
    const z = zg; if (!z || e.pointerId !== z.id) return
    z.x = e.clientX; z.y = e.clientY
    if (z.an) return setze(z)
    if (!z.scrollt && Math.hypot(z.x - z.x0, z.y - z.y0) < (z.t ? 9 : 4)) return
    if (!z.t) return hebe(z)
    z.scrollt = true; clearTimeout(z.t); $('#shop .view').scrollTop = z.s0 + z.y0 - z.y; z.spur.push([e.timeStamp, z.y]); while (z.spur[0][0] < e.timeStamp - 90) z.spur.shift()
  })
  const lass = e => {
    const z = zg; if (!z || e.pointerId !== z.id) return
    zg = null; clearTimeout(z.t)
    if (z.scrollt) { stopp = Date.now(); const a = z.spur[0], b = z.spur[z.spur.length - 1], v = $('#shop .view'); let sp = b[0] > a[0] ? (a[1] - b[1]) / (b[0] - a[0]) : 0, t0 = performance.now(), y = v.scrollTop
      const lauf = t => { const dt = Math.min(40, Math.max(0, t - t0)); t0 = t; y += sp * dt; sp *= Math.pow(.997, dt); v.scrollTop = y; if (Math.abs(sp) > .02) roll = requestAnimationFrame(lauf) }; if (Math.abs(sp) > .1) roll = requestAnimationFrame(lauf); return }
    if (!z.an) return
    const tr = z.el.style.transform; z.el.style.transform = ''; z.el.classList.remove('hebt'); z.g.classList.remove('zieht'); if (!ruhig()) z.el.animate([{ transform: tr }, { transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.3,1)' })
    if (z.neu) { const l = [...z.neu]; S.shop.home = homeAll().map(k => canShow(k) ? l.shift() : k); save(); setTimeout(() => { if (!zg && S?.tab === 'start' && !S.sheet) all() }, 240) }
  }
  document.addEventListener('pointerup', lass); document.addEventListener('pointercancel', lass)
  document.addEventListener('contextmenu', e => { if (e.target.closest?.('#shop .edit')) e.preventDefault() })
  // Aufgabe nach links wischen: dahinter liegt der rote Löschen-Knopf. Senkrecht scrollt die Seite wie immer.
  const LO = 92, slide = (el, x) => { el.style.transform = x ? `translateX(${x}px)` : ''; el.classList.toggle('auf', x === -LO) }
  let w = null, stopp = 0
  document.addEventListener('pointerdown', e => {
    stopp = 0; w = null
    const el = e.target.closest?.('#shop .sl'); if (!e.target.closest?.('.lo')) document.querySelectorAll('.sl.auf').forEach(o => { if (o !== el) slide(o, 0) })
    if (el && e.isPrimary && !e.button) w = { el, x: e.clientX, y: e.clientY, von: el.classList.contains('auf') ? -LO : 0, an: false, jetzt: 0 }
  })
  document.addEventListener('pointermove', e => {
    if (!w || !e.isPrimary) return
    const dx = e.clientX - w.x, dy = e.clientY - w.y
    if (!w.an) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { w = null; return } if (Math.abs(dx) < 9) return; w.an = true; w.el.style.transition = 'none' }
    const x = Math.min(0, w.von + dx); w.jetzt = x < -LO ? -LO + (x + LO) * .25 : x; slide(w.el, w.jetzt)
  })
  const los = e => {
    if (!w) return
    const { el, an, von, jetzt } = w; w = null; el.style.transition = ''
    if (an) slide(el, e.type === 'pointerup' && jetzt < (von ? -LO * .75 : -LO * .4) ? -LO : 0); else if (von) slide(el, 0); else return
    stopp = Date.now()
  }
  document.addEventListener('pointerup', los); document.addEventListener('pointercancel', los)
  // Der Klick direkt nach dem Wischen darf nichts abhaken
  document.addEventListener('click', e => { if (stopp && Date.now() - stopp < 400) { e.stopPropagation(); e.preventDefault() } stopp = 0 }, true)
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-a]')
    if (!t || t.disabled || (t.hasAttribute('data-self') && e.target !== t)) return
    const inShade = t.hasAttribute('data-self'), msg = A[t.dataset.a](inShade ? {} : t.dataset)
    // Fokus nach dem Neuzeichnen auf dem gleichen Knopf lassen
    const sel = `[data-a="${t.dataset.a}"]` + ['k', 'v'].map(k => t.dataset[k] !== undefined ? `[data-${k}="${CSS.escape(t.dataset[k])}"]` : '').join('')
    const host = t.closest('.phone')?.id
    all()
    ;((S?.sheet && host === 'shop' && ($('#shop .sheet ' + sel) || $('#shop .sheet button'))) || $((host ? '#' + host + ' ' : '') + sel))?.focus({ preventScroll: true })
    if (t.dataset.a === 'tnext') $('#tn')?.focus()
    if (msg && !JOIN) toast(msg)
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.dataset.an && e.target.tagName === 'INPUT') { e.preventDefault(); $('#start [data-a=annext]').click() }
    if (e.key === 'Enter' && e.target.id === 'bn') $('#bsave').click()
    if (e.key === 'Enter' && e.target.id === 'tn') ($('#tnext') ?? $('#tsave')).click()
    if (e.key === 'Escape' && S?.sheet) { S.sheet = null; all() } })
  document.addEventListener('change', e => {
    const k = e.target.dataset.up, f = e.target.files?.[0]; if (!k || !f) return
    e.target.value = ''
    shrink(f, ...(k === 'logo' ? [256, 256, false] : [750, 288, true])).then(d => {
      const first = k === 'logo' && !S.shop.logo; S.shop[k] = d; if (first) S.shop.symbol = 'logo'
      if (S.sheet?.type === 'logo') S.sheet = null
      all(); toast(k === 'logo' ? 'Dein Logo ist drin, auch auf der Karte' : 'Titelbild ist auf der Karte')
    }, () => toast('Dieses Bild geht nicht. Nimm bitte ein JPG oder PNG.'))
  })
  document.addEventListener('input', e => {
    const t = e.target
    if (t.dataset.up) return
    if (t.dataset.comp) { const c = S.comp, k = t.dataset.comp; c[k] = k === 'h' ? +t.value : t.value; if (c.later && c.until && c.until < c.d) c.until = c.d; all(); $('#' + t.id)?.focus(); return }
    if (t.dataset.an) { an[t.dataset.an] = t.type === 'checkbox' ? t.checked : t.value; if (an.bad === t.dataset.an) { an.err = an.bad = ''; t.closest('.bad')?.classList.remove('bad'); t.removeAttribute('aria-invalid'); $('#an-err')?.remove() } return }
    if (t.dataset.mf) { mf[t.dataset.mf] = t.value; $('#mgo').disabled = !mOk(); return }
    if (t.dataset.mp !== undefined) { const n = mPrice(t.value); if (n !== null) { mShop().price = n; mSave() } return }
    if (t.id === 'avg') { const n = mPrice(t.value); if (n !== null) { S.shop.avg = n; $('#erf').innerHTML = erfH(); save() } return }
    if (t.id === 'q') { S.q = t.value; $('#lc').innerHTML = listC() }
    else if (t.id === 'bn') { S.sheet.name = t.value; $('#hits').innerHTML = hits(); $('#bsave').disabled = !slotOk(S.sheet) }
    // Die Tageszeit springt passend zur Uhrzeit mit, ohne das offene Auswahlrad neu zu zeichnen
    else if (t.id === 'tt') { const x = S.sheet; x.t = t.value === '' ? null : +t.value; if (x.t !== null) x.when = whenOf(x.t); document.querySelectorAll('#shop [data-a=twhen]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === x.when)) }
    else if (t.id === 'ow') { S.sheet.why = t.value; document.querySelectorAll('#shop [data-a=owhy]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === t.value.trim())) }
    // Datumsfelder nicht neu zeichnen, sonst schließt sich der Kalender
    else if (t.id === 'of' || t.id === 'ot') { const x = S.sheet; x[t.id === 'of' ? 'from' : 'to'] = t.value; if (t.id === 'of' && t.value >= dayKey(now()) && x.to < t.value) { x.to = t.value; $('#ot').value = t.value } $('#oinfo').innerHTML = offInfo(x) }
    else if (t.id === 'tn') { S.sheet.text = t.value; for (const b of ['#tsave', '#tnext']) if ($(b)) $(b).disabled = !t.value.trim() }
    else if (t.id === 'draft') { S.draft = t.value; $('#cnt').textContent = S.draft.length + '/160'; $('#send').disabled = !canSend(); $('#hint').textContent = sendHint(); $('#hint').hidden = !sendHint() }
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
  sideBtns(); all(); setInterval(() => { clock(); if (S && probeUm()) return all(); if (S && !JOIN && !mv.open && !zg && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) && (S.plan.some(p => p.at <= now()) || lastDay !== dayKey(now()) || lastOver !== overN())) { runPlan(now()); all() } }, 15000)
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {})
}
