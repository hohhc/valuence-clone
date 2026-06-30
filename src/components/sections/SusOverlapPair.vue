<script setup lang="ts">
import { asset } from '@/content/assets'

// 本家サステナビリティの「段違い2枚重ね」写真コラージュ（intro / materiality / esg-top で共通）。
// 後ろ(大)＋手前(小)を container 幅 1140 基準の % 座標で絶対配置。aspect-ratio で完全レスポンシブ。
interface Layer {
  src: string
  left: string
  top: string
  width: string
  ratio: string // 'W/H'
}
defineProps<{ aspect: string; back: Layer; front: Layer }>()
const ar = (r: string) => r.replace('/', ' / ')
</script>

<template>
  <div data-overlap-pair class="relative w-full" :style="{ aspectRatio: ar(aspect) }">
    <div
      class="reveal-img absolute overflow-hidden bg-val-img"
      data-overlap="back"
      :style="{ left: back.left, top: back.top, width: back.width, aspectRatio: ar(back.ratio) }"
      v-reveal
    >
      <img :src="asset(back.src)" alt="" loading="lazy" class="h-full w-full object-cover" />
    </div>
    <div
      class="reveal-img absolute z-10 overflow-hidden bg-val-img"
      data-overlap="front"
      :style="{ left: front.left, top: front.top, width: front.width, aspectRatio: ar(front.ratio) }"
      v-reveal
    >
      <img :src="asset(front.src)" alt="" loading="lazy" class="h-full w-full object-cover" />
    </div>
  </div>
</template>
