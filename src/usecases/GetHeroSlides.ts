import type { ContentRepository } from '@/repositories/ContentRepository'
import type { HeroSlideDTO } from '@/usecases/dto'

export class GetHeroSlides {
  constructor(private readonly repo: ContentRepository) {}

  execute(): HeroSlideDTO[] {
    return this.repo.getHeroSlides().map((s) => ({ ...s }))
  }
}
