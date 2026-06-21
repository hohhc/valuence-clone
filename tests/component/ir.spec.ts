import { mount } from '@vue/test-utils'
import IrPage from '@/pages/IrPage.vue'
import { reveal } from '@/directives/reveal'

const opts = { global: { directives: { reveal }, stubs: { 'router-link': { template: '<a><slot /></a>' } } } }

describe('IR — S13 仕上げ', () => {
  it('右カラムは IR Topics → 株価 → カードの順', () => {
    const w = mount(IrPage, opts)
    const html = w.html()
    expect(html.indexOf('IR Topics')).toBeLessThan(html.indexOf('Stock Price Information'))
  })

  it('カードは捏造scale-105を撤去し reveal入場', () => {
    const w = mount(IrPage, opts)
    const html = w.html()
    expect(html).not.toContain('group-hover:scale-105')
    const cards = w.findAll('a.reveal-img')
    expect(cards.length).toBeGreaterThanOrEqual(3)
  })

  it('デッドリンク(href="#")が無く、IR Topics/カードが実URLを持つ', () => {
    const w = mount(IrPage, opts)
    const dead = w.findAll('a').filter((a) => a.attributes('href') === '#')
    expect(dead.length).toBe(0)
    expect(w.html()).toContain('ssl4.eir-parts.net')
    expect(w.html()).toContain('/ir/management/message/')
  })
})
