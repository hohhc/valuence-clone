<script setup lang="ts">
import PageHero from '../components/ui/PageHero.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import SplitReveal from '../components/ui/SplitReveal.vue'
import { COVER } from '../data/assets'

const philosophy = [
  { en: 'Purpose', ja: '私たちの世界に対しての存在意義', body: '「大切なことにフォーカスして生きる人」を増やしたい。私たちは、人生の選択肢が広がる価値提供を通じて、一人ひとりが本当に大切なことに向き合える社会を目指します。' },
  { en: 'Mission', ja: '私たちの使命', body: 'リユースを起点に、ものに新たな価値を見出し循環させる。使われなくなったものに再び光をあて、次の誰かへ繋いでいきます。' },
  { en: 'Core Value', ja: '私たちが提供する価値', body: '人にも地球にもやさしい循環を、デザインの力で広げていく。それがバリュエンスの提供する価値です。' },
]
const values = [
  { jp: '豊かさを、繋げよう。', en: 'Value Design for Us' },
  { jp: 'プロの、誇りを。', en: 'Pride as a Professional' },
  { jp: '思いやる、共に創る。', en: 'Care & Co-create' },
  { jp: '好きを、究めよ。', en: 'Pursue what you love' },
]
</script>

<template>
  <div>
    <PageHero title-en="Philosophy" subtitle="私たちが、大切にしていること。" :kv="COVER" />

    <section class="bg-white py-[70px] md:py-[100px]">
      <div class="container-val text-center">
        <h2 class="mx-auto inline-block font-bold leading-[1.1] tracking-tight text-val-black text-[34px] md:text-[56px] lg:text-[69px]">
          <SplitReveal text="Circular Design&#10;for the Earth and Us" />
        </h2>
        <p class="mt-6 text-lg font-medium text-val-gray">地球、そして私たちのために循環をデザインする</p>
      </div>
    </section>

    <section class="bg-[#f7f7f5] py-[60px] md:py-[84px]">
      <div class="container-val space-y-16">
        <div v-for="(b, i) in philosophy" :key="b.en" class="grid gap-8 md:grid-cols-3" :class="i % 2 ? '' : ''">
          <div>
            <h3 class="text-[28px] font-bold text-val-black">{{ b.en }}</h3>
            <p class="mt-2 text-sm text-val-gray">{{ b.ja }}</p>
          </div>
          <p class="leading-[2] text-val-muted md:col-span-2">{{ b.body }}</p>
        </div>
      </div>
    </section>

    <section class="bg-white py-[60px] md:py-[84px]">
      <div class="container-val">
        <SectionHeading title-en="Value Mind" subtitle="私たちが大切にする4つの価値観" />
        <div class="grid gap-x-8 gap-y-12 sm:grid-cols-2">
          <div v-for="(v, i) in values" :key="v.jp" class="border-t border-black/10 pt-6">
            <p class="text-sm text-val-green">0{{ i + 1 }}</p>
            <p class="mt-3 text-[26px] font-bold leading-snug text-val-black">{{ v.jp }}</p>
            <p class="mt-2 text-sm text-val-gray">{{ v.en }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
