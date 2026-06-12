import { mount } from '@vue/test-utils'
import BusinessSection from '@/components/sections/BusinessSection.vue'
import { buildContainer } from '@/di/register'
import { ContainerKey } from '@/di/container'

const mountSection = () =>
  mount(BusinessSection, {
    global: { provide: { [ContainerKey as symbol]: buildContainer() } },
  })

describe('BusinessSection — 全カテゴリ縦積み（本家準拠）', () => {
  it('8カテゴリすべてのブロックが描画される', () => {
    const wrapper = mountSection()
    for (const key of [
      'purchasing',
      'retail',
      'auction',
      'repair',
      'realEstate',
      'cars',
      'technologies',
      'sports',
    ]) {
      expect(wrapper.find(`#business-${key}`).exists()).toBe(true)
    }
  })

  it('全カテゴリのブランドが同時に表示される（タブ切替ではない）', () => {
    const text = mountSection().text()
    expect(text).toContain('NANBOYA') // Purchasing
    expect(text).toContain('ALLU') // Retail
    expect(text).toContain('STAR BUYERS AUCTION') // Auction
    expect(text).toContain('HATTRICK') // Sports
  })

  it('各カテゴリ見出しに英語ウォーターマークが出る', () => {
    const text = mountSection().text()
    expect(text).toContain('Purchasing')
    expect(text).toContain('Technologies')
  })
})
