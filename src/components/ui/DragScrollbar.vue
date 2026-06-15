<script setup lang="ts">
import { ref, watch, onBeforeUnmount } from 'vue'

/**
 * 本家 swiper-scrollbar を再現したドラッグ可能スクロールバー。
 * 1px灰トラック(#595757) + 緑サム(#3ca96c, 幅=clientWidth/scrollWidth)。
 */
const props = defineProps<{ target: HTMLElement | null }>()

const thumbW = ref(100)
const thumbLeft = ref(0)
let el: HTMLElement | null = null

const update = () => {
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  thumbW.value = Math.min(100, (el.clientWidth / el.scrollWidth) * 100)
  thumbLeft.value = max <= 0 ? 0 : (el.scrollLeft / max) * (100 - thumbW.value)
}

let dragging = false
let startX = 0
let startLeft = 0
const onMove = (e: PointerEvent) => {
  if (!dragging || !el) return
  const max = el.scrollWidth - el.clientWidth
  const range = el.clientWidth * (1 - thumbW.value / 100)
  if (range <= 0) return
  el.scrollLeft = startLeft + (e.clientX - startX) * (max / range)
}
const onUp = () => {
  dragging = false
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerup', onUp)
}
const onDown = (e: PointerEvent) => {
  if (!el) return
  dragging = true
  startX = e.clientX
  startLeft = el.scrollLeft
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
}

const onResize = () => update()

watch(
  () => props.target,
  (t) => {
    if (el) el.removeEventListener('scroll', update)
    el = t
    if (el) {
      el.addEventListener('scroll', update, { passive: true })
      update()
    }
  },
  { immediate: true },
)
if (typeof window !== 'undefined') window.addEventListener('resize', onResize)
onBeforeUnmount(() => {
  if (el) el.removeEventListener('scroll', update)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerup', onUp)
})
</script>

<template>
  <div class="relative mt-10 h-px w-full" style="background-color: #595757">
    <div class="absolute top-0 h-px" style="background-color: #3ca96c" :style="{ width: thumbW + '%', left: thumbLeft + '%' }" />
    <div
      class="absolute -top-2.5 h-6 cursor-grab active:cursor-grabbing"
      :style="{ width: thumbW + '%', left: thumbLeft + '%' }"
      @pointerdown.prevent="onDown"
    />
  </div>
</template>
