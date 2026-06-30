<script setup lang="ts">
import { asset } from '@/content/assets'
import type { NewsItem } from '@/content/news/archive'

// News 記事カード（ピックアップのカルーセルとカテゴリグリッドで共用）。幅は親が制御。
const ORIGIN = 'https://www.valuence.inc'
defineProps<{ article: NewsItem; excerpt?: string }>()
</script>

<template>
  <a
    data-news-card
    :href="ORIGIN + article.url"
    target="_blank"
    rel="noopener"
    class="group block"
  >
    <div class="reveal-img aspect-[3/2] w-full overflow-hidden rounded-sm bg-val-img" v-reveal>
      <div class="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" :style="{ backgroundImage: `url(${asset(article.thumb)})` }" />
    </div>
    <div class="mt-3 flex items-center gap-3">
      <span class="inline-block bg-val-black px-2 py-0.5 text-[10px] tracking-wide text-white">{{ article.category }}</span>
      <time class="text-[12px] text-val-gray tabular-nums">{{ article.date }}</time>
    </div>
    <h2 class="mt-2 line-clamp-3 text-[14px] font-medium leading-[1.5] text-val-black transition-colors group-hover:text-val-green">{{ article.title }}</h2>
    <p v-if="excerpt" data-news-excerpt class="mt-2 line-clamp-3 text-[12px] leading-[1.7] text-val-gray">{{ excerpt }}</p>
    <p v-if="article.tags.length" class="mt-2 text-[12px] leading-[1.6] text-val-gray">{{ article.tags.join('　') }}</p>
  </a>
</template>
