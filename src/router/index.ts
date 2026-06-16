import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomePage from '../pages/HomePage.vue'

const T = (s?: string) => (s ? `${s} | バリュエンス` : 'バリュエンス')

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: HomePage, meta: { title: 'バリュエンス' } },
  { path: '/company', name: 'company', component: () => import('../pages/CompanyPage.vue'), meta: { title: T('Company') } },
  { path: '/philosophy', name: 'philosophy', component: () => import('../pages/PhilosophyPage.vue'), meta: { title: T('Our Philosophy') } },
  { path: '/business', name: 'business', component: () => import('../pages/BusinessPage.vue'), meta: { title: T('Our Business') } },
  { path: '/news', name: 'news', component: () => import('../pages/NewsPage.vue'), meta: { title: T('ニュース') } },
  { path: '/ir', name: 'ir', component: () => import('../pages/IrPage.vue'), meta: { title: T('Investor Relations') } },
  { path: '/sustainability', name: 'sustainability', component: () => import('../pages/SustainabilityPage.vue'), meta: { title: T('Sustainability') } },
  { path: '/recruit', name: 'recruit', component: () => import('../pages/RecruitPage.vue'), meta: { title: T('Recruit') } },
  { path: '/contact', name: 'contact', component: () => import('../pages/ContactPage.vue'), meta: { title: T('Contact') } },
  { path: '/:pathMatch(.*)*', name: 'notfound', component: () => import('../pages/NotFoundPage.vue'), meta: { title: T('Page Not Found') } },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

const BASE = 'バリュエンスホールディングス株式会社'
router.afterEach((to) => {
  const t = (to.meta.title as string) || BASE
  document.title = to.name === 'home' ? `${BASE} | Valuence Holdings Inc.` : t
})
