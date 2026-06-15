<script setup lang="ts">
import PageHero from '../components/ui/PageHero.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import ArrowLink from '../components/ui/ArrowLink.vue'
import { COMPANY_KV } from '../data/assets'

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
