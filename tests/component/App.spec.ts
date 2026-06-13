import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import App from '@/App.vue'
import { buildContainer } from '@/di/register'
import { ContainerKey } from '@/di/container'

const mountApp = () =>
  mount(App, {
    global: { provide: { [ContainerKey as symbol]: buildContainer() } },
  })

describe('App — 全セクション描画', () => {
  it('ヘッダーからフッターまで全セクションのテキストが描画される', () => {
    const text = mountApp().text()
    expect(text).toContain('Company')
    expect(text).toContain('幸せがめぐる、デザインを。')
    expect(text).toContain('地球、そして私たちのために循環をデザインする')
    expect(text).toContain('Business')
    expect(text).toContain('NANBOYA')
    expect(text).toContain('Circular Design Company')
    expect(text).toContain('Global Action')
    expect(text).toContain('Valuence in Numbers')
    expect(text).toContain('Net Sales')
    expect(text).toContain('News')
    expect(text).toContain('プレスリリース')
    expect(text).toContain('Group')
    expect(text).toContain('Valuence Japan Inc.')
    expect(text).toContain('これからの時代に必要な')
    expect(text).toContain('© Valuence Holdings Inc.')
  })

  it('GlobalAction以降の各セクションがDOMに存在し可視スタイルを持つ', () => {
    const w = mountApp()

    // Numbers: 白背景 + 6統計ラベル（本家準拠）
    const numbers = w.find('#numbers')
    expect(numbers.exists()).toBe(true)
    expect(numbers.classes()).toContain('bg-white')
    const numbersText = numbers.text()
    for (const label of ['Net Sales', 'Store Locations', 'Countries', 'Employees', 'Average Age', 'Female Ratio']) {
      expect(numbersText).toContain(label)
    }
    // 日本語ユニット
    expect(numbersText).toContain('億円')
    expect(numbersText).toContain('拠点')

    // News: 5記事 + サムネイル img
    const news = w.find('#news')
    expect(news.exists()).toBe(true)
    expect(news.findAll('article')).toHaveLength(5)
    expect(news.findAll('img').length).toBeGreaterThanOrEqual(5)

    // Group: 4社カード
    const group = w.find('#group')
    expect(group.exists()).toBe(true)
    expect(group.findAll('article')).toHaveLength(4)

    // Recruit: 白テキスト見出し
    const recruit = w.find('#recruit')
    expect(recruit.exists()).toBe(true)
    expect(recruit.text()).toContain('Recruit')

    // Footer: 白背景・ダークテキストで存在（本家準拠）
    const footer = w.find('footer')
    expect(footer.exists()).toBe(true)
    expect(footer.classes()).toContain('bg-white')
    expect(footer.text()).toContain('© Valuence Holdings Inc.')
  })

  it('世界地図に16ヶ国すべてのドットが描画される', () => {
    const dots = mountApp().find('#global').findAll('button')
    expect(dots).toHaveLength(16)
  })

  it('Businessは全カテゴリ縦積み＋画像オーバーレイカード', () => {
    const business = mountApp().find('#business')
    expect(business.find('#business-purchasing').exists()).toBe(true)
    expect(business.find('#business-sports').exists()).toBe(true)
    // 事業別の可変レイアウト（インライン aspect-ratio）
    expect(business.html()).toContain('aspect-ratio')
    expect(business.findAll('img').length).toBeGreaterThanOrEqual(8)
  })

  it('ローディングオーバーレイは3秒フォールバックで確実に消える', async () => {
    vi.useFakeTimers()
    const wrapper = mountApp()
    expect(wrapper.find('.z-\\[100\\]').exists()).toBe(true)
    vi.advanceTimersByTime(3100)
    await nextTick()
    expect(wrapper.find('.z-\\[100\\]').exists()).toBe(false)
    vi.useRealTimers()
  })

  it('本文(main)は loader の状態に関係なく不透明（白画面化しない）', () => {
    const main = mountApp().find('main')
    expect(main.exists()).toBe(true)
    expect(main.classes()).not.toContain('opacity-0')
  })
})
