// Baut aus quelle/ die eine Datei index.html (läuft auch in älterem Safari). Aufruf: npm run build
import { transformSync } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'
const r = f => readFileSync(new URL(f, import.meta.url), 'utf8')
const js = f => transformSync(r(f), { target: 'safari14.1', charset: 'utf8' }).code.replaceAll('</script', '<\\/script')
let h = r('app.html').replace('<link rel="stylesheet" href="app.css">', () => `<style>\n${r('app.css')}</style>`)
for (const f of ['stamps.js', 'app.js']) h = h.replace(`<script src="${f}"></script>`, () => `<script>\n${js(f)}</script>`)
const now = new Date()
h = h.replace('<title>', () => `<meta name="stand" content="${now.getTime()}">\n<title>`)
  .replace('</head>', () => `<script>\n${js('update.js')}</script>\n</head>`)
  .replaceAll('__STAND__', now.toLocaleString('de-DE', { timeZone: 'Europe/Berlin', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }))
writeFileSync(new URL('../index.html', import.meta.url), h)
