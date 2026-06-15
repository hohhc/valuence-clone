// Vercel serverless function: バリュエンスHD(東証9270)のライブ株価。
// Yahoo Finance chart APIをサーバー側で取得しCORS回避してJSON返却。
export default async function handler(_req, res) {
  try {
    const r = await fetch(
      'https://query1.finance.yahoo.com/v8/finance/chart/9270.T?interval=1d&range=5d',
      { headers: { 'User-Agent': 'Mozilla/5.0' } },
    )
    const j = await r.json()
    const m = j?.chart?.result?.[0]?.meta
    if (!m) throw new Error('no meta')
    const price = m.regularMarketPrice
    const prev = m.chartPreviousClose
    const change = price - prev
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=300')
    res.status(200).json({
      symbol: '9270',
      name: m.shortName || 'VALUENCE HOLDINGS INC',
      price,
      prevClose: prev,
      change: Math.round(change * 10) / 10,
      changePct: Math.round((change / prev) * 10000) / 100,
      currency: m.currency || 'JPY',
      time: m.regularMarketTime,
    })
  } catch (e) {
    res.status(502).json({ error: String(e) })
  }
}
