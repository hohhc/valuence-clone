<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap } from 'gsap'
import { useContainer } from '@/composables/useContainer'
import { useDateTime } from '@/composables/useDateTime'
import { COVER } from '@/content/assets'
import SplitReveal from '@/components/ui/SplitReveal.vue'
import ArrowLink from '@/components/ui/ArrowLink.vue'

const { getHeroSlides } = useContainer()
const slides = getHeroSlides.execute()
const { weekday, dateLong, time } = useDateTime()

const reduced =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const pinned = !reduced

const wrap = ref<HTMLElement | null>(null)
const panel2 = ref<HTMLElement | null>(null)
const philoReveal = ref<InstanceType<typeof SplitReveal> | null>(null)
let philoPlayed = false
const active = ref(0)
const imgRefs = ref<HTMLElement[]>([])
let timer: ReturnType<typeof setInterval> | undefined

// 背景スライダー: クロスフェード + ゆるやか Ken Burns
const SLIDE_INTERVAL = 5000
const FADE = 1.2

const kenBurns = (el: HTMLElement) => {
  if (reduced) return
  gsap.fromTo(el, { scale: 1.0 }, { scale: 1.08, duration: SLIDE_INTERVAL / 1000 + FADE, ease: 'none' })
}

const goTo = (next: number) => {
  const prev = active.value
  if (next === prev) return
  const prevEl = imgRefs.value[prev]
  const nextEl = imgRefs.value[next]
  active.value = next
  if (!nextEl) return
  gsap.to(nextEl, { opacity: 1, duration: FADE, ease: 'power2.inOut' })
  if (prevEl) gsap.to(prevEl, { opacity: 0, duration: FADE, ease: 'power2.inOut' })
  kenBurns(nextEl)
}

onMounted(() => {
  gsap.set(imgRefs.value, { opacity: 0 })
  const first = imgRefs.value[0]
  if (first) {
    gsap.set(first, { opacity: 1 })
    kenBurns(first)
  }
  timer = setInterval(() => goTo((active.value + 1) % slides.length), SLIDE_INTERVAL)

  if (!pinned || !wrap.value || !panel2.value) return
  gsap.set(panel2.value, { opacity: 0 })
  // ピン(=CSS sticky)区間のスクロール連動クロスフェード。
  // ScrollTriggerに依存せず素のscrollで算出（未発火でPhilosophyが消える不具合を回避）。
  window.addEventListener('scroll', onHeroScroll, { passive: true })
  window.addEventListener('resize', onHeroScroll)
  onHeroScroll()
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
  window.removeEventListener('scroll', onHeroScroll)
  window.removeEventListener('resize', onHeroScroll)
})

const onHeroScroll = () => {
  const el = wrap.value
  if (!el || !panel2.value) return
  const total = el.offsetHeight - window.innerHeight
  const progress = total <= 0 ? 0 : gsap.utils.clamp(0, 1, -el.getBoundingClientRect().top / total)
  gsap.set(panel2.value, { opacity: gsap.utils.clamp(0, 1, (progress - 0.35) / 0.2) })
  if (!philoPlayed && progress >= 0.45) {
    philoPlayed = true
    philoReveal.value?.play()
  }
}
</script>

<template>
  <!-- 本家準拠: ヒーローをピン留めし、スクロールで Philosophy パネルへクロスフェード -->
  <section ref="wrap" class="relative bg-val-black" :style="pinned ? { height: '400vh' } : {}">
    <div :class="pinned ? 'sticky top-0 h-screen overflow-hidden' : ''">
      <!-- panel 1: hero -->
      <div id="hero" class="z-10 overflow-hidden bg-val-black" :class="pinned ? 'absolute inset-0' : 'relative h-screen'">
        <div class="absolute inset-0">
          <div
            v-for="(slide, i) in slides"
            :key="i"
            ref="imgRefs"
            class="absolute inset-0 bg-cover bg-center opacity-0"
            :style="{ backgroundImage: `url(${slide.image})` }"
            role="img"
            :aria-label="slide.alt"
          />
          <div class="absolute inset-0 z-[3]" style="background: linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.18) 100%)" />
        </div>

        <div class="container-bleed relative z-10 flex h-full flex-col justify-center">
          <h1 class="font-bold text-white text-[44px] leading-[0.95] md:text-[72px] lg:text-[101.25px] lg:leading-[81px]">
            We are<br />Circular Design Company
          </h1>
          <p class="mt-6 max-w-xl text-white text-base leading-relaxed md:text-hero-sub">
            幸せがめぐる、デザインを。人生に、地球に。
          </p>
          <a href="#contact" class="btn-pill mt-10 h-[45px] w-[185px] border border-white text-white hover:bg-white hover:text-val-black">
            Contact
          </a>
        </div>

        <div class="absolute bottom-8 left-6 z-10 text-white md:left-[70px]">
          <p class="text-[15px] font-medium tracking-wide">{{ weekday }}</p>
          <div class="mt-1 flex items-center gap-3 text-sm font-light tracking-wider tabular-nums text-white/85">
            <span>{{ dateLong }}</span>
            <span class="h-px w-10 bg-white/50" aria-hidden="true" />
            <span>{{ time }}</span>
          </div>
        </div>

        <div class="absolute bottom-8 right-6 z-10 flex gap-2 md:right-10">
          <button
            v-for="(_, i) in slides"
            :key="i"
            class="h-1.5 rounded-full transition-all duration-300"
            :class="i === active ? 'w-8 bg-white' : 'w-1.5 bg-white/40'"
            :aria-label="`スライド${i + 1}`"
            @click="goTo(i)"
          />
        </div>
      </div>

      <!-- panel 2: philosophy -->
      <div
        id="philosophy"
        ref="panel2"
        class="z-20 flex items-center overflow-hidden"
        :class="pinned ? 'absolute inset-0' : 'relative h-screen'"
      >
        <div class="absolute inset-0 bg-cover bg-center" style="background-color: #2b3a44" :style="{ backgroundImage: `url(${COVER})` }" />
        <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0) 100%)" />
        <div class="container-bleed relative z-10">
          <h2 class="font-bold text-white text-[40px] leading-[1.0] md:text-[72px] lg:text-[101.25px] lg:leading-[81px]">
            <SplitReveal ref="philoReveal" manual text="Circular Design&#10;for the Earth and Us" />
          </h2>
          <p class="mt-8 text-[22px] font-medium leading-[1.286] text-white md:text-[28px]">
            地球、そして私たちのために<br class="md:hidden" />循環をデザインする
          </p>
          <p class="mt-6 max-w-xl text-[14px] leading-[1.6] text-white/90">
            私たちは、循環型社会における重要な取組みの一つであるリユースを事業の中核に据え、持続可能な世界の実現を目指しております。
          </p>
          <ArrowLink label="Our Philosophy" href="#philosophy" light class="mt-8" />
        </div>
      </div>
    </div>
  </section>
</template>
