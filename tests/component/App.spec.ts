import { mount } from '@vue/test-utils'
import HomePage from '@/pages/HomePage.vue'
import { buildContainer } from '@/di/register'
import { ContainerKey } from '@/di/container'

// ルーティング導入後、トップページのセクションは HomePage に集約された
const mountHome = () =>
  mount(HomePage, {
    global: {
      provide: { [ContainerKey as symbol]: buildContainer() },
      stubs: { 'router-link': { template: '<a><slot /></a>' } },
    },
  })

describe('HomePage — 全セクション描画', () => {
  it('ヒーローからRecruitまで全セクションのテキストが描画される', () => {
    const text = mountHome().text()
    expect(text).toContain('幸せがめぐる、デザインを。')
    expect(text).toContain('地球、そして私たちのために循環をデザインする')
    expect(text).toContain('Business')
    expect(text).toContain('NANBOYA')
    expect(text).toContain('Circular Design Company')
    expect(text).toContain('Global Action')
    expect(text).toContain('Valuence in Numbers')
    expect(text).toContain('Net Sales')
    expect(text).toContain('News')
    expect(text).toContain('Group')
    expect(text).toContain('Valuence Japan Inc.')
    expect(text).toContain('これからの時代に必要な')
  })

  it('GlobalAction以降の各セクションがDOMに存在し可視スタイルを持つ', () => {
    const w = mountHome()
    const numbers = w.find('#numbers')
    expect(numbers.exists()).toBe(true)
    expect(numbers.classes()).toContain('bg-white')
    const numbersText = numbers.text()
    for (const label of ['Net Sales', 'Store Locations', 'Countries', 'Employees', 'Average Age', 'Female Ratio']) {
      expect(numbersText).toContain(label)
    }
    expect(numbersText).toContain('億円')

    const news = w.find('#news')
    expect(news.exists()).toBe(true)
    expect(news.findAll('article')).toHaveLength(5)
    expect(news.findAll('img').length).toBeGreaterThanOrEqual(5)

    const group = w.find('#group')
    expect(group.exists()).toBe(true)
    expect(group.findAll('article')).toHaveLength(4)

    const recruit = w.find('#recruit')
    expect(recruit.exists()).toBe(true)
    expect(recruit.text()).toContain('Recruit')
  })

  it('世界地図に16ヶ国すべてのドットが描画される', () => {
    const dots = mountHome().find('#global').findAll('button')
    expect(dots).toHaveLength(16)
  })

  it('Businessは全カテゴリ縦積み＋可変レイアウト', () => {
    const business = mountHome().find('#business')
    expect(business.find('#business-purchasing').exists()).toBe(true)
    expect(business.find('#business-sports').exists()).toBe(true)
    expect(business.html()).toContain('aspect-ratio')
    expect(business.findAll('img').length).toBeGreaterThanOrEqual(8)
  })
})
