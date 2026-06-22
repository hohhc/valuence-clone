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
      <span class="arrow-line absolute left-0 top-[3px] block h-px w-full" :class="light ? 'bg-white' : 'bg-val-black'" />
      <span class="absolute right-0 top-0 block h-px w-[8px] rotate-[24deg]" style="transform-origin: 0 0" :class="light ? 'bg-white' : 'bg-val-black'" />
    </span>
  </a>
</template>

<style scoped>
/* 本家 バナー .btn hover: 矢印が translateX(10px)、コンテナ opacity 0.9 */
.arrow-link {
  transition: opacity 0.3s;
}
.arrow-link .arrow {
  transition: transform 0.6s cubic-bezier(0.645, 0.045, 0.355, 1);
}
/* グローバル a:hover の translateX(3px) は打ち消し、矢印のみ動かす */
.arrow-link:hover {
  opacity: 0.9;
  transform: none;
}
.arrow-link:hover .arrow {
  transform: translateX(10px);
}
@media (prefers-reduced-motion: reduce) {
  .arrow-link:hover .arrow {
    transform: none;
  }
}
</style>
