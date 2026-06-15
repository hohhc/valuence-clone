<script setup lang="ts">
import PageHero from '../components/ui/PageHero.vue'
import SplitReveal from '../components/ui/SplitReveal.vue'
import ArrowLink from '../components/ui/ArrowLink.vue'
import { asset, RECRUIT_KV } from '../data/assets'

const categories = [
  { en: 'New Graduates', ja: '新卒採用', img: 'img_11.webp' },
  { en: 'Mid-Career Professionals', ja: '中途採用', img: 'img_09.webp' },
  { en: 'Athletes', ja: 'アスリート採用', img: 'img_12.webp' },
  { en: 'Value Designers', ja: 'バリューデザイナー採用', img: 'img_05.webp' },
]
</script>

<template>
  <div>
    <PageHero
      title-en="Recruit"
      subtitle="「大切なことにフォーカスして生きる人」を増やしたい。人生の選択肢が広がる価値提供を、共に。"
      :kv="RECRUIT_KV"
    />

    <section class="bg-white py-[60px] md:py-[84px]">
      <div class="container-val">
        <div class="grid gap-8 md:grid-cols-2">
          <a v-for="cat in categories" :key="cat.en" href="#" class="group relative block aspect-[16/9] overflow-hidden rounded-sm bg-[#231815]">
            <img :src="asset(cat.img)" :alt="cat.en" loading="lazy" class="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-[800ms] group-hover:scale-105" />
            <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.6) 100%)" />
            <div class="absolute bottom-7 left-7">
              <h3 class="text-[28px] font-bold leading-tight text-white md:text-[36px]">{{ cat.en }}</h3>
              <p class="mt-1 text-sm text-white/85">{{ cat.ja }}</p>
            </div>
          </a>
        </div>
      </div>
    </section>

    <section class="relative flex h-[60vh] min-h-[420px] items-center justify-center overflow-hidden bg-val-black">
      <div class="absolute inset-0 scale-105 bg-cover bg-center" :style="{ backgroundImage: `url(${asset('img_12.webp')})` }" />
      <div class="absolute inset-0" style="background-color: rgba(0,0,0,0.5)" />
      <div class="container-val relative z-10 text-center">
        <h2 class="font-bold leading-none tracking-tight text-white text-[56px] md:text-[80px] lg:text-[100px]">
          <SplitReveal text="Valuence Records" />
        </h2>
        <p class="mt-6 text-white/85">循環をデザインする、企業であること。</p>
        <div class="mt-8 flex justify-center">
          <ArrowLink label="View More" light />
        </div>
      </div>
    </section>
  </div>
</template>
