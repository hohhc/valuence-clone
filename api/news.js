// Vercel serverless function: 本家WordPressのRSS(/feed/)をサーバー側取得しJSON化。
export default async function handler(_req, res) {
  try {
    const r = await fetch('https://www.valuence.inc/feed/', { headers: { 'User-Agent': 'Mozilla/5.0' } })
    const xml = await r.text()
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 12).map((mm) => {
      const b = mm[1]
      const g = (t) => {
        const x = b.match(new RegExp('<' + t + '[^>]*>([\\s\\S]*?)</' + t + '>'))
        return x ? x[1].replace(/<!\[CDATA\[|\]\]>/g, '').trim() : ''
      }
      return { title: g('title'), link: g('link'), date: g('pubDate'), category: g('category') }
    })
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1800')
    res.status(200).json({ items })
  } catch (e) {
    res.status(502).json({ error: String(e) })
  }
}
