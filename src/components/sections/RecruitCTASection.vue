<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useScrollReveal } from '../../composables/useScrollReveal'
import { RECRUIT_KV } from '../../data/assets'
import SplitReveal from '../ui/SplitReveal.vue'

const { parallax } = useScrollReveal()
const bgEl = ref<HTMLElement | null>(null)
onMounted(() => parallax(bgEl.value, 100))
</script>

<template>
  <section id="recruit" class="relative flex h-[673px] items-center overflow-hidden">
    <div
      ref="bgEl"
      class="absolute inset-0 scale-110 bg-cover bg-center"
      style="background-color: #6b7a86"
      :style="{ backgroundImage: `url(${RECRUIT_KV})` }"
    />
    <div class="absolute inset-0" style="background: linear-gradient(120deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.05) 55%, rgba(0,0,0,0) 100%)" />
    <div class="container-bleed relative z-10">
      <h2 class="font-bold leading-none tracking-tight text-white text-[44px] md:text-[56px] lg:text-[69px]"><SplitReveal text="Recruit" start="top 80%" /></h2>
      <p class="mt-6 max-w-xl leading-relaxed text-white/90 md:text-lg">
        これからの時代に必要な“豊かさ”を共に創る仲間を探しています。
      </p>
      <a href="#recruit" class="mt-8 inline-flex items-center gap-3 text-sm font-medium text-white transition-opacity hover:opacity-70">
        Recruit
        <span class="h-px w-10 bg-white" aria-hidden="true" />
      </a>
    </div>
  </section>
</template>
