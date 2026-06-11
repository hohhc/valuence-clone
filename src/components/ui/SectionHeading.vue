<script setup lang="ts">
defineProps<{ label?: string; titleEn: string; titleJa?: string; light?: boolean }>()
</script>

<template>
  <div class="mb-12 md:mb-16">
    <p v-if="label" class="section-label mb-4">{{ label }}</p>
    <h2
      class="font-bold leading-[1.1] tracking-tight text-[40px] md:text-[56px] lg:text-section-title"
      :class="light ? 'text-white' : 'text-val-black'"
    >
      {{ titleEn }}
    </h2>
    <p
      v-if="titleJa"
      class="mt-4 text-base font-medium md:text-lg"
      :class="light ? 'text-white/70' : 'text-val-gray'"
    >
      {{ titleJa }}
    </p>
  </div>
</template>
