import { mount } from '@vue/test-utils'
import BusinessPage from '@/pages/BusinessPage.vue'
import { reveal } from '@/directives/reveal'

const opts = { global: { directives: { reveal }, stubs: { 'router-link': { template: '<a><slot /></a>' } } } }

describe('Business — S14 タブナビ（本家忠実: 非sticky）', () => {
  it('7カテゴリのタブナビがあり各カテゴリへのアンカーが存在（非sticky）', () => {
    const w = mount(BusinessPage, opts)
    const nav = w.find('[data-tab-nav]')
    expect(nav.exists()).toBe(true)
    // 本家はタブナビが静的（sticky にしない）
    expect(nav.classes()).not.toContain('sticky')
    const tabs = nav.findAll('a')
    expect(tabs.length).toBe(7)
    for (const id of ['purchasing', 'retail', 'auction', 'real-estate', 'cars', 'technologies', 'sports']) {
      expect(nav.find(`a[href="#${id}"]`).exists()).toBe(true)
      expect(w.find(`#${id}`).exists()).toBe(true)
    }
    // タブのフォントは本家実測12px
    expect(nav.classes().some((c) => /text-\[12px\]/.test(c))).toBe(true)
  })

  it('各カテゴリの View More が本家の実サブページへリンク（href="#" にしない）', () => {
    const w = mount(BusinessPage, opts)
    const expected: Record<string, string> = {
      purchasing: 'https://www.valuence.inc/business/purchasing/',
      retail: 'https://www.valuence.inc/business/retail/',
      auction: 'https://www.valuence.inc/business/auction/',
      'real-estate': 'https://www.valuence.inc/business/realestate/',
      cars: 'https://www.valuence.inc/business/cars/',
      technologies: 'https://www.valuence.inc/business/technologies/',
      sports: 'https://www.valuence.inc/business/sports/',
    }
    for (const [id, url] of Object.entries(expected)) {
      const section = w.find(`#${id}`)
      const vm = section.find('[data-view-more]')
      expect(vm.exists()).toBe(true)
      expect(vm.attributes('href')).toBe(url)
      expect(vm.attributes('target')).toBe('_blank')
    }
    expect(w.html()).not.toContain('href="#"')
  })

  it('捏造 group-hover:scale-105 が無い', () => {
    const w = mount(BusinessPage, opts)
    expect(w.html()).not.toContain('group-hover:scale-105')
  })
})
