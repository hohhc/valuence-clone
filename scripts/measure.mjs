import { chromium } from 'playwright'
import { writeFileSync, mkdirSync } from 'node:fs'

const OUT = '/tmp/shots'
mkdirSync(OUT, { recursive: true })

const name = process.argv[2] || 'orig'
const url = process.argv[3] || 'https://www.valuence.inc/'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch((e) => console.log('goto', e.message))
await page.waitForTimeout(3500)

// dismiss cookie banner if present
for (const label of ['DECLINE', 'I ACCEPT', '同意', '閉じる', 'ACCEPT']) {
  const btn = page.locator(`text=${label}`).first()
  if (await btn.count().catch(() => 0)) {
    await btn.click({ timeout: 1000 }).catch(() => {})
  }
}
await page.waitForTimeout(500)

// auto-scroll to load lazy images, then back to top
await page.evaluate(async () => {
  await new Promise((res) => {
    let y = 0
    const t = setInterval(() => {
      window.scrollBy(0, 500)
      y += 500
      if (y >= document.body.scrollHeight + 1000) {
        clearInterval(t)
        res()
      }
    }, 80)
  })
  window.scrollTo(0, 0)
})
await page.waitForTimeout(1000)

const data = await page.evaluate(() => {
  const cs = (el) => getComputedStyle(el)
  const m = (el) => {
    const r = el.getBoundingClientRect()
    const s = cs(el)
    return {
      text: (el.innerText || '').trim().slice(0, 60).replace(/\s+/g, ' '),
      x: Math.round(r.left),
      y: Math.round(r.top + window.scrollY),
      w: Math.round(r.width),
      h: Math.round(r.height),
      fontSize: s.fontSize,
      fontWeight: s.fontWeight,
      lineHeight: s.lineHeight,
      letterSpacing: s.letterSpacing,
      color: s.color,
      fontFamily: s.fontFamily.slice(0, 60),
    }
  }

  const body = cs(document.body)
  const headings = [...document.querySelectorAll('h1,h2,h3')]
    .filter((el) => el.offsetParent !== null && (el.innerText || '').trim())
    .slice(0, 40)
    .map((el) => ({ tag: el.tagName, ...m(el) }))

  // probes by visible text
  const probeTexts = [
    'We are',
    '幸せがめぐる',
    'Circular Design for the Earth and Us',
    '地球、そして私たち',
    'Business',
    'Global Action',
    'Valuence in Numbers',
    '848',
    '188',
    'News',
    'Group',
    'Recruit',
    'Valuence Holdings',
  ]
  const all = [...document.querySelectorAll('body *')].filter((el) => el.offsetParent !== null)
  const probes = {}
  for (const t of probeTexts) {
    // smallest element whose own text starts with / equals t
    const cand = all
      .filter((el) => {
        const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim()
        return own.includes(t) || (el.children.length === 0 && (el.innerText || '').trim().includes(t))
      })
      .sort((a, b) => a.getBoundingClientRect().width * a.getBoundingClientRect().height - b.getBoundingClientRect().width * b.getBoundingClientRect().height)
    if (cand[0]) probes[t] = { tag: cand[0].tagName, ...m(cand[0]) }
  }

  // images: <img> and background-image
  const imgs = []
  for (const el of document.querySelectorAll('img')) {
    if (el.offsetParent === null) continue
    const r = el.getBoundingClientRect()
    if (r.width < 40) continue
    imgs.push({ type: 'img', src: el.currentSrc || el.src, x: Math.round(r.left), y: Math.round(r.top + window.scrollY), w: Math.round(r.width), h: Math.round(r.height), naturalW: el.naturalWidth, naturalH: el.naturalHeight, alt: (el.alt || '').slice(0, 40) })
  }
  for (const el of document.querySelectorAll('body *')) {
    const bg = cs(el).backgroundImage
    if (bg && bg.startsWith('url(')) {
      const r = el.getBoundingClientRect()
      if (r.width < 80 || r.height < 80) continue
      imgs.push({ type: 'bg', src: bg.slice(4, -1).replace(/['"]/g, ''), x: Math.round(r.left), y: Math.round(r.top + window.scrollY), w: Math.round(r.width), h: Math.round(r.height) })
    }
  }

  // section background colors sampled down the page
  const samples = []
  for (let yy = 0; yy < document.body.scrollHeight; yy += 600) {
    const el = document.elementFromPoint(720, Math.min(yy - window.scrollY, 800))
    samples.push({ y: yy })
  }

  return {
    pageHeight: document.body.scrollHeight,
    body: { fontFamily: body.fontFamily.slice(0, 80), color: body.color, background: body.backgroundColor },
    headings,
    probes,
    images: imgs.slice(0, 60),
  }
})

writeFileSync(`${OUT}/measure_${name}.json`, JSON.stringify(data, null, 2))
console.log(`${name}: ${data.headings.length} headings, ${Object.keys(data.probes).length} probes, ${data.images.length} images, pageHeight=${data.pageHeight}`)
await browser.close()
