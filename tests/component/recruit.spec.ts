import { mount } from '@vue/test-utils'
import RecruitPage from '@/pages/RecruitPage.vue'
import { reveal } from '@/directives/reveal'

const opts = { global: { directives: { reveal }, stubs: { 'router-link': { template: '<a><slot /></a>' } } } }

describe('Recruit — 本家忠実化', () => {
  it('Valuence Records に社員写真ギャラリー7枚がある', () => {
    const w = mount(RecruitPage, opts)
    expect(w.findAll('[data-record-photo]').length).toBe(7)
  })

  it('カテゴリは EN見出し→ラベルの順・カード全体がリンク・View More無し', () => {
    const w = mount(RecruitPage, opts)
    const card = w.find('[data-cat-card]')
    expect(card.exists()).toBe(true)
    expect(card.element.tagName).toBe('A')
    const h = card.html()
    expect(h.indexOf('data-cat-en')).toBeLessThan(h.indexOf('data-cat-label'))
    expect(card.text()).not.toContain('View More')
  })

  it('Records: 2行目はバリュエンスレコード・写真がテキストの上・Recruit薄WM撤去', () => {
    const w = mount(RecruitPage, opts)
    const html = w.html()
    expect(html).toContain('バリュエンスレコード')
    expect(html.indexOf('data-record-photo')).toBeLessThan(html.indexOf('sg.wantedly.com'))
    expect(html).not.toContain('text-black/[0.03]')
  })

  it('Company CTA: 白背景・大見出し無し・ピルボタンで /company へ', () => {
    const w = mount(RecruitPage, opts)
    const cta = w.find('[data-company-cta]')
    expect(cta.exists()).toBe(true)
    expect(cta.classes()).toContain('bg-white')
    expect(cta.classes()).not.toContain('bg-val-green')
    expect(cta.html()).not.toContain('lg:text-[80px]')
    const pill = cta.find('a.btn-pill')
    expect(pill.exists()).toBe(true)
    expect(pill.attributes('href')).toBe('/company')
    expect(pill.text()).toBe('Company')
  })
})
