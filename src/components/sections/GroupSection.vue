<script setup lang="ts">
import { useContainer } from '../../composables/useContainer'
import { useHorizontalProgress } from '../../composables/useHorizontalProgress'
import SectionHeading from '../ui/SectionHeading.vue'

const { getGroupCompanies } = useContainer()
const companies = getGroupCompanies.execute()
const { scroller, progress, onScroll } = useHorizontalProgress()
</script>

<template>
  <section id="group" class="bg-[#f7f7f5] py-24 md:py-32">
    <div class="container-val">
      <SectionHeading label="Group" title-en="Group Companies" title-ja="グループ会社" />
    </div>

    <div
      ref="scroller"
      class="no-scrollbar flex snap-x gap-6 overflow-x-auto px-6 pb-4 md:px-[max(1.5rem,calc((100vw-1280px)/2+2.5rem))]"
      @scroll="onScroll"
    >
      <article
        v-for="company in companies"
        :key="company.nameEn"
        class="group w-[320px] shrink-0 snap-start overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-black/5 md:w-[400px]"
      >
        <div class="aspect-[16/9] overflow-hidden">
          <img
            :src="company.image"
            :alt="company.nameEn"
            loading="lazy"
            class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div class="p-7">
          <h3 class="text-xl font-bold text-val-black">{{ company.nameEn }}</h3>
          <p class="mt-1 text-xs text-val-gray">{{ company.nameJa }}</p>
          <p class="mt-4 text-sm leading-[1.9] text-val-muted">{{ company.description }}</p>
        </div>
      </article>
    </div>

    <div class="container-val mt-8">
      <div class="h-[2px] w-full bg-black/10">
        <div class="h-full bg-val-green transition-[width] duration-150" :style="{ width: `${progress}%` }" />
      </div>
    </div>
  </section>
</template>
