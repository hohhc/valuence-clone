<script setup lang="ts">
import { useContainer } from '../../composables/useContainer'
import { useHorizontalProgress } from '../../composables/useHorizontalProgress'
import SplitReveal from '../ui/SplitReveal.vue'

const { getRecentNews } = useContainer()
const news = getRecentNews.execute(new Date())
const { scroller, progress, onScroll } = useHorizontalProgress()
</script>

<template>
  <section id="news" class="bg-white py-[60px] md:py-[84px]">
    <div class="container-val">
      <div class="flex items-center justify-between">
        <h2 class="text-[32px] font-bold leading-none tracking-tight text-val-black"><SplitReveal text="News" /></h2>
        <a href="#news" class="group/vm inline-block text-[12px] font-medium text-val-black">
          <span class="border-b border-val-black/70 pb-1 transition-colors group-hover/vm:border-val-green group-hover/vm:text-val-green">View More</span>
        </a>
      </div>

      <div ref="scroller" class="no-scrollbar mt-10 flex gap-6 overflow-x-auto pb-4" @scroll="onScroll">
        <article v-for="(article, i) in news" :key="i" class="group w-[300px] shrink-0 md:w-[340px]">
          <div class="aspect-[3/2] overflow-hidden rounded-sm" style="background-color: #e7e7e2">
            <img
              :src="article.image"
              :alt="article.title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div class="mt-4 flex items-center gap-3">
            <span class="bg-val-black px-2.5 py-1 text-[11px] font-medium text-white">{{ article.categoryLabel }}</span>
            <time class="text-sm text-val-gray tabular-nums">{{ article.date }}</time>
          </div>
          <h3 class="mt-3 line-clamp-3 text-[15px] font-medium leading-relaxed text-val-black transition-colors group-hover:text-val-green">
            {{ article.title }}
          </h3>
          <p class="mt-2 text-xs text-val-gray">{{ article.company }}</p>
        </article>
      </div>

      <div class="mt-8 h-[2px] w-full bg-black/10">
        <div class="h-full bg-val-green transition-[width] duration-150" :style="{ width: `${progress}%` }" />
      </div>
    </div>
  </section>
</template>
