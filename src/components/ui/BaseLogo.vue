<script setup lang="ts">
defineProps<{ dark?: boolean }>()
</script>

<template>
  <a
    href="#top"
    class="inline-flex flex-col justify-center leading-none transition-colors duration-300"
    :class="dark ? 'text-val-black' : 'text-white'"
    aria-label="Valuence Holdings"
  >
    <span class="text-[22px] font-bold tracking-tight leading-none">Valuence</span>
    <span
      class="mt-1 text-[9px] font-medium uppercase tracking-[0.18em]"
      :class="dark ? 'text-val-gray' : 'text-white/70'"
    >
      Circular Design Company
    </span>
  </a>
</template>
