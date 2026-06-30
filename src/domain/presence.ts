/**
 * 拠点プレゼンスの集計（純関数）。
 * 旧 services/GlobalPresenceService の振る舞いを純関数として保持。
 */
import { storeTotal, hasStores } from '@/domain/storeCount'

export interface CountryStores {
  allu: number
  nanboya?: number
  others?: number
}

/** 全拠点数の合計 */
export function totalLocations(countries: CountryStores[]): number {
  return countries.reduce((sum, c) => sum + storeTotal(c.allu, c.nanboya, c.others), 0)
}

/** 店舗が1つ以上ある国の数 */
export function totalCountries(countries: CountryStores[]): number {
  return countries.filter((c) => hasStores(c.allu, c.nanboya, c.others)).length
}
