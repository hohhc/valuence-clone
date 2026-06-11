/**
 * 会計年度。format() は "FY{month}/{year}"（例: FY8/2025）。
 */
export class FiscalYear {
  private constructor(
    private readonly year: number,
    private readonly month: number,
  ) {}

  static create(year: number, month: number): FiscalYear {
    if (month < 1 || month > 12) {
      throw new Error('FiscalYear: month must be 1-12')
    }
    return new FiscalYear(year, month)
  }

  format(): string {
    return `FY${this.month}/${this.year}`
  }
}
