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

    // Header
    expect(text).toContain('Company')
    expect(text).toContain('Contact')
    // Hero
    expect(text).toContain('Circular Design')
    expect(text).toContain('幸せがめぐる、デザインを。')
    // Philosophy
    expect(text).toContain('Circular Design')
    expect(text).toContain('地球、そして私たちのために循環をデザインする')
    // Business
    expect(text).toContain('Our Business')
    expect(text).toContain('NANBOYA')
    // Company
    expect(text).toContain('Circular Design Company')
    // Global Action
    expect(text).toContain('Global Action')
    // Numbers
    expect(text).toContain('Valuence in Numbers')
    expect(text).toContain('Net Sales')
    // News
    expect(text).toContain('News')
    expect(text).toContain('プレスリリース')
    // Group
    expect(text).toContain('Group Companies')
    expect(text).toContain('Valuence Japan Inc.')
    // Recruit
    expect(text).toContain('Recruit')
    expect(text).toContain('これからの時代に必要な')
    // Footer
    expect(text).toContain('© Valuence Holdings Inc.')
  })

  it('ローディングオーバーレイは3秒フォールバックで確実に消える', async () => {
    vi.useFakeTimers()
    const wrapper = mountApp()
    // 起動直後はオーバーレイ（z-[100]）が存在する
    expect(wrapper.find('.z-\\[100\\]').exists()).toBe(true)
    // 3秒経過後は消える
    vi.advanceTimersByTime(3100)
    await nextTick()
    expect(wrapper.find('.z-\\[100\\]').exists()).toBe(false)
    vi.useRealTimers()
  })

  it('本文(main)は loader の状態に関係なく不透明（白画面化しない）', () => {
    const main = mountApp().find('main')
    expect(main.exists()).toBe(true)
    // opacity-0 クラスで隠されていないこと
    expect(main.classes()).not.toContain('opacity-0')
  })
})
