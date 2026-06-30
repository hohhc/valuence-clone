<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { NEWS_ITEMS, NEWS_CATEGORIES } from '@/content/news/archive'
import { NEWS_EXCERPTS } from '@/content/news/excerpts'
import SplitReveal from '@/components/ui/SplitReveal.vue'
import NewsCard from '@/components/sections/NewsCard.vue'

// 本家どおり: 既定は News ピックアップ(カテゴリ別カルーセル)。カテゴリ/年を選ぶとグリッドへ。
const mode = ref<'pickup' | 'grid'>('pickup')
const activeCat = ref('All')
const activeYear = ref('All')

const archives = ['All', ...Array.from(new Set(NEWS_ITEMS.map((n) => n.date.slice(0, 4))))]

// ピックアップ: 本家どおり3カテゴリを各横スクロールカルーセルで（最新10件）
const PICKUP_CATEGORIES = ['プレスリリース', 'お知らせ', 'メディア掲載']
const pickupSections = computed(() =>
  PICKUP_CATEGORIES.map((cat) => ({ cat, items: NEWS_ITEMS.filter((n) => n.category === cat).slice(0, 10) })).filter((s) => s.items.length),
)

const selectCategory = (c: string) => {
  activeCat.value = c
  mode.value = 'grid'
}
const selectYear = (m: string) => {
  activeYear.value = m
  mode.value = 'grid'
}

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
                <button class="text-[13px] transition-colors hover:text-val-green" :class="mode === 'grid' && activeCat === c ? 'font-bold text-val-green' : 'text-val-black'" @click="selectCategory(c)">{{ c }}</button>
              </li>
            </ul>
          </div>
          <div>
            <h2 class="mb-4 text-[12px] font-bold tracking-[0.2em] text-val-black">Archive</h2>
            <ul class="space-y-2">
              <li v-for="m in archives" :key="m">
                <button class="text-[13px] transition-colors hover:text-val-green" :class="mode === 'grid' && activeYear === m ? 'font-bold text-val-green' : 'text-val-black'" @click="selectYear(m)">{{ m }}</button>
              </li>
            </ul>
          </div>
        </aside>

        <div class="min-w-0">
          <!-- News ピックアップ（既定）: カテゴリ別の横スクロールカルーセル -->
          <template v-if="mode === 'pickup'">
            <section v-for="s in pickupSections" :key="s.cat" data-news-pickup class="mb-14 last:mb-0">
              <div class="flex items-end justify-between">
                <h2 class="text-[18px] font-bold leading-none text-val-black">{{ s.cat }}</h2>
                <button class="group/vm text-[12px] font-medium text-val-black" @click="selectCategory(s.cat)">
                  <span class="border-b border-val-black/70 pb-1 transition-colors group-hover/vm:border-val-green group-hover/vm:text-val-green">View More</span>
                </button>
              </div>
              <div data-pickup-row class="no-scrollbar mt-6 flex gap-6 overflow-x-auto pb-4">
                <div v-for="a in s.items" :key="a.url" class="w-[280px] shrink-0 sm:w-[300px]">
                  <NewsCard :article="a" :excerpt="excerpt(a.url)" />
                </div>
              </div>
            </section>
          </template>

          <!-- カテゴリ/年で絞り込んだ横3列グリッド -->
          <template v-else>
            <p v-if="!feed.length" class="text-[14px] text-val-gray">該当する記事がありません。</p>
            <div data-news-grid class="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3">
              <NewsCard v-for="a in paged" :key="a.url" :article="a" :excerpt="excerpt(a.url)" />
            </div>

            <!-- ページネーション（本家: Next） -->
            <div v-if="totalPages > 1" class="mt-14 flex items-center justify-center gap-8">
              <button v-if="page > 1" class="text-[13px] tracking-wide text-val-black transition-colors hover:text-val-green" @click="page--">Prev</button>
              <span class="text-[12px] text-val-gray tabular-nums">{{ page }} / {{ totalPages }}</span>
              <button v-if="page < totalPages" data-news-next class="text-[13px] tracking-wide text-val-black transition-colors hover:text-val-green" @click="page++">Next</button>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>
