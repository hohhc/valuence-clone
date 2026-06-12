<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { useContainer } from '../../composables/useContainer'
import { WORLD_VIEWBOX, WORLD_PATHS, projectX, projectY } from '../../assets/worldMapPaths'

const { getGlobalPresence } = useContainer()
const presence = getGlobalPresence.execute()

const hovered = ref<number | null>(null)
const dotRefs = ref<HTMLElement[]>([])

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

onMounted(() => {
  if (reducedMotion()) return
  gsap.fromTo(
    dotRefs.value,
    { scale: 0, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration: 0.4,
      ease: 'back.out(2)',
      stagger: 0.04,
      immediateRender: false,
      scrollTrigger: { trigger: '#global', start: 'top 75%' },
    },
  )
})
</script>

<template>
  <section id="global" class="bg-white py-24 md:py-32">
    <div class="container-val">
      <h2 class="font-bold leading-[1.1] tracking-tight text-val-black text-[40px] md:text-[56px] lg:text-section-title">
        Global Action
      </h2>
      <div class="mt-8 max-w-3xl text-val-muted">
        <p class="leading-[2]">日本から世界へ、私たちの考えるリユースを伝えていきたい。</p>
        <p class="mt-1 leading-[2]">
          お客さま一人ひとりがさまざまなライフステージで大切なことにフォーカスしていける環境づくりを目指し、グローバルで新しいチャレンジを続けてまいります。
        </p>
        <p class="mt-6 text-sm text-val-gray">※2025年8月末データ</p>
      </div>

      <!-- world map -->
      <div class="relative mt-10 w-full" :style="{ aspectRatio: '1010 / 666' }">
        <svg :viewBox="WORLD_VIEWBOX" class="h-full w-full" preserveAspectRatio="xMidYMid meet">
          <path v-for="(d, idx) in WORLD_PATHS" :key="idx" :d="d" fill="#e3e3e0" stroke="#ffffff" stroke-width="0.5" />
        </svg>

        <!-- dots: 全16ヶ国 -->
        <button
          v-for="(country, i) in presence.countries"
          :key="country.nameEn"
          ref="dotRefs"
          class="absolute -translate-x-1/2 -translate-y-1/2"
          :style="{ left: `${projectX(country.lng)}%`, top: `${projectY(country.lat)}%` }"
          @mouseenter="hovered = i"
          @mouseleave="hovered = null"
          :aria-label="`${country.nameJa}: ${country.total}店舗`"
        >
          <span class="relative flex" :class="country.hasStores ? 'h-2.5 w-2.5' : 'h-2 w-2'">
            <span
              v-if="country.hasStores"
              class="absolute inline-flex h-full w-full animate-ping rounded-full bg-val-green opacity-50"
            />
            <span
              class="relative inline-flex rounded-full"
              :class="country.hasStores ? 'h-2.5 w-2.5 bg-val-green' : 'h-2 w-2 bg-val-green/40'"
            />
          </span>

          <!-- tooltip -->
          <span
            v-if="hovered === i"
            class="absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-val-black px-3 py-1.5 text-xs text-white shadow-lg"
          >
            {{ country.nameJa }}
            <span class="ml-1 font-bold text-val-green/90">{{ country.total }}店舗</span>
          </span>
        </button>
      </div>
    </div>
  </section>
</template>
