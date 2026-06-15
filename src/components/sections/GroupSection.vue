<script setup lang="ts">
import { useContainer } from '../../composables/useContainer'
import { useHorizontalProgress } from '../../composables/useHorizontalProgress'
import SplitReveal from '../ui/SplitReveal.vue'

const { getGroupCompanies } = useContainer()
const companies = getGroupCompanies.execute()
const { scroller, progress, onScroll } = useHorizontalProgress()
</script>

<template>
  <section id="group" class="bg-white py-[60px] md:py-[84px]">
    <div class="container-val">
      <div class="flex items-center justify-between">
        <h2 class="text-[32px] font-bold leading-none tracking-tight text-val-black"><SplitReveal text="Group" /></h2>
        <a href="#group" class="group/vm inline-block text-[12px] font-medium text-val-black">
          <span class="border-b border-val-black/70 pb-1 transition-colors group-hover/vm:border-val-green group-hover/vm:text-val-green">View More</span>
        </a>
      </div>

      <div ref="scroller" class="no-scrollbar mt-10 flex gap-6 overflow-x-auto pb-4" @scroll="onScroll">
        <article v-for="company in companies" :key="company.nameEn" class="group w-[300px] shrink-0 md:w-[360px]">
          <div class="relative aspect-[16/10] overflow-hidden rounded-sm bg-[#231815]">
            <img
              :src="company.image"
              :alt="company.nameEn"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <img
              v-if="company.logo"
              :src="company.logo"
              :alt="`${company.nameEn} logo`"
              loading="lazy"
              class="absolute left-1/2 top-1/2 max-h-[56px] max-w-[60%] -translate-x-1/2 -translate-y-1/2 object-contain"
            />
          </div>
          <h3 class="mt-5 text-[18px] font-bold text-val-black">{{ company.nameEn }}</h3>
          <p class="mt-1 text-xs text-val-gray">{{ company.nameJa }}</p>
          <p class="mt-3 text-sm leading-[1.9] text-val-muted">{{ company.description }}</p>
        </article>
      </div>

      <div class="mt-8 h-[2px] w-full bg-black/10">
        <div class="h-full bg-val-green transition-[width] duration-150" :style="{ width: `${progress}%` }" />
      </div>
    </div>
  </section>
</template>
