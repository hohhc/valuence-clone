<script setup lang="ts">
defineProps<{ dark?: boolean }>()
</script>

<template>
  <a
    href="#top"
    class="inline-flex items-center font-bold tracking-tight transition-colors duration-300"
    :class="dark ? 'text-val-black' : 'text-white'"
    aria-label="Valuence Holdings"
  >
    <span class="text-[22px] leading-none">Valuence</span>
  </a>
</template>
