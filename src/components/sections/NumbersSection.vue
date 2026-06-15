<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useContainer } from '../../composables/useContainer'
import SectionHeading from '../ui/SectionHeading.vue'
import CountUpNumber from '../ui/CountUpNumber.vue'

const { getCorporateStats } = useContainer()
const stats = getCorporateStats.execute()
const allItems = stats.flatMap((c) => c.items)

// 本家実測: 数字は横スライド + ドラッグ可能なスクロールバー(1px灰トラック + 緑サム50%)
const scroller = ref<HTMLElement | null>(null)
const thumbW = ref(50)
const thumbLeft = ref(0)

const update = () => {
  const el = scroller.value
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  thumbW.value = Math.min(100, (el.clientWidth / el.scrollWidth) * 100)
  thumbLeft.value = max <= 0 ? 0 : (el.scrollLeft / max) * (100 - thumbW.value)
}

let dragging = false
let startX = 0
let startLeft = 0
const onMove = (e: PointerEvent) => {
  const el = scroller.value
  if (!dragging || !el) return
  const max = el.scrollWidth - el.clientWidth
  const trackRange = el.clientWidth * (1 - thumbW.value / 100)
  if (trackRange <= 0) return
  el.scrollLeft = startLeft + (e.clientX - startX) * (max / trackRange)
}
const onUp = () => {
  dragging = false
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerup', onUp)
}
const onDown = (e: PointerEvent) => {
  if (!scroller.value) return
  dragging = true
  startX = e.clientX
  startLeft = scroller.value.scrollLeft
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
}

onMounted(() => {
  update()
  window.addEventListener('resize', update)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', update)
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerup', onUp)
})
</script>

<template>
  <section id="numbers" class="bg-white py-[60px] md:py-[84px]">
    <div class="container-val">
      <SectionHeading title-en="Valuence in Numbers" subtitle="数字で見るバリュエンス" />

      <!-- horizontal swiper -->
      <div ref="scroller" class="no-scrollbar flex gap-x-10 overflow-x-auto pb-2" @scroll="update">
        <div v-for="it in allItems" :key="it.labelEn" class="shrink-0 basis-1/2 md:basis-1/3">
          <p class="flex items-baseline font-medium leading-none" style="color: #3ca96c">
            <CountUpNumber class="text-[72px] md:text-[100px] lg:text-[120px]" :target="it.target" :decimals="it.decimals" :suffix="''" />
            <span class="ml-1 text-[20px] md:text-[24px]">{{ it.suffix }}</span>
          </p>
          <p class="mt-3 text-sm font-medium text-val-black">{{ it.labelJa }}</p>
          <p class="text-xs text-val-gray">{{ it.labelEn }}</p>
        </div>
      </div>

      <!-- draggable scrollbar line -->
      <div class="relative mt-10 h-px w-full" style="background-color: #595757">
        <div
          class="absolute top-0 h-px"
          style="background-color: #3ca96c"
          :style="{ width: thumbW + '%', left: thumbLeft + '%' }"
        />
        <!-- 透明ヒット領域(ドラッグ用) -->
        <div
          class="absolute -top-2.5 h-6 cursor-grab active:cursor-grabbing"
          :style="{ width: thumbW + '%', left: thumbLeft + '%' }"
          @pointerdown.prevent="onDown"
        />
      </div>

      <div class="mt-12 flex flex-col items-center gap-4">
        <a href="#numbers" class="group/vm inline-block text-[12px] font-medium text-val-black">
          <span class="border-b border-val-black/70 pb-1 transition-colors group-hover/vm:border-val-green group-hover/vm:text-val-green">View More</span>
        </a>
        <p class="text-xs text-val-gray">※ FY8/2025実績（2025年8月期）</p>
      </div>
    </div>
  </section>
</template>
