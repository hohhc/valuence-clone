import type { App } from 'vue'
import { InMemoryContentRepository } from '@/repositories/InMemoryContentRepository'
import { GlobalPresenceService } from '@/services/GlobalPresenceService'
import { GetHeroSlides } from '@/usecases/GetHeroSlides'
import { GetBusinessCategories } from '@/usecases/GetBusinessCategories'
import { GetGlobalPresence } from '@/usecases/GetGlobalPresence'
import { GetRecentNews } from '@/usecases/GetRecentNews'
import { GetCorporateStats } from '@/usecases/GetCorporateStats'
import { GetGroupCompanies } from '@/usecases/GetGroupCompanies'
import { ContainerKey, type AppContainer } from '@/di/container'

export function buildContainer(): AppContainer {
  const repo = new InMemoryContentRepository()
  const presenceService = new GlobalPresenceService()
  return {
    getHeroSlides: new GetHeroSlides(repo),
    getBusinessCategories: new GetBusinessCategories(repo),
    getGlobalPresence: new GetGlobalPresence(repo, presenceService),
    getRecentNews: new GetRecentNews(repo),
    getCorporateStats: new GetCorporateStats(repo),
    getGroupCompanies: new GetGroupCompanies(repo),
  }
}

export function registerDependencies(app: App): void {
  app.provide(ContainerKey, buildContainer())
}
