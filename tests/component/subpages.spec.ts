import { mount } from '@vue/test-utils'
import { buildContainer } from '@/di/register'
import { ContainerKey } from '@/di/container'
import CompanyPage from '@/pages/CompanyPage.vue'
import BusinessPage from '@/pages/BusinessPage.vue'
import PhilosophyPage from '@/pages/PhilosophyPage.vue'
import NewsPage from '@/pages/NewsPage.vue'
import IrPage from '@/pages/IrPage.vue'
import SustainabilityPage from '@/pages/SustainabilityPage.vue'
import RecruitPage from '@/pages/RecruitPage.vue'
import ContactPage from '@/pages/ContactPage.vue'

const opts = {
  global: {
    provide: { [ContainerKey as symbol]: buildContainer() },
    stubs: {
      'router-link': { template: '<a><slot /></a>' },
      RouterLink: { template: '<a><slot /></a>' },
    },
  },
}

describe('サブページ レンダリング(スモーク)', () => {
  it('Company — 会社概要/CEO/役員/沿革', () => {
    const t = mount(CompanyPage, opts).text()
    expect(t).toContain('Corporate Information')
    expect(t).toContain('嵜本 晋輔')
    expect(t).toContain('沿革')
    expect(t).toContain('2011')
  })
  it('Business — 8事業', () => {
    const t = mount(BusinessPage, opts).text()
    expect(t).toContain('Business')
    expect(t).toContain('Purchasing')
    expect(t).toContain('買取事業')
  })
  it('Philosophy — 理念', () => {
    const t = mount(PhilosophyPage, opts).text()
    expect(t).toContain('Philosophy')
    expect(t).toContain('Value Design Map')
    expect(t).toContain('For Society')
  })
  it('News — カテゴリ別リスト', () => {
    const t = mount(NewsPage, opts).text()
    expect(t).toContain('プレスリリース')
    expect(t).toContain('お知らせ')
    expect(t).toContain('メディア掲載')
  })
  it('IR — 株価/Topics', () => {
    const t = mount(IrPage, opts).text()
    expect(t).toContain('Investor Relations')
    expect(t).toContain('IR Topics')
  })
  it('Sustainability — E/S/G', () => {
    const t = mount(SustainabilityPage, opts).text()
    expect(t).toContain('Sustainability')
  })
  it('Recruit — 4カテゴリ', () => {
    const t = mount(RecruitPage, opts).text()
    expect(t).toContain('Recruit')
    expect(t).toContain('Valuence Records')
  })
  it('Contact — 本格フォーム(種類/企業select + 同意 + 確認ボタン無効)', () => {
    const w = mount(ContactPage, opts)
    expect(w.text()).toContain('Contact')
    expect(w.findAll('select').length).toBe(2) // お問い合わせの種類 + 企業
    expect(w.find('textarea').exists()).toBe(true)
    expect(w.find('input[type="checkbox"]').exists()).toBe(true)
    // 未入力時は確認ボタンが無効
    expect(w.find('button[type="submit"]').attributes('disabled')).toBeDefined()
  })
})
