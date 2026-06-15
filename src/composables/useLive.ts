/**
 * ライブAPI(/api/*)をタイムアウト付きで取得。失敗時(ローカルdev等)は fallback。
 * デプロイ後はサーバーレス関数が応答し本物のライブデータになる。
 */
export async function fetchJson<T>(url: string, fallback: T, ms = 4500): Promise<T> {
  try {
    const ctrl = new AbortController()
    const id = setTimeout(() => ctrl.abort(), ms)
    const r = await fetch(url, { signal: ctrl.signal })
    clearTimeout(id)
    if (!r.ok) throw new Error(`HTTP ${r.status}`)
    return (await r.json()) as T
  } catch {
    return fallback
  }
}
