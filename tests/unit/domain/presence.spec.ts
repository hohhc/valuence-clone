import { totalLocations, totalCountries } from '@/domain/presence'

describe('domain/presence', () => {
  const countries = [
    { allu: 5, nanboya: 131, others: 8 }, // 144
    { allu: 2 }, // 2
    { allu: 0, nanboya: 0, others: 0 }, // 0（店舗なし）
  ]
  it('全拠点数の合計', () => {
    expect(totalLocations(countries)).toBe(146)
  })
  it('店舗のある国数のみ数える', () => {
    expect(totalCountries(countries)).toBe(2)
  })
})
