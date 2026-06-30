import { formatStatValue } from '@/domain/statValue'

describe('domain/statValue', () => {
  it('整数をカンマ区切りで整形する', () => {
    expect(formatStatValue(1124)).toBe('1,124')
  })

  it('カンマ不要な小さい整数', () => {
    expect(formatStatValue(500)).toBe('500')
  })

  it('小数桁を保持する', () => {
    expect(formatStatValue(84.8, 1)).toBe('84.8')
    expect(formatStatValue(31.5, 1)).toBe('31.5')
  })

  it('接尾辞をつける', () => {
    expect(formatStatValue(47.8, 1, '%')).toBe('47.8%')
  })

  it('途中値を同じ書式で整形する（カウントアップ用）', () => {
    expect(formatStatValue(562, 0)).toBe('562')
    expect(formatStatValue(1000, 0)).toBe('1,000')
  })
})
