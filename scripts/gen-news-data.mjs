// 本家スクレイプ済みの実記事メタ(audit/news-p*.json)からサムネをDLし、
// src/content/news/archive.ts を実データで生成する。
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const all = ['1', '2', '3'].flatMap((n) =>
  JSON.parse(fs.readFileSync(path.join(root, `audit/news-p${n}.json`), 'utf8')),
)

// URL→ローカルファイル名（basename）
const outDir = path.join(root, 'public/assets/v/news')
fs.mkdirSync(outDir, { recursive: true })
const localName = (url) => {
  // uploads/YYYY/MM/file.ext → YYYYMM_file.ext で一意化（basename 衝突回避）
  const clean = url.split('?')[0]
  const m = clean.match(/uploads\/(\d{4})\/(\d{2})\/(.+)$/)
  const base = m ? `${m[1]}${m[2]}_${m[3]}` : clean.split('/').pop()
  return base.replace(/[^a-zA-Z0-9._-]/g, '_')
}

const uniq = [...new Set(all.map((a) => a.img))]
let ok = 0,
  fail = 0
for (const url of uniq) {
  const file = path.join(outDir, localName(url))
  if (fs.existsSync(file) && fs.statSync(file).size > 0) {
    ok++
    continue
  }
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    const buf = Buffer.from(await res.arrayBuffer())
    fs.writeFileSync(file, buf)
    ok++
  } catch (e) {
    fail++
    console.error('FAIL', url, e.message)
  }
}
console.log(`thumbs: ${ok} ok / ${fail} fail / ${uniq.length} total`)

// TS データ生成（重複除去・日付降順）
const seen = new Set()
const items = all
  .filter((a) => {
    const k = a.url
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
  .map((a) => ({
    date: a.date,
    title: a.title,
    url: a.url,
    thumb: 'news/' + localName(a.img),
    category: a.category || 'お知らせ',
    tags: a.tags || [],
  }))

const ts = `// 本家 valuence.inc/news/ からスクレイプした実記事メタ(2025.06〜2026.06、${items.length}件)。
// scripts/gen-news-data.mjs で生成。サムネは public/assets/v/news/ にローカル取得済み。
export interface NewsItem {
  date: string
  title: string
  url: string
  thumb: string
  category: string
  tags: string[]
}

export const NEWS_ITEMS: NewsItem[] = ${JSON.stringify(items, null, 2)}

export const NEWS_CATEGORIES = ['All', ...Array.from(new Set(NEWS_ITEMS.map((n) => n.category)))]
`
const outFile = path.join(root, 'src/content/news/archive.ts')
fs.mkdirSync(path.dirname(outFile), { recursive: true })
fs.writeFileSync(outFile, ts)
console.log(`wrote src/content/news/archive.ts (${items.length} items)`)
