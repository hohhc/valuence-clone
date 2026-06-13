<script setup lang="ts">
import { useContainer } from '../../composables/useContainer'
import SectionHeading from '../ui/SectionHeading.vue'
import CountUpNumber from '../ui/CountUpNumber.vue'

const { getCorporateStats } = useContainer()
const stats = getCorporateStats.execute()
const allItems = stats.flatMap((c) => c.items)
</script>

<template>
  <section id="numbers" class="bg-white py-[60px] md:py-[84px]">
    <div class="container-val">
      <SectionHeading title-en="Valuence in Numbers" subtitle="数字で見るバリュエンス" />

      <div class="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="it in allItems" :key="it.labelEn">
          <!-- 本家実測: 120px / weight500 / rgb(60,169,108) -->
          <p class="flex items-baseline font-medium leading-none" style="color: #3ca96c">
            <CountUpNumber class="text-[72px] md:text-[100px] lg:text-[120px]" :target="it.target" :decimals="it.decimals" :suffix="''" />
            <span class="ml-1 text-[20px] md:text-[24px]">{{ it.suffix }}</span>
          </p>
          <p class="mt-3 text-sm font-medium text-val-black">{{ it.labelJa }}</p>
          <p class="text-xs text-val-gray">{{ it.labelEn }}</p>
        </div>
      </div>

      <div class="mt-16 flex flex-col items-center gap-4">
        <a href="#numbers" class="btn-pill h-[50px] w-[200px] border border-val-black text-val-black hover:bg-val-black hover:text-white">
          View More
        </a>
        <p class="text-xs text-val-gray">※ FY8/2025実績（2025年8月期）</p>
      </div>
    </div>
  </section>
</template>
