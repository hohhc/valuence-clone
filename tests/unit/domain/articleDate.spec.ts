import { parseArticleDate, formatArticleDate, isRecent } from '@/domain/articleDate'

describe('domain/articleDate', () => {
  it('YYYY.MM.DD で整形する', () => {
    expect(formatArticleDate(parseArticleDate('2026-06-08'))).toBe('2026.06.08')
  })

  it('一桁の月日をゼロ埋めする', () => {
    expect(formatArticleDate(parseArticleDate('2026-01-05'))).toBe('2026.01.05')
  })

  it('不正な日付を拒否する', () => {
    expect(() => parseArticleDate('not-a-date')).toThrow()
  })

  it('30日以内は最近と判定する', () => {
    const now = new Date('2026-06-12')
    expect(isRecent(parseArticleDate('2026-06-08'), now)).toBe(true)
    expect(isRecent(parseArticleDate('2026-01-01'), now)).toBe(false)
  })
})
