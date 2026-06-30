/**
 * プレースホルダー画像URL生成（本家の写真素材の代替）。
 * シード指定で安定した写真を返す。
 */
export function photo(seed: string, w: number, h: number): string {
  return `https://picsum.photos/seed/valuence-${seed}/${w}/${h}`
}
