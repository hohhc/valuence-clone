import type { CountryPresence } from '../models/entities'

/**
 * 拠点プレゼンスのドメインサービス。
 */
export class GlobalPresenceService {
  /** 全拠点数の合計 */
  totalLocations(countries: CountryPresence[]): number {
    return countries.reduce((sum, c) => sum + c.stores.total, 0)
  }

  /** 店舗が1つ以上ある国の数 */
  totalCountries(countries: CountryPresence[]): number {
    return countries.filter((c) => c.hasStores()).length
  }
}
