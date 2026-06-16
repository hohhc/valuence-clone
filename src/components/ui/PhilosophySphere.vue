<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { sphereStateAt, vminToPx, HI, MID, DEEP } from '../../composables/philosophy/sphereState'

const DPR_CAP = 2
const SMOOTH = 0.12 // スクロール追従のばね係数（本家の柔らかい追従感）
const BLUR_RATIO = 0.16

// 各セクション(data-sphere)の中心スクロール位置 → ナラティブ進捗(KEYFRAMES の at) の対応。
// ページ高に依存せず、実セクション位置に球を同期させる。
const STAGE_ANCHORS: [string, number][] = [
  ['hero', 0.0],
  ['circular', 0.14],
  ['rinen', 0.3],
  ['pillars', 0.5],
  ['vdm', 0.72],
  ['valuemind', 0.87],
  ['exit', 1.0],
]

const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let raf = 0
let targetProgress = 0
let smoothP = 0
let cssW = 0
let cssH = 0
let anchors: { y: number; at: number }[] = []
let reduced = false

const reducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// data-sphere セクションの絶対中心Yを実測してアンカー化。
const measureAnchors = (): void => {
  anchors = []
  for (const [id, at] of STAGE_ANCHORS) {
    const el = document.querySelector(`[data-sphere="${id}"]`)
    if (!el) continue
    const r = el.getBoundingClientRect()
    anchors.push({ y: r.top + window.scrollY + r.height / 2, at })
  }
}

// 現在のスクロール中心 → ナラティブ進捗（アンカー間の区分線形）。
const progressFromScroll = (): number => {
  if (anchors.length === 0) return 0
  const center = window.scrollY + window.innerHeight / 2
  if (center <= anchors[0].y) return anchors[0].at
  const last = anchors[anchors.length - 1]
  if (center >= last.y) return last.at
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i]
    const b = anchors[i + 1]
    if (center >= a.y && center <= b.y) {
      return a.at + (b.at - a.at) * ((center - a.y) / (b.y - a.y))
    }
  }
  return last.at
}

const resize = (): void => {
  const c = canvas.value
  if (!c || !ctx) return
  cssW = window.innerWidth
  cssH = window.innerHeight
  const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP)
  c.width = Math.round(cssW * dpr)
  c.height = Math.round(cssH * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

const drawBlobBody = (px: number, py: number, r: number): void => {
  if (!ctx) return
  ctx.filter = `blur(${Math.max(2, r * BLUR_RATIO)}px)`
  const g = ctx.createRadialGradient(px - r * 0.24, py - r * 0.32, r * 0.05, px, py, r)
  g.addColorStop(0, HI)
  g.addColorStop(0.5, MID)
  g.addColorStop(1, DEEP)
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(px, py, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.filter = 'none'
}

const drawGloss = (px: number, py: number, r: number, strength: number): void => {
  if (!ctx) return
  const hx = px - r * 0.3
  const hy = py - r * 0.38
  const hr = r * 0.5
  const g = ctx.createRadialGradient(hx, hy, 0, hx, hy, hr)
  g.addColorStop(0, `rgba(255,255,255,${0.9 * strength})`)
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(hx, hy, hr, 0, Math.PI * 2)
  ctx.fill()
}

const draw = (p: number): void => {
  if (!ctx) return
  ctx.clearRect(0, 0, cssW, cssH)
  const { blobs } = sphereStateAt(p)
  for (const b of blobs) {
    if (b.alpha <= 0.01) continue
    const r = vminToPx(b.rVmin, cssW, cssH)
    if (r <= 0) continue
    const px = b.x * cssW
    const py = b.y * cssH
    ctx.save()
    ctx.globalAlpha = b.alpha
    drawBlobBody(px, py, r)
    if (b.gloss > 0.01) drawGloss(px, py, r, b.gloss)
    ctx.restore()
  }
}

const frame = (): void => {
  smoothP += (targetProgress - smoothP) * SMOOTH
  draw(smoothP)
  raf = requestAnimationFrame(frame)
}

let onResize: (() => void) | null = null
let onScroll: (() => void) | null = null
let onVisibility: (() => void) | null = null

onMounted(() => {
  const c = canvas.value
  if (!c) return
  ctx = c.getContext('2d')
  if (!ctx) return // jsdom など 2d 未対応環境では描画しない
  reduced = reducedMotion()
  resize()
  measureAnchors()

  onResize = () => {
    resize()
    measureAnchors()
    // resize は canvas をクリアするので、静的時はここで再描画する
    if (reduced) draw(0)
    else targetProgress = progressFromScroll()
  }
  window.addEventListener('resize', onResize)
  // 画像読込で高さが変わるためロード後に再計測
  window.addEventListener('load', onResize)

  // モーション抑制時はアニメーションせず静的1フレーム（ヒーロー状態）
  if (reduced) {
    draw(0)
    return
  }

  targetProgress = smoothP = progressFromScroll()
  onScroll = () => {
    targetProgress = progressFromScroll()
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  raf = requestAnimationFrame(frame)

  onVisibility = () => {
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    } else if (!raf) {
      raf = requestAnimationFrame(frame)
    }
  }
  document.addEventListener('visibilitychange', onVisibility)
})

onBeforeUnmount(() => {
  if (raf) cancelAnimationFrame(raf)
  if (onResize) {
    window.removeEventListener('resize', onResize)
    window.removeEventListener('load', onResize)
  }
  if (onScroll) window.removeEventListener('scroll', onScroll)
  if (onVisibility) document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <canvas ref="canvas" class="philo-canvas" aria-hidden="true" />
</template>

<style scoped>
.philo-canvas {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: 0;
  pointer-events: none;
}
</style>
