import type { BrandName } from '../value-objects/BrandName'
import type { ArticleDate } from '../value-objects/ArticleDate'
import type { CategoryBadge } from '../value-objects/CategoryBadge'
import type { StatValue } from '../value-objects/StatValue'
import type { GeoCoordinate } from '../value-objects/GeoCoordinate'
import type { StoreCount } from '../value-objects/StoreCount'

/** ビジネスカテゴリのキー（タブ） */
export type BusinessCategoryKey =
  | 'purchasing'
  | 'retail'
  | 'auction'
  | 'repair'
  | 'realEstate'
  | 'cars'
  | 'technologies'
  | 'sports'

/** 1ブランド（ビジネスアイテム） */
export interface BusinessItem {
  brand: BrandName
  description: string
  image: string
  logo?: string
  url?: string
}

/** ビジネスカテゴリ（タブ1枚） */
export class BusinessCategory {
  constructor(
    readonly key: BusinessCategoryKey,
    readonly labelEn: string,
    readonly labelJa: string,
    readonly items: BusinessItem[],
  ) {}

  get count(): number {
    return this.items.length
  }
}

/** ニュース記事 */
export interface NewsArticle {
  category: CategoryBadge
  date: ArticleDate
  title: string
  company: string
  image: string
  url?: string
}

/** 統計項目 */
export interface StatItem {
  labelEn: string
  labelJa: string
  stat: StatValue
}

/** 統計カテゴリ（Business / People） */
export interface StatCategory {
  groupEn: string
  groupJa: string
  items: StatItem[]
}

/** 国別プレゼンス */
export class CountryPresence {
  constructor(
    readonly nameEn: string,
    readonly nameJa: string,
    readonly coordinate: GeoCoordinate,
    readonly stores: StoreCount,
  ) {}

  hasStores(): boolean {
    return this.stores.hasStores()
  }
}

/** グループ会社 */
export interface GroupCompany {
  nameEn: string
  nameJa: string
  description: string
  image: string
  logo?: string
  url?: string
}

/** ニュース記事に画像を持たせるための拡張用（NewsArticleはvalue-objectで定義） */

/** ヒーロースライド */
export interface HeroSlide {
  image: string
  alt: string
}
