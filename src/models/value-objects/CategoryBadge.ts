/**
 * ニュースのカテゴリバッジ。
 */
export enum NewsCategory {
  PRESS_RELEASE = 'PRESS_RELEASE',
  NOTICE = 'NOTICE',
  IR = 'IR',
  EVENT = 'EVENT',
}

const LABELS: Record<NewsCategory, string> = {
  [NewsCategory.PRESS_RELEASE]: 'プレスリリース',
  [NewsCategory.NOTICE]: 'お知らせ',
  [NewsCategory.IR]: 'IR',
  [NewsCategory.EVENT]: 'イベント',
}

const FROM_LABEL: Record<string, NewsCategory> = {
  プレスリリース: NewsCategory.PRESS_RELEASE,
  お知らせ: NewsCategory.NOTICE,
  IR: NewsCategory.IR,
  イベント: NewsCategory.EVENT,
}

export class CategoryBadge {
  private constructor(private readonly category: NewsCategory) {}

  static of(category: NewsCategory): CategoryBadge {
    return new CategoryBadge(category)
  }

  /** 未知の文字列は PRESS_RELEASE にフォールバック */
  static fromString(label: string): CategoryBadge {
    return new CategoryBadge(FROM_LABEL[label] ?? NewsCategory.PRESS_RELEASE)
  }

  get value(): NewsCategory {
    return this.category
  }

  get label(): string {
    return LABELS[this.category]
  }
}
