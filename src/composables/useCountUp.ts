import { ref, type Ref } from 'vue'
import { gsap } from 'gsap'
import { StatValue } from '../models/value-objects/StatValue'

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * 0 → target をカウントアップし、StatValue.format() で整形した文字列を返す。
 */
export function useCountUp(target: number, decimals: number, suffix: string, duration = 2) {
  const stat = StatValue.create(target, decimals, suffix)
  const display: Ref<string> = ref(stat.formatValue(0))
  let played = false

  const start = () => {
    if (played) return
    played = true
    if (prefersReducedMotion()) {
      display.value = stat.format()
      return
    }
    const obj = { n: 0 }
    gsap.to(obj, {
      n: target,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        display.value = stat.formatValue(obj.n)
      },
      onComplete: () => {
        display.value = stat.format()
      },
    })
  }

  return { display, start }
}
