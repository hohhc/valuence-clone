// 本家 Company 沿革の per-entry サムネ(audit/company-history-imgmap.json)を
// public/assets/v/history/ にDLし、年|月→ローカルファイルの対応を出力する。
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const map = JSON.parse(fs.readFileSync(path.join(root, 'audit/company-history-imgmap.json'), 'utf8'))
const outDir = path.join(root, 'public/assets/v/history')
fs.mkdirSync(outDir, { recursive: true })

const abs = (u) => (u.startsWith('http') ? u : 'https://www.valuence.inc' + u)
const localName = (u) => abs(u).split('/').pop().split('?')[0].replace(/[^a-zA-Z0-9._-]/g, '_')

const out = {}
let ok = 0,
  fail = 0
for (const e of map) {
  const file = path.join(outDir, localName(e.img))
  if (!fs.existsSync(file) || fs.statSync(file).size === 0) {
    try {
      const res = await fetch(abs(e.img), { headers: { 'User-Agent': 'Mozilla/5.0' } })
      if (!res.ok) throw new Error('HTTP ' + res.status)
      fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()))
      ok++
    } catch (err) {
      fail++
      console.error('FAIL', e.img, err.message)
      continue
    }
  } else ok++
  out[`${e.year}|${e.month}`] = 'history/' + localName(e.img)
}
console.log(`history thumbs: ${ok} ok / ${fail} fail`)
console.log('MAP=' + JSON.stringify(out, null, 2))
fs.writeFileSync(path.join(root, 'audit/history-thumb-map.json'), JSON.stringify(out, null, 2))
