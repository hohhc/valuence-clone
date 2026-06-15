<script setup lang="ts">
import PageHero from '../components/ui/PageHero.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import ArrowLink from '../components/ui/ArrowLink.vue'
import { COVER, asset } from '../data/assets'

const pillars = [
  { en: 'Environment', ja: '環境', items: ['Resale Impact', '気候変動対策', 'TCFD提言に沿った情報開示', 'アップサイクル', '環境に配慮した店舗デザイン'] },
  { en: 'Social', ja: '社会', items: ['人権尊重', '人材育成戦略・方針', '健康経営', '社内環境整備方針・取り組み', 'ダイバーシティ＆インクルージョン'] },
  { en: 'Governance', ja: 'ガバナンス', items: ['コーポレートガバナンス', 'コンプライアンス', 'データプライバシー＆セキュリティ'] },
]
const newsList = [
  { date: '2026.05.20', title: 'バリュエンス、ブランドリセールの環境価値を可視化 「Resale Impact」を公開' },
  { date: '2026.04.30', title: '2025年度の環境関連指標の進捗状況を公開' },
  { date: '2026.03.31', title: '2024年度の温室効果ガス排出量を算定' },
]
</script>

<template>
  <div>
    <PageHero title-en="Sustainability" subtitle="物質的な豊かさから、生き方の豊かさへ。" :kv="asset('img_58.webp')" />

    <section class="bg-white py-[70px] md:py-[100px]">
      <div class="container-val grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 class="font-bold leading-[1.4] tracking-tight text-val-black text-[24px] md:text-[32px]">
            物質的な豊かさから、<br />生き方の豊かさへ。
          </h2>
          <p class="mt-6 max-w-xl leading-[2] text-val-muted">
            私たちは、循環型社会における重要な取組みの一つであるリユースを事業の中核に据え、持続可能な世界の実現を目指しております。リユースを通じて、人にも地球にもやさしい循環をデザインしていきます。
          </p>
        </div>
        <div class="aspect-[4/3] rounded-sm bg-cover bg-center" :style="{ backgroundImage: `url(${COVER})` }" />
      </div>
    </section>

    <section class="bg-[#f7f7f5] py-[60px] md:py-[84px]">
      <div class="container-val">
        <SectionHeading title-en="Sustainability News" />
        <div class="divide-y divide-black/10 border-t border-black/10">
          <a v-for="n in newsList" :key="n.title" href="#" class="group flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:gap-8">
            <time class="text-sm text-val-gray tabular-nums">{{ n.date }}</time>
            <span class="text-[15px] text-val-black transition-colors group-hover:text-val-green">{{ n.title }}</span>
          </a>
        </div>
      </div>
    </section>

    <section class="bg-white py-[60px] md:py-[84px]">
      <div class="container-val">
        <SectionHeading title-en="E / S / G" subtitle="重点テーマとめざす姿" />
        <div class="grid gap-10 md:grid-cols-3">
          <div v-for="p in pillars" :key="p.en" class="border-t-2 border-val-green pt-6">
            <h3 class="text-[24px] font-bold text-val-black">{{ p.en }}</h3>
            <p class="mt-1 text-xs text-val-gray">{{ p.ja }}</p>
            <ul class="mt-5 space-y-2.5">
              <li v-for="it in p.items" :key="it">
                <a href="#" class="text-[13px] text-val-muted transition-colors hover:text-val-green">{{ it }}</a>
              </li>
            </ul>
          </div>
        </div>
        <ArrowLink label="View More" class="mt-12" />
      </div>
    </section>
  </div>
</template>
