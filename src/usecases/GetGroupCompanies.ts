import type { ContentRepository } from '@/repositories/ContentRepository'
import type { GroupCompanyDTO } from '@/usecases/dto'

export class GetGroupCompanies {
  constructor(private readonly repo: ContentRepository) {}

  execute(): GroupCompanyDTO[] {
    return this.repo.getGroupCompanies().map((g) => ({ ...g }))
  }
}
