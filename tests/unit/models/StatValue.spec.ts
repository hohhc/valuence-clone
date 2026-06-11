import { StatValue } from '@/models/value-objects/StatValue'

describe('StatValue', () => {
  it('整数をカンマ区切りで整形する', () => {
    expect(StatValue.create(1124).format()).toBe('1,124')
  })

  it('カンマ不要な小さい整数', () => {
    expect(StatValue.create(500).format()).toBe('500')
  })

  it('小数桁を保持する', () => {
    expect(StatValue.create(84.8, 1).format()).toBe('84.8')
    expect(StatValue.create(31.5, 1).format()).toBe('31.5')
  })

  it('接尾辞をつける', () => {
    expect(StatValue.create(47.8, 1, '%').format()).toBe('47.8%')
  })

  it('途中値を同じ書式で整形する（カウントアップ用）', () => {
    const v = StatValue.create(1124)
    expect(v.formatValue(562)).toBe('562')
    expect(v.formatValue(1000)).toBe('1,000')
  })

  it('不正な数値を拒否する', () => {
    expect(() => StatValue.create(NaN)).toThrow()
    expect(() => StatValue.create(100, -1)).toThrow()
  })
})
