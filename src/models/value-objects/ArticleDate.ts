/**
 * 記事日付の値オブジェクト。format() は "YYYY.MM.DD"。
 */
const RECENT_THRESHOLD_DAYS = 30

export class ArticleDate {
  private constructor(private readonly date: Date) {}

  static create(date: Date): ArticleDate {
    if (Number.isNaN(date.getTime())) {
      throw new Error('ArticleDate: invalid date')
    }
    return new ArticleDate(date)
  }

  static fromString(iso: string): ArticleDate {
    return ArticleDate.create(new Date(iso))
  }

  get value(): Date {
    return this.date
  }

  format(): string {
    const y = this.date.getFullYear()
    const m = String(this.date.getMonth() + 1).padStart(2, '0')
    const d = String(this.date.getDate()).padStart(2, '0')
    return `${y}.${m}.${d}`
  }

  isRecent(now: Date): boolean {
    const diffMs = now.getTime() - this.date.getTime()
    const diffDays = diffMs / (1000 * 60 * 60 * 24)
    return diffDays >= 0 && diffDays <= RECENT_THRESHOLD_DAYS
  }
}
