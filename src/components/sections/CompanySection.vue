<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useScrollReveal } from '../../composables/useScrollReveal'
import { photo } from '../../data/images'

const { parallax } = useScrollReveal()
const bgEl = ref<HTMLElement | null>(null)

onMounted(() => parallax(bgEl.value, 100))
</script>

<template>
  <section id="company" class="relative flex h-[80vh] min-h-[520px] items-end overflow-hidden">
    <div
      ref="bgEl"
      class="absolute inset-0 scale-110 bg-cover bg-center"
      style="background-color: #2b2b2b"
      :style="{ backgroundImage: `url(${photo('company', 1920, 1080)})` }"
    />
    <div class="absolute inset-0" style="background: linear-gradient(0deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.1) 100%)" />
    <div class="container-val relative z-10 pb-20">
      <h2 class="font-bold leading-[1.05] tracking-tight text-white text-[44px] md:text-[64px] lg:text-[88px]">
        Circular Design<br />Company
      </h2>
      <p class="mt-6 text-white/85 md:text-lg">価値をデザインする、企業であること。</p>
      <a
        href="#company"
        class="mt-8 inline-flex items-center gap-3 text-sm font-medium text-white transition-opacity hover:opacity-70"
      >
        Company
        <span class="h-px w-10 bg-white" aria-hidden="true" />
      </a>
    </div>
  </section>
</template>
