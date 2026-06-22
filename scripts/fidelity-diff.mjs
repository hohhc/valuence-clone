// セクション(見出し)で位置合わせして本家 vs ローカルを同一内容同士でピクセル差分する。
//   node scripts/fidelity-diff.mjs <path> [vw]   例: node scripts/fidelity-diff.mjs /company/ 1440
// 出力: audit/diff/<slug>/<NN>_<key>_{orig,local,diff}.png + ranked.json + stdout ランキング
import { chromium } from 'playwright'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'
import { mkdirSync, writeFileSync, rmSync } from 'node:fs'

const path = process.argv[2] || '/company/'
const W = Number(process.argv[3]) || 1440
const H = 900
const ORIG = 'https://www.valuence.inc' + path
const LOCAL = 'http://localhost:5173' + path
const slug = (path.replace(/\//g, '') || 'home') + '_' + W
const OUT = `audit/diff/${slug}`
rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const norm = (t) => (t || '').replace(/\s+/g, '').slice(0, 18)

async function open(url) {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 })
  await page.goto(url, { waitUntil: 'load', timeout: 60000 }).catch((e) => console.error('goto', url, e.message))
  await page.waitForTimeout(2500)
  // Cookie同意/GDPRポップアップを除去（本家のみ存在・全キャプチャのノイズ源）
  await page.evaluate(() => {
    const sel = ['[class*="gdpr" i]', '[id*="gdpr" i]', '[class*="cookie" i]', '[id*="cookie" i]', '[class*="consent" i]']
    document.querySelectorAll(sel.join(',')).forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.height > 0 && r.height < 400 && r.bottom > window.innerHeight - 450) el.style.display = 'none'
    })
  }).catch(() => {})
  await page.evaluate(async () => {
    const w = (ms) => new Promise((r) => setTimeout(r, ms))
    for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await w(45) }
    window.scrollTo(0, 0); await w(400)
  })
  await page.waitForTimeout(600)
  return page
}
async function headings(page) {
  return page.evaluate(() =>
    [...document.querySelectorAll('h1,h2,h3')]
      .filter((e) => e.offsetParent && (e.innerText || '').trim())
      .map((e) => ({ t: (e.innerText || '').trim(), y: Math.round(e.getBoundingClientRect().top + window.scrollY) })),
  )
}

const op = await open(ORIG)
const lp = await open(LOCAL)
const oh = await headings(op)
const lh = await headings(lp)
const lmap = new Map()
for (const h of lh) { const k = norm(h.t); if (k && !lmap.has(k)) lmap.set(k, h.y) }
const seen = new Set()
const secs = []
for (const h of oh) {
  const k = norm(h.t)
  if (!k || seen.has(k) || !lmap.has(k)) continue
  seen.add(k)
  secs.push({ key: k, label: h.t.replace(/\s+/g, ' ').slice(0, 24), oy: h.y, ly: lmap.get(k) })
}

const results = []
let i = 0
for (const s of secs) {
  await op.evaluate((y) => window.scrollTo(0, y), Math.max(0, s.oy - 80)); await op.waitForTimeout(250)
  await lp.evaluate((y) => window.scrollTo(0, y), Math.max(0, s.ly - 80)); await lp.waitForTimeout(250)
  const ob = await op.screenshot(); const lb = await lp.screenshot()
  const oimg = PNG.sync.read(ob); const limg = PNG.sync.read(lb)
  const nn = String(i).padStart(2, '0')
  const safe = s.key.replace(/[^a-zA-Z0-9]/g, '').slice(0, 10) || nn
  const base = `${OUT}/${nn}_${safe}`
  writeFileSync(`${base}_orig.png`, ob); writeFileSync(`${base}_local.png`, lb)
  if (oimg.width === limg.width && oimg.height === limg.height) {
    const d = new PNG({ width: oimg.width, height: oimg.height })
    const mm = pixelmatch(oimg.data, limg.data, d.data, oimg.width, oimg.height, { threshold: 0.15 })
    writeFileSync(`${base}_diff.png`, PNG.sync.write(d))
    results.push({ band: nn, section: s.label, pct: +((mm / (oimg.width * oimg.height)) * 100).toFixed(2), file: `${nn}_${safe}` })
  } else {
    results.push({ band: nn, section: s.label, note: 'viewport size mismatch' })
  }
  i++
}
await browser.close()
results.sort((a, b) => (b.pct || 0) - (a.pct || 0))
writeFileSync(`${OUT}/ranked.json`, JSON.stringify(results, null, 2))
console.log(`\n=== ${slug}: ${results.length} sections (diff% desc) ===`)
for (const r of results) console.log(`  ${String(r.pct ?? r.note).padStart(6)}%  ${r.section}  [${r.file || ''}]`)
console.log(`\nout: ${OUT}/`)
