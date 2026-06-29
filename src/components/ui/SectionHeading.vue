<script setup lang="ts">
import SplitReveal from '@/components/ui/SplitReveal.vue'
defineProps<{ titleEn: string; subtitle?: string; light?: boolean }>()
</script>

<template>
  <div class="mb-10">
    <h2 class="text-[32px] font-bold leading-none tracking-tight" :class="light ? 'text-white' : 'text-val-black'">
      <SplitReveal :text="titleEn" />
    </h2>
    <p v-if="subtitle" class="mt-5 max-w-2xl leading-[2]" :class="light ? 'text-white/80' : 'text-val-muted'">
      {{ subtitle }}
    </p>
  </div>
</template>
