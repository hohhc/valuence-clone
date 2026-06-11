import { ref, onMounted, onBeforeUnmount } from 'vue'

/**
 * ヘッダーのスクロール挙動。
 * - scrolled: ヒーローを抜けて背景白へ
 * - hidden: 下スクロールで隠す / 上スクロールで再表示
 */
export function useHeaderScroll(threshold = 80) {
  const scrolled = ref(false)
  const hidden = ref(false)
  let lastY = 0

  const onScroll = () => {
    const y = window.scrollY
    scrolled.value = y > threshold
    if (y > lastY && y > 300) {
      hidden.value = true
    } else {
      hidden.value = false
    }
    lastY = y
  }

  onMounted(() => {
    lastY = window.scrollY
    window.addEventListener('scroll', onScroll, { passive: true })
  })
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

  return { scrolled, hidden }
}
