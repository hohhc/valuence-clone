import { ref, type Ref } from 'vue'

/**
 * 横スクロールコンテナの進捗率(0-100)を追跡する。
 */
export function useHorizontalProgress() {
  const scroller: Ref<HTMLElement | null> = ref(null)
  const progress = ref(0)

  const onScroll = () => {
    const el = scroller.value
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    progress.value = max <= 0 ? 0 : (el.scrollLeft / max) * 100
  }

  return { scroller, progress, onScroll }
}
