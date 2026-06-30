import { mount, flushPromises } from '@vue/test-utils'
import CompanyPage from '@/pages/CompanyPage.vue'
import { reveal } from '@/directives/reveal'
import { buildContainer } from '@/di/register'
import { ContainerKey } from '@/di/container'
import { DIRECTORS, GROUP_COMPANIES, COMPANY_NAV } from '@/content/company'

const opts = {
  global: {
    provide: { [ContainerKey as symbol]: buildContainer() },
    directives: { reveal },
    stubs: { 'router-link': { template: '<a :href="to"><slot /></a>', props: ['to'] }, teleport: true },
  },
}

describe('Company — S8 完全再現（実データ）', () => {
  it('役員は10名・グループは4社・アンカーナビは7項目', () => {
    expect(DIRECTORS).toHaveLength(10)
    expect(GROUP_COMPANIES).toHaveLength(4)
    expect(COMPANY_NAV).toHaveLength(7)
    const hrefs = COMPANY_NAV.map((n) => n.href)
    expect(hrefs).toEqual(expect.arrayContaining(['#holding', '#globalAction', '#vin', '#group']))
  })

  it('役員カードをクリックすると経歴モーダルが開く', async () => {
    const w = mount(CompanyPage, opts)
    const cards = w.findAll('#directors [data-director]')
    expect(cards.length).toBe(10)
    expect(w.find('[data-director-modal]').exists()).toBe(false)
    await cards[0].trigger('click')
    await flushPromises()
    const modal = w.find('[data-director-modal]')
    expect(modal.exists()).toBe(true)
    expect(modal.text()).toContain('株式会社SOU（現 当社）設立')
    expect(modal.text()).toContain('嵜本 晋輔')
  })

  it('グループ各社にブランドロゴ・Google Maps・お問い合わせピルがある', () => {
    const w = mount(CompanyPage, opts)
    const group = w.find('#group')
    expect(group.exists()).toBe(true)
    // 4社分の Google Maps iframe（拠点数の合計）
    expect(group.findAll('iframe').length).toBeGreaterThanOrEqual(4)
    // group_01 のブランドロゴ12点
    const g1 = w.find('#group_01')
    expect(g1.exists()).toBe(true)
    expect(g1.findAll('[data-brand-logo]').length).toBe(12)
    // お問い合わせピル（/contact?company_1）
    expect(g1.find('a[href*="company_1"]').exists()).toBe(true)
  })

  it('アンカーナビは本家準拠で非sticky', () => {
    const w = mount(CompanyPage, opts)
    const nav = w.find('[data-anchor-nav]')
    expect(nav.exists()).toBe(true)
    expect(nav.classes()).not.toContain('sticky')
  })

  it('拠点マップは本家準拠で1列縦積み・ワイド比率（2列gridにしない／4:3にしない）', () => {
    const w = mount(CompanyPage, opts)
    const maps = w.find('[data-office-maps]')
    expect(maps.exists()).toBe(true)
    expect(maps.classes().some((c) => /grid-cols-2/.test(c))).toBe(false)
    const iframe = maps.find('iframe')
    expect(iframe.exists()).toBe(true)
    expect(iframe.classes().some((c) => /aspect-\[4\/3\]/.test(c))).toBe(false)
  })

  it('沿革の年号は本家準拠で30px（48pxにしない）', () => {
    const w = mount(CompanyPage, opts)
    const year = w.find('[data-history-year]')
    expect(year.exists()).toBe(true)
    expect(year.classes().some((c) => /text-\[48px\]/.test(c))).toBe(false)
    expect(year.classes().some((c) => /text-\[30px\]/.test(c))).toBe(true)
  })

  it('アンカー対象セクション #holding/#globalAction/#vin/#group_01 が存在', () => {
    const w = mount(CompanyPage, opts)
    for (const id of ['#holding', '#globalAction', '#vin', '#group_01']) {
      expect(w.find(id).exists()).toBe(true)
    }
  })

  it('CEOプロフィール見出しは単語単位の3行（単語途中で改行しない）', () => {
    const w = mount(CompanyPage, opts)
    const ceo = w.find('#ceo')
    const lines = ceo.findAll('.sr-root .block')
    expect(lines.length).toBe(3)
  })

  it('Group の問い合わせピルは "Contact" 表記', () => {
    const w = mount(CompanyPage, opts)
    const pill = w.find('#group_01 a[href*="company_1"]')
    expect(pill.text()).toBe('Contact')
  })

  it('History は月別サブエントリに分解される（中央軸タイムライン）', () => {
    const w = mount(CompanyPage, opts)
    const months = w.findAll('#history [data-history-month]')
    expect(months.length).toBeGreaterThan(30)
  })

  it('History の該当月エントリに実サムネイルが付く', () => {
    const w = mount(CompanyPage, opts)
    const thumbs = w.findAll('#history [data-history-thumb]')
    expect(thumbs.length).toBeGreaterThanOrEqual(8)
    expect(thumbs[0].attributes('src')).toContain('/assets/v/history/')
  })
})
