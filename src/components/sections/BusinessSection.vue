<script setup lang="ts">
import { useContainer } from '../../composables/useContainer'

const { getBusinessCategories } = useContainer()
const categories = getBusinessCategories.execute()
</script>

<template>
  <section id="business" class="bg-white pt-[60px] pb-[84px] md:pt-[84px]">
    <div class="container-val">
      <!-- heading 32px/700 -->
      <h2 class="text-[32px] font-bold leading-none tracking-tight text-val-black">Business</h2>
      <p class="mt-6 max-w-2xl leading-[2] text-val-muted">
        「リユース」という言葉を、当たり前にする。そして、一人ひとりが大切なことにフォーカスできる社会へ。バリュエンスは8つの事業領域で価値の循環をデザインします。
      </p>

      <!-- quick nav -->
      <nav class="no-scrollbar mt-10 flex gap-x-6 gap-y-2 overflow-x-auto border-b border-black/10 pb-4">
        <a
          v-for="cat in categories"
          :key="cat.key"
          :href="`#business-${cat.key}`"
          class="shrink-0 text-[13px] font-medium text-val-gray transition-colors hover:text-val-green"
        >
          {{ cat.labelEn }}
        </a>
      </nav>

      <!-- stacked categories -->
      <div v-for="cat in categories" :id="`business-${cat.key}`" :key="cat.key" class="mt-[76px] scroll-mt-24 first:mt-14">
        <!-- header: jp label left / watermark center 32px / view all right -->
        <div class="relative flex items-center justify-between">
          <span class="text-[16px] text-val-black">{{ cat.labelJa }}事業</span>
          <span class="pointer-events-none absolute left-1/2 -translate-x-1/2 text-[32px] font-bold leading-none tracking-tight text-val-black">
            {{ cat.labelEn }}<span class="text-val-gray">({{ cat.count }})</span>
          </span>
          <a href="#business" class="text-[13px] font-medium text-val-gray hover:text-val-green">View All</a>
        </div>

        <!-- cards -->
        <div class="mt-8 grid gap-6" :class="cat.count === 1 ? 'mx-auto max-w-[560px] grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'">
          <article v-for="item in cat.items" :key="item.nameEn" class="group cursor-pointer">
            <div
              class="relative overflow-hidden rounded-sm bg-[#231815]"
              :class="cat.count === 1 ? 'aspect-[16/11]' : 'aspect-[3/4]'"
            >
              <img
                :src="item.image"
                :alt="item.nameEn"
                loading="lazy"
                class="absolute inset-0 h-full w-full object-cover transition-transform duration-[800ms] group-hover:scale-105"
              />
              <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(0,0,0,0.05) 40%, rgba(0,0,0,0.5) 100%)" />
              <!-- 本家同様: 写真の上にブランドの実ロゴを重ねる -->
              <img
                v-if="item.logo"
                :src="item.logo"
                :alt="`${item.nameEn} logo`"
                loading="lazy"
                class="absolute bottom-6 left-6 max-h-[44px] max-w-[58%] object-contain object-left drop-shadow"
              />
              <h3 v-else class="absolute bottom-6 left-6 text-xl font-bold text-white drop-shadow">{{ item.nameEn }}</h3>
            </div>
            <div class="mt-4">
              <h4 class="text-[18px] font-bold leading-[1.8] text-val-black">{{ item.nameEn }}</h4>
              <p class="mt-1 text-sm leading-relaxed text-val-muted">{{ item.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
