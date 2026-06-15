// クローンを原本と同じ方式で記録し、spec.json と数値diffする。
//   node scripts/compare.mjs <name> <cloneUrl>   e.g. company http://localhost:5173/company
import { chromium } from 'playwright'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const name = process.argv[2]
const url = process.argv[3]
const ORIG = `/Users/hayatonakashima/Downloads/valuence-clone/specs/${name}/spec.json`
const OUT = `/Users/hayatonakashima/Downloads/valuence-clone/specs/${name}`
const orig = JSON.parse(readFileSync(ORIG, 'utf8'))

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } })
await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch((e) => console.log('goto', e.message))
await page.waitForTimeout(3500)
await page.evaluate(async () => { await new Promise((r) => { let y = 0; const t = setInterval(() => { window.scrollBy(0, 600); y += 600; if (y >= document.body.scrollHeight) { clearInterval(t); r() } }, 60) }); window.scrollTo(0, 0) })
await page.waitForTimeout(800)
const clone = await page.evaluate(() => {
  const cs = (el) => getComputedStyle(el)
  const txt = (el) => (el.innerText || '').trim().slice(0, 80).replace(/\s+/g, ' ')
  const headings = [...document.querySelectorAll('h1,h2,h3,h4')].filter((e) => e.offsetParent !== null && (e.innerText || '').trim()).map((el) => { const s = cs(el); return { text: txt(el), fontSize: s.fontSize, fontWeight: s.fontWeight, lineHeight: s.lineHeight, color: s.color } })
  return { pageHeight: document.body.scrollHeight, headings }
})
await browser.close()

// match headings by normalized text
const norm = (t) => (t || '').replace(/\s+/g, '').slice(0, 24)
const cloneMap = new Map(clone.headings.map((h) => [norm(h.text), h]))
const diffs = []
let matched = 0, missing = 0
for (const o of orig.headings) {
  const key = norm(o.text)
  if (!key) continue
  const c = cloneMap.get(key)
  if (!c) { missing++; if (o.text) diffs.push(`MISSING heading: "${o.text}" (${o.fontSize}/${o.fontWeight})`); continue }
  matched++
  const probs = []
  if (o.fontSize !== c.fontSize) probs.push(`size ${o.fontSize}→${c.fontSize}`)
  if (o.fontWeight !== c.fontWeight) probs.push(`weight ${o.fontWeight}→${c.fontWeight}`)
  if (o.color !== c.color) probs.push(`color ${o.color}→${c.color}`)
  if (probs.length) diffs.push(`"${o.text.slice(0, 24)}": ${probs.join(', ')}`)
}
// EXTRA: クローンにあるが原本に無い見出し(＝勝手な追加の検知)
const origKeys = new Set(orig.headings.map((h) => norm(h.text)).filter(Boolean))
const extras = []
for (const c of clone.headings) { const k = norm(c.text); if (k && !origKeys.has(k)) extras.push(`EXTRA heading: "${c.text}"`) }

const report = { name, heightOrig: orig.pageHeight, heightClone: clone.pageHeight, matchedHeadings: matched, missingHeadings: missing, extraHeadings: extras.length, diffCount: diffs.length, diffs: diffs.slice(0, 50), extras: extras.slice(0, 30) }
mkdirSync(OUT, { recursive: true })
writeFileSync(`${OUT}/diff.json`, JSON.stringify(report, null, 2))
console.log(`[${name}] matched=${matched} missing=${missing} extra=${extras.length} diffs=${diffs.length} | height orig=${orig.pageHeight} clone=${clone.pageHeight}`)
diffs.slice(0, 30).forEach((d) => console.log('  - ' + d))
extras.slice(0, 15).forEach((d) => console.log('  + ' + d))
