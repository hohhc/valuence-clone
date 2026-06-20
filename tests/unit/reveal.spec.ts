import { mount } from '@vue/test-utils'
import { vi } from 'vitest'
import { reveal } from '@/directives/reveal'
import CountUpNumber from '@/components/ui/CountUpNumber.vue'

describe('v-reveal ディレクティブ（本家 .way 準拠）', () => {
  it('mount時に reveal-img クラスを付与する', () => {
    const Comp = { template: '<div v-reveal />' }
    const w = mount(Comp, { global: { directives: { reveal } } })
    expect(w.element.classList.contains('reveal-img')).toBe(true)
  })

  it('交差するまで in を付与しない（3秒強制表示フォールバックは廃止）', () => {
    vi.useFakeTimers()
    const Comp = { template: '<div v-reveal />' }
    const w = mount(Comp, { global: { directives: { reveal } } })
    expect(w.element.classList.contains('in')).toBe(false)
    vi.advanceTimersByTime(5000)
    // 交差していないので依然 hidden（本家 .way と同じく即時表示しない）
    expect(w.element.classList.contains('in')).toBe(false)
    vi.useRealTimers()
  })

  it('offset70%（rootMargin -30%）の IntersectionObserver で監視する', () => {
    let opts: IntersectionObserverInit | undefined
    const observe = vi.fn()
    class CapturingIO {
      constructor(_cb: IntersectionObserverCallback, o?: IntersectionObserverInit) {
        opts = o
      }
      observe = observe
      unobserve = vi.fn()
      disconnect = vi.fn()
      takeRecords = vi.fn(() => [])
    }
    const orig = globalThis.IntersectionObserver
    ;(globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = CapturingIO
    const Comp = { template: '<div v-reveal />' }
    mount(Comp, { global: { directives: { reveal } } })
    expect(observe).toHaveBeenCalled()
    expect(opts?.rootMargin).toBe('0px 0px -30% 0px')
    ;(globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = orig
  })

  it('交差イベント発火で in を付与する', () => {
    let cb: IntersectionObserverCallback | undefined
    class CapturingIO {
      constructor(c: IntersectionObserverCallback) {
        cb = c
      }
      observe = vi.fn()
      unobserve = vi.fn()
      disconnect = vi.fn()
      takeRecords = vi.fn(() => [])
    }
    const orig = globalThis.IntersectionObserver
    ;(globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = CapturingIO
    const Comp = { template: '<div v-reveal />' }
    const w = mount(Comp, { global: { directives: { reveal } } })
    expect(w.element.classList.contains('in')).toBe(false)
    cb?.([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver)
    expect(w.element.classList.contains('in')).toBe(true)
    ;(globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = orig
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
