import { mount } from '@vue/test-utils'
import ContactPage from '@/pages/ContactPage.vue'
import { CONTACT_TYPES, CONTACT_COMPANIES } from '@/composables/useContactForm'

const opts = {
  global: { stubs: { 'router-link': { template: '<a><slot /></a>' } } },
}

describe('Contact — S10 仕上げ（本家準拠）', () => {
  it('セレクト選択肢が本家実測値', () => {
    expect(CONTACT_TYPES).toContain('外部通報')
    expect(CONTACT_TYPES).toContain('資本業務提携、M&Aについて')
    expect(CONTACT_COMPANIES).toContain('アリューホンコン')
  })

  it('2列レイアウトで左に h1 Contact がある', () => {
    const w = mount(ContactPage, opts)
    const h1 = w.find('h1')
    expect(h1.exists()).toBe(true)
    expect(h1.text()).toBe('Contact')
  })

  it('注意事項ブロックが本家文言で描画される', () => {
    const w = mount(ContactPage, opts)
    const text = w.text()
    expect(text).toContain('注意事項')
    expect(text).toContain('誹謗・中傷や嫌がらせに該当するもの')
    expect(text).toContain('ご通報者に関する情報やご通報内容')
  })

  it('カウンタ表記は「N文字/250文字以内」、独自web3forms導入文は無い', () => {
    const w = mount(ContactPage, opts)
    const text = w.text()
    expect(text).toContain('文字/250文字以内')
    expect(text).not.toContain('web3forms')
  })

  it('同意文言と確認ボタンが本家どおり', () => {
    const w = mount(ContactPage, opts)
    expect(w.text()).toContain('個人情報の取り扱いについて同意する。')
    const submit = w.find('button[type="submit"]')
    expect(submit.text()).toBe('確認する')
    expect(submit.classes().join(' ')).toContain('bg-[rgb(226,226,226)]')
  })
})
