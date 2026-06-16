<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '../components/ui/PageHero.vue'
import { useContactForm, MAX_MESSAGE, CONTACT_TYPES, CONTACT_COMPANIES } from '../composables/useContactForm'

// Web3Forms のアクセスキー(hayatonakashima0901@gmail.com 宛に届く)。
// 取得: https://web3forms.com で上記メールを入力 → 届いたキーをここに貼る。
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || 'YOUR_WEB3FORMS_ACCESS_KEY'

const { form, isValid, charCount, reset } = useContactForm()
const step = ref<'form' | 'confirm' | 'done'>('form')
const sending = ref(false)
const errorMsg = ref('')

const toConfirm = () => {
  if (isValid.value) step.value = 'confirm'
}

const submit = async () => {
  sending.value = true
  errorMsg.value = ''
  try {
    const r = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `Valuence Clone お問い合わせ — ${form.type}`,
        from_name: form.name,
        お問い合わせの種類: form.type,
        お問い合わせ企業: form.company,
        お名前: form.name,
        御社名: form.yourCompany,
        お電話番号: form.phone,
        email: form.email,
        お問い合わせ内容: form.message,
      }),
    })
    const j = await r.json()
    if (j.success) {
      step.value = 'done'
      reset()
    } else {
      errorMsg.value = j.message || '送信に失敗しました'
    }
  } catch (e) {
    errorMsg.value = String(e)
  } finally {
    sending.value = false
  }
}

const inputCls = 'w-full border border-black/15 px-4 py-3 text-sm outline-none transition-colors focus:border-val-green'
</script>

<template>
  <div>
    <PageHero title-en="Contact" subtitle="お問い合わせ" />

    <section class="bg-white py-[60px] md:py-[96px]">
      <div class="container-val max-w-2xl">
        <!-- 完了 -->
        <div v-if="step === 'done'" class="rounded-md bg-val-green/10 p-10 text-center">
          <p class="text-lg font-bold text-val-green">送信しました。ありがとうございます。</p>
          <p class="mt-2 text-sm text-val-gray">担当よりご連絡いたします。</p>
        </div>

        <!-- 確認画面 -->
        <div v-else-if="step === 'confirm'">
          <p class="mb-8 leading-[2] text-val-muted">入力内容をご確認のうえ、送信してください。</p>
          <dl class="divide-y divide-black/10 border-y border-black/10 text-sm">
            <div v-for="row in [
              ['お問い合わせの種類', form.type],
              ['お問い合わせ企業', form.company],
              ['お名前', form.name],
              ['御社名', form.yourCompany || '—'],
              ['お電話番号', form.phone || '—'],
              ['メールアドレス', form.email],
              ['お問い合わせ内容', form.message],
            ]" :key="row[0]" class="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
              <dt class="shrink-0 font-bold text-val-black sm:w-[180px]">{{ row[0] }}</dt>
              <dd class="whitespace-pre-wrap leading-relaxed text-val-muted">{{ row[1] }}</dd>
            </div>
          </dl>
          <p v-if="errorMsg" class="mt-4 text-sm text-[#c0392b]">{{ errorMsg }}</p>
          <div class="mt-8 flex flex-col gap-4 sm:flex-row">
            <button :disabled="sending" class="btn-pill h-[50px] w-full border border-val-black text-val-black transition-opacity hover:opacity-70 disabled:opacity-50 sm:w-[180px]" @click="step = 'form'">修正する</button>
            <button :disabled="sending" class="btn-pill h-[50px] w-full bg-val-black text-white transition-opacity hover:opacity-80 disabled:opacity-50 sm:w-[220px]" @click="submit">
              {{ sending ? '送信中…' : '送信する' }}
            </button>
          </div>
        </div>

        <!-- 入力フォーム -->
        <form v-else class="space-y-6" @submit.prevent="toConfirm">
          <p class="mb-2 leading-[2] text-val-muted">
            バリュエンスへのお問い合わせは以下のフォームよりお送りください。<span class="text-val-gray">（このクローンの送信は web3forms 経由で hayatonakashima0901@gmail.com に届きます）</span>
          </p>

          <div>
            <label class="mb-2 block text-sm font-medium text-val-black">お問い合わせの種類 <span class="text-val-green">*</span></label>
            <select v-model="form.type" :class="inputCls">
              <option value="" disabled>選択してください</option>
              <option v-for="t in CONTACT_TYPES" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-val-black">お問い合わせ企業 <span class="text-val-green">*</span></label>
            <select v-model="form.company" :class="inputCls">
              <option value="" disabled>選択してください</option>
              <option v-for="c in CONTACT_COMPANIES" :key="c" :value="c">{{ c }}</option>
            </select>
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-val-black">お名前 <span class="text-val-green">*</span></label>
            <input v-model="form.name" :class="inputCls" />
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-val-black">御社名</label>
            <input v-model="form.yourCompany" :class="inputCls" />
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-val-black">お電話番号</label>
            <input v-model="form.phone" inputmode="tel" :class="inputCls" />
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-val-black">メールアドレス <span class="text-val-green">*</span></label>
            <input v-model="form.email" type="email" :class="inputCls" />
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-val-black">お問い合わせ内容 <span class="text-val-green">*</span></label>
            <textarea v-model="form.message" rows="6" :maxlength="MAX_MESSAGE" :class="inputCls" />
            <p class="mt-1 text-right text-xs text-val-gray">{{ charCount }}/{{ MAX_MESSAGE }}文字以内</p>
          </div>

          <label class="flex items-start gap-3 text-sm text-val-black">
            <input v-model="form.agree" type="checkbox" class="mt-1 h-4 w-4 accent-val-green" />
            <span><a href="#" class="text-val-green underline">個人情報の取り扱い</a>について同意する <span class="text-val-green">*</span></span>
          </label>

          <button
            type="submit"
            :disabled="!isValid"
            class="btn-pill h-[50px] w-[220px] bg-val-black text-white transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
          >
            確認する
          </button>
        </form>
      </div>
    </section>
  </div>
</template>
