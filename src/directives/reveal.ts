import type { Directive } from 'vue'

const REVEAL_THRESHOLD = 0.15
const REVEAL_FALLBACK_MS = 3000

/**
 * v-reveal: 画像リユース演出。スクロールイン時に `.reveal-img.in` を付与し
 * opacity 0→1 / scale 1.07→1 を発火させる（CSS は main.css の `.reveal-img`）。
 * 以前は PhilosophyPage / BusinessPage / SustainabilityPage に同一定義が重複していたため
 * グローバルディレクティブへ集約（DRY）。
 */
export const reveal: Directive<HTMLElement> = {
  mounted(el) {
    el.classList.add('reveal-img')
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('in')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { threshold: REVEAL_THRESHOLD },
    )
    io.observe(el)
    setTimeout(() => el.classList.add('in'), REVEAL_FALLBACK_MS)
  },
}
