import { mount } from '@vue/test-utils'
import { vi, describe, it, expect, afterEach } from 'vitest'
import SplitReveal from '@/components/ui/SplitReveal.vue'

/**
 * first-paint バグ回帰テスト:
 * ページ最上部のヒーロー見出しは、ロード時に画面内（above the fold）にあるのに
 * rootMargin が「画面上部15%」に限定されているため IntersectionObserver が発火せず、
 * 文字が opacity:0 のまま残っていた。
 * 修正後は「マウント時に既にビューポート内なら IO を待たず即 play()」する。
 */
function withCapturingIO() {
  let constructed = 0
  const observe = vi.fn()
  class CapturingIO {
    constructor() {
      constructed++
    }
    observe = observe
    unobserve = vi.fn()
    disconnect = vi.fn()
    takeRecords = vi.fn(() => [])
  }
  const orig = globalThis.IntersectionObserver
  ;(globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = CapturingIO
  return {
    restore: () => ((globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = orig),
    observe,
    get constructed() {
      return constructed
    },
  }
}

describe('SplitReveal first-paint（初期表示で見えるヒーロー見出しを即発火）', () => {
  let rectSpy: ReturnType<typeof vi.spyOn> | undefined
  afterEach(() => {
    rectSpy?.mockRestore()
    rectSpy = undefined
  })

  const mockRect = (top: number, bottom: number) => {
    rectSpy = vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
      top,
      bottom,
      left: 0,
      right: 100,
      width: 100,
      height: bottom - top,
      x: 0,
      y: top,
      toJSON: () => ({}),
    } as DOMRect)
  }

  it('初期表示でビューポート内にある見出しは IO を待たず即発火する', () => {
    mockRect(120, 480) // innerHeight(768) 内
    const io = withCapturingIO()
    mount(SplitReveal, { props: { text: 'Company' } })
    expect(io.constructed).toBe(0) // 即発火パス → IO 未生成
    io.restore()
  })

  it('初期表示でビューポート外（下方）の見出しは IO でスクロール発火を待つ', () => {
    mockRect(1200, 1500) // innerHeight(768) より下
    const io = withCapturingIO()
    mount(SplitReveal, { props: { text: 'Footer' } })
    expect(io.constructed).toBe(1) // スクロール発火パス → IO 生成
    expect(io.observe).toHaveBeenCalled()
    io.restore()
  })

  it('manual=true は IO も即発火もしない（外部 play 制御）', () => {
    mockRect(120, 480)
    const io = withCapturingIO()
    mount(SplitReveal, { props: { text: 'X', manual: true } })
    expect(io.constructed).toBe(0)
    io.restore()
  })
})
