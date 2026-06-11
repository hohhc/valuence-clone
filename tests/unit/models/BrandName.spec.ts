import { BrandName } from '@/models/value-objects/BrandName'

describe('BrandName', () => {
  it('日英を保持し display は英語名', () => {
    const b = BrandName.create('NANBOYA', 'なんぼや')
    expect(b.nameEn).toBe('NANBOYA')
    expect(b.nameJa).toBe('なんぼや')
    expect(b.display).toBe('NANBOYA')
  })

  it('空文字を拒否する', () => {
    expect(() => BrandName.create('')).toThrow()
  })

  it('スペースのみを拒否する', () => {
    expect(() => BrandName.create('   ')).toThrow()
  })
})
