import type { ContentRepository } from '../repositories/ContentRepository'
import type { NewsArticleDTO } from './dto'

export class GetRecentNews {
  constructor(private readonly repo: ContentRepository) {}

  execute(now: Date): NewsArticleDTO[] {
    return this.repo.getNewsArticles().map((a) => ({
      categoryLabel: a.category.label,
      date: a.date.format(),
      title: a.title,
      company: a.company,
      isRecent: a.date.isRecent(now),
      url: a.url,
    }))
  }
}
