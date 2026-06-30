import { NewsCategory, categoryLabel, categoryFromLabel, normalizeCategoryLabel } from '@/domain/newsCategory'

describe('domain/newsCategory', () => {
  it('ラベル変換', () => {
    expect(categoryLabel(NewsCategory.PRESS_RELEASE)).toBe('プレスリリース')
    expect(categoryLabel(NewsCategory.NOTICE)).toBe('お知らせ')
  })
  it('文字列から変換、未知はプレスリリースにフォールバック', () => {
    expect(categoryFromLabel('お知らせ')).toBe(NewsCategory.NOTICE)
    expect(categoryFromLabel('謎')).toBe(NewsCategory.PRESS_RELEASE)
  })
  it('生ラベルを正規表示ラベルへ正規化', () => {
    expect(normalizeCategoryLabel('プレスリリース')).toBe('プレスリリース')
    expect(normalizeCategoryLabel('謎')).toBe('プレスリリース')
  })
})
