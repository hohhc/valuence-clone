import { toSvgX, toSvgY } from '@/domain/geoCoordinate'

describe('domain/geoCoordinate', () => {
  it('経度0は水平中央(50%)', () => {
    expect(toSvgX(0)).toBe(50)
  })
  it('経度の東西端', () => {
    expect(toSvgX(180)).toBe(100)
    expect(toSvgX(-180)).toBe(0)
  })
  it('緯度90は上端(0%)、-90は下端(100%)', () => {
    expect(toSvgY(90)).toBe(0)
    expect(toSvgY(-90)).toBe(100)
  })
  it('緯度0は垂直中央(50%)', () => {
    expect(toSvgY(0)).toBe(50)
  })
})
