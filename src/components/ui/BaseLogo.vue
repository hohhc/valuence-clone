<script setup lang="ts">
import { LOGO_INNER } from '@/components/ui/logoPaths'
defineProps<{ dark?: boolean }>()
</script>

<template>
  <router-link
    to="/"
    class="inline-flex items-center transition-colors duration-300"
    :class="dark ? 'text-val-black' : 'text-white'"
    aria-label="Valuence Circular Design Company"
  >
    <!-- 本家の実ロゴ(145.8x42.3)。fill=currentColorで白/濃色を切替 -->
    <svg
      viewBox="0 0 145.8 42.3"
      class="h-[34px] w-[117px] md:h-[42px] md:w-[145px]"
      fill="currentColor"
      role="img"
      v-html="LOGO_INNER"
    />
  </router-link>
</template>
