import { CategoryBadge, NewsCategory } from '@/models/value-objects/CategoryBadge'
import { FiscalYear } from '@/models/value-objects/FiscalYear'
import { GeoCoordinate } from '@/models/value-objects/GeoCoordinate'
import { StoreCount } from '@/models/value-objects/StoreCount'
import { ExternalUrl } from '@/models/value-objects/ExternalUrl'

describe('CategoryBadge', () => {
  it('ラベル変換', () => {
    expect(CategoryBadge.of(NewsCategory.PRESS_RELEASE).label).toBe('プレスリリース')
    expect(CategoryBadge.of(NewsCategory.NOTICE).label).toBe('お知らせ')
  })
  it('文字列から変換、未知はプレスリリースにフォールバック', () => {
    expect(CategoryBadge.fromString('お知らせ').value).toBe(NewsCategory.NOTICE)
    expect(CategoryBadge.fromString('謎').value).toBe(NewsCategory.PRESS_RELEASE)
  })
})

describe('FiscalYear', () => {
  it('FY8/2025 形式', () => {
    expect(FiscalYear.create(2025, 8).format()).toBe('FY8/2025')
  })
  it('月範囲外を拒否', () => {
    expect(() => FiscalYear.create(2025, 13)).toThrow()
    expect(() => FiscalYear.create(2025, 0)).toThrow()
  })
})

describe('GeoCoordinate', () => {
  it('経度0は水平中央(50%)', () => {
    expect(GeoCoordinate.create(0, 0).toSvgX()).toBe(50)
  })
  it('緯度90は上端(0%)', () => {
    expect(GeoCoordinate.create(90, 0).toSvgY()).toBe(0)
  })
  it('範囲外を拒否', () => {
    expect(() => GeoCoordinate.create(91, 0)).toThrow()
    expect(() => GeoCoordinate.create(0, 181)).toThrow()
  })
  it('境界値はOK', () => {
    expect(() => GeoCoordinate.create(90, 180)).not.toThrow()
    expect(() => GeoCoordinate.create(-90, -180)).not.toThrow()
  })
})

describe('StoreCount', () => {
  it('total を計算', () => {
    expect(StoreCount.create(5, 131, 8).total).toBe(144)
  })
  it('hasStores 判定', () => {
    expect(StoreCount.create(0, 0, 0).hasStores()).toBe(false)
    expect(StoreCount.create(2).hasStores()).toBe(true)
  })
  it('未指定は0', () => {
    expect(StoreCount.create().total).toBe(0)
  })
})

describe('ExternalUrl', () => {
  it('有効URLを生成', () => {
    expect(ExternalUrl.create('https://valuence.inc').value).toBe('https://valuence.inc')
  })
  it('不正URLを拒否', () => {
    expect(() => ExternalUrl.create('not a url')).toThrow()
    expect(() => ExternalUrl.create('ftp://x.com')).toThrow()
  })
})
