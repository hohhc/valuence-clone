<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useScrollReveal } from '../../composables/useScrollReveal'
import { photo } from '../../data/images'

const { fadeInUp } = useScrollReveal()
const textEl = ref<HTMLElement | null>(null)
const imgEl = ref<HTMLElement | null>(null)

onMounted(() => {
  fadeInUp(textEl)
  fadeInUp(imgEl, { delay: 0.15 })
})
</script>

<template>
  <section id="philosophy" class="bg-white py-24 md:py-32">
    <div class="container-val grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div ref="textEl">
        <p class="section-label mb-5">Philosophy</p>
        <h2 class="font-bold leading-[1.15] tracking-tight text-val-black text-[32px] md:text-[48px]">
          Circular Design<br />for the Earth and Us
        </h2>
        <p class="mt-6 text-lg font-medium text-val-gray">地球、そして私たちのために循環をデザインする</p>
        <p class="mt-8 max-w-xl leading-[2] text-val-muted">
          私たちは「リユース」を起点に、ものに新たな価値を見出し、循環させていきます。使われなくなったものに再び光をあて、
          次の誰かへ。人にも地球にもやさしい循環を、デザインの力で広げていくこと。それがバリュエンスの使命です。
        </p>
        <a
          href="#philosophy"
          class="btn-pill mt-10 h-[45px] w-[185px] border border-val-black text-val-black hover:bg-val-black hover:text-white"
        >
          View More
        </a>
      </div>
      <div ref="imgEl">
        <div
          class="aspect-[4/3] w-full rounded-sm bg-cover bg-center shadow-xl"
          style="background-color: #e7e7e2"
          :style="{ backgroundImage: `url(${photo('philosophy', 900, 700)})` }"
        />
      </div>
    </div>
  </section>
</template>
