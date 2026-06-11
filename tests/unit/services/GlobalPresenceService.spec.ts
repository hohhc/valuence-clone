import { GlobalPresenceService } from '@/services/GlobalPresenceService'
import { CountryPresence } from '@/models/entities'
import { GeoCoordinate } from '@/models/value-objects/GeoCoordinate'
import { StoreCount } from '@/models/value-objects/StoreCount'

const country = (en: string, lat: number, lng: number, allu: number, nanboya = 0, others = 0) =>
  new CountryPresence(en, en, GeoCoordinate.create(lat, lng), StoreCount.create(allu, nanboya, others))

describe('GlobalPresenceService', () => {
  const service = new GlobalPresenceService()
  const countries = [
    country('Japan', 35, 139, 5, 131, 8), // 144
    country('Korea', 37, 127, 2), // 2
    country('England', 51, 0, 0), // 0 — 店舗なし
  ]

  it('totalLocations を計算', () => {
    expect(service.totalLocations(countries)).toBe(146)
  })

  it('totalCountries は店舗のある国のみ数える', () => {
    expect(service.totalCountries(countries)).toBe(2)
  })
})
