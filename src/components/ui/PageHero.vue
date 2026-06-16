<script setup lang="ts">
import SplitReveal from './SplitReveal.vue'
defineProps<{ titleEn: string; subtitle?: string; kv: string; compact?: boolean }>()
</script>

<template>
  <section
    class="relative flex items-center overflow-hidden bg-val-black pt-[72px]"
    :class="compact ? 'h-[34vh] min-h-[260px]' : 'h-[56vh] min-h-[380px]'"
  >
    <div class="absolute inset-0 scale-105 bg-cover bg-center" :style="{ backgroundImage: `url(${kv})` }" />
    <div class="absolute inset-0" style="background-color: rgba(0, 0, 0, 0.4)" />
    <div class="container-bleed relative z-10">
      <h1 class="font-bold leading-[1.05] tracking-tight text-white text-[44px] md:text-[56px] lg:text-[72px]">
        <SplitReveal :text="titleEn" />
      </h1>
      <p v-if="subtitle" class="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/90 md:text-lg">{{ subtitle }}</p>
    </div>
  </section>
</template>
