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

  it('Records: 写真は整列グリッドでなく絶対配置の散らしコラージュ（本家890×498実測）', () => {
    const w = mount(RecruitPage, opts)
    const collage = w.find('[data-record-collage]')
    expect(collage.exists()).toBe(true)
    // 整列グリッドではない
    expect(collage.html()).not.toContain('grid-cols')
    // 各写真は figure + 絶対配置 + 個別 top/left(%)
    const photos = w.findAll('[data-record-photo]')
    expect(photos.length).toBe(7)
    const lefts = new Set<string>()
    for (const p of photos) {
      expect(p.element.tagName).toBe('FIGURE')
      expect(p.classes()).toContain('absolute')
      const style = p.attributes('style') || ''
      expect(style).toMatch(/top:\s*[\d.]+%/)
      const m = style.match(/left:\s*([\d.]+)%/)
      expect(m).not.toBeNull()
      if (m) lefts.add(m[1])
    }
    // 散らし: left 値が5種以上（繰り返しグリッドでない）
    expect(lefts.size).toBeGreaterThanOrEqual(5)
    // 全画像 3:2（aspect 比率の箱）
    expect(collage.classes()).toContain('aspect-[890/498]')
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
