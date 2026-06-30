/**
 * `prefers-reduced-motion: reduce` の一回限り判定。
 *
 * アニメ初期化時点（setup / onMounted）で同期的に評価する用途。
 * jsdom や matchMedia 非対応環境でも例外を投げず `false` を返す（optional chaining）。
 *
 * 反応的に追従したい場合は VueUse の usePreferredReducedMotion を使うが、
 * 本クローンのアニメは初期化時の静的判定で十分なため一回限りの関数とする。
 */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    !!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  )
}
