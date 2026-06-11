/**
 * 店舗数の内訳（ALLU / なんぼや / その他）。
 */
export class StoreCount {
  private constructor(
    private readonly allu: number,
    private readonly nanboya: number,
    private readonly others: number,
  ) {}

  static create(allu = 0, nanboya = 0, others = 0): StoreCount {
    return new StoreCount(allu, nanboya, others)
  }

  get total(): number {
    return this.allu + this.nanboya + this.others
  }

  get alluCount(): number {
    return this.allu
  }

  get nanboyaCount(): number {
    return this.nanboya
  }

  get othersCount(): number {
    return this.others
  }

  hasStores(): boolean {
    return this.total > 0
  }
}
