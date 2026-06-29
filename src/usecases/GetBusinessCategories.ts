import type { ContentRepository } from '@/repositories/ContentRepository'
import type { BusinessCategoryDTO } from '@/usecases/dto'

export class GetBusinessCategories {
  constructor(private readonly repo: ContentRepository) {}

  execute(): BusinessCategoryDTO[] {
    return this.repo.getBusinessCategories().map((cat) => ({
      key: cat.key,
      labelEn: cat.labelEn,
      labelJa: cat.labelJa,
      count: cat.count,
      items: cat.items.map((it) => ({
        nameEn: it.brand.nameEn,
        nameJa: it.brand.nameJa,
        description: it.description,
        image: it.image,
        logo: it.logo,
        url: it.url,
      })),
    }))
  }
}
