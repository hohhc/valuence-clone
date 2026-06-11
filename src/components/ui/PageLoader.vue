<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap } from 'gsap'

const emit = defineEmits<{ done: [] }>()
const overlay = ref<HTMLElement | null>(null)
const logo = ref<HTMLElement | null>(null)
const visible = ref(true)

let fallback: ReturnType<typeof setTimeout> | undefined
let finished = false

/** 多重発火を防ぎつつオーバーレイを確実に消す。 */
const finish = () => {
  if (finished) return
  finished = true
  if (fallback) clearTimeout(fallback)
  visible.value = false
  emit('done')
}

onMounted(() => {
  // フォールバック: 何があっても3秒後には必ず消す
  fallback = setTimeout(finish, 3000)

  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduced) {
    finish()
    return
  }

  const tl = gsap.timeline({ onComplete: finish })
  tl.fromTo(logo.value, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: 'power2.out' })
    .to(logo.value, { opacity: 0, duration: 0.4, delay: 0.5 })
    .to(overlay.value, { yPercent: -100, duration: 0.8, ease: 'power3.inOut' }, '-=0.1')
})

onBeforeUnmount(() => {
  if (fallback) clearTimeout(fallback)
})
</script>

<template>
  <div
    v-if="visible"
    ref="overlay"
    class="fixed inset-0 z-[100] flex items-center justify-center bg-white"
  >
    <span ref="logo" class="text-3xl font-bold tracking-tight text-val-black opacity-0">Valuence</span>
  </div>
</template>
