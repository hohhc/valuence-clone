<script setup lang="ts">
import { ref } from 'vue'
import { useContactForm, MAX_MESSAGE, CONTACT_TYPES, CONTACT_COMPANIES } from '../composables/useContactForm'

// Web3Forms のアクセスキー(hayatonakashima0901@gmail.com 宛に届く)。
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

// focus 枠は本家実測どおりグレー #999 + 白背景
const inputCls = 'w-full border border-black/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-[#999] focus:bg-white'
</script>

<template>
  <div>
    <!-- 2列レイアウト: 左 h1'Contact' / 右フォーム（本家準拠） -->
    <section class="bg-white pt-[140px] pb-[120px]">
      <div class="container-val grid gap-12 lg:grid-cols-[360px_1fr] lg:gap-20">
        <!-- 左カラム見出し -->
        <div class="lg:sticky lg:top-[150px] lg:self-start">
          <h1 class="font-bold leading-none tracking-tight text-val-black text-[28px]">Contact</h1>
        </div>

        <!-- 右カラム -->
        <div class="max-w-2xl">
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
            <div>
              <label for="cf-type" class="mb-2 block text-sm font-normal text-val-black">お問い合わせの種類<span>*</span></label>
              <select id="cf-type" v-model="form.type" :class="inputCls">
                <option value="" disabled>選択してください</option>
                <option v-for="t in CONTACT_TYPES" :key="t" :value="t">{{ t }}</option>
              </select>
            </div>
            <div>
              <label for="cf-company" class="mb-2 block text-sm font-normal text-val-black">お問い合わせ企業<span>*</span></label>
              <select id="cf-company" v-model="form.company" :class="inputCls">
                <option value="" disabled>選択してください</option>
                <option v-for="c in CONTACT_COMPANIES" :key="c" :value="c">{{ c }}</option>
              </select>
            </div>
            <div>
              <label for="cf-name" class="mb-2 block text-sm font-normal text-val-black">お名前<span>*</span></label>
              <input id="cf-name" v-model="form.name" placeholder="お名前" :class="inputCls" />
            </div>
            <div>
              <label for="cf-yourcompany" class="mb-2 block text-sm font-normal text-val-black">御社名</label>
              <input id="cf-yourcompany" v-model="form.yourCompany" placeholder="御社名" :class="inputCls" />
            </div>
            <div>
              <label for="cf-phone" class="mb-2 block text-sm font-normal text-val-black">お電話番号</label>
              <input id="cf-phone" v-model="form.phone" inputmode="tel" placeholder="ハイフンなし半角数字" :class="inputCls" />
            </div>
            <div>
              <label for="cf-email" class="mb-2 block text-sm font-normal text-val-black">メールアドレス<span>*</span></label>
              <input id="cf-email" v-model="form.email" type="email" placeholder="example@valuence.inc" :class="inputCls" />
            </div>
            <div>
              <label for="cf-message" class="mb-2 block text-sm font-normal text-val-black">お問い合わせ内容<span>*</span></label>
              <textarea id="cf-message" v-model="form.message" rows="6" :maxlength="MAX_MESSAGE" placeholder="具体的にお書きください。" :class="inputCls" />
              <p class="mt-1 text-right text-xs text-val-gray">{{ charCount }}文字/{{ MAX_MESSAGE }}文字以内</p>
            </div>

            <!-- 注意事項（本家: フィールドと同意欄の間） -->
            <div data-notice class="border-t border-black/10 pt-10">
              <h2 class="text-[18px] font-bold text-val-black">注意事項</h2>
              <div class="mt-5 space-y-4 text-[13px] leading-[1.9] text-val-muted">
                <p>個人的なトラブルによるもの、誹謗・中傷や嫌がらせに該当するもの、バリュエンスグループに無関係な事項、各種サービスの宣伝・勧誘、具体的根拠に乏しいものなどでの通報はご遠慮ください。</p>
                <p>上記に該当すると判断した場合には、バリュエンスグループとして対応を行わず、ご通報いただいた内容に関する受領についてのご返信も行いませんので、その旨をご承知おきください。</p>
                <p>特にご希望があれば匿名でのご相談・ご通報もお受けいたしますが、その場合には、十分な事実確認・調査を行うことができない可能性があるとともに、是正措置にも限界があること、更には、調査結果や再発防止策などのご回答が行えないことなどをご承知おきください。</p>
                <p>ご通報者に関する情報やご通報内容は、バリュエンスグループの規程に則り厳正に管理し、ご通報内容の事実確認・調査および是正措置などの実施以外の用途で、ご通報者の同意を得ずに他に開示することはありません（法令などにより開示を求められる場合を除きます）。</p>
              </div>
            </div>

            <!-- intro文（本家: 同意欄の直前） -->
            <p class="leading-[2] text-val-muted">
              お問い合わせの際には<a href="https://www.valuence.inc/explanatory-matter/" target="_blank" rel="noopener" class="text-val-green underline">個人情報の取り扱いについて</a>をお読みいただき、予め同意の上、お問い合わせください。
            </p>

            <label class="flex items-start gap-3 text-sm text-val-black transition-opacity hover:opacity-90">
              <input v-model="form.agree" type="checkbox" class="mt-1 h-4 w-4 accent-val-green" />
              <span>個人情報の取り扱いについて同意する。<span>*</span></span>
            </label>

            <!-- 送信ボタン: 薄灰ピル（本家実測 rgb(226,226,226)+1px rgb(89,87,87) / 257×45） -->
            <button
              type="submit"
              :disabled="!isValid"
              class="btn-pill h-[45px] w-[257px] border border-[rgb(89,87,87)] bg-[rgb(226,226,226)] text-val-black transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
            >
              確認する
            </button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>
