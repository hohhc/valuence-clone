import { sphereStateAt, lerp, clamp01, vminToPx, KEYFRAMES } from '@/composables/philosophy/sphereState'

describe('純ヘルパー', () => {
  it('lerp は線形補間する', () => {
    expect(lerp(0, 10, 0)).toBe(0)
    expect(lerp(0, 10, 1)).toBe(10)
    expect(lerp(0, 10, 0.5)).toBe(5)
    expect(lerp(2, 4, 0.25)).toBe(2.5)
  })
  it('clamp01 は 0..1 に丸める', () => {
    expect(clamp01(-1)).toBe(0)
    expect(clamp01(2)).toBe(1)
    expect(clamp01(0.4)).toBe(0.4)
  })
  it('vminToPx は最小辺基準で px 化する', () => {
    expect(vminToPx(0.5, 1000, 800)).toBe(400)
    expect(vminToPx(0.5, 600, 1000)).toBe(300)
  })
})

describe('sphereStateAt', () => {
  it('progress=0 はヒーロー状態（3球・主球が中央寄り・alpha 1）', () => {
    const { blobs } = sphereStateAt(0)
    expect(blobs.length).toBe(3)
    expect(blobs[0].x).toBeCloseTo(0.5, 5)
    expect(blobs[0].y).toBeCloseTo(0.45, 5)
    expect(blobs[0].alpha).toBe(1)
  })

  it('progress=1 は退場状態（全 alpha 0）', () => {
    const { blobs } = sphereStateAt(1)
    expect(blobs.every((b) => b.alpha === 0)).toBe(true)
  })

  it('2つのキーフレーム中点では各フィールドが算術平均になる（三角測量）', () => {
    const a = KEYFRAMES[0]
    const b = KEYFRAMES[1]
    const mid = (a.at + b.at) / 2
    const { blobs } = sphereStateAt(mid)
    expect(blobs[0].x).toBeCloseTo((a.blobs[0].x + b.blobs[0].x) / 2, 5)
    expect(blobs[0].rVmin).toBeCloseTo((a.blobs[0].rVmin + b.blobs[0].rVmin) / 2, 5)
  })

  it('blob数が減るキーフレーム間では脱落球の alpha が 0 に向かい NaN を出さない', () => {
    // KF0=3球, KF1=1球。中点では脱落2球の alpha が元値の半分（→0方向）。
    const a = KEYFRAMES[0]
    const b = KEYFRAMES[1]
    const mid = (a.at + b.at) / 2
    const { blobs } = sphereStateAt(mid)
    expect(blobs.length).toBe(Math.max(a.blobs.length, b.blobs.length))
    blobs.forEach((bl) => {
      expect(Number.isNaN(bl.x)).toBe(false)
      expect(Number.isNaN(bl.alpha)).toBe(false)
    })
    // 脱落球(index1)の alpha は元 alpha の半分
    expect(blobs[1].alpha).toBeCloseTo(a.blobs[1].alpha / 2, 5)
  })

  it('範囲外の progress はクランプされる', () => {
    expect(sphereStateAt(-0.3)).toEqual(sphereStateAt(0))
    expect(sphereStateAt(1.7)).toEqual(sphereStateAt(1))
  })

  it('KEYFRAMES は at 昇順で 0 始まり 1 終わり', () => {
    expect(KEYFRAMES[0].at).toBe(0)
    expect(KEYFRAMES[KEYFRAMES.length - 1].at).toBe(1)
    for (let i = 1; i < KEYFRAMES.length; i++) {
      expect(KEYFRAMES[i].at).toBeGreaterThan(KEYFRAMES[i - 1].at)
    }
  })
})
