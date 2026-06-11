import { useMediaQuery as vueUseMediaQuery } from '@vueuse/core'

/** ブレークポイント判定 */
export function useBreakpoints() {
  const isMobile = vueUseMediaQuery('(max-width: 767px)')
  const isTablet = vueUseMediaQuery('(min-width: 768px) and (max-width: 1023px)')
  const isDesktop = vueUseMediaQuery('(min-width: 1024px)')
  return { isMobile, isTablet, isDesktop }
}
