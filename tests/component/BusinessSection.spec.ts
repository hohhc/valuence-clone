import { mount } from '@vue/test-utils'
import BusinessSection from '@/components/sections/BusinessSection.vue'
import { buildContainer } from '@/di/register'
import { ContainerKey } from '@/di/container'

const mountSection = () =>
  mount(BusinessSection, {
    global: { provide: { [ContainerKey as symbol]: buildContainer() } },
  })

describe('BusinessSection タブ切替', () => {
  it('初期表示は Purchasing の3ブランド', () => {
    const wrapper = mountSection()
    expect(wrapper.text()).toContain('NANBOYA')
    expect(wrapper.text()).toContain('BRAND CONCIER')
  })

  it('タブをクリックすると対応カテゴリのカードに切り替わる', async () => {
    const wrapper = mountSection()
    const retailTab = wrapper.findAll('button').find((b) => b.text() === 'Retail')!
    await retailTab.trigger('click')
    expect(wrapper.text()).toContain('ALLU')
    expect(wrapper.text()).not.toContain('NANBOYA')
  })
})
