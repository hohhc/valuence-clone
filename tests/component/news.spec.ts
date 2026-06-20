import { mount } from '@vue/test-utils'
import NewsPage from '@/pages/NewsPage.vue'
import { reveal } from '@/directives/reveal'

const opts = { global: { directives: { reveal }, stubs: { 'router-link': { template: '<a><slot /></a>' } } } }

describe('News — S12 仕上げ', () => {
  it('実ブランドタグが15件以上', () => {
    const w = mount(NewsPage, opts)
    const tagList = w.findAll('aside ul.flex-wrap li')
    expect(tagList.length).toBeGreaterThanOrEqual(15)
    expect(w.text()).toContain('STAR BUYERS AUCTION')
  })

  it('Archive に All がある', () => {
    const w = mount(NewsPage, opts)
    const archive = w.findAll('aside')[0].text()
    expect(archive).toContain('All')
  })

  it('hero 見出しが SplitReveal、カードサムネは正方形 reveal', () => {
    const w = mount(NewsPage, opts)
    expect(w.find('h1').text()).toContain('News')
    const thumbs = w.findAll('.news-rail .reveal-img')
    expect(thumbs.length).toBeGreaterThan(0)
    expect(thumbs[0].classes()).toContain('aspect-square')
  })
})
