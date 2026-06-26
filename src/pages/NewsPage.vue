<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { asset } from '../data/assets'
import { NEWS_ITEMS, NEWS_CATEGORIES } from '../data/newsArchive'
import { NEWS_EXCERPTS } from '../data/newsExcerpts'
import SplitReveal from '../components/ui/SplitReveal.vue'

const ORIGIN = 'https://www.valuence.inc'
const activeCat = ref('All')
const activeYear = ref('All')

const archives = ['All', ...Array.from(new Set(NEWS_ITEMS.map((n) => n.date.slice(0, 4))))]

// 本家どおり Category/年で絞り込んだ単一フィード
const feed = computed(() => {
  let items = NEWS_ITEMS
  if (activeCat.value !== 'All') items = items.filter((n) => n.category === activeCat.value)
  if (activeYear.value !== 'All') items = items.filter((n) => n.date.startsWith(activeYear.value))
  return items
})

// ページネーション（本家: 1ページ30件 + Next）
const PER_PAGE = 30
const page = ref(1)
const totalPages = computed(() => Math.max(1, Math.ceil(feed.value.length / PER_PAGE)))
const paged = computed(() => feed.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE))
watch([activeCat, activeYear], () => (page.value = 1))

const excerpt = (url: string) => NEWS_EXCERPTS[url] || ''
</script>

<template>
  <div class="bg-white">
    <div class="container-val pt-[160px] pb-[100px] md:pt-[236px]">
      <header class="mb-12">
        <h1 class="text-[44px] font-medium leading-none tracking-tight text-val-black md:text-[69px]"><SplitReveal text="News" /></h1>
        <p class="mt-2 text-[12px] tracking-[0.25em] text-val-gray">ニュース</p>
      </header>

      <div class="grid gap-12 lg:grid-cols-[220px_1fr]">
        <!-- sidebar: 本家どおり Category + Archive のみ -->
        <aside class="space-y-10">
          <div>
            <h2 class="mb-4 text-[12px] font-bold tracking-[0.2em] text-val-black">Category</h2>
            <ul class="space-y-2">
              <li v-for="c in NEWS_CATEGORIES" :key="c">
                <button class="text-[13px] transition-colors hover:text-val-green" :class="activeCat === c ? 'font-bold text-val-green' : 'text-val-black'" @click="activeCat = c">{{ c }}</button>
              </li>
            </ul>
          </div>
          <div>
            <h2 class="mb-4 text-[12px] font-bold tracking-[0.2em] text-val-black">Archive</h2>
            <ul class="space-y-2">
              <li v-for="m in archives" :key="m">
                <button class="text-[13px] transition-colors hover:text-val-green" :class="activeYear === m ? 'font-bold text-val-green' : 'text-val-black'" @click="activeYear = m">{{ m }}</button>
              </li>
            </ul>
          </div>
        </aside>

        <!-- main: 横並び行リスト（サムネ左 + テキスト右） -->
        <div class="min-w-0">
          <p v-if="!feed.length" class="text-[14px] text-val-gray">該当する記事がありません。</p>
          <div data-news-grid class="flex flex-col divide-y divide-black/10 border-t border-black/10">
            <a
              v-for="a in paged"
              :key="a.url"
              data-news-card
              :href="ORIGIN + a.url"
              target="_blank"
              rel="noopener"
              class="group flex items-start gap-5 py-6 sm:gap-7"
            >
              <div class="reveal-img aspect-[3/2] w-[160px] shrink-0 overflow-hidden rounded-sm bg-[#eee] sm:w-[220px]" v-reveal>
                <div class="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" :style="{ backgroundImage: `url(${asset(a.thumb)})` }" />
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-3">
                  <span class="inline-block bg-val-black px-2 py-0.5 text-[10px] tracking-wide text-white">{{ a.category }}</span>
                  <time class="text-[12px] text-val-gray tabular-nums">{{ a.date }}</time>
                </div>
                <h2 class="mt-2 line-clamp-2 text-[15px] font-medium leading-[1.6] text-val-black transition-colors group-hover:text-val-green">{{ a.title }}</h2>
                <p v-if="excerpt(a.url)" data-news-excerpt class="mt-2 line-clamp-2 text-[12px] leading-[1.7] text-val-gray">{{ excerpt(a.url) }}</p>
                <p v-if="a.tags.length" class="mt-2 text-[12px] leading-[1.6] text-val-gray">{{ a.tags.join('　') }}</p>
              </div>
            </a>
          </div>

          <!-- ページネーション（本家: Next） -->
          <div v-if="totalPages > 1" class="mt-14 flex items-center justify-center gap-8">
            <button v-if="page > 1" class="text-[13px] tracking-wide text-val-black transition-colors hover:text-val-green" @click="page--">Prev</button>
            <span class="text-[12px] text-val-gray tabular-nums">{{ page }} / {{ totalPages }}</span>
            <button v-if="page < totalPages" data-news-next class="text-[13px] tracking-wide text-val-black transition-colors hover:text-val-green" @click="page++">Next</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
