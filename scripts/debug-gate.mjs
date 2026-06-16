// 実機デバッグゲート: 全ルートを実ブラウザで巡回し、JSエラー/壊れ画像/横スクロール(390px)を検査。
// 使い方: node scripts/debug-gate.mjs [baseUrl]
import { chromium } from 'playwright'

const BASE = process.argv[2] || 'http://localhost:5173'
const ROUTES = ['/', '/company', '/philosophy', '/business', '/news', '/ir', '/sustainability', '/recruit', '/contact', '/nonexistent-404']

const browser = await chromium.launch()
let failures = 0

for (const route of ROUTES) {
  const url = BASE + route
  // --- desktop: console errors + broken images ---
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(url, { waitUntil: 'networkidle' }).catch((e) => errors.push('NAV ' + e.message))
  await page.waitForTimeout(800)
  const broken = await page.evaluate(() =>
    [...document.querySelectorAll('img')]
      .filter((i) => i.complete && i.naturalWidth === 0)
      .map((i) => i.currentSrc || i.src),
  )
  await page.close()

  // --- mobile 390px: horizontal overflow ---
  const m = await browser.newPage({ viewport: { width: 390, height: 800 } })
  await m.goto(url, { waitUntil: 'networkidle' }).catch(() => {})
  await m.waitForTimeout(500)
  const overflow = await m.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  await m.close()

  const ok = errors.length === 0 && broken.length === 0 && overflow <= 1
  if (!ok) failures++
  console.log(`${ok ? '✓' : '✗'} ${route.padEnd(22)} errors=${errors.length} broken=${broken.length} overflow390=${overflow}px`)
  if (errors.length) console.log('    JS:', errors.slice(0, 3).join(' | '))
  if (broken.length) console.log('    IMG:', broken.slice(0, 3).join(' | '))
}

await browser.close()
console.log(failures === 0 ? '\nGATE PASS ✓' : `\nGATE FAIL ✗ (${failures} routes)`)
process.exit(failures === 0 ? 0 : 1)
