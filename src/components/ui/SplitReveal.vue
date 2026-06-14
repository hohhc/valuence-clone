<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, computed } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * 本家 txEffect_01 を再現: 見出しを1文字ずつ
 * opacity 0→1 / top -0.2em→0 を 0.8s cubic-bezier(0.445,0.05,0.55,0.95)、
 * 0.04s ずつ遅延でスクロールイン時に発火する。
 * text 内の "\n" は改行（行ごとに block）。
 */
const props = defineProps<{ text: string; start?: string; manual?: boolean }>()

const lines = computed(() => props.text.split('\n').map((line) => Array.from(line)))
const root = ref<HTMLElement | null>(null)
let st: ScrollTrigger | undefined

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

onMounted(() => {
  if (!root.value) return
  const chars = root.value.querySelectorAll<HTMLElement>('.sr-char')
  if (reduced()) {
    gsap.set(chars, { opacity: 1, top: 0 })
    return
  }
  gsap.set(chars, { opacity: 0, top: '-0.2em' })
  if (props.manual) return // 発火は外部の play() に任せる（ピン留め内など）
  const tween = gsap.to(chars, {
    opacity: 1,
    top: 0,
    duration: 0.8,
    ease: 'sine.inOut',
    stagger: 0.04,
    scrollTrigger: { trigger: root.value, start: props.start ?? 'top 85%' },
  })
  st = tween.scrollTrigger
})
onBeforeUnmount(() => st?.kill())

/** 外部（ピン留めヒーロー等）から任意タイミングで発火させる用 */
const play = () => {
  if (!root.value) return
  const chars = root.value.querySelectorAll<HTMLElement>('.sr-char')
  if (reduced()) {
    gsap.set(chars, { opacity: 1, top: 0 })
    return
  }
  gsap.fromTo(
    chars,
    { opacity: 0, top: '-0.2em' },
    { opacity: 1, top: 0, duration: 0.8, ease: 'sine.inOut', stagger: 0.04, overwrite: true },
  )
}
defineExpose({ play })
</script>

<template>
  <span ref="root" class="sr-root">
    <span v-for="(line, li) in lines" :key="li" class="block">
      <span v-for="(ch, ci) in line" :key="ci" class="sr-char" :class="{ 'sr-space': ch === ' ' }">{{ ch === ' ' ? ' ' : ch }}</span>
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
