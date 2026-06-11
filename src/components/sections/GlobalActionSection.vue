<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { useContainer } from '../../composables/useContainer'
import SectionHeading from '../ui/SectionHeading.vue'
import worldMap from '../../assets/world-map'

const { getGlobalPresence } = useContainer()
const presence = getGlobalPresence.execute()

const hovered = ref<number | null>(null)
const dotRefs = ref<HTMLElement[]>([])

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

onMounted(() => {
  if (reducedMotion()) return
  // immediateRender:false → トリガー発火までドットは可視のまま。
  // ScrollTriggerが何らかの理由で発火しなくてもドットが消えない（フェイルセーフ）。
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
  <section id="global" class="bg-[#f7f7f5] py-24 md:py-32">
    <div class="container-val">
      <SectionHeading label="Global Action" title-en="Global Action" title-ja="世界16ヶ国・地域に広がる拠点ネットワーク" />

      <div class="relative mx-auto max-w-5xl">
        <!-- world map -->
        <div class="relative w-full" style="aspect-ratio: 2 / 1">
          <svg viewBox="0 0 1000 500" class="h-full w-full" preserveAspectRatio="xMidYMid meet">
            <path :d="worldMap" fill="#dcdcd6" />
          </svg>

          <!-- dots: 全16ヶ国・地域を表示（店舗ありは脈動アニメ付き） -->
          <template v-for="(country, i) in presence.countries" :key="country.nameEn">
            <button
              ref="dotRefs"
              class="absolute -translate-x-1/2 -translate-y-1/2"
              :style="{ left: `${country.svgX}%`, top: `${country.svgY}%` }"
              @mouseenter="hovered = i"
              @mouseleave="hovered = null"
              :aria-label="`${country.nameJa}: ${country.total}店舗`"
            >
              <span class="relative flex" :class="country.hasStores ? 'h-3 w-3' : 'h-2 w-2'">
                <span
                  v-if="country.hasStores"
                  class="absolute inline-flex h-full w-full animate-ping rounded-full bg-val-green opacity-60"
                />
                <span
                  class="relative inline-flex rounded-full ring-2 ring-white"
                  :class="country.hasStores ? 'h-3 w-3 bg-val-green' : 'h-2 w-2 bg-val-green/50'"
                />
              </span>

              <!-- tooltip -->
              <transition
                enter-active-class="transition duration-150"
                enter-from-class="opacity-0 translate-y-1"
              >
                <span
                  v-if="hovered === i"
                  class="absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-val-black px-3 py-1.5 text-xs text-white shadow-lg"
                >
                  {{ country.nameJa }}
                  <span class="ml-1 font-bold text-val-green/90">{{ country.total }}店舗</span>
                </span>
              </transition>
            </button>
          </template>
        </div>

        <!-- totals -->
        <div class="mt-12 flex flex-wrap justify-center gap-12 text-center">
          <div>
            <p class="text-5xl font-bold text-val-black tabular-nums">{{ presence.totalLocations }}</p>
            <p class="mt-2 text-sm text-val-gray">拠点数</p>
          </div>
          <div>
            <p class="text-5xl font-bold text-val-black tabular-nums">{{ presence.totalCountries }}</p>
            <p class="mt-2 text-sm text-val-gray">国・地域</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
