// Holt beim Öffnen den neuesten Stand direkt von GitHub, falls der Link noch eine alte Version zwischengespeichert hat.
if (!window.stammkarteGeprueft) {
  window.stammkarteGeprueft = true
  const repo = 'Berkandjudj/stammkarte-demo', nr = html => Number((/<meta name="stand" content="(\d+)">/.exec(html) || [])[1] || 0)
  const mine = nr(document.querySelector('meta[name=stand]').outerHTML)
  const get = async (url, type) => { const r = await fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error(r.status); return r[type]() }
  const check = async () => {
    let ref = 'main'
    try { ref = (await get(`https://api.github.com/repos/${repo}/commits/main`, 'json')).sha } catch (e) {}
    const html = await get(`https://raw.githubusercontent.com/${repo}/${ref}/index.html`, 'text')
    if (nr(html) > mine) { document.open(); document.write(html); document.close() }
  }
  window.addEventListener('load', () => check().catch(() => {}))
}
