// 原本ページを丸ごとレコーディングする再利用ハーネス。
//   node scripts/record.mjs <name> <url>
// 出力: /specs/<name>/spec.json + band_NN.png（1440幅の帯）+ assets.txt
import { chromium } from 'playwright'
import { writeFileSync, mkdirSync } from 'node:fs'

const name = process.argv[2]
const url = process.argv[3]
if (!name || !url) { console.error('usage: record.mjs <name> <url>'); process.exit(1) }
const OUT = `/Users/hayatonakashima/Downloads/valuence-clone/specs/${name}`
mkdirSync(OUT, { recursive: true })
const W = 1440, BAND = 1100, MAXBANDS = 30

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: W, height: BAND } })
await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch((e) => console.log('goto', e.message))
await page.waitForTimeout(3000)
for (const label of ['DECLINE', 'I ACCEPT', 'ACCEPT']) {
  const b = page.locator(`text=${label}`).first()
  if (await b.count().catch(() => 0)) await b.click({ timeout: 800 }).catch(() => {})
}
await page.evaluate(async () => {
  await new Promise((r) => { let y = 0; const t = setInterval(() => { window.scrollBy(0, 600); y += 600; if (y >= document.body.scrollHeight) { clearInterval(t); r() } }, 60) })
  window.scrollTo(0, 0)
})
await page.waitForTimeout(800)

// ---- structured spec ----
const spec = await page.evaluate(() => {
  const cs = (el) => getComputedStyle(el)
  const txt = (el) => (el.innerText || '').trim().slice(0, 80).replace(/\s+/g, ' ')
  const m = (el) => { const r = el.getBoundingClientRect(); const s = cs(el); return { text: txt(el), tag: el.tagName, x: Math.round(r.left), y: Math.round(r.top + window.scrollY), w: Math.round(r.width), h: Math.round(r.height), fontSize: s.fontSize, fontWeight: s.fontWeight, lineHeight: s.lineHeight, letterSpacing: s.letterSpacing, color: s.color } }
  const body = cs(document.body)
  const headings = [...document.querySelectorAll('h1,h2,h3,h4')].filter((e) => e.offsetParent !== null && (e.innerText || '').trim()).slice(0, 60).map(m)
  // top-level sections
  const blocks = [...document.querySelectorAll('main section, main > div, section, .l-main section')]
  const seen = new Set(); const sections = []
  for (const el of blocks) { const r = el.getBoundingClientRect(); if (r.height < 200 || r.width < 800) continue; const k = Math.round(r.top + window.scrollY) + ':' + Math.round(r.height); if (seen.has(k)) continue; seen.add(k); const s = cs(el); const h = el.querySelector('h1,h2,h3'); sections.push({ cls: (el.className || '').toString().slice(0, 40), top: Math.round(r.top + window.scrollY), height: Math.round(r.height), padT: s.paddingTop, padB: s.paddingBottom, bg: s.backgroundColor, heading: h ? txt(h) : '' }) }
  sections.sort((a, b) => a.top - b.top)
  // images
  const imgs = []
  for (const el of document.querySelectorAll('img')) { if (el.offsetParent === null) continue; const r = el.getBoundingClientRect(); if (r.width < 40) continue; imgs.push({ type: 'img', src: el.currentSrc || el.src, x: Math.round(r.left), y: Math.round(r.top + window.scrollY), w: Math.round(r.width), h: Math.round(r.height), alt: (el.alt || '').slice(0, 40) }) }
  for (const el of document.querySelectorAll('body *')) { const bg = cs(el).backgroundImage; if (bg && bg.startsWith('url(')) { const r = el.getBoundingClientRect(); if (r.width < 120 || r.height < 120) continue; imgs.push({ type: 'bg', src: bg.slice(4, -1).replace(/['"]/g, ''), x: Math.round(r.left), y: Math.round(r.top + window.scrollY), w: Math.round(r.width), h: Math.round(r.height) }) } }
  // keyframes + asset urls
  const keyframes = new Set(); const assets = new Set()
  for (const sh of document.styleSheets) { let rs; try { rs = sh.cssRules } catch { continue } if (!rs) continue; for (const ru of rs) { if (ru.type === 7) keyframes.add(ru.name); const t = ru.cssText || ''; (t.match(/url\(([^)]+)\)/g) || []).forEach((u) => { const v = u.slice(4, -1).replace(/['"]/g, ''); if (v.includes('/wp-')) assets.add(v) }) } }
  document.querySelectorAll('img,source').forEach((e) => { const s = e.currentSrc || e.src; if (s && s.includes('/wp-')) assets.add(s) })
  return { url: location.href, pageHeight: document.body.scrollHeight, body: { fontFamily: body.fontFamily.slice(0, 60), color: body.color, background: body.backgroundColor }, sections, headings, images: imgs.slice(0, 80), keyframes: [...keyframes], assets: [...assets] }
})
writeFileSync(`${OUT}/spec.json`, JSON.stringify(spec, null, 2))
writeFileSync(`${OUT}/assets.txt`, spec.assets.join('\n'))

// ---- band screenshots ----
let i = 0
for (let y = 0; y < spec.pageHeight && i < MAXBANDS; y += BAND) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(300)
  await page.screenshot({ path: `${OUT}/band_${String(i).padStart(2, '0')}.png` }); i++
}
console.log(`${name}: ${spec.sections.length} sections, ${spec.headings.length} headings, ${spec.images.length} imgs, ${spec.assets.length} assets, ${i} bands, h=${spec.pageHeight}`)
await browser.close()
