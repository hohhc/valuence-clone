/**
 * 記事日付ドメイン（純関数）。format は "YYYY.MM.DD"、isRecent は 0〜30 日以内。
 * 旧 value-objects/ArticleDate の振る舞いを純関数として保持。
 */
const RECENT_THRESHOLD_DAYS = 30

export function parseArticleDate(iso: string): Date {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) {
    throw new Error(`articleDate: invalid date "${iso}"`)
  }
  return date
}

export function formatArticleDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}.${m}.${d}`
}

export function isRecent(date: Date, now: Date): boolean {
  const diffDays = (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
  return diffDays >= 0 && diffDays <= RECENT_THRESHOLD_DAYS
}
