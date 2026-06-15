<script setup lang="ts">
/**
 * 本家 .btn .arrow を再現したリンク。
 * ラベル + 60px の細線 + 8px・24deg の矢じり。hover で線が伸びる(0.6s)。
 */
defineProps<{ label: string; href?: string; light?: boolean }>()
</script>

<template>
  <a :href="href ?? '#'" class="arrow-link group inline-flex flex-row items-center gap-2">
    <span class="text-sm font-medium" :class="light ? 'text-white' : 'text-val-black'">{{ label }}</span>
    <span class="arrow relative block h-1 w-[60px]">
      <span class="arrow-line absolute left-0 top-[3px] block h-px w-full origin-left transition-transform duration-[600ms]" :class="light ? 'bg-white' : 'bg-val-black'" />
      <span class="absolute right-0 top-0 block h-px w-[8px] rotate-[24deg]" style="transform-origin: 0 0" :class="light ? 'bg-white' : 'bg-val-black'" />
    </span>
  </a>
</template>

<style scoped>
.arrow-link:hover .arrow-line {
  transform: scaleX(1.25);
}
</style>
