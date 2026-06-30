import { InMemoryContentRepository } from '@/repositories/InMemoryContentRepository'
import { GlobalPresenceService } from '@/services/GlobalPresenceService'
import { GetBusinessCategories } from '@/usecases/GetBusinessCategories'
import { GetGlobalPresence } from '@/usecases/GetGlobalPresence'
import { GetRecentNews } from '@/usecases/GetRecentNews'
import { GetCorporateStats } from '@/usecases/GetCorporateStats'

const repo = new InMemoryContentRepository()

describe('GetBusinessCategories', () => {
  it('8カテゴリを返し count が items 数と一致', () => {
    const cats = new GetBusinessCategories(repo).execute()
    expect(cats).toHaveLength(8)
    const purchasing = cats.find((c) => c.key === 'purchasing')!
    expect(purchasing.count).toBe(3)
    expect(purchasing.items[0].nameEn).toBe('NANBOYA')
  })
})

describe('GetGlobalPresence', () => {
  it('totalLocations=188相当の合計とsvg座標を返す', () => {
    const dto = new GetGlobalPresence(repo, new GlobalPresenceService()).execute()
    expect(dto.totalCountries).toBe(14) // 店舗のある国のみ（England/USを除く16ヶ国）
    const japan = dto.countries.find((c) => c.nameEn === 'Japan')!
    expect(japan.total).toBe(144)
    expect(japan.svgX).toBeGreaterThan(50) // 東経 → 中央より右
    expect(japan.svgX).toBeLessThanOrEqual(100)
  })
})

describe('GetRecentNews', () => {
  it('日付を整形しisRecentを判定', () => {
    const news = new GetRecentNews(repo).execute(new Date('2026-06-12'))
    expect(news[0].date).toBe('2026.06.08')
    expect(news[0].categoryLabel).toBe('プレスリリース')
    expect(news[0].isRecent).toBe(true)
  })
})

describe('GetCorporateStats', () => {
  it('整形済み文字列と目標値を保持', () => {
    const stats = new GetCorporateStats(repo).execute()
    const business = stats.find((s) => s.groupEn === 'Business')!
    const netSales = business.items.find((i) => i.labelEn === 'Net Sales')!
    expect(netSales.formatted).toBe('848億円')
    expect(netSales.target).toBe(848)
    const employees = stats
      .flatMap((s) => s.items)
      .find((i) => i.labelEn === 'Employees')!
    expect(employees.formatted).toBe('1,124名')
  })
})
