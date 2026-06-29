<script setup lang="ts">
import { useContainer } from '@/composables/useContainer'
import type { BusinessCategoryKey } from '@/models/entities'
import SplitReveal from '@/components/ui/SplitReveal.vue'

const { getBusinessCategories } = useContainer()
const categories = getBusinessCategories.execute()

// 本家実測の事業別レイアウト（content幅1210基準のw%/aspect(w/h)/上オフセット%）
interface CardSpec { w: number; a: number; mt: number }
interface CatLayout { mode: 'grid' | 'stacked' | 'imgRight'; cards?: CardSpec[]; a?: number; imgClass?: string }

// imgClass の md:max-w-[..] / md:basis-[..] は Tailwind が拾えるよう文字列リテラルで保持
const LAYOUTS: Record<BusinessCategoryKey, CatLayout> = {
  purchasing: { mode: 'grid', cards: [{ w: 35.9, a: 0.714, mt: 0 }, { w: 30.1, a: 1.314, mt: 27.4 }, { w: 30.1, a: 0.888, mt: 16.4 }] },
  auction: { mode: 'grid', cards: [{ w: 35.9, a: 0.802, mt: 0 }, { w: 30.1, a: 0.867, mt: 10 }, { w: 30.1, a: 0.734, mt: 3.7 }] },
  technologies: { mode: 'grid', cards: [{ w: 51.9, a: 1.359, mt: 0 }, { w: 46.1, a: 1.661, mt: 10.4 }] },
  sports: { mode: 'grid', cards: [{ w: 51.9, a: 1.396, mt: 7.5 }, { w: 46.1, a: 1.031, mt: 0 }] },
  retail: { mode: 'stacked', a: 1.21, imgClass: 'md:max-w-[49%]' },
  repair: { mode: 'imgRight', a: 1.222, imgClass: 'md:basis-[66%] md:max-w-[66%]' },
  realEstate: { mode: 'imgRight', a: 1.222, imgClass: 'md:basis-[66%] md:max-w-[66%]' },
  cars: { mode: 'imgRight', a: 1.222, imgClass: 'md:basis-[66%] md:max-w-[66%]' },
}

// 画像リユース演出: スクロールイン時に reveal-img.in を付与（IntersectionObserver + フォールバック）
const vReveal = {
  mounted(el: HTMLElement) {
    el.classList.add('reveal-img')
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('in')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    setTimeout(() => el.classList.add('in'), 3000)
  },
}
</script>

<template>
  <section id="business" class="bg-white pt-[60px] pb-[84px] md:pt-[84px]">
    <div class="container-val">
      <h2 class="text-[30px] font-bold leading-none tracking-tight text-val-black"><SplitReveal text="Business" /></h2>
      <p class="mt-6 max-w-2xl leading-[2] text-val-muted">
        「リユース」という言葉を、当たり前にする。そして、一人ひとりが大切なことにフォーカスできる社会へ。バリュエンスは8つの事業領域で価値の循環をデザインします。
      </p>

      <nav class="no-scrollbar mt-10 flex gap-x-6 gap-y-2 overflow-x-auto border-b border-black/10 pb-4">
        <a v-for="cat in categories" :key="cat.key" :href="`#business-${cat.key}`" class="shrink-0 text-[13px] font-medium text-val-gray transition-colors hover:text-val-green">{{ cat.labelEn }}</a>
      </nav>

      <div v-for="cat in categories" :id="`business-${cat.key}`" :key="cat.key" class="mt-[76px] scroll-mt-24 first:mt-14">
        <div class="relative flex items-center justify-between">
          <span class="text-[16px] text-val-black">{{ cat.labelJa }}事業</span>
          <span class="pointer-events-none absolute left-1/2 -translate-x-1/2 text-[32px] font-bold leading-none tracking-tight text-val-black">
            {{ cat.labelEn }}<span class="text-val-gray">({{ cat.count }})</span>
          </span>
          <a href="#business" class="group/vm inline-block text-[12px] font-medium text-val-black">
            <span class="border-b border-val-black/70 pb-1 transition-colors group-hover/vm:border-val-green group-hover/vm:text-val-green">View More</span>
          </a>
        </div>

        <!-- grid (3-col asymmetric / 2-col staggered) -->
        <div v-if="LAYOUTS[cat.key].mode === 'grid'" class="mt-10 flex items-start justify-between">
          <article
            v-for="(item, idx) in cat.items"
            :key="item.nameEn"
            class="group cursor-pointer"
            :style="{ width: LAYOUTS[cat.key].cards![idx].w + '%', marginTop: LAYOUTS[cat.key].cards![idx].mt + '%' }"
          >
            <div v-reveal class="relative overflow-hidden rounded-sm bg-[#231815]" :style="{ aspectRatio: String(LAYOUTS[cat.key].cards![idx].a) }">
              <img :src="item.image" :alt="item.nameEn" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-[800ms] group-hover:scale-105" />
              <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(0,0,0,0.05) 45%, rgba(0,0,0,0.5) 100%)" />
              <img v-if="item.logo" :src="item.logo" :alt="`${item.nameEn} logo`" loading="lazy" class="absolute bottom-5 left-5 max-h-[40px] max-w-[60%] object-contain object-left drop-shadow" />
              <h3 v-else class="absolute bottom-5 left-5 text-xl font-bold text-white drop-shadow">{{ item.nameEn }}</h3>
            </div>
            <h4 class="mt-4 text-[18px] font-bold leading-[1.8] text-val-black transition-colors group-hover:text-val-green">{{ item.nameEn }}</h4>
            <p class="mt-2 text-[14px] leading-[1.8] text-val-muted">{{ item.description }}</p>
          </article>
        </div>

        <!-- stacked (retail): 画像 → サマリーは画像の下 -->
        <div v-else-if="LAYOUTS[cat.key].mode === 'stacked'" class="group mt-10 cursor-pointer">
          <div v-reveal class="relative overflow-hidden rounded-sm bg-[#231815]" :class="LAYOUTS[cat.key].imgClass" :style="{ aspectRatio: String(LAYOUTS[cat.key].a) }">
            <img :src="cat.items[0].image" :alt="cat.items[0].nameEn" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-[800ms] group-hover:scale-105" />
            <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(0,0,0,0.05) 45%, rgba(0,0,0,0.5) 100%)" />
            <img v-if="cat.items[0].logo" :src="cat.items[0].logo" :alt="`${cat.items[0].nameEn} logo`" loading="lazy" class="absolute bottom-6 left-6 max-h-[48px] max-w-[55%] object-contain object-left drop-shadow" />
          </div>
          <div class="mt-6 max-w-2xl">
            <h3 class="text-[18px] font-bold text-val-black transition-colors group-hover:text-val-green">{{ cat.items[0].nameEn }}</h3>
            <p class="mt-1 text-xs text-val-gray">{{ cat.items[0].nameJa }}</p>
            <p class="mt-3 text-[14px] leading-[1.8] text-val-muted">{{ cat.items[0].description }}</p>
          </div>
        </div>

        <!-- imgRight (repair/realestate/cars): テキスト左 + 大画像右 -->
        <div v-else class="group mt-10 flex cursor-pointer flex-col gap-10 md:flex-row md:items-center md:gap-16">
          <div class="md:flex-1">
            <h3 class="text-2xl font-bold text-val-black transition-colors group-hover:text-val-green">{{ cat.items[0].nameEn }}</h3>
            <p class="mt-1 text-xs text-val-gray">{{ cat.items[0].nameJa }}</p>
            <p class="mt-5 text-[14px] leading-[1.8] text-val-muted">{{ cat.items[0].description }}</p>
          </div>
          <article class="w-full" :class="LAYOUTS[cat.key].imgClass">
            <div v-reveal class="relative overflow-hidden rounded-sm bg-[#231815]" :style="{ aspectRatio: String(LAYOUTS[cat.key].a) }">
              <img :src="cat.items[0].image" :alt="cat.items[0].nameEn" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-[800ms] group-hover:scale-105" />
              <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(0,0,0,0.05) 45%, rgba(0,0,0,0.5) 100%)" />
              <img v-if="cat.items[0].logo" :src="cat.items[0].logo" :alt="`${cat.items[0].nameEn} logo`" loading="lazy" class="absolute bottom-6 left-6 max-h-[48px] max-w-[55%] object-contain object-left drop-shadow" />
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
