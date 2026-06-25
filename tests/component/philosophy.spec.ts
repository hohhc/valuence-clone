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

describe('Philosophy — Value Mind / ピラー 本家忠実化', () => {
  it('Value Mind の英キャプションが本家文言', () => {
    const w = mount(PhilosophyPage, opts)
    const html = w.html()
    expect(html).toContain('Be professional.')
    expect(html).toContain('Advance forward with adaptability.')
    expect(html).toContain('Think of others, design coherently.')
    expect(html).not.toContain('Take pride in being')
    expect(html).not.toContain('with curiosity')
    expect(html).not.toContain('design collectively')
  })

  it('Value Mind カードのタイポが本家実測（キャプ18/For X14/値20）', () => {
    const w = mount(PhilosophyPage, opts)
    const cap = w.find('[data-vm-caption]')
    expect(cap.classes().some((c) => /text-\[18px\]/.test(c))).toBe(true)
    const forx = w.find('[data-vm-for]')
    expect(forx.classes().some((c) => /text-\[14px\]/.test(c))).toBe(true)
    expect(forx.classes().some((c) => /text-\[10px\]/.test(c))).toBe(false)
    const val = w.find('[data-vm-value]')
    expect(val.classes().some((c) => /text-\[20px\]/.test(c))).toBe(true)
    expect(val.classes()).not.toContain('font-bold')
  })

  it('ピラー見出しは Mission/Core Value=24px・Purposeのみ28px', () => {
    const w = mount(PhilosophyPage, opts)
    const titles = w.findAll('[data-pillar-title]')
    expect(titles.length).toBe(3)
    const purpose = titles.find((t) => t.attributes('data-pillar-en') === 'Purpose')!
    const mission = titles.find((t) => t.attributes('data-pillar-en') === 'Mission')!
    expect(purpose.classes().some((c) => /text-\[28px\]/.test(c))).toBe(true)
    expect(mission.classes().some((c) => /text-\[28px\]/.test(c))).toBe(false)
    expect(mission.classes().some((c) => /text-\[24px\]/.test(c))).toBe(true)
  })
})
