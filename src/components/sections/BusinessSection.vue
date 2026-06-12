<script setup lang="ts">
import { useContainer } from '../../composables/useContainer'

const { getBusinessCategories } = useContainer()
const categories = getBusinessCategories.execute()
</script>

<template>
  <section id="business" class="bg-white py-24 md:py-32">
    <div class="container-val">
      <!-- heading -->
      <h2 class="font-bold leading-tight tracking-tight text-val-black text-[40px] md:text-[56px] lg:text-section-title">
        Business
      </h2>
      <p class="mt-6 max-w-2xl leading-[2] text-val-muted">
        「リユース」という言葉を、当たり前にする。そして、一人ひとりが大切なことにフォーカスできる社会へ。バリュエンスは8つの事業領域で価値の循環をデザインします。
      </p>

      <!-- tab / quick nav -->
      <nav class="no-scrollbar mt-10 flex gap-x-6 gap-y-2 overflow-x-auto border-b border-black/10 pb-4">
        <a
          v-for="cat in categories"
          :key="cat.key"
          :href="`#business-${cat.key}`"
          class="shrink-0 text-sm font-medium text-val-gray transition-colors hover:text-val-green"
        >
          {{ cat.labelEn }}
        </a>
      </nav>

      <!-- stacked categories -->
      <div
        v-for="cat in categories"
        :id="`business-${cat.key}`"
        :key="cat.key"
        class="mt-20 scroll-mt-24 first:mt-16"
      >
        <!-- category header: jp label left / big watermark center / view all right -->
        <div class="relative flex items-center justify-between">
          <span class="text-sm font-medium text-val-black">{{ cat.labelJa }}事業</span>
          <span
            class="pointer-events-none absolute left-1/2 -translate-x-1/2 font-bold tracking-tight text-black/[0.08] text-[40px] md:text-[64px] lg:text-[80px]"
          >
            {{ cat.labelEn }}
          </span>
          <a href="#business" class="text-xs font-medium text-val-green hover:underline">View All</a>
        </div>

        <!-- cards -->
        <div
          class="mt-8 grid gap-6"
          :class="cat.count === 1 ? 'mx-auto max-w-sm grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'"
        >
          <article v-for="item in cat.items" :key="item.nameEn" class="group cursor-pointer">
            <div
              class="relative aspect-[4/5] overflow-hidden rounded-md"
              style="background-color: #231815"
            >
              <img
                :src="item.image"
                :alt="item.nameEn"
                loading="lazy"
                class="absolute inset-0 h-full w-full object-cover transition-transform duration-[800ms] group-hover:scale-105"
              />
              <div class="absolute inset-0" style="background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.55) 100%)" />
              <h3 class="absolute bottom-5 left-5 right-5 text-2xl font-bold tracking-tight text-white drop-shadow">
                {{ item.nameEn }}
              </h3>
            </div>
            <div class="mt-4">
              <h4 class="text-sm font-bold text-val-black">{{ item.nameEn }}</h4>
              <p class="mt-2 text-sm leading-relaxed text-val-muted">{{ item.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
