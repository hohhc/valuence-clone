<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { COMPANY_KV } from '@/content/assets'
import SplitReveal from '@/components/ui/SplitReveal.vue'
import ArrowLink from '@/components/ui/ArrowLink.vue'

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
      <div class="absolute inset-0" style="background-color: rgba(0, 0, 0, 0.4)" />
      <div class="container-val relative z-10 flex flex-col items-center text-center">
        <h2 class="font-bold leading-[0.92] tracking-tight text-white text-[56px] md:text-[88px] lg:text-[108.75px] lg:leading-[87px]">
          <SplitReveal text="Circular Design&#10;Company" :start="85" />
        </h2>
        <p class="mt-6 text-[18px] text-white/90 md:text-[22px]">循環をデザインする、企業であること。</p>
        <ArrowLink label="Company" href="#company" light class="mt-8" />
      </div>
    </div>
  </section>
</template>
