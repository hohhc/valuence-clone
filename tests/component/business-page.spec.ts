import { mount } from '@vue/test-utils'
import BusinessPage from '@/pages/BusinessPage.vue'
import { reveal } from '@/directives/reveal'

const opts = { global: { directives: { reveal }, stubs: { 'router-link': { template: '<a><slot /></a>' } } } }

describe('Business — S14 スティッキータブナビ', () => {
  it('7カテゴリのタブナビがあり各カテゴリへのアンカーが存在', () => {
    const w = mount(BusinessPage, opts)
    const nav = w.find('nav.sticky')
    expect(nav.exists()).toBe(true)
    const tabs = nav.findAll('a')
    expect(tabs.length).toBe(7)
    for (const id of ['purchasing', 'retail', 'auction', 'real-estate', 'cars', 'technologies', 'sports']) {
      expect(nav.find(`a[href="#${id}"]`).exists()).toBe(true)
      expect(w.find(`#${id}`).exists()).toBe(true)
    }
  })

  it('捏造 group-hover:scale-105 が無い', () => {
    const w = mount(BusinessPage, opts)
    expect(w.html()).not.toContain('group-hover:scale-105')
  })
})
