import world from '@svg-maps/world'

/**
 * @svg-maps/world から国別パス配列を取り出して再公開する。
 * viewBox は "0 0 1010 666"（おおむね正距円筒に近い投影）。
 */
export const WORLD_VIEWBOX = world.viewBox
export const WORLD_PATHS = world.locations.map((l) => l.path)

/**
 * 緯度経度 → viewBox(1010x666) 上のパーセント位置。
 * 既知国の重心から最小二乗でフィットした係数（プレゼンテーション都合の近似）。
 */
const AX = 2.764
const BX = 473.69
const AY = -3.5875
const BY = 476.687
const W = 1010
const H = 666

export const projectX = (lng: number): number => ((AX * lng + BX) / W) * 100
export const projectY = (lat: number): number => ((AY * lat + BY) / H) * 100
