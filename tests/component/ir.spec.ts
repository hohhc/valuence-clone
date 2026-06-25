import { mount } from '@vue/test-utils'
import IrPage from '@/pages/IrPage.vue'
import { reveal } from '@/directives/reveal'

const opts = { global: { directives: { reveal }, stubs: { 'router-link': { template: '<a><slot /></a>' } } } }

describe('IR — 本家忠実化', () => {
  it('株価バナーは画像のみ(オーバーレイ無し)で /ir/stock/price/ へリンク', () => {
    const w = mount(IrPage, opts)
    const stock = w.find('[data-stock-banner]')
    expect(stock.exists()).toBe(true)
    expect(stock.attributes('href')).toContain('/ir/stock/price/')
    expect(stock.find('img').exists()).toBe(true)
    // 捏造ライブ株価オーバーレイが無い
    const t = w.text()
    expect(t).not.toContain('Stock Price Information')
    expect(t).not.toContain('現在値')
    expect(t).not.toContain('前日比')
  })

  it('カードEN見出しが本家文言', () => {
    const w = mount(IrPage, opts)
    const t = w.text()
    expect(t).toContain('TOP Message')
    expect(t).toContain('Medium-Term Management Plan')
    expect(t).toContain('Download Latest IR Materials')
    expect(t).not.toContain('Data Download')
  })

  it('カードは固定高300px(aspect-[1290/300]にしない)', () => {
    const w = mount(IrPage, opts)
    const card = w.find('a.reveal-img')
    expect(card.classes().some((c) => /h-\[300px\]/.test(c))).toBe(true)
    expect(card.classes().some((c) => /aspect-\[1290\/300\]/.test(c))).toBe(false)
  })

  it('IR Topics 見出しは左カラム(aside)に配置', () => {
    const w = mount(IrPage, opts)
    const aside = w.find('aside')
    expect(aside.text()).toContain('IR Topics')
  })

  it('カードは捏造scale-105を撤去し reveal入場', () => {
    const w = mount(IrPage, opts)
    expect(w.html()).not.toContain('group-hover:scale-105')
    expect(w.findAll('a.reveal-img').length).toBeGreaterThanOrEqual(3)
  })

  it('デッドリンク(href="#")が無く、実URLを持つ', () => {
    const w = mount(IrPage, opts)
    const dead = w.findAll('a').filter((a) => a.attributes('href') === '#')
    expect(dead.length).toBe(0)
    expect(w.html()).toContain('ssl4.eir-parts.net')
    expect(w.html()).toContain('/ir/management/message/')
  })

  it('右カラムは IR Topicsリスト → 株価 → カードの順', () => {
    const w = mount(IrPage, opts)
    const html = w.html()
    // ユニークなマーカー: tdnet(topics) → 9270j_01(株価画像) → ir-img_04(先頭カード)
    expect(html.indexOf('tdnet')).toBeLessThan(html.indexOf('9270j_01'))
    expect(html.indexOf('9270j_01')).toBeLessThan(html.indexOf('ir-img_04'))
  })
})
