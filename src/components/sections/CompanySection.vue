<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useScrollReveal } from '../../composables/useScrollReveal'
import { photo } from '../../data/images'

const { parallax } = useScrollReveal()
const bgEl = ref<HTMLElement | null>(null)

onMounted(() => parallax(bgEl.value, 100))
</script>

<template>
  <section id="company" class="relative h-[70vh] min-h-[480px] overflow-hidden">
    <div
      ref="bgEl"
      class="absolute inset-0 scale-110 bg-cover bg-center"
      style="background-color: #231815"
      :style="{ backgroundImage: `url(${photo('company', 1920, 1080)})` }"
    />
    <div class="absolute inset-0 bg-black/45" />
    <div class="container-val relative z-10 flex h-full flex-col items-center justify-center text-center">
      <p class="section-label mb-4 !text-white/80">Company</p>
      <h2 class="font-bold leading-[1.1] tracking-tight text-white text-[40px] md:text-[64px] lg:text-section-title">
        Circular Design Company
      </h2>
      <p class="mt-6 max-w-2xl text-white/85 md:text-lg">
        私たちは、リユースを軸に世界中で価値を循環させるサーキュラーデザインカンパニーです。
      </p>
    </div>
  </section>
</template>
