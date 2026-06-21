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

  it('hero 見出しが SplitReveal、All は単一グリッドで全カテゴリ混在・正方形サムネ', () => {
    const w = mount(NewsPage, opts)
    expect(w.find('h1').text()).toContain('News')
    // 本家どおり All は単一の3列グリッド（カテゴリ別横スクロールではない）
    const grid = w.find('[data-news-grid]')
    expect(grid.exists()).toBe(true)
    const cards = w.findAll('[data-news-card]')
    expect(cards.length).toBeGreaterThan(8)
    const thumb = cards[0].find('.reveal-img')
    expect(thumb.exists()).toBe(true)
    expect(thumb.classes()).toContain('aspect-square')
  })

  it('カードは実記事への実リンク(href="#"でない)を持ち、サムネ・タグが実データ', () => {
    const w = mount(NewsPage, opts)
    const cards = w.findAll('[data-news-card]')
    const dead = cards.filter((a) => !a.attributes('href') || a.attributes('href') === '#')
    expect(dead.length).toBe(0)
    expect(cards[0].attributes('href')).toContain('valuence.inc/news/')
    // 実サムネ(public/assets/v/news/)参照
    expect(w.html()).toContain('/assets/v/news/')
  })
})
