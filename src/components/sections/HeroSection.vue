<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap } from 'gsap'
import { useContainer } from '../../composables/useContainer'
import { useDateTime } from '../../composables/useDateTime'

const { getHeroSlides } = useContainer()
const slides = getHeroSlides.execute()
const { weekday, dateLong, time } = useDateTime()

const active = ref(0)
const imgRefs = ref<HTMLElement[]>([])
let timer: ReturnType<typeof setInterval> | undefined

const SLIDE_INTERVAL = 6000

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const kenBurns = (el: HTMLElement) => {
  if (reducedMotion()) return
  gsap.fromTo(el, { scale: 1 }, { scale: 1.08, duration: 8, ease: 'none' })
}

const goTo = (next: number) => {
  const prev = active.value
  if (next === prev) return
  active.value = next
  const el = imgRefs.value[next]
  if (!el) return
  if (reducedMotion()) {
    gsap.set(el, { clipPath: 'ellipse(150% 150% at 50% 50%)' })
    kenBurns(el)
    return
  }
  gsap.fromTo(
    el,
    { clipPath: 'ellipse(0% 0% at 50% 50%)' },
    { clipPath: 'ellipse(150% 150% at 50% 50%)', duration: 1.5, ease: 'power2.inOut' },
  )
  kenBurns(el)
}

onMounted(() => {
  const first = imgRefs.value[0]
  if (first) {
    gsap.set(first, { clipPath: 'ellipse(150% 150% at 50% 50%)' })
    kenBurns(first)
  }
  timer = setInterval(() => goTo((active.value + 1) % slides.length), SLIDE_INTERVAL)
})
onBeforeUnmount(() => timer && clearInterval(timer))
</script>

<template>
  <section id="hero" class="relative h-screen w-full overflow-hidden bg-val-black">
    <!-- slides -->
    <div class="absolute inset-0">
      <div
        v-for="(slide, i) in slides"
        :key="i"
        ref="imgRefs"
        class="absolute inset-0 bg-cover bg-center"
        :style="{
          backgroundImage: `url(${slide.image})`,
          clipPath: i === 0 ? 'ellipse(150% 150% at 50% 50%)' : 'ellipse(0% 0% at 50% 50%)',
          zIndex: i === active ? 2 : 1,
        }"
        role="img"
        :aria-label="slide.alt"
      />
      <div
        class="absolute inset-0 z-[3]"
        style="background: linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.18) 100%)"
      />
    </div>

    <!-- copy -->
    <div class="container-bleed relative z-10 flex h-full flex-col justify-center">
      <h1 class="font-bold text-white text-[44px] leading-[0.95] md:text-[72px] lg:text-[101.25px] lg:leading-[81px]">
        We are<br />Circular Design Company
      </h1>
      <p class="mt-6 max-w-xl text-white text-base leading-relaxed md:text-hero-sub">
        幸せがめぐる、デザインを。人生に、地球に。
      </p>
      <a
        href="#contact"
        class="btn-pill mt-10 h-[45px] w-[185px] border border-white text-white hover:bg-white hover:text-val-black"
      >
        Contact
      </a>
    </div>

    <!-- datetime bottom-left -->
    <div class="absolute bottom-8 left-6 z-10 text-white md:left-[70px]">
      <p class="text-[15px] font-medium tracking-wide">{{ weekday }}</p>
      <div class="mt-1 flex items-center gap-3 text-sm font-light tracking-wider tabular-nums text-white/85">
        <span>{{ dateLong }}</span>
        <span class="h-px w-10 bg-white/50" aria-hidden="true" />
        <span>{{ time }}</span>
      </div>
    </div>

    <!-- slide indicators -->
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
  </section>
</template>
