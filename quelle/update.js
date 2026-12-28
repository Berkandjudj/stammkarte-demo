// Holt beim Öffnen den neuesten Stand direkt von GitHub. Ist die Seite schon länger offen, kommt stattdessen ein Knopf.
if (!window.stammkarteGeprueft) {
  window.stammkarteGeprueft = true
  const repo = 'Berkandjudj/stammkarte-demo', nr = html => Number((/<meta name="stand" content="(\d+)">/.exec(html) || [])[1] || 0)
  const get = async (url, type) => { const r = await fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error(r.status); return r[type]() }
  const show = html => { document.open(); document.write(html); document.close() }
  const check = async first => {
    let ref = 'main'
    if (first) try { ref = (await get(`https://api.github.com/repos/${repo}/commits/main`, 'json')).sha } catch (e) {}
    const html = await get(`https://raw.githubusercontent.com/${repo}/${ref}/index.html`, 'text')
    if (nr(html) <= nr(document.querySelector('meta[name=stand]').outerHTML)) return
    if (first) return show(html)
    let b = document.querySelector('.neu')
    if (!b) { b = document.createElement('button'); b.className = 'neu'; b.textContent = 'Neue Version laden'; document.body.append(b) }
    b.onclick = () => show(html)
  }
  window.addEventListener('load', () => check(true).catch(() => {}))
  setInterval(() => { if (!document.hidden) check(false).catch(() => {}) }, 60000)
}
