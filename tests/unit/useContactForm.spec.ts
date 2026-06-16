import { isEmail, validateContact, MAX_MESSAGE, emptyContactForm, type ContactForm } from '@/composables/useContactForm'

const valid = (): ContactForm => ({
  type: '事業に関するお問い合わせ',
  company: 'バリュエンスホールディングス',
  name: '山田太郎',
  yourCompany: '',
  phone: '',
  email: 'taro@example.com',
  message: 'お世話になります。',
  agree: true,
})

describe('isEmail', () => {
  it('正しい形式を受理する', () => {
    expect(isEmail('a@b.com')).toBe(true)
    expect(isEmail('foo.bar+x@sub.example.co.jp')).toBe(true)
  })
  it('不正な形式を弾く', () => {
    expect(isEmail('')).toBe(false)
    expect(isEmail('foo')).toBe(false)
    expect(isEmail('foo@')).toBe(false)
    expect(isEmail('foo@bar')).toBe(false)
    expect(isEmail('a b@c.com')).toBe(false)
  })
})

describe('validateContact', () => {
  it('完全なフォームはエラー無し', () => {
    expect(Object.keys(validateContact(valid()))).toHaveLength(0)
  })

  it('空フォームは必須項目すべてにエラー', () => {
    const e = validateContact(emptyContactForm())
    expect(e.type).toBeTruthy()
    expect(e.company).toBeTruthy()
    expect(e.name).toBeTruthy()
    expect(e.email).toBeTruthy()
    expect(e.message).toBeTruthy()
    expect(e.agree).toBeTruthy()
  })

  it('任意項目(yourCompany/phone)はエラーにしない', () => {
    const e = validateContact(valid())
    expect(e.yourCompany).toBeUndefined()
    expect(e.phone).toBeUndefined()
  })

  it('メール形式が不正ならエラー', () => {
    expect(validateContact({ ...valid(), email: 'bad' }).email).toBeTruthy()
  })

  it(`本文が ${MAX_MESSAGE} 字を超えるとエラー`, () => {
    expect(validateContact({ ...valid(), message: 'あ'.repeat(MAX_MESSAGE) }).message).toBeUndefined()
    expect(validateContact({ ...valid(), message: 'あ'.repeat(MAX_MESSAGE + 1) }).message).toBeTruthy()
  })

  it('同意していなければエラー', () => {
    expect(validateContact({ ...valid(), agree: false }).agree).toBeTruthy()
  })
})
