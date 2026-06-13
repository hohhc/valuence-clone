import type { BusinessCategoryKey } from '../../models/entities'

export interface BusinessItemDTO {
  nameEn: string
  nameJa: string
  description: string
  image: string
  logo?: string
  url?: string
}

export interface BusinessCategoryDTO {
  key: BusinessCategoryKey
  labelEn: string
  labelJa: string
  count: number
  items: BusinessItemDTO[]
}

export interface CountryPresenceDTO {
  nameEn: string
  nameJa: string
  lat: number
  lng: number
  svgX: number
  svgY: number
  total: number
  hasStores: boolean
}

export interface GlobalPresenceDTO {
  countries: CountryPresenceDTO[]
  totalLocations: number
  totalCountries: number
}

export interface NewsArticleDTO {
  categoryLabel: string
  date: string
  title: string
  company: string
  image: string
  isRecent: boolean
  url?: string
}

export interface StatItemDTO {
  labelEn: string
  labelJa: string
  /** カウントアップ目標値 */
  target: number
  decimals: number
  suffix: string
  /** 整形済み最終表示文字列 */
  formatted: string
}

export interface StatCategoryDTO {
  groupEn: string
  groupJa: string
  items: StatItemDTO[]
}

export interface GroupCompanyDTO {
  nameEn: string
  nameJa: string
  description: string
  image: string
  logo?: string
  url?: string
}

export interface HeroSlideDTO {
  image: string
  alt: string
}
