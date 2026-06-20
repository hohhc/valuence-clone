import { mount } from '@vue/test-utils'
import RecruitPage from '@/pages/RecruitPage.vue'
import { reveal } from '@/directives/reveal'

const opts = { global: { directives: { reveal }, stubs: { 'router-link': { template: '<a><slot /></a>' } } } }

describe('Recruit — S11 仕上げ', () => {
  it('Valuence Records に社員写真ギャラリー7枚がある', () => {
    const w = mount(RecruitPage, opts)
    expect(w.findAll('[data-record-photo]').length).toBe(7)
  })

  it('Recruit 背景ウォーターマーク見出しがある', () => {
    const w = mount(RecruitPage, opts)
    const wm = w.find('span[aria-hidden="true"]')
    expect(w.html()).toContain('Recruit')
    expect(wm.exists()).toBe(true)
  })

  it('緑球体の Company CTA バナー(高さ562・/companyリンク)がある', () => {
    const w = mount(RecruitPage, opts)
    const bnr = w.find('section.h-\\[562px\\]')
    expect(bnr.exists()).toBe(true)
    expect(bnr.classes()).toContain('bg-val-green')
    expect(bnr.find('a[href="/company"]').exists()).toBe(true)
  })
})
