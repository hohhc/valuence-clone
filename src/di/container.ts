import type { InjectionKey } from 'vue'
import type { GetHeroSlides } from '../usecases/GetHeroSlides'
import type { GetBusinessCategories } from '../usecases/GetBusinessCategories'
import type { GetGlobalPresence } from '../usecases/GetGlobalPresence'
import type { GetRecentNews } from '../usecases/GetRecentNews'
import type { GetCorporateStats } from '../usecases/GetCorporateStats'
import type { GetGroupCompanies } from '../usecases/GetGroupCompanies'

export interface AppContainer {
  getHeroSlides: GetHeroSlides
  getBusinessCategories: GetBusinessCategories
  getGlobalPresence: GetGlobalPresence
  getRecentNews: GetRecentNews
  getCorporateStats: GetCorporateStats
  getGroupCompanies: GetGroupCompanies
}

export const ContainerKey: InjectionKey<AppContainer> = Symbol('AppContainer')
