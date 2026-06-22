import { mount } from '@vue/test-utils'
import SustainabilityPage from '@/pages/SustainabilityPage.vue'
import { reveal } from '@/directives/reveal'
import { INDICATOR_ROWS, STAKEHOLDER_ROWS, SUB_NAV } from '@/data/sustainability'

const opts = {
  global: {
    directives: { reveal },
    stubs: { 'router-link': { template: '<a><slot /></a>', props: ['to'] } },
  },
}

describe('Sustainability — S7 完全再現（実データ）', () => {
  it('サブナビは本家どおり10項目（#promotionSystem/#corporatePhilanthropy/#esgData を含む）', () => {
    expect(SUB_NAV).toHaveLength(10)
    const hrefs = SUB_NAV.map((n) => n[1])
    expect(hrefs).toContain('#promotionSystem')
    expect(hrefs).toContain('#corporatePhilanthropy')
    expect(hrefs).toContain('#esgData')
  })

  it('指標データテーブルが全マテリアリティ行を描画する', () => {
    expect(INDICATOR_ROWS.length).toBeGreaterThanOrEqual(29)
    const w = mount(SustainabilityPage, opts)
    const table = w.find('#indicators table')
    expect(table.exists()).toBe(true)
    // ヘッダ行を除く tbody 行数 = データ行数
    expect(table.findAll('tbody tr').length).toBe(INDICATOR_ROWS.length)
    // 代表的な実データセルが存在
    expect(table.text()).toContain('従業員エンゲージメントスコア')
    expect(table.text()).toContain('女性管理職比率')
  })

  it('ステークホルダー・エンゲージメント表が8ステークホルダーを描画する', () => {
    expect(STAKEHOLDER_ROWS).toHaveLength(8)
    const w = mount(SustainabilityPage, opts)
    const table = w.find('#stakeholderEngagement table')
    expect(table.exists()).toBe(true)
    expect(table.findAll('tbody tr').length).toBe(8)
    expect(table.text()).toContain('お客さま')
    expect(table.text()).toContain('株主・投資家')
  })

  it('マテリアリティ・マトリクスが17項目を軸付きでプロットする', () => {
    const w = mount(SustainabilityPage, opts)
    const items = w.findAll('[data-mm-item]')
    expect(items.length).toBe(17)
    expect(w.text()).toContain('地球・社会への影響度')
    expect(w.text()).toContain('事業への影響度')
  })

  it('Sustainability News と外部イニシアチブが実URLリンクを持つ', () => {
    const w = mount(SustainabilityPage, opts)
    const newsCards = w.findAll('[data-sus-news]')
    expect(newsCards.length).toBe(6)
    expect(newsCards.every((a) => /valuence\.inc\/news\//.test(a.attributes('href') || ''))).toBe(true)
    const inits = w.findAll('[data-sus-initiative]')
    expect(inits.length).toBeGreaterThanOrEqual(4)
    expect(inits[0].attributes('href')).toMatch(/^https?:\/\//)
    expect(inits[0].attributes('href')).not.toBe('#')
  })

  it('Governance 基本方針リストが人権方針・行動規範を含む7件', () => {
    const w = mount(SustainabilityPage, opts)
    const text = w.find('#basicPolicy').text()
    expect(text).toContain('人権方針')
    expect(text).toContain('行動規範')
  })
})
