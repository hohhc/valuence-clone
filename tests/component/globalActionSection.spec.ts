import { mount } from '@vue/test-utils'
import { vi, describe, it, expect, beforeEach } from 'vitest'

// GSAP をモックし、onMounted で生成した ScrollTrigger が
// アンマウント時に kill されること（SPA ルート離脱時のリーク防止）をアサートする。
const { fromTo, set, registerPlugin, create } = vi.hoisted(() => ({
  fromTo: vi.fn(() => ({ scrollTrigger: { kill: vi.fn() } })),
  set: vi.fn(),
  registerPlugin: vi.fn(),
  create: vi.fn(),
}))

vi.mock('gsap', () => ({
  gsap: { fromTo, set, registerPlugin },
  default: { fromTo, set, registerPlugin },
}))
vi.mock('gsap/ScrollTrigger', () => ({ ScrollTrigger: {} }))
vi.mock('gsap/CustomEase', () => ({ CustomEase: { create } }))

import GlobalActionSection from '@/components/sections/GlobalActionSection.vue'

describe('GlobalActionSection — ScrollTrigger ライフサイクル', () => {
  beforeEach(() => {
    fromTo.mockClear()
  })

  it('マウント時に地図ドットの ScrollTrigger を生成する', () => {
    mount(GlobalActionSection)
    expect(fromTo).toHaveBeenCalled()
    const [, , vars] = fromTo.mock.calls[0] as unknown as [
      unknown,
      unknown,
      { scrollTrigger?: { trigger?: string; start?: string } },
    ]
    expect(vars.scrollTrigger?.trigger).toBe('#global')
    expect(vars.scrollTrigger?.start).toBe('top 75%')
  })

  it('アンマウント時に ScrollTrigger を kill する（リーク防止）', () => {
    const wrapper = mount(GlobalActionSection)
    const ret = fromTo.mock.results[0]?.value as { scrollTrigger: { kill: ReturnType<typeof vi.fn> } }
    expect(ret.scrollTrigger.kill).not.toHaveBeenCalled()
    wrapper.unmount()
    expect(ret.scrollTrigger.kill).toHaveBeenCalledTimes(1)
  })
})
