// TEMP: content/home の selector が旧 usecases と完全一致(全文字列含む)であることを
// 機械保証する移行用テスト。P6 完了(旧配管削除)時に削除する。
import { InMemoryContentRepository } from '@/repositories/InMemoryContentRepository'
import { GlobalPresenceService } from '@/services/GlobalPresenceService'
import { GetHeroSlides } from '@/usecases/GetHeroSlides'
import { GetBusinessCategories } from '@/usecases/GetBusinessCategories'
import { GetGlobalPresence } from '@/usecases/GetGlobalPresence'
import { GetRecentNews } from '@/usecases/GetRecentNews'
import { GetCorporateStats } from '@/usecases/GetCorporateStats'
import { GetGroupCompanies } from '@/usecases/GetGroupCompanies'
import * as home from '@/content/home'

const repo = new InMemoryContentRepository()
const now = new Date('2026-06-12')

describe('content/home selectors ≡ 旧 usecases (DTO 完全一致)', () => {
  it('getHeroSlides', () => {
    expect(home.getHeroSlides()).toEqual(new GetHeroSlides(repo).execute())
  })
  it('getBusinessCategories', () => {
    expect(home.getBusinessCategories()).toEqual(new GetBusinessCategories(repo).execute())
  })
  it('getGlobalPresence', () => {
    expect(home.getGlobalPresence()).toEqual(
      new GetGlobalPresence(repo, new GlobalPresenceService()).execute(),
    )
  })
  it('getRecentNews', () => {
    expect(home.getRecentNews(now)).toEqual(new GetRecentNews(repo).execute(now))
  })
  it('getCorporateStats', () => {
    expect(home.getCorporateStats()).toEqual(new GetCorporateStats(repo).execute())
  })
  it('getGroupCompanies', () => {
    expect(home.getGroupCompanies()).toEqual(new GetGroupCompanies(repo).execute())
  })
})
