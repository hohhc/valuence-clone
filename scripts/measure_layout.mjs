import { chromium } from 'playwright'
import { writeFileSync } from 'node:fs'

const name = process.argv[2] || 'orig'
const url = process.argv[3] || 'https://www.valuence.inc/'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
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

const data = await page.evaluate(() => {
  const cs = (el) => getComputedStyle(el)
  const headingText = (el) => {
    const h = el.querySelector('h1,h2,h3')
    return h ? (h.innerText || '').trim().slice(0, 24).replace(/\s+/g, ' ') : ''
  }
  // top-level tall blocks
  const blocks = [...document.querySelectorAll('body section, body main > div, main section, #main section, .l-main section, body > div > section')]
  const seen = new Set()
  const sections = []
  for (const el of blocks) {
    const r = el.getBoundingClientRect()
    if (r.height < 250 || r.width < 800) continue
    const key = Math.round(r.top + window.scrollY) + ':' + Math.round(r.height)
    if (seen.has(key)) continue
    seen.add(key)
    const s = cs(el)
    sections.push({
      tag: el.tagName,
      cls: (el.className || '').toString().slice(0, 30),
      top: Math.round(r.top + window.scrollY),
      height: Math.round(r.height),
      padT: s.paddingTop,
      padB: s.paddingBottom,
      mT: s.marginTop,
      mB: s.marginBottom,
      bg: s.backgroundColor,
      heading: headingText(el),
    })
  }
  sections.sort((a, b) => a.top - b.top)

  // keyframes + relevant transitions
  const keyframes = []
  for (const sheet of document.styleSheets) {
    let rules
    try { rules = sheet.cssRules } catch { continue }
    if (!rules) continue
    for (const rule of rules) {
      if (rule.type === CSSRule.KEYFRAMES_RULE) keyframes.push(rule.name)
    }
  }

  // animated/transitioned elements: sample transition props on headings & images
  const probes = []
  for (const el of document.querySelectorAll('h1,h2,h3,img,[class*="fade"],[class*="anim"]')) {
    const s = cs(el)
    if ((s.transitionDuration && s.transitionDuration !== '0s') || (s.animationName && s.animationName !== 'none')) {
      probes.push({
        tag: el.tagName,
        text: (el.innerText || el.alt || '').trim().slice(0, 20),
        transition: `${s.transitionProperty} ${s.transitionDuration} ${s.transitionTimingFunction}`.slice(0, 70),
        animation: `${s.animationName} ${s.animationDuration} ${s.animationTimingFunction}`.slice(0, 60),
        transform: s.transform.slice(0, 30),
        opacity: s.opacity,
      })
    }
    if (probes.length > 25) break
  }

  return { pageHeight: document.body.scrollHeight, sections, keyframes: [...new Set(keyframes)].slice(0, 40), animProbes: probes }
})

writeFileSync(`/tmp/shots/layout_${name}.json`, JSON.stringify(data, null, 2))
console.log(`${name}: ${data.sections.length} sections, ${data.keyframes.length} keyframes, ${data.animProbes.length} animated`)
await browser.close()
