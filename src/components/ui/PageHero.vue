<script setup lang="ts">
import SplitReveal from './SplitReveal.vue'
// 本家の下層ページ共通ヒーロー: 白地・黒見出し(56.25px) → 直下にフル幅バナー画像。
// （旧実装の「黒KV全面＋白文字72px」は本家と不一致だったため是正。例: IR は実測 56.25px・暗色）
defineProps<{ titleEn: string; subtitle?: string; kv?: string }>()
</script>

<template>
  <section class="bg-white pt-[140px]">
    <div class="container-val">
      <h1 class="font-bold leading-none tracking-tight text-val-black text-[44px] md:text-[56.25px]">
        <SplitReveal :text="titleEn" />
      </h1>
      <p v-if="subtitle" class="mt-4 text-[13px] font-medium tracking-[0.15em] text-val-gray">{{ subtitle }}</p>
      <div
        v-if="kv"
        class="mt-10 aspect-[1290/509] w-full overflow-hidden rounded-sm bg-cover bg-center"
        :style="{ backgroundImage: `url(${kv})` }"
      />
    </div>
  </section>
</template>
