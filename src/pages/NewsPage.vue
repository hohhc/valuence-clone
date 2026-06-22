<script setup lang="ts">
import { ref, computed } from 'vue'
import { asset } from '../data/assets'
import { NEWS_ITEMS, NEWS_CATEGORIES } from '../data/newsArchive'
import SplitReveal from '../components/ui/SplitReveal.vue'

const ORIGIN = 'https://www.valuence.inc'
const activeCat = ref('All')
const activeYear = ref('All')
const keyword = ref('')

const archives = ['All', ...Array.from(new Set(NEWS_ITEMS.map((n) => n.date.slice(0, 4))))]

// 実記事から抽出したブランド/カテゴリタグ（出現頻度順）
const tags = (() => {
  const c: Record<string, number> = {}
  NEWS_ITEMS.forEach((n) => n.tags.forEach((t) => (c[t] = (c[t] || 0) + 1)))
  return Object.entries(c)
    .sort((a, b) => b[1] - a[1])
    .map((e) => e[0])
})()

// 本家どおり All（および各カテゴリ/年/キーワード）を単一の3列グリッドで表示
const feed = computed(() => {
  let items = NEWS_ITEMS
  if (activeCat.value !== 'All') items = items.filter((n) => n.category === activeCat.value)
  if (activeYear.value !== 'All') items = items.filter((n) => n.date.startsWith(activeYear.value))
  const kw = keyword.value.trim()
  if (kw) items = items.filter((n) => n.title.includes(kw) || n.tags.some((t) => t.includes(kw)))
  return items
})
</script>

<template>
  <div class="bg-white">
    <div class="container-val pt-[160px] pb-[100px] md:pt-[236px]">
      <header class="mb-12">
        <h1 class="text-[40px] font-bold leading-none tracking-tight text-val-black md:text-[52px]"><SplitReveal text="News" /></h1>
        <p class="mt-2 text-[12px] tracking-[0.25em] text-val-gray">新着情報</p>
      </header>

      <div class="grid gap-12 lg:grid-cols-[220px_1fr]">
        <!-- sidebar -->
        <aside class="space-y-10">
          <div>
            <div class="flex items-center border-b border-black/20 pb-2">
              <input
                v-model="keyword"
                type="text"
                placeholder="Search"
                aria-label="記事を検索"
                class="w-full bg-transparent text-[13px] text-val-black outline-none placeholder:text-val-gray/60"
              />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="shrink-0 text-val-gray"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
            </div>
          </div>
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
          <div>
            <h2 class="mb-4 text-[12px] font-bold tracking-[0.2em] text-val-black">Tag</h2>
            <ul class="flex flex-wrap gap-2">
              <li v-for="t in tags" :key="t">
                <button class="inline-block rounded-full border border-black/15 px-3 py-1 text-[11px] text-val-gray transition-colors hover:border-val-green hover:text-val-green" @click="keyword = t">{{ t }}</button>
              </li>
            </ul>
          </div>
        </aside>

        <!-- main: 本家どおり単一フィードの3列カードグリッド（実記事・実サムネ・実リンク） -->
        <div class="min-w-0">
          <div class="mb-6 flex items-baseline justify-between border-b border-black/10 pb-3">
            <h2 class="text-[18px] font-bold text-val-black">{{ activeCat }}</h2>
            <span class="text-[12px] text-val-gray tabular-nums">{{ feed.length }}件</span>
          </div>
          <p v-if="!feed.length" class="text-[14px] text-val-gray">該当する記事がありません。</p>
          <div data-news-grid class="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3">
            <a
              v-for="a in feed"
              :key="a.url"
              data-news-card
              :href="ORIGIN + a.url"
              target="_blank"
              rel="noopener"
              class="group block"
            >
              <div class="reveal-img aspect-square w-full overflow-hidden rounded-sm bg-[#eee]" v-reveal>
                <div class="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" :style="{ backgroundImage: `url(${asset(a.thumb)})` }" />
              </div>
              <div class="mt-3 flex items-center gap-3">
                <span class="inline-block bg-val-black px-2 py-0.5 text-[10px] tracking-wide text-white">{{ a.category }}</span>
                <time class="text-[12px] text-val-gray tabular-nums">{{ a.date }}</time>
              </div>
              <h2 class="mt-2 line-clamp-3 text-[14px] font-bold leading-[1.5] text-val-black transition-colors group-hover:text-val-green">{{ a.title }}</h2>
              <ul v-if="a.tags.length" class="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                <li v-for="t in a.tags" :key="t" class="text-[11px] text-val-gray">#{{ t }}</li>
              </ul>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
