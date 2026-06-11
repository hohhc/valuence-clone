<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useScrollReveal } from '../../composables/useScrollReveal'
import { photo } from '../../data/images'

const { parallax } = useScrollReveal()
const bgEl = ref<HTMLElement | null>(null)
onMounted(() => parallax(bgEl.value, 100))
</script>

<template>
  <section id="recruit" class="relative h-[80vh] min-h-[520px] overflow-hidden">
    <div
      ref="bgEl"
      class="absolute inset-0 scale-110 bg-cover bg-center"
      style="background-color: #231815"
      :style="{ backgroundImage: `url(${photo('recruit', 1920, 1200)})` }"
    />
    <div class="absolute inset-0" style="background-color: rgba(0, 0, 0, 0.4)" />
    <div class="container-val relative z-10 flex h-full flex-col items-center justify-center text-center">
      <p class="section-label mb-4 !text-white/80">Recruit</p>
      <h2 class="font-bold leading-[1.1] tracking-tight text-white text-[40px] md:text-[64px] lg:text-section-title">
        Recruit
      </h2>
      <p class="mt-6 max-w-2xl leading-relaxed text-white/85 md:text-lg">
        これからの時代に必要な“豊かさ”を共に創る仲間を探しています。
      </p>
      <a
        href="#recruit"
        class="btn-pill mt-10 h-[50px] w-[200px] bg-white text-val-black hover:bg-val-green hover:text-white"
      >
        Recruit Info
      </a>
    </div>
  </section>
</template>
