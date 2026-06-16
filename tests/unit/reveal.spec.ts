import { mount } from '@vue/test-utils'
import { vi } from 'vitest'
import { reveal } from '@/directives/reveal'
import CountUpNumber from '@/components/ui/CountUpNumber.vue'

describe('v-reveal ディレクティブ（グローバル化・DRY）', () => {
  it('mount時に reveal-img クラスを付与する', () => {
    const Comp = { template: '<div v-reveal />' }
    const w = mount(Comp, { global: { directives: { reveal } } })
    expect(w.element.classList.contains('reveal-img')).toBe(true)
  })

  it('交差しなくても3秒フォールバックで in を付与する', () => {
    vi.useFakeTimers()
    const Comp = { template: '<div v-reveal />' }
    const w = mount(Comp, { global: { directives: { reveal } } })
    expect(w.element.classList.contains('in')).toBe(false)
    vi.advanceTimersByTime(3000)
    expect(w.element.classList.contains('in')).toBe(true)
    vi.useRealTimers()
  })
})

describe('CountUpNumber（本家準拠の静的表示）', () => {
  it('カウントアップせず最終値をカンマ区切りで即時表示する', () => {
    const w = mount(CountUpNumber, { props: { target: 1234, decimals: 0, suffix: '' } })
    expect(w.text()).toBe('1,234')
  })

  it('小数桁を保持する', () => {
    const w = mount(CountUpNumber, { props: { target: 12.3, decimals: 1, suffix: '' } })
    expect(w.text()).toBe('12.3')
  })
})
