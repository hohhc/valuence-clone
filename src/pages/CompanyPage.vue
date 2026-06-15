<script setup lang="ts">
import PageHero from '../components/ui/PageHero.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import GlobalActionSection from '../components/sections/GlobalActionSection.vue'
import NumbersSection from '../components/sections/NumbersSection.vue'
import GroupSection from '../components/sections/GroupSection.vue'
import ArrowLink from '../components/ui/ArrowLink.vue'
import { COMPANY_KV } from '../data/assets'

const links = [
  { en: '会社概要', ja: 'Company Profile' },
  { en: 'CEOメッセージ', ja: 'CEO Message' },
  { en: '役員紹介', ja: 'Directors' },
  { en: '沿革', ja: 'History' },
]
</script>

<template>
  <div>
    <PageHero title-en="Company" subtitle="企業情報" :kv="COMPANY_KV" />

    <section class="bg-white py-[60px] md:py-[84px]">
      <div class="container-val">
        <SectionHeading title-en="About Valuence" subtitle="私たちは、リユースを起点に世界中で価値を循環させるサーキュラーデザインカンパニーです。" />
        <div class="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          <a v-for="l in links" :key="l.en" href="#" class="group block border-t border-black/10 pt-5">
            <p class="text-[18px] font-bold text-val-black transition-colors group-hover:text-val-green">{{ l.en }}</p>
            <p class="mt-1 text-xs tracking-wide text-val-gray">{{ l.ja }}</p>
            <ArrowLink label="View More" class="mt-6 !text-[13px]" />
          </a>
        </div>
      </div>
    </section>

    <GlobalActionSection />
    <NumbersSection />
    <GroupSection />
  </div>
</template>
