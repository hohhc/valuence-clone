<script setup lang="ts">
import PageHero from '../components/ui/PageHero.vue'
import { useContainer } from '../composables/useContainer'
import { asset } from '../data/assets'

const { getRecentNews } = useContainer()
const news = getRecentNews.execute(new Date())
const categories = ['All', 'プレスリリース', 'お知らせ', 'メディア掲載']
</script>

<template>
  <div>
    <PageHero title-en="News" subtitle="新着情報" :kv="asset('news_2.jpg')" />

    <section class="bg-white py-[60px] md:py-[84px]">
      <div class="container-val grid gap-12 lg:grid-cols-[200px_1fr]">
        <!-- sidebar -->
        <aside class="space-y-8">
          <div>
            <p class="mb-4 text-[12px] font-bold tracking-[0.2em] text-val-gray">CATEGORY</p>
            <ul class="space-y-3">
              <li v-for="(c, i) in categories" :key="c">
                <a href="#" class="text-[13px] transition-colors hover:text-val-green" :class="i === 0 ? 'font-bold text-val-green' : 'text-val-black'">{{ c }}</a>
              </li>
            </ul>
          </div>
          <div>
            <p class="mb-4 text-[12px] font-bold tracking-[0.2em] text-val-gray">ARCHIVE</p>
            <ul class="space-y-3">
              <li v-for="m in ['2026.06', '2026.05', '2026.04']" :key="m">
                <a href="#" class="text-[13px] text-val-black transition-colors hover:text-val-green">{{ m }}</a>
              </li>
            </ul>
          </div>
        </aside>

        <!-- list -->
        <div class="divide-y divide-black/10 border-t border-black/10">
          <a v-for="(a, i) in news" :key="i" href="#" class="group flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:gap-6">
            <div class="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-sm sm:w-[200px]" style="background-color: #e7e7e2">
              <img :src="a.image" :alt="a.title" loading="lazy" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-3">
                <span class="bg-val-black px-2.5 py-1 text-[11px] font-medium text-white">{{ a.categoryLabel }}</span>
                <time class="text-sm text-val-gray tabular-nums">{{ a.date }}</time>
              </div>
              <h3 class="mt-2 text-[15px] font-medium leading-relaxed text-val-black transition-colors group-hover:text-val-green">{{ a.title }}</h3>
              <p class="mt-1 text-xs text-val-gray">{{ a.company }}</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
