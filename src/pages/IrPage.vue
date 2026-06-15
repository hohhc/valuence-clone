<script setup lang="ts">
import { onMounted, ref } from 'vue'
import PageHero from '../components/ui/PageHero.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import ArrowLink from '../components/ui/ArrowLink.vue'
import { fetchJson } from '../composables/useLive'
import { COMPANY_KV } from '../data/assets'

interface Stock { name: string; price: number; prevClose: number; change: number; changePct: number; currency: string; time?: number }
// ローカルdev用フォールバック(直近スナップショット)。デプロイ後は /api/stock がライブ値を返す。
const stock = ref<Stock>({ name: 'VALUENCE HOLDINGS INC', price: 2398, prevClose: 2459, change: -61, changePct: -2.48, currency: 'JPY' })
const live = ref(false)

onMounted(async () => {
  const d = await fetchJson<Stock | null>('/api/stock', null)
  if (d && d.price) {
    stock.value = d
    live.value = true
  }
})

const fmtTime = (t?: number) => (t ? new Date(t * 1000).toLocaleString('ja-JP', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '')

const quick = ['トップメッセージ', '中期経営企画', 'データ一括ダウンロード', 'IRカレンダー']
const topics = [
  { date: '2026.05.29', title: '2026年8月期 第2四半期決算短信を公開しました' },
  { date: '2026.04.15', title: '統合報告書2025を公開しました' },
  { date: '2026.03.28', title: '中期経営計画に関する説明資料を更新しました' },
]
</script>

<template>
  <div>
    <PageHero title-en="Investor Relations" subtitle="IR・投資家情報" :kv="COMPANY_KV" />

    <!-- ライブ株価 (東証プライム 9270) -->
    <section class="border-b border-black/10 bg-white">
      <div class="container-val flex flex-wrap items-center justify-between gap-4 py-5">
        <div class="flex items-baseline gap-3">
          <span class="text-xs font-medium tracking-wide text-val-gray">株価情報</span>
          <span class="text-[11px] text-val-gray">東証プライム 9270</span>
          <span v-if="live" class="flex items-center gap-1 text-[10px] font-medium text-val-green">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-val-green" />LIVE
          </span>
        </div>
        <div class="flex items-baseline gap-4">
          <span class="text-[28px] font-bold tabular-nums text-val-black">{{ stock.price.toLocaleString() }}<span class="ml-1 text-sm font-normal text-val-gray">円</span></span>
          <span class="text-sm font-medium tabular-nums" :class="stock.change >= 0 ? 'text-[#c0392b]' : 'text-[#2d7a46]'">
            {{ stock.change >= 0 ? '+' : '' }}{{ stock.change }} ({{ stock.changePct >= 0 ? '+' : '' }}{{ stock.changePct }}%)
          </span>
          <span v-if="fmtTime(stock.time)" class="text-[11px] text-val-gray">{{ fmtTime(stock.time) }} 現在</span>
        </div>
      </div>
    </section>

    <section class="bg-white py-[60px] md:py-[84px]">
      <div class="container-val">
        <div class="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          <a v-for="q in quick" :key="q" href="#" class="group flex items-center justify-between border border-black/10 px-6 py-7 transition-colors hover:border-val-green">
            <span class="text-[15px] font-medium text-val-black transition-colors group-hover:text-val-green">{{ q }}</span>
            <span class="text-val-green">→</span>
          </a>
        </div>
      </div>
    </section>

    <section class="bg-[#f7f7f5] py-[60px] md:py-[84px]">
      <div class="container-val">
        <SectionHeading title-en="IR Topics" />
        <div class="divide-y divide-black/10 border-t border-black/10">
          <a v-for="t in topics" :key="t.title" href="#" class="group flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:gap-8">
            <time class="text-sm text-val-gray tabular-nums">{{ t.date }}</time>
            <span class="text-[15px] text-val-black transition-colors group-hover:text-val-green">{{ t.title }}</span>
          </a>
        </div>
        <ArrowLink label="View More" class="mt-10" />
      </div>
    </section>
  </div>
</template>
