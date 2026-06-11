<script setup lang="ts">
import { useContainer } from '../../composables/useContainer'
import { useHorizontalProgress } from '../../composables/useHorizontalProgress'
import SectionHeading from '../ui/SectionHeading.vue'
import { photo } from '../../data/images'

const { getRecentNews } = useContainer()
const news = getRecentNews.execute(new Date())
const { scroller, progress, onScroll } = useHorizontalProgress()
</script>

<template>
  <section id="news" class="bg-white py-24 md:py-32">
    <div class="container-val">
      <div class="flex items-end justify-between">
        <SectionHeading label="News" title-en="News" title-ja="新着情報" />
        <a href="#news" class="mb-12 hidden text-sm font-medium text-val-green hover:underline md:block md:mb-16">
          View All →
        </a>
      </div>
    </div>

    <div
      ref="scroller"
      class="no-scrollbar flex snap-x gap-6 overflow-x-auto px-6 pb-4 md:px-[max(1.5rem,calc((100vw-1280px)/2+2.5rem))]"
      @scroll="onScroll"
    >
      <article
        v-for="(article, i) in news"
        :key="i"
        class="group w-[300px] shrink-0 snap-start md:w-[360px]"
      >
        <div class="aspect-[16/10] overflow-hidden rounded-md">
          <img
            :src="photo(`news-${i}`, 720, 450)"
            :alt="article.title"
            loading="lazy"
            class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div class="mt-4 flex items-center gap-3">
          <span class="rounded-sm bg-val-black px-2.5 py-1 text-[11px] font-medium text-white">
            {{ article.categoryLabel }}
          </span>
          <time class="text-sm text-val-gray tabular-nums">{{ article.date }}</time>
        </div>
        <h3 class="mt-3 line-clamp-3 text-[15px] font-medium leading-relaxed text-val-black group-hover:text-val-green">
          {{ article.title }}
        </h3>
        <p class="mt-2 text-xs text-val-gray">{{ article.company }}</p>
      </article>
    </div>

    <!-- progress bar -->
    <div class="container-val mt-8">
      <div class="h-[2px] w-full bg-black/10">
        <div class="h-full bg-val-green transition-[width] duration-150" :style="{ width: `${progress}%` }" />
      </div>
    </div>
  </section>
</template>
