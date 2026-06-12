import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const OUT = '/tmp/shots'
mkdirSync(OUT, { recursive: true })

const autoScroll = async (page) => {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let total = 0
      const step = 400
      const timer = setInterval(() => {
        window.scrollBy(0, step)
        total += step
        if (total >= document.body.scrollHeight + 1000) {
          clearInterval(timer)
          resolve()
        }
      }, 120)
    })
  })
  await page.evaluate(() => window.scrollTo(0, 0))
  await new Promise((r) => setTimeout(r, 1200))
}

const shoot = async (browser, name, url, { waitLoader = 0 } = {}) => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
  } catch (e) {
    console.log(`${name}: goto warning: ${e.message}`)
  }
  if (waitLoader) await new Promise((r) => setTimeout(r, waitLoader))
  await autoScroll(page)
  await page.screenshot({ path: `${OUT}/${name}_full.png`, fullPage: true })
  console.log(`${name}: full-page saved`)
  return page
}

const browser = await chromium.launch()

// Clone — capture per-section crops by id too
const clonePage = await shoot(browser, 'clone', 'http://localhost:5173/', { waitLoader: 4000 })
const sections = [
  ['header', 'header'],
  ['hero', '#hero'],
  ['philosophy', '#philosophy'],
  ['business', '#business'],
  ['company', '#company'],
  ['global', '#global'],
  ['numbers', '#numbers'],
  ['news', '#news'],
  ['group', '#group'],
  ['recruit', '#recruit'],
  ['footer', 'footer'],
]
for (const [label, sel] of sections) {
  const el = await clonePage.$(sel)
  if (el) {
    await el.scrollIntoViewIfNeeded()
    await new Promise((r) => setTimeout(r, 600))
    await el.screenshot({ path: `${OUT}/clone_sec_${label}.png` }).catch((e) => console.log(`${label}: ${e.message}`))
  }
}
console.log('clone sections saved')

// Original
await shoot(browser, 'orig', 'https://www.valuence.inc/', { waitLoader: 3000 })

await browser.close()
console.log('DONE')
