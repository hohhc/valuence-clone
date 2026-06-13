<script setup lang="ts">
defineProps<{ titleEn: string; subtitle?: string; light?: boolean }>()
</script>

<template>
  <div class="mb-10">
    <!-- 本家実測: 32px / weight700 / line-height32 -->
    <h2
      class="text-[32px] font-bold leading-none tracking-tight"
      :class="light ? 'text-white' : 'text-val-black'"
    >
      {{ titleEn }}
    </h2>
    <p v-if="subtitle" class="mt-5 max-w-2xl leading-[2]" :class="light ? 'text-white/80' : 'text-val-muted'">
      {{ subtitle }}
    </p>
  </div>
</template>
