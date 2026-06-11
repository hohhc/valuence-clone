import { onMounted, onBeforeUnmount, type Ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * 要素のスクロール連動アニメーション（fadeInUp / stagger / parallax）。
 */
export function useScrollReveal() {
  const triggers: ScrollTrigger[] = []

  const fadeInUp = (el: Ref<HTMLElement | null> | HTMLElement | null, opts: { y?: number; delay?: number } = {}) => {
    const target = el && 'value' in (el as Ref) ? (el as Ref<HTMLElement | null>).value : (el as HTMLElement | null)
    if (!target) return
    if (prefersReducedMotion()) {
      gsap.set(target, { opacity: 1, y: 0 })
      return
    }
    const tween = gsap.fromTo(
      target,
      { opacity: 0, y: opts.y ?? 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: opts.delay ?? 0,
        ease: 'power3.out',
        scrollTrigger: { trigger: target, start: 'top 85%' },
      },
    )
    if (tween.scrollTrigger) triggers.push(tween.scrollTrigger)
  }

  const staggerIn = (els: HTMLElement[], opts: { y?: number; stagger?: number } = {}) => {
    if (!els.length) return
    if (prefersReducedMotion()) {
      gsap.set(els, { opacity: 1, y: 0 })
      return
    }
    const tween = gsap.fromTo(
      els,
      { opacity: 0, y: opts.y ?? 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: opts.stagger ?? 0.12,
        scrollTrigger: { trigger: els[0], start: 'top 85%' },
      },
    )
    if (tween.scrollTrigger) triggers.push(tween.scrollTrigger)
  }

  const parallax = (el: HTMLElement | null, amount = 100) => {
    if (!el || prefersReducedMotion()) return
    const tween = gsap.to(el, {
      yPercent: amount > 0 ? 12 : -12,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    })
    if (tween.scrollTrigger) triggers.push(tween.scrollTrigger)
  }

  onBeforeUnmount(() => {
    triggers.forEach((t) => t.kill())
  })

  return { fadeInUp, staggerIn, parallax, onMounted }
}
