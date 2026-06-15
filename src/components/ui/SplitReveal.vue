<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, computed } from 'vue'
import { gsap } from 'gsap'

/**
 * 本家 txEffect_01 を再現: 見出しを1文字ずつ
 * opacity 0→1 / top -0.2em→0 を 0.8s cubic-bezier(0.445,0.05,0.55,0.95)(≈sine.inOut)、
 * 0.04s ずつ遅延で発火する。発火は IntersectionObserver（+フォールバック）で確実に行う。
 * text 内の "\n" は改行。
 */
const props = defineProps<{ text: string; manual?: boolean }>()

const lines = computed(() => props.text.split('\n').map((line) => Array.from(line)))
const root = ref<HTMLElement | null>(null)
let io: IntersectionObserver | undefined
let fallback: ReturnType<typeof setTimeout> | undefined
let played = false

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const chars = () => root.value?.querySelectorAll<HTMLElement>('.sr-char') ?? ([] as unknown as NodeListOf<HTMLElement>)

const play = () => {
  if (played) return
  played = true
  if (fallback) clearTimeout(fallback)
  io?.disconnect()
  const c = chars()
  if (reduced()) {
    gsap.set(c, { opacity: 1, top: 0 })
    return
  }
  gsap.fromTo(
    c,
    { opacity: 0, top: '-0.2em' },
    { opacity: 1, top: 0, duration: 0.8, ease: 'sine.inOut', stagger: 0.04, overwrite: true },
  )
}
defineExpose({ play })

onMounted(() => {
  if (reduced()) {
    gsap.set(chars(), { opacity: 1, top: 0 })
    return
  }
  gsap.set(chars(), { opacity: 0, top: '-0.2em' })
  if (props.manual) return // 外部 play() に任せる（ピン留め内など）

  // フォールバック: 何があっても3秒後には必ず表示
  fallback = setTimeout(play, 3000)
  if (typeof IntersectionObserver === 'undefined') {
    play()
    return
  }
  io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) play()
    },
    { threshold: 0.15 },
  )
  if (root.value) io.observe(root.value)
})

onBeforeUnmount(() => {
  io?.disconnect()
  if (fallback) clearTimeout(fallback)
})
</script>

<template>
  <span ref="root" class="sr-root">
    <span v-for="(line, li) in lines" :key="li" class="block">
      <span v-for="(ch, ci) in line" :key="ci" class="sr-char">{{ ch === ' ' ? ' ' : ch }}</span>
    </span>
  </span>
</template>

<style scoped>
.sr-char {
  position: relative;
  display: inline-block;
  white-space: pre;
}
</style>
