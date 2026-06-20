import { mount, flushPromises } from '@vue/test-utils'
import App from '@/App.vue'
import HomePage from '@/pages/HomePage.vue'
import { router } from '@/router'
import { reveal } from '@/directives/reveal'
import { buildContainer } from '@/di/register'
import { ContainerKey } from '@/di/container'

// RecruitCTASection 固有コピー（本家どおり home の Group〜footer 間のみに出る）
const RECRUIT_COPY = 'これからの時代に必要な'

describe('グローバルレイアウト — Recruit バナーのルート配置（本家準拠）', () => {
  it('home(HomePage) は Group〜footer 間に Recruit CTA を含む', () => {
    const w = mount(HomePage, {
      global: {
        provide: { [ContainerKey as symbol]: buildContainer() },
        directives: { reveal },
        stubs: { 'router-link': { template: '<a><slot /></a>' } },
      },
    })
    expect(w.text()).toContain(RECRUIT_COPY)
  })

  it('サブページ(/company) では Recruit CTA を描画しない', async () => {
    router.push('/company')
    await router.isReady()
    const w = mount(App, {
      global: {
        plugins: [router],
        provide: { [ContainerKey as symbol]: buildContainer() },
        directives: { reveal },
      },
    })
    await flushPromises()
    await flushPromises()
    expect(w.text()).not.toContain(RECRUIT_COPY)
  })
})
