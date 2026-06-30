import {
  getHeroSlides,
  getBusinessCategories,
  getGlobalPresence,
  getRecentNews,
  getCorporateStats,
  getGroupCompanies,
} from '@/content/home'

describe('content/home selectors', () => {
  it('getBusinessCategories: 8カテゴリ・count は items 数', () => {
    const cats = getBusinessCategories()
    expect(cats).toHaveLength(8)
    const purchasing = cats.find((c) => c.key === 'purchasing')!
    expect(purchasing.count).toBe(3)
    expect(purchasing.items[0].nameEn).toBe('NANBOYA')
  })

  it('getGlobalPresence: 合計とsvg座標', () => {
    const dto = getGlobalPresence()
    expect(dto.totalCountries).toBe(14)
    const japan = dto.countries.find((c) => c.nameEn === 'Japan')!
    expect(japan.total).toBe(144)
    expect(japan.svgX).toBeGreaterThan(50)
    expect(japan.svgX).toBeLessThanOrEqual(100)
  })

  it('getRecentNews: 日付整形・カテゴリラベル・isRecent', () => {
    const news = getRecentNews(new Date('2026-06-12'))
    expect(news[0].date).toBe('2026.06.08')
    expect(news[0].categoryLabel).toBe('プレスリリース')
    expect(news[0].isRecent).toBe(true)
  })

  it('getCorporateStats: 整形済み文字列と目標値', () => {
    const stats = getCorporateStats()
    const business = stats.find((s) => s.groupEn === 'Business')!
    const netSales = business.items.find((i) => i.labelEn === 'Net Sales')!
    expect(netSales.formatted).toBe('848億円')
    expect(netSales.target).toBe(848)
    const employees = stats.flatMap((s) => s.items).find((i) => i.labelEn === 'Employees')!
    expect(employees.formatted).toBe('1,124名')
  })

  it('getHeroSlides / getGroupCompanies', () => {
    expect(getHeroSlides().length).toBeGreaterThan(0)
    expect(getHeroSlides()[0].alt).toBe('Circular Design 1')
    expect(getGroupCompanies()[0].nameEn).toBe('Valuence Japan Inc.')
  })
})
