<script setup lang="ts">
import { useContainer } from '../../composables/useContainer'
import SectionHeading from '../ui/SectionHeading.vue'
import CountUpNumber from '../ui/CountUpNumber.vue'

const { getCorporateStats } = useContainer()
const stats = getCorporateStats.execute()
</script>

<template>
  <section id="numbers" class="bg-val-black py-24 text-white md:py-32">
    <div class="container-val">
      <SectionHeading label="Numbers" title-en="Valuence in Numbers" title-ja="数字で見るバリュエンス" light />

      <div class="grid gap-16 md:grid-cols-2 md:gap-24">
        <div v-for="cat in stats" :key="cat.groupEn">
          <h3 class="mb-8 text-sm font-bold tracking-[0.2em] text-val-green">{{ cat.groupEn.toUpperCase() }}</h3>
          <div class="grid grid-cols-1 gap-10 sm:grid-cols-3">
            <div v-for="it in cat.items" :key="it.labelEn">
              <p class="font-bold leading-none text-[44px] md:text-[56px]">
                <CountUpNumber :target="it.target" :decimals="it.decimals" :suffix="it.suffix" />
              </p>
              <p class="mt-3 text-sm text-white/60">{{ it.labelEn }}</p>
              <p class="text-xs text-white/40">{{ it.labelJa }}</p>
            </div>
          </div>
        </div>
      </div>

      <p class="mt-16 text-xs text-white/40">※ FY8/2025実績（2025年8月期）</p>
    </div>
  </section>
</template>
