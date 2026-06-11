import { vi } from 'vitest'

// jsdom に存在しないブラウザ API をスタブ
if (!window.matchMedia) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
}

class IO {
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
  takeRecords = vi.fn(() => [])
}
;(globalThis as unknown as { IntersectionObserver: typeof IO }).IntersectionObserver = IO
;(globalThis as unknown as { ResizeObserver: typeof IO }).ResizeObserver = IO
