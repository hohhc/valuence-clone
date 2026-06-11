/**
 * ブランド名（日英）の値オブジェクト。display は英語名。
 */
export class BrandName {
  private constructor(
    private readonly en: string,
    private readonly ja: string,
  ) {}

  static create(en: string, ja = ''): BrandName {
    if (en.trim().length === 0) {
      throw new Error('BrandName: english name must not be empty')
    }
    return new BrandName(en.trim(), ja.trim())
  }

  get nameEn(): string {
    return this.en
  }

  get nameJa(): string {
    return this.ja
  }

  /** 表示名は英語名 */
  get display(): string {
    return this.en
  }
}
