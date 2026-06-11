/**
 * 外部URLの値オブジェクト。
 */
export class ExternalUrl {
  private constructor(private readonly url: string) {}

  static create(url: string): ExternalUrl {
    try {
      const parsed = new URL(url)
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        throw new Error('ExternalUrl: only http/https allowed')
      }
    } catch {
      throw new Error(`ExternalUrl: invalid url "${url}"`)
    }
    return new ExternalUrl(url)
  }

  get value(): string {
    return this.url
  }
}
