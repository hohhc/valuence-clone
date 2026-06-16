import { reactive, computed } from 'vue'

export const MAX_MESSAGE = 250

export interface ContactForm {
  type: string
  company: string
  name: string
  yourCompany: string
  phone: string
  email: string
  message: string
  agree: boolean
}

export const emptyContactForm = (): ContactForm => ({
  type: '',
  company: '',
  name: '',
  yourCompany: '',
  phone: '',
  email: '',
  message: '',
  agree: false,
})

// 簡易メール形式判定（前後空白・スペース・ドメイン無しを弾く）。
export const isEmail = (s: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)

/** 必須・メール形式・本文字数・同意を検証。エラーはフィールド名→メッセージの辞書（空＝有効）。 */
export const validateContact = (f: ContactForm): Partial<Record<keyof ContactForm, string>> => {
  const e: Partial<Record<keyof ContactForm, string>> = {}
  if (!f.type) e.type = 'お問い合わせの種類を選択してください'
  if (!f.company) e.company = 'お問い合わせ企業を選択してください'
  if (!f.name.trim()) e.name = 'お名前を入力してください'
  if (!f.email.trim()) e.email = 'メールアドレスを入力してください'
  else if (!isEmail(f.email.trim())) e.email = 'メールアドレスの形式が正しくありません'
  if (!f.message.trim()) e.message = 'お問い合わせ内容を入力してください'
  else if (f.message.length > MAX_MESSAGE) e.message = `${MAX_MESSAGE}文字以内で入力してください`
  if (!f.agree) e.agree = '個人情報の取り扱いに同意してください'
  return e
}

export const CONTACT_TYPES = [
  '事業に関するお問い合わせ',
  'IR・財務情報に関するお問い合わせ',
  '取材・メディアに関するお問い合わせ',
  '採用に関するお問い合わせ',
  '外部通報制度に関するお問い合わせ',
  '協業・M&Aに関するお問い合わせ',
  'その他のお問い合わせ',
]

export const CONTACT_COMPANIES = [
  'バリュエンスホールディングス',
  'バリュエンスジャパン',
  'ALLU Hong Kong',
  'バリュエンステクノロジーズ',
  'バリュエンスベンチャーズ',
]

/** フォーム状態 + 検証 + 文字数のリアクティブをまとめて提供。 */
export const useContactForm = () => {
  const form = reactive<ContactForm>(emptyContactForm())
  const errors = computed(() => validateContact(form))
  const isValid = computed(() => Object.keys(errors.value).length === 0)
  const charCount = computed(() => form.message.length)
  const reset = () => Object.assign(form, emptyContactForm())
  return { form, errors, isValid, charCount, reset }
}
