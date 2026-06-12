<script setup lang="ts">
import { useContainer } from '../../composables/useContainer'
import SectionHeading from '../ui/SectionHeading.vue'
import CountUpNumber from '../ui/CountUpNumber.vue'

const { getCorporateStats } = useContainer()
const stats = getCorporateStats.execute()
const allItems = stats.flatMap((c) => c.items)
</script>

<template>
  <section id="numbers" class="bg-white py-24 md:py-32">
    <div class="container-val">
      <SectionHeading label="Numbers" title-en="Valuence in Numbers" title-ja="数字で見るバリュエンス" />

      <div class="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="it in allItems" :key="it.labelEn" class="border-t border-black/10 pt-6">
          <p class="flex items-baseline gap-1 font-bold leading-none text-val-green">
            <CountUpNumber
              class="text-[56px] md:text-[68px]"
              :target="it.target"
              :decimals="it.decimals"
              :suffix="''"
            />
            <span class="text-lg md:text-xl">{{ it.suffix }}</span>
          </p>
          <p class="mt-4 text-sm font-medium text-val-black">{{ it.labelJa }}</p>
          <p class="text-xs text-val-gray">{{ it.labelEn }}</p>
        </div>
      </div>

      <div class="mt-16 flex flex-col items-center gap-4">
        <a
          href="#numbers"
          class="btn-pill h-[50px] w-[200px] border border-val-black text-val-black hover:bg-val-black hover:text-white"
        >
          View More
        </a>
        <p class="text-xs text-val-gray">※ FY8/2025実績（2025年8月期）</p>
      </div>
    </div>
  </section>
</template>
