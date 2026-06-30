<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap } from 'gsap'
import { getGlobalPresence } from '@/content/home'
import { WORLD_MAP } from '@/content/assets'
import SplitReveal from '@/components/ui/SplitReveal.vue'

const presence = getGlobalPresence()

const hovered = ref<number | null>(null)
const dotRefs = ref<HTMLElement[]>([])

// worldmap.svg(1110x588)に合わせた投影（本家のドット位置から実測校正）
const projX = (lng: number) => 0.2705 * lng + 46.78
const projY = (lat: number) => -0.663 * lat + 65.21

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

let dotsTween: ReturnType<typeof gsap.fromTo> | undefined

onMounted(() => {
  if (reducedMotion()) return
  dotsTween = gsap.fromTo(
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

onBeforeUnmount(() => {
  dotsTween?.scrollTrigger?.kill()
})
</script>

<template>
  <section id="global" class="bg-white py-[60px] md:py-[84px]">
    <div class="container-val">
      <h2 class="text-[30px] font-bold leading-none tracking-tight text-val-black"><SplitReveal text="Global Action" /></h2>
      <div class="mt-8 max-w-3xl text-val-muted">
        <p class="leading-[2]">日本から世界へ、私たちの考えるリユースを伝えていきたい。</p>
        <p class="mt-1 leading-[2]">
          お客さま一人ひとりがさまざまなライフステージで大切なことにフォーカスしていける環境づくりを目指し、グローバルで新しいチャレンジを続けてまいります。
        </p>
        <p class="mt-6 text-sm text-val-gray">※2025年8月末データ</p>
      </div>

      <!-- world map (本家の worldmap.svg) -->
      <div class="relative mt-10 w-full" :style="{ aspectRatio: '1110 / 588' }">
        <img :src="WORLD_MAP" alt="World map" class="h-full w-full object-contain" />

        <button
          v-for="(country, i) in presence.countries"
          :key="country.nameEn"
          ref="dotRefs"
          class="pin-item absolute -translate-x-1/2 -translate-y-1/2"
          :style="{ left: `${projX(country.lng)}%`, top: `${projY(country.lat)}%` }"
          @mouseenter="hovered = i"
          @mouseleave="hovered = null"
          :aria-label="`${country.nameJa}: ${country.total}店舗`"
        >
          <!-- 本家実測: 14px ドット + pinZoom(scale1→3)二重リップル。hover で pin が scale(3) -->
          <span class="pin relative flex h-3.5 w-3.5">
            <span class="pin-zoom pin-zoom-1 absolute inline-flex h-full w-full rounded-full" style="background-color: rgba(60,169,108,0.8)" />
            <span class="pin-zoom pin-zoom-2 absolute inline-flex h-full w-full rounded-full" style="background-color: rgba(60,169,108,0.8)" />
            <span class="relative inline-flex h-3.5 w-3.5 rounded-full" style="background-color: rgba(60,169,108,0.85)" />
          </span>
          <span
            v-if="hovered === i"
            class="absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-val-black px-3 py-1.5 text-xs text-white shadow-lg"
          >
            {{ country.nameJa }}
            <span class="ml-1 font-bold" style="color: #3ca96c">{{ country.total }}店舗</span>
          </span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* 本家 .pin: base transition all 0.2s ease、hover で scale(3) */
.pin {
  transition: all 0.2s ease;
  transform-origin: center;
}
.pin-item:hover {
  z-index: 20;
}
.pin-item:hover .pin {
  transform: scale(3);
}
/* pinZoom 二重リップル（2本目を 1s 遅らせる）。hover でパルス停止 */
.pin-zoom-2 {
  animation-delay: 1s;
}
.pin-item:hover .pin-zoom {
  animation-play-state: paused;
  display: none;
}
@media (prefers-reduced-motion: reduce) {
  .pin-item:hover .pin {
    transform: none;
  }
}
</style>
