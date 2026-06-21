<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, computed } from 'vue'
import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'

gsap.registerPlugin(CustomEase)

// 本家 txEffect_01 の easing 実測値: cubic-bezier(0.445,0.05,0.55,0.95)
const TX_EASE = 'txEffect01'
CustomEase.create(TX_EASE, 'M0,0 C0.445,0.05 0.55,0.95 1,1')

/**
 * 本家 txEffect_01 を再現: 見出しを1文字ずつ
 * opacity 0→1 / top -0.2em→0 を 0.8s cubic-bezier(0.445,0.05,0.55,0.95)、
 * 0.04s ずつ遅延で発火する。発火は IntersectionObserver で行う。
 * text 内の "\n" は改行。`start` は発火位置(%)。85=要素が下から入り画面の85%に達した時点で発火。
 * （旧デフォルト15は rootMargin -85% で画面上部15%でしか発火せず、スクロール中の中段見出しが
 *  読んでいる位置で opacity:0 のまま残るバグの一因だった）
 */
const props = withDefaults(defineProps<{ text: string; manual?: boolean; start?: number }>(), {
  start: 85,
})

const lines = computed(() => props.text.split('\n').map((line) => Array.from(line)))
const root = ref<HTMLElement | null>(null)
let io: IntersectionObserver | undefined
let played = false

const reduced = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches

const chars = () => root.value?.querySelectorAll<HTMLElement>('.sr-char') ?? ([] as unknown as NodeListOf<HTMLElement>)

// マウント時点で既にビューポート内（above the fold）かどうか。
// rootMargin はスクロール中の発火用で、ロード時に画面上部にあるヒーロー見出しを
// 拾えない（first-paint バグ）。初期表示で見えている見出しは即発火させる。
const inViewportNow = () => {
  const el = root.value
  if (!el || typeof window === 'undefined') return false
  const r = el.getBoundingClientRect()
  return r.top < window.innerHeight && r.bottom > 0
}

const play = () => {
  if (played) return
  played = true
  io?.disconnect()
  const c = chars()
  if (reduced()) {
    gsap.set(c, { opacity: 1, top: 0 })
    return
  }
  gsap.fromTo(
    c,
    { opacity: 0, top: '-0.2em' },
    { opacity: 1, top: 0, duration: 0.8, ease: TX_EASE, stagger: 0.04, overwrite: true },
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

  if (typeof IntersectionObserver === 'undefined') {
    play()
    return
  }
  // 初期表示で既に画面内のヒーロー見出しは IO を待たず即発火（first-paint バグ是正）
  if (inViewportNow()) {
    play()
    return
  }
  // start% を rootMargin に換算（offset start%）
  const margin = `0px 0px -${100 - props.start}% 0px`
  io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) play()
    },
    { rootMargin: margin },
  )
  if (root.value) io.observe(root.value)
})

onBeforeUnmount(() => {
  io?.disconnect()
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
