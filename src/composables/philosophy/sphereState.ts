/**
 * Philosophy ページの緑球ジャーニーの「純ロジック」。
 * スクロール進捗 0..1 を、画面に描く球(blob)の状態へ写像する。
 * canvas 描画(副作用)は PhilosophySphere.vue 側に置き、ここは副作用ゼロ＝単体テスト可能に保つ。
 *
 * 座標はビューポート正規化(0..1)、半径は vmin 比(最小辺基準)で解像度非依存。
 * band_00〜13 の実測（本家 philosophy.js の緑球の移動・拡縮・分裂）から制御点を作成。
 */

export const HI = '#6fc77e'
export const MID = '#2da14a'
export const DEEP = '#138a3c'

/** キーフレーム上の1球。x,y は 0..1(ビューポート)、rVmin は半径(vmin比)、alpha/gloss は 0..1。 */
export interface BlobKF {
  x: number
  y: number
  rVmin: number
  alpha: number
  gloss: number
}

export interface KF {
  at: number
  blobs: BlobKF[]
}

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t

export const clamp01 = (x: number): number => Math.max(0, Math.min(1, x))

/** vmin 比の半径を px に変換（最小辺基準）。 */
export const vminToPx = (rVmin: number, w: number, h: number): number => rVmin * Math.min(w, h)

/**
 * スクロール進捗 → 球状態のキーフレーム列。
 * 主球が連続的に移動・拡縮し、要所(0.27/0.80付近)でサテライトが芽吹く/分裂する。
 * 0.64〜0.72 で巨大化し Value Design Map の地球儀本体になる（同心リングは DOM 側）。
 */
export const KEYFRAMES: KF[] = [
  { at: 0.0, blobs: [{ x: 0.5, y: 0.45, rVmin: 0.42, alpha: 1, gloss: 0.1 }, { x: 0.74, y: 0.22, rVmin: 0.05, alpha: 0.8, gloss: 0 }, { x: 0.14, y: 0.62, rVmin: 0.03, alpha: 0.7, gloss: 0 }] },
  { at: 0.1, blobs: [{ x: 0.27, y: 0.45, rVmin: 0.26, alpha: 1, gloss: 0.15 }] },
  { at: 0.18, blobs: [{ x: 0.18, y: 0.42, rVmin: 0.27, alpha: 1, gloss: 0.15 }, { x: 0.86, y: 0.27, rVmin: 0.04, alpha: 0.6, gloss: 0 }] },
  { at: 0.27, blobs: [{ x: 0.3, y: 0.4, rVmin: 0.12, alpha: 1, gloss: 0.25 }, { x: 0.3, y: 0.62, rVmin: 0.05, alpha: 0.9, gloss: 0.3 }] },
  { at: 0.36, blobs: [{ x: 0.5, y: 0.3, rVmin: 0.07, alpha: 1, gloss: 0.4 }] },
  { at: 0.48, blobs: [{ x: 0.33, y: 0.3, rVmin: 0.08, alpha: 1, gloss: 0.5 }] },
  { at: 0.55, blobs: [{ x: 0.78, y: 0.42, rVmin: 0.11, alpha: 1, gloss: 0.55 }] },
  { at: 0.64, blobs: [{ x: 0.7, y: 0.52, rVmin: 0.34, alpha: 1, gloss: 0.5 }] },
  { at: 0.72, blobs: [{ x: 0.71, y: 0.55, rVmin: 0.46, alpha: 1, gloss: 0.45 }] },
  { at: 0.8, blobs: [{ x: 0.45, y: 0.55, rVmin: 0.3, alpha: 1, gloss: 0.5 }, { x: 0.13, y: 0.68, rVmin: 0.04, alpha: 0.8, gloss: 0.4 }] },
  { at: 0.87, blobs: [{ x: 0.45, y: 0.18, rVmin: 0.3, alpha: 1, gloss: 0.6 }, { x: 0.78, y: 0.3, rVmin: 0.07, alpha: 1, gloss: 0.7 }] },
  { at: 0.93, blobs: [{ x: 0.45, y: -0.3, rVmin: 0.3, alpha: 0, gloss: 0.6 }] },
  { at: 1.0, blobs: [{ x: 0.45, y: -0.4, rVmin: 0.3, alpha: 0, gloss: 0.6 }] },
]

const blobAt = (from: BlobKF, to: BlobKF, t: number): BlobKF => ({
  x: lerp(from.x, to.x, t),
  y: lerp(from.y, to.y, t),
  rVmin: lerp(from.rVmin, to.rVmin, t),
  alpha: lerp(from.alpha, to.alpha, t),
  gloss: lerp(from.gloss, to.gloss, t),
})

/**
 * progress(0..1) における球状態を返す。
 * 隣接キーフレームを線形補間。blob数が異なる区間は、欠けた側を「同位置・alpha 0」とみなして
 * 芽吹き/消滅を滑らかにする（index 対応, NaN を出さない）。
 */
export const sphereStateAt = (progress: number): { blobs: BlobKF[] } => {
  const p = clamp01(progress)

  let i = 0
  while (i < KEYFRAMES.length - 1 && KEYFRAMES[i + 1].at <= p) i++
  const a = KEYFRAMES[i]
  const b = KEYFRAMES[Math.min(i + 1, KEYFRAMES.length - 1)]
  const span = b.at - a.at
  const t = span > 0 ? clamp01((p - a.at) / span) : 0

  const count = Math.max(a.blobs.length, b.blobs.length)
  const blobs: BlobKF[] = []
  for (let k = 0; k < count; k++) {
    const ba = a.blobs[k]
    const bb = b.blobs[k]
    const from = ba ?? { ...(bb as BlobKF), alpha: 0 }
    const to = bb ?? { ...(ba as BlobKF), alpha: 0 }
    blobs.push(blobAt(from, to, t))
  }
  return { blobs }
}
