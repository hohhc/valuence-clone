import { mount } from '@vue/test-utils'
import { vi } from 'vitest'

// GSAP をモックして fadeInUp/staggerIn の引数（本家 .way 実測値）をアサートする
const { fromTo, set, to, registerPlugin, create } = vi.hoisted(() => ({
  fromTo: vi.fn(() => ({ scrollTrigger: { kill: vi.fn() } })),
  set: vi.fn(),
  to: vi.fn(() => ({ scrollTrigger: { kill: vi.fn() } })),
  registerPlugin: vi.fn(),
  create: vi.fn(),
}))

vi.mock('gsap', () => ({
  gsap: { fromTo, set, to, registerPlugin },
  default: { fromTo, set, to, registerPlugin },
}))
vi.mock('gsap/ScrollTrigger', () => ({ ScrollTrigger: {} }))
vi.mock('gsap/CustomEase', () => ({ CustomEase: { create } }))

import { useScrollReveal } from '@/composables/useScrollReveal'

const mountWith = (run: (api: ReturnType<typeof useScrollReveal>) => void) => {
  const Comp = {
    setup() {
      const api = useScrollReveal()
      run(api)
      return () => null
    },
  }
  return mount(Comp)
}

describe('useScrollReveal — 本家 .way 実測値', () => {
  beforeEach(() => {
    fromTo.mockClear()
  })

  it('fadeInUp は y=10 / start "top 70%" / 1s で発火する', () => {
    const el = document.createElement('div')
    mountWith(({ fadeInUp }) => fadeInUp(el))
    expect(fromTo).toHaveBeenCalled()
    const [, from, toVars] = fromTo.mock.calls[0] as unknown as [
      unknown,
      Record<string, unknown>,
      Record<string, { start: string } & Record<string, unknown>>,
    ]
    expect(from).toMatchObject({ opacity: 0, y: 10 })
    expect(toVars).toMatchObject({ opacity: 1, y: 0, duration: 1 })
    expect(toVars.scrollTrigger.start).toBe('top 70%')
  })

  it('staggerIn も y=10 / start "top 70%"', () => {
    const el = document.createElement('div')
    mountWith(({ staggerIn }) => staggerIn([el]))
    const [, from, toVars] = fromTo.mock.calls[0] as unknown as [
      unknown,
      Record<string, unknown>,
      Record<string, { start: string } & Record<string, unknown>>,
    ]
    expect(from).toMatchObject({ y: 10 })
    expect(toVars.scrollTrigger.start).toBe('top 70%')
  })
})
