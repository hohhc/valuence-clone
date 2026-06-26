import { mount } from '@vue/test-utils'
import NewsPage from '@/pages/NewsPage.vue'
import { reveal } from '@/directives/reveal'

const opts = { global: { directives: { reveal }, stubs: { 'router-link': { template: '<a><slot /></a>' } } } }

describe('News — 本家忠実化', () => {
  it('サイドバーは Category と Archive のみ（Search入力・Tag雲は無い）', () => {
    const w = mount(NewsPage, opts)
    const aside = w.find('aside')
    expect(aside.text()).toContain('Category')
    expect(aside.text()).toContain('Archive')
    expect(aside.find('input').exists()).toBe(false)
    expect(aside.text()).not.toContain('Tag')
  })

  it('hero は 69px/normal の News、サブタイトルはニュース', () => {
    const w = mount(NewsPage, opts)
    const h1 = w.find('h1')
    expect(h1.text()).toContain('News')
    expect(h1.classes().some((c) => /text-\[69px\]/.test(c))).toBe(true)
    expect(h1.classes()).not.toContain('font-bold')
    expect(w.find('header').text()).toContain('ニュース')
    expect(w.find('header').text()).not.toContain('新着情報')
  })

  it('既定(News ピックアップ)はカテゴリ別の横スクロールカルーセル（3列グリッドでない）', () => {
    const w = mount(NewsPage, opts)
    // プレスリリース/お知らせ/メディア掲載 の3カテゴリ別セクション
    const sections = w.findAll('[data-news-pickup]')
    expect(sections.length).toBe(3)
    // 各セクションは横スクロール行（flex + overflow-x-auto）
    const row = sections[0].find('[data-pickup-row]')
    expect(row.classes()).toContain('flex')
    expect(row.classes()).toContain('overflow-x-auto')
    // 既定では3列グリッドを描画しない
    expect(w.find('[data-news-grid]').exists()).toBe(false)
  })

  it('カテゴリをクリックすると本家どおり横3列の縦カードグリッドに切替わる', async () => {
    const w = mount(NewsPage, opts)
    const btn = w.findAll('aside button').find((b) => b.text() === 'プレスリリース')
    expect(btn).toBeTruthy()
    await btn!.trigger('click')
    const grid = w.find('[data-news-grid]')
    expect(grid.exists()).toBe(true)
    expect(grid.classes()).toContain('lg:grid-cols-3')
    // グリッド時はピックアップを描画しない
    expect(w.findAll('[data-news-pickup]').length).toBe(0)
  })

  it('サムネは 3:2(aspect-square にしない)、タイトルは 500、件数ヘッダ無し', () => {
    const w = mount(NewsPage, opts)
    const thumb = w.find('[data-news-card] .reveal-img')
    expect(thumb.classes()).not.toContain('aspect-square')
    expect(thumb.classes().some((c) => /aspect-\[3\/2\]/.test(c))).toBe(true)
    const title = w.find('[data-news-card] h2')
    expect(title.classes()).not.toContain('font-bold')
    // 件数ヘッダ要素(data-news-count)が無い
    expect(w.find('[data-news-count]').exists()).toBe(false)
  })

  it('カードに抜粋(リード文)が表示され、#タグ表記でない', () => {
    const w = mount(NewsPage, opts)
    const card = w.find('[data-news-card]')
    // 抜粋(本家リード文)が含まれる
    expect(card.find('[data-news-excerpt]').exists()).toBe(true)
    // #ハッシュタグ表記が無い
    expect(w.html()).not.toContain('#{{')
    expect(card.text()).not.toMatch(/#\S/)
  })

  it('カードは実記事への実リンクを持ち、実サムネ参照', () => {
    const w = mount(NewsPage, opts)
    const cards = w.findAll('[data-news-card]')
    const dead = cards.filter((a) => !a.attributes('href') || a.attributes('href') === '#')
    expect(dead.length).toBe(0)
    expect(cards[0].attributes('href')).toContain('valuence.inc/news/')
    expect(w.html()).toContain('/assets/v/news/')
  })

  it('ページネーション(グリッド時): 1ページ最大30件、Nextで次ページ', async () => {
    const w = mount(NewsPage, opts)
    // グリッドへ切替（All）
    const all = w.findAll('aside button').find((b) => b.text() === 'All')
    await all!.trigger('click')
    const cards = w.findAll('[data-news-card]')
    expect(cards.length).toBeLessThanOrEqual(30)
    const next = w.find('[data-news-next]')
    expect(next.exists()).toBe(true)
  })
})
