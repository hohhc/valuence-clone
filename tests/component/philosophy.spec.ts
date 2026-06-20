import { mount } from '@vue/test-utils'
import PhilosophyPage from '@/pages/PhilosophyPage.vue'
import { reveal } from '@/directives/reveal'

const opts = {
  global: {
    directives: { reveal },
    stubs: {
      'router-link': { template: '<a><slot /></a>' },
      PhilosophySphere: true,
    },
  },
}

describe('Philosophy — S9 ピラー本文', () => {
  it('Purpose/Mission/Core Value に本文段落が描画される', () => {
    const w = mount(PhilosophyPage, opts)
    const bodies = w.findAll('[data-pillar-body]')
    expect(bodies.length).toBe(3)
    const text = w.text()
    expect(text).toContain('循環型の事業活動をデザインすることです')
    expect(text).toContain('一人ひとりの生き方の豊かさを追求する')
  })
})
