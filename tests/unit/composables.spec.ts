import { formatDateTime } from '@/composables/useDateTime'

describe('formatDateTime', () => {
  it('日付と時刻をゼロ埋め整形', () => {
    const d = new Date(2026, 5, 8, 9, 5, 3) // 2026.06.08 09:05:03
    expect(formatDateTime(d)).toEqual({ date: '2026.06.08', time: '09:05:03' })
  })
})
