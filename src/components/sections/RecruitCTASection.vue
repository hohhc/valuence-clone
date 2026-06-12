<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useScrollReveal } from '../../composables/useScrollReveal'
import { photo } from '../../data/images'

const { parallax } = useScrollReveal()
const bgEl = ref<HTMLElement | null>(null)
onMounted(() => parallax(bgEl.value, 100))
</script>

<template>
  <section id="recruit" class="relative flex h-[70vh] min-h-[460px] items-start overflow-hidden">
    <div
      ref="bgEl"
      class="absolute inset-0 scale-110 bg-cover bg-center"
      style="background-color: #6b7a86"
      :style="{ backgroundImage: `url(${photo('recruit', 1920, 1200)})` }"
    />
    <div class="absolute inset-0" style="background: linear-gradient(120deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.05) 60%, rgba(0,0,0,0) 100%)" />
    <div class="container-val relative z-10 pt-20 md:pt-28">
      <h2 class="font-bold leading-[1.05] tracking-tight text-white text-[44px] md:text-[64px] lg:text-section-title">
        Recruit
      </h2>
      <p class="mt-6 max-w-xl leading-relaxed text-white/90 md:text-lg">
        これからの時代に必要な“豊かさ”を共に創る仲間を探しています。
      </p>
      <a
        href="#recruit"
        class="mt-8 inline-flex items-center gap-3 text-sm font-medium text-white transition-opacity hover:opacity-70"
      >
        Recruit
        <span class="h-px w-10 bg-white" aria-hidden="true" />
      </a>
    </div>
  </section>
</template>
