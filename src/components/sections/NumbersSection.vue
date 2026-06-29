<script setup lang="ts">
import { ref } from 'vue'
import { useContainer } from '@/composables/useContainer'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import CountUpNumber from '@/components/ui/CountUpNumber.vue'
import DragScrollbar from '@/components/ui/DragScrollbar.vue'

const { getCorporateStats } = useContainer()
const stats = getCorporateStats.execute()
const scroller = ref<HTMLElement | null>(null)
</script>

<template>
  <section id="numbers" class="bg-white py-[60px] md:py-[84px]">
    <div class="container-val">
      <SectionHeading title-en="Valuence in Numbers" subtitle="数字で見るバリュエンス" />

      <div ref="scroller" class="no-scrollbar flex gap-x-16 overflow-x-auto pb-2">
        <div v-for="g in stats" :key="g.groupEn" class="shrink-0">
          <h3 class="mb-6 text-[18px] font-normal text-val-black">{{ g.groupEn }}</h3>
          <div class="flex gap-x-10">
            <div v-for="it in g.items" :key="it.labelEn" class="w-[180px] shrink-0 md:w-[220px]">
              <p class="flex items-baseline font-medium leading-none" style="color: #3ca96c">
                <CountUpNumber class="text-[64px] md:text-[88px] lg:text-[110px]" :target="it.target" :decimals="it.decimals" :suffix="''" />
                <span class="ml-1 text-[18px] md:text-[22px]">{{ it.suffix }}</span>
              </p>
              <p class="mt-3 text-sm font-medium text-val-black">{{ it.labelJa }}</p>
              <p class="text-xs text-val-gray">{{ it.labelEn }}</p>
            </div>
          </div>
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
