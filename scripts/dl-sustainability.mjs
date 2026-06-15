import { readFileSync, writeFileSync, existsSync } from 'node:fs'
const list = readFileSync('/Users/hayatonakashima/Downloads/valuence-clone/specs/sustainability/assets.txt', 'utf8').split('\n').map(s => s.trim()).filter(Boolean)
for (const url of list) {
  const base = url.split('/').pop()
  const out = `/Users/hayatonakashima/Downloads/valuence-clone/public/assets/v/${base}`
  if (existsSync(out)) { console.log('exists', base); continue }
  try {
    const res = await fetch(url)
    if (!res.ok) { console.log('FAIL', base, res.status); continue }
    const buf = Buffer.from(await res.arrayBuffer())
    writeFileSync(out, buf)
    console.log('ok', base, buf.length)
  } catch (e) { console.log('ERR', base, e.message) }
}
