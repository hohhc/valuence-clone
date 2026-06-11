/**
 * 統計数値の値オブジェクト。
 * カンマ区切り・小数桁・接尾辞を保持してフォーマットする。
 */
export class StatValue {
  private constructor(
    private readonly amount: number,
    private readonly decimals: number,
    private readonly suffix: string,
  ) {}

  static create(amount: number, decimals = 0, suffix = ''): StatValue {
    if (!Number.isFinite(amount)) {
      throw new Error('StatValue: amount must be a finite number')
    }
    if (decimals < 0 || !Number.isInteger(decimals)) {
      throw new Error('StatValue: decimals must be a non-negative integer')
    }
    return new StatValue(amount, decimals, suffix)
  }

  get value(): number {
    return this.amount
  }

  get decimalPlaces(): number {
    return this.decimals
  }

  get suffixText(): string {
    return this.suffix
  }

  /** 指定値（カウントアップ途中値など）をこのVOの書式で整形する。 */
  formatValue(value: number): string {
    const fixed = value.toFixed(this.decimals)
    const [intPart, decPart] = fixed.split('.')
    const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    const numeric = decPart ? `${withCommas}.${decPart}` : withCommas
    return `${numeric}${this.suffix}`
  }

  /** 最終値を整形する。 */
  format(): string {
    return this.formatValue(this.amount)
  }
}
