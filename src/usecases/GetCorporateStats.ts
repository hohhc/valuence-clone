import type { ContentRepository } from '@/repositories/ContentRepository'
import type { StatCategoryDTO } from '@/usecases/dto'

export class GetCorporateStats {
  constructor(private readonly repo: ContentRepository) {}

  execute(): StatCategoryDTO[] {
    return this.repo.getStatCategories().map((cat) => ({
      groupEn: cat.groupEn,
      groupJa: cat.groupJa,
      items: cat.items.map((it) => ({
        labelEn: it.labelEn,
        labelJa: it.labelJa,
        target: it.stat.value,
        decimals: it.stat.decimalPlaces,
        suffix: it.stat.suffixText,
        formatted: it.stat.format(),
      })),
    }))
  }
}
