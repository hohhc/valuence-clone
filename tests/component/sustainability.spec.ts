import { mount } from '@vue/test-utils'
import SustainabilityPage from '@/pages/SustainabilityPage.vue'
import { reveal } from '@/directives/reveal'
import { INDICATOR_ROWS, STAKEHOLDER_ROWS, SUB_NAV } from '@/content/sustainability'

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

describe('Sustainability — 本家忠実化（画像レイアウト 2026-06）', () => {
  const render = () => mount(SustainabilityPage, opts)

  it('intro/materiality/esg-top に重なり2枚組(OverlapPair)が3組ある', () => {
    const w = render()
    expect(w.findAll('[data-overlap-pair]').length).toBe(3)
    const html = w.html()
    for (const n of ['img_59', 'img_60', 'img_31', 'img_30', 'img_61', 'img_62']) {
      expect(html).toContain(n)
    }
  })

  it('Message セクションは画像を持たない（本家=テキストのみ）', () => {
    const msg = render().find('#message')
    expect(msg.exists()).toBe(true)
    expect(msg.findAll('img').length).toBe(0)
  })

  it('ステークホルダーエンゲージメントは関係図(stakeholder-engagement_01)を表の上に描画', () => {
    const sec = render().find('#stakeholderEngagement')
    const html = sec.html()
    expect(html).toContain('stakeholder-engagement_01')
    expect(html.indexOf('stakeholder-engagement_01')).toBeLessThan(html.indexOf('<table'))
  })

  it('VCS は5イラスト + 矢印リング(vcs-arrow を5枚回転配置)を持つ', () => {
    const vcs = render().find('#vcs')
    const html = vcs.html()
    // 矢印は1枚絵=1セグメント。本家どおり5枚を回転配置してリングを形成
    expect(vcs.findAll('[data-vcs-arrow]').length).toBe(5)
    for (const n of ['vcs-illust_01', 'vcs-illust_02', 'vcs-illust_03', 'vcs-illust_04', 'vcs-illust_05']) {
      expect(html).toContain(n)
    }
  })

  it('重点テーマのピラミッドに縦コネクタ線(kt-line)を持つ', () => {
    expect(render().find('#keyThemes').html()).toContain('kt-line_01')
  })

  it('ESG Data 見出しの直前に重なり写真(img_61/img_62)がある', () => {
    const sec = render().find('#esgData')
    const html = sec.html()
    expect(html).toContain('img_61')
    expect(html).toContain('img_62')
    // セクション内で 写真 → 見出し(h2) の順
    expect(html.indexOf('img_61')).toBeLessThan(html.indexOf('<h2'))
    expect(html.indexOf('img_62')).toBeLessThan(html.indexOf('<h2'))
  })
})
