<script setup lang="ts">
import { photo } from '../../data/images'
</script>

<template>
  <section id="philosophy" class="relative flex min-h-screen items-center overflow-hidden">
    <!-- full-bleed background -->
    <div
      class="absolute inset-0 bg-cover bg-center"
      style="background-color: #2b3a44"
      :style="{ backgroundImage: `url(${photo('philosophy', 1920, 1200)})` }"
    />
    <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0) 100%)" />

    <!-- left overlaid text -->
    <div class="container-val relative z-10">
      <div class="max-w-2xl">
        <h2 class="font-bold leading-[1.12] tracking-tight text-white text-[34px] md:text-[52px] lg:text-[64px]">
          Circular Design<br />for the Earth and Us
        </h2>
        <p class="mt-8 text-lg font-medium text-white md:text-xl">地球、そして私たちのために循環をデザインする</p>
        <p class="mt-6 max-w-xl text-sm leading-[2] text-white/85">
          私たちは「リユース」を起点に、ものに新たな価値を見出し、循環させていきます。使われなくなったものに再び光をあて、次の誰かへ。人にも地球にもやさしい循環を、デザインの力で広げていくこと。それがバリュエンスの使命です。
        </p>
        <a
          href="#philosophy"
          class="mt-10 inline-flex items-center gap-3 text-sm font-medium text-white transition-opacity hover:opacity-70"
        >
          Our Philosophy
          <span class="h-px w-10 bg-white" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>
