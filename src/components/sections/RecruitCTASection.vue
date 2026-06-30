<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { RECRUIT_KV } from '@/content/assets'
import SplitReveal from '@/components/ui/SplitReveal.vue'
import ArrowLink from '@/components/ui/ArrowLink.vue'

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
      <h2 class="font-bold leading-none tracking-tight text-white text-[44px] md:text-[56px] lg:text-[69px]"><SplitReveal text="Recruit" :start="85" /></h2>
      <p class="mt-6 max-w-xl leading-relaxed text-white/90 md:text-lg">
        これからの時代に必要な“豊かさ”を共に創る仲間を探しています。
      </p>
      <ArrowLink label="View More" href="/recruit" light class="mt-8" />
    </div>
  </section>
</template>
