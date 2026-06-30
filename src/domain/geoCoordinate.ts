/**
 * 緯度経度 → SVG地図座標(%) の変換（純関数・等矩図法）。
 * 旧 value-objects/GeoCoordinate の振る舞いを純関数として保持。
 */
/** 経度0を中央(50%)とした水平位置(%) */
export function toSvgX(lng: number): number {
  return ((lng + 180) / 360) * 100
}

/** 緯度90を上端(0%)とした垂直位置(%) */
export function toSvgY(lat: number): number {
  return ((90 - lat) / 180) * 100
}
