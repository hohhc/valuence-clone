import type { Directive } from 'vue'

// 本家 .way は viewport 下端から 30%（= offset 70%）入った時点で is-active を付与する。
const REVEAL_ROOT_MARGIN = '0px 0px -30% 0px'

/**
 * v-reveal: 本家 `.way` スクロールリビールの再現。スクロールイン時に `.reveal-img.in` を付与し
 * opacity 0→1 / translateY(10px)→0 を 1s cubic-bezier(0.645,0.045,0.355,1) で発火させる
 * （CSS は main.css の `.reveal-img`）。
 * 本家同様 offset70% で発火し、強制表示フォールバックは持たない（画面外要素は表示しない）。
 * PhilosophyPage / BusinessPage / SustainabilityPage の重複定義をグローバルへ集約（DRY）。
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
      { rootMargin: REVEAL_ROOT_MARGIN },
    )
    io.observe(el)
  },
}
