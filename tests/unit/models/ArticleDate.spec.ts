import { ArticleDate } from '@/models/value-objects/ArticleDate'

describe('ArticleDate', () => {
  it('YYYY.MM.DD で整形する', () => {
    expect(ArticleDate.fromString('2026-06-08').format()).toBe('2026.06.08')
  })

  it('一桁の月日をゼロ埋めする', () => {
    expect(ArticleDate.fromString('2026-01-05').format()).toBe('2026.01.05')
  })

  it('不正な日付を拒否する', () => {
    expect(() => ArticleDate.fromString('not-a-date')).toThrow()
  })

  it('30日以内は最近と判定する', () => {
    const now = new Date('2026-06-12')
    expect(ArticleDate.fromString('2026-06-08').isRecent(now)).toBe(true)
    expect(ArticleDate.fromString('2026-01-01').isRecent(now)).toBe(false)
  })
})
