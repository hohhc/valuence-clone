/**
 * 緯度経度の値オブジェクト。SVG地図座標への変換を持つ。
 */
export class GeoCoordinate {
  private constructor(
    private readonly lat: number,
    private readonly lng: number,
  ) {}

  static create(lat: number, lng: number): GeoCoordinate {
    if (lat < -90 || lat > 90) {
      throw new Error('GeoCoordinate: latitude must be within [-90, 90]')
    }
    if (lng < -180 || lng > 180) {
      throw new Error('GeoCoordinate: longitude must be within [-180, 180]')
    }
    return new GeoCoordinate(lat, lng)
  }

  get latitude(): number {
    return this.lat
  }

  get longitude(): number {
    return this.lng
  }

  /** 経度0を中央(50%)とした水平位置(%) — 等矩図法 */
  toSvgX(): number {
    return ((this.lng + 180) / 360) * 100
  }

  /** 緯度90を上端(0%)とした垂直位置(%) */
  toSvgY(): number {
    return ((90 - this.lat) / 180) * 100
  }
}
