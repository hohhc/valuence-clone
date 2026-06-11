import type {
  BusinessCategory,
  CountryPresence,
  NewsArticle,
  StatCategory,
  GroupCompany,
  HeroSlide,
} from '../models/entities'

/**
 * コンテンツ取得のリポジトリ境界（インターフェース）。
 */
export interface ContentRepository {
  getHeroSlides(): HeroSlide[]
  getBusinessCategories(): BusinessCategory[]
  getCountryPresences(): CountryPresence[]
  getStatCategories(): StatCategory[]
  getNewsArticles(): NewsArticle[]
  getGroupCompanies(): GroupCompany[]
}
