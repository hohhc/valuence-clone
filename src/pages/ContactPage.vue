<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '../components/ui/PageHero.vue'
import { COVER } from '../data/assets'

// Web3Forms のアクセスキー(hayatonakashima0901@gmail.com 宛に届く)。
// 取得: https://web3forms.com で上記メールを入力 → 届いたキーをここに貼る。
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || 'YOUR_WEB3FORMS_ACCESS_KEY'

const form = ref({ name: '', email: '', company: '', message: '' })
const state = ref<'idle' | 'sending' | 'done' | 'error'>('idle')
const errorMsg = ref('')

const submit = async () => {
  state.value = 'sending'
  errorMsg.value = ''
  try {
    const r = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: 'Valuence Clone — お問い合わせ',
        from_name: form.value.name,
        name: form.value.name,
        email: form.value.email,
        company: form.value.company,
        message: form.value.message,
      }),
    })
    const j = await r.json()
    if (j.success) {
      state.value = 'done'
      form.value = { name: '', email: '', company: '', message: '' }
    } else {
      state.value = 'error'
      errorMsg.value = j.message || '送信に失敗しました'
    }
  } catch (e) {
    state.value = 'error'
    errorMsg.value = String(e)
  }
}
</script>

<template>
  <div>
    <PageHero title-en="Contact" subtitle="お問い合わせ" :kv="COVER" />

    <section class="bg-white py-[60px] md:py-[84px]">
      <div class="container-val max-w-2xl">
        <p class="mb-10 leading-[2] text-val-muted">
          バリュエンスへのお問い合わせは以下のフォームよりお送りください。<span class="text-val-gray">（このクローンの送信は web3forms 経由で hayatonakashima0901@gmail.com に届きます）</span>
        </p>

        <div v-if="state === 'done'" class="rounded-md bg-val-green/10 p-8 text-center">
          <p class="text-lg font-bold text-val-green">送信しました。ありがとうございます。</p>
          <p class="mt-2 text-sm text-val-gray">担当よりご連絡いたします。</p>
        </div>

        <form v-else class="space-y-6" @submit.prevent="submit">
          <div>
            <label class="mb-2 block text-sm font-medium text-val-black">お名前 <span class="text-val-green">*</span></label>
            <input v-model="form.name" required class="w-full border border-black/15 px-4 py-3 text-sm outline-none transition-colors focus:border-val-green" />
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-val-black">メールアドレス <span class="text-val-green">*</span></label>
            <input v-model="form.email" type="email" required class="w-full border border-black/15 px-4 py-3 text-sm outline-none transition-colors focus:border-val-green" />
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-val-black">会社名</label>
            <input v-model="form.company" class="w-full border border-black/15 px-4 py-3 text-sm outline-none transition-colors focus:border-val-green" />
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-val-black">お問い合わせ内容 <span class="text-val-green">*</span></label>
            <textarea v-model="form.message" required rows="6" class="w-full border border-black/15 px-4 py-3 text-sm outline-none transition-colors focus:border-val-green" />
          </div>
          <p v-if="state === 'error'" class="text-sm text-[#c0392b]">{{ errorMsg }}</p>
          <button
            type="submit"
            :disabled="state === 'sending'"
            class="btn-pill h-[50px] w-[220px] bg-val-black text-white transition-opacity hover:opacity-80 disabled:opacity-50"
          >
            {{ state === 'sending' ? '送信中…' : '送信する' }}
          </button>
        </form>
      </div>
    </section>
  </div>
</template>
