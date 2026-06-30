/**
 * 店舗数の集計（純関数）。ALLU / なんぼや / その他の合計と有無判定。
 * 旧 value-objects/StoreCount の振る舞いを純関数として保持。
 */
export function storeTotal(allu = 0, nanboya = 0, others = 0): number {
  return allu + nanboya + others
}

export function hasStores(allu = 0, nanboya = 0, others = 0): boolean {
  return storeTotal(allu, nanboya, others) > 0
}
