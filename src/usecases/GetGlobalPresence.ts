import type { ContentRepository } from '@/repositories/ContentRepository'
import type { GlobalPresenceService } from '@/services/GlobalPresenceService'
import type { GlobalPresenceDTO } from '@/usecases/dto'

export class GetGlobalPresence {
  constructor(
    private readonly repo: ContentRepository,
    private readonly service: GlobalPresenceService,
  ) {}

  execute(): GlobalPresenceDTO {
    const countries = this.repo.getCountryPresences()
    return {
      countries: countries.map((c) => ({
        nameEn: c.nameEn,
        nameJa: c.nameJa,
        lat: c.coordinate.latitude,
        lng: c.coordinate.longitude,
        svgX: c.coordinate.toSvgX(),
        svgY: c.coordinate.toSvgY(),
        total: c.stores.total,
        hasStores: c.hasStores(),
      })),
      totalLocations: this.service.totalLocations(countries),
      totalCountries: this.service.totalCountries(countries),
    }
  }
}
