import { storeTotal, hasStores } from '@/domain/storeCount'

describe('domain/storeCount', () => {
  it('total を計算', () => {
    expect(storeTotal(5, 131, 8)).toBe(144)
  })
  it('hasStores 判定', () => {
    expect(hasStores(0, 0, 0)).toBe(false)
    expect(hasStores(2)).toBe(true)
  })
  it('未指定は0', () => {
    expect(storeTotal()).toBe(0)
  })
})
