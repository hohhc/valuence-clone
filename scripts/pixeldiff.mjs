// クローン帯を撮影し、原本帯(specs/<name>/band_NN.png)とピクセルdiff。
//   node scripts/pixeldiff.mjs <name> <cloneUrl>
// 出力: specs/<name>/clone_band_NN.png, diff_NN.png, pixeldiff.json
import { chromium } from 'playwright'
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'

const name = process.argv[2]
const url = process.argv[3]
const DIR = `/Users/hayatonakashima/Downloads/valuence-clone/specs/${name}`
const W = 1440, BAND = 1100

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: W, height: BAND } })
await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch((e) => console.log('goto', e.message))
await page.waitForTimeout(3500)
await page.evaluate(async () => { await new Promise((r) => { let y = 0; const t = setInterval(() => { window.scrollBy(0, 600); y += 600; if (y >= document.body.scrollHeight) { clearInterval(t); r() } }, 60) }); window.scrollTo(0, 0) })
await page.waitForTimeout(800)
const height = await page.evaluate(() => document.body.scrollHeight)

const origBands = readdirSync(DIR).filter((f) => /^band_\d+\.png$/.test(f)).length
const results = []
let i = 0
for (let y = 0; y < height && i < 30; y += BAND) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(300)
  const clonePath = `${DIR}/clone_band_${String(i).padStart(2, '0')}.png`
  await page.screenshot({ path: clonePath })
  const origPath = `${DIR}/band_${String(i).padStart(2, '0')}.png`
  if (existsSync(origPath)) {
    const a = PNG.sync.read(readFileSync(origPath))
    const b = PNG.sync.read(readFileSync(clonePath))
    if (a.width === b.width && a.height === b.height) {
      const diff = new PNG({ width: a.width, height: a.height })
      const mismatch = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.12 })
      writeFileSync(`${DIR}/diff_${String(i).padStart(2, '0')}.png`, PNG.sync.write(diff))
      const pct = +((mismatch / (a.width * a.height)) * 100).toFixed(2)
      results.push({ band: i, pct, mismatch })
    } else {
      results.push({ band: i, pct: null, note: `size ${a.width}x${a.height} vs ${b.width}x${b.height}` })
    }
  }
  i++
}
const scored = results.filter((r) => r.pct != null)
const avg = scored.length ? +(scored.reduce((s, r) => s + r.pct, 0) / scored.length).toFixed(2) : null
writeFileSync(`${DIR}/pixeldiff.json`, JSON.stringify({ name, origBands, cloneBands: i, avgDiffPct: avg, bands: results }, null, 2))
console.log(`[${name}] avgDiff=${avg}% | origBands=${origBands} cloneBands=${i}`)
results.forEach((r) => console.log(`  band ${String(r.band).padStart(2, '0')}: ${r.pct != null ? r.pct + '%' : r.note}`))
await browser.close()
