<script setup lang="ts">
import SplitReveal from '../components/ui/SplitReveal.vue'
import ArrowLink from '../components/ui/ArrowLink.vue'
</script>

<template>
  <section class="flex min-h-[70vh] items-center justify-center bg-white pt-[72px]">
    <div class="container-val text-center">
      <h1 class="font-bold leading-none tracking-tight text-val-black text-[72px] md:text-[120px]">
        <SplitReveal text="404" />
      </h1>
      <p class="mt-6 text-val-muted">お探しのページは見つかりませんでした。</p>
      <div class="mt-8 flex justify-center">
        <ArrowLink label="Back to Home" href="/" />
      </div>
    </div>
  </section>
</template>
