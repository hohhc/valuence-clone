import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomePage from '../pages/HomePage.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/company', name: 'company', component: () => import('../pages/CompanyPage.vue') },
  { path: '/philosophy', name: 'philosophy', component: () => import('../pages/PhilosophyPage.vue') },
  { path: '/business', name: 'business', component: () => import('../pages/BusinessPage.vue') },
  { path: '/news', name: 'news', component: () => import('../pages/NewsPage.vue') },
  { path: '/ir', name: 'ir', component: () => import('../pages/IrPage.vue') },
  { path: '/sustainability', name: 'sustainability', component: () => import('../pages/SustainabilityPage.vue') },
  { path: '/recruit', name: 'recruit', component: () => import('../pages/RecruitPage.vue') },
  { path: '/contact', name: 'contact', component: () => import('../pages/ContactPage.vue') },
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
