<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useScrollReveal } from '../../composables/useScrollReveal'
import { COMPANY_KV } from '../../data/assets'
import SplitReveal from '../ui/SplitReveal.vue'

const { parallax } = useScrollReveal()
const bgEl = ref<HTMLElement | null>(null)

onMounted(() => parallax(bgEl.value, 100))
</script>

<template>
  <!-- 本家実測: cdcSec padding 152px / 画像帯645px / フル幅 -->
  <section id="company" class="bg-white py-[88px] md:py-[152px]">
    <div class="relative flex h-[480px] items-center overflow-hidden md:h-[645px]">
      <div
        ref="bgEl"
        class="absolute inset-0 scale-110 bg-cover bg-center"
        style="background-color: #2b2b2b"
        :style="{ backgroundImage: `url(${COMPANY_KV})` }"
      />
      <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.05) 100%)" />
      <div class="container-bleed relative z-10">
        <h2 class="font-bold leading-[0.92] tracking-tight text-white text-[56px] md:text-[88px] lg:text-[116px] lg:leading-[92.8px]">
          <SplitReveal text="Circular Design&#10;Company" start="top 80%" />
        </h2>
        <p class="mt-6 text-[18px] text-white/90 md:text-[22px]">循環をデザインする、企業であること。</p>
        <a href="#company" class="mt-8 inline-flex items-center gap-3 text-sm font-medium text-white transition-opacity hover:opacity-70">
          Company
          <span class="h-px w-10 bg-white" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>
