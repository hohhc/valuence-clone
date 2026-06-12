import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const OUT = '/tmp/shots'
mkdirSync(OUT, { recursive: true })
const BAND = 1100
const W = 1440

const autoScroll = async (page) => {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let total = 0
      const timer = setInterval(() => {
        window.scrollBy(0, 400)
        total += 400
        if (total >= document.body.scrollHeight + 1000) {
          clearInterval(timer)
          resolve()
        }
      }, 100)
    })
  })
  await page.evaluate(() => window.scrollTo(0, 0))
  await new Promise((r) => setTimeout(r, 1000))
}

const bandShoot = async (browser, name, url, wait = 3000) => {
  const page = await browser.newPage({ viewport: { width: W, height: BAND } })
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
  } catch (e) {
    console.log(`${name}: ${e.message}`)
  }
  await new Promise((r) => setTimeout(r, wait))
  await autoScroll(page)
  const height = await page.evaluate(() => document.body.scrollHeight)
  let i = 0
  for (let y = 0; y < height; y += BAND) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y)
    await new Promise((r) => setTimeout(r, 350))
    // viewport全体を撮る（clipを使わない）→ 現在のバンドがそのまま画像になる
    await page.screenshot({ path: `${OUT}/${name}_b${String(i).padStart(2, '0')}.png` })
    i++
    if (i > 30) break
  }
  console.log(`${name}: ${i} bands, height=${height}`)
  await page.close()
}

const browser = await chromium.launch()
const target = process.argv[2]
if (!target || target === 'orig')
  await bandShoot(browser, 'orig', 'https://www.valuence.inc/', 3500)
if (!target || target === 'clone')
  await bandShoot(browser, 'clone', 'http://localhost:5173/', 4000)
await browser.close()
console.log('DONE')
