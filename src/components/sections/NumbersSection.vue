<script setup lang="ts">
import { ref } from 'vue'
import { useContainer } from '../../composables/useContainer'
import SectionHeading from '../ui/SectionHeading.vue'
import CountUpNumber from '../ui/CountUpNumber.vue'
import DragScrollbar from '../ui/DragScrollbar.vue'

const { getCorporateStats } = useContainer()
const stats = getCorporateStats.execute()
const allItems = stats.flatMap((c) => c.items)
const scroller = ref<HTMLElement | null>(null)
</script>

<template>
  <section id="numbers" class="bg-white py-[60px] md:py-[84px]">
    <div class="container-val">
      <SectionHeading title-en="Valuence in Numbers" subtitle="数字で見るバリュエンス" />

      <div ref="scroller" class="no-scrollbar flex gap-x-10 overflow-x-auto pb-2">
        <div v-for="it in allItems" :key="it.labelEn" class="shrink-0 basis-1/2 md:basis-1/3">
          <p class="flex items-baseline font-medium leading-none" style="color: #3ca96c">
            <CountUpNumber class="text-[72px] md:text-[100px] lg:text-[120px]" :target="it.target" :decimals="it.decimals" :suffix="''" />
            <span class="ml-1 text-[20px] md:text-[24px]">{{ it.suffix }}</span>
          </p>
          <p class="mt-3 text-sm font-medium text-val-black">{{ it.labelJa }}</p>
          <p class="text-xs text-val-gray">{{ it.labelEn }}</p>
        </div>
      </div>

      <DragScrollbar :target="scroller" />

      <div class="mt-12 flex flex-col items-center gap-4">
        <a href="#numbers" class="group/vm inline-block text-[12px] font-medium text-val-black">
          <span class="border-b border-val-black/70 pb-1 transition-colors group-hover/vm:border-val-green group-hover/vm:text-val-green">View More</span>
        </a>
        <p class="text-xs text-val-gray">※ FY8/2025実績（2025年8月期）</p>
      </div>
    </div>
  </section>
</template>
