<script setup lang="ts">
import { COVER } from '../../data/assets'
</script>

<template>
  <section id="philosophy" class="relative flex min-h-screen items-center overflow-hidden">
    <div class="absolute inset-0 bg-cover bg-center" style="background-color: #2b3a44" :style="{ backgroundImage: `url(${COVER})` }" />
    <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0) 100%)" />

    <div class="container-bleed relative z-10">
      <h2 class="font-bold text-white text-[40px] leading-[1.0] md:text-[72px] lg:text-[101.25px] lg:leading-[81px]">
        Circular Design<br />for the Earth and Us
      </h2>
      <p class="mt-8 text-[22px] font-medium leading-[1.286] text-white md:text-[28px]">
        地球、そして私たちのために<br class="md:hidden" />循環をデザインする
      </p>
      <a href="#philosophy" class="mt-10 inline-flex items-center gap-3 text-sm font-medium text-white transition-opacity hover:opacity-70">
        Our Philosophy
        <span class="h-px w-10 bg-white" aria-hidden="true" />
      </a>
    </div>
  </section>
</template>
